import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'
import { initializeTransaction, verifyTransaction, isValidWebhookSignature, paystackEnabled } from '../lib/paystack'
import { CreateOrderRequest } from '../types'

const router = Router()

// Source of truth for what a delivery method costs. The client keeps a matching
// list for the picker (client/src/pages/Checkout.tsx) but the amount actually
// charged is always recomputed here.
const DELIVERY_FEES: Record<string, number> = {
  local: 2500,
  gig: 4000,
  dhl: 6500,
}
const PAYMENT_METHODS = ['card', 'transfer']
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3010'

function newReference() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `RS-${stamp}${rand}`
}

// POST /api/orders — create the order, then hand off to Paystack
router.post('/', async (req: Request, res: Response) => {
  try {
    const body = req.body as CreateOrderRequest
    const customer = body.customer || ({} as CreateOrderRequest['customer'])

    const missing = (['fullName', 'phone', 'email', 'address', 'city', 'state'] as const).filter((f) => !customer[f])
    if (missing.length) {
      res.status(400).json({ success: false, message: `Missing delivery details: ${missing.join(', ')}` })
      return
    }
    // Check the email before writing anything — Paystack rejects addresses it
    // doesn't like, and we'd rather not strand a pending order to find out.
    if (!EMAIL_RE.test(customer.email)) {
      res.status(400).json({ success: false, message: 'Enter a valid email address — your payment receipt goes there.' })
      return
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      res.status(400).json({ success: false, message: 'Your cart is empty' })
      return
    }
    if (!(body.deliveryMethod in DELIVERY_FEES)) {
      res.status(400).json({ success: false, message: 'Unknown delivery method' })
      return
    }
    if (!PAYMENT_METHODS.includes(body.paymentMethod)) {
      res.status(400).json({ success: false, message: 'Unknown payment method' })
      return
    }

    // Never price from the client. Re-read every product and build the order
    // from what the database says it costs right now.
    const ids = [...new Set(body.items.map((i) => i.productId))]
    // Pages still on mockData hand out ids like "p1"; Postgres would reject
    // those as malformed uuids, so catch it here and say something useful.
    if (!ids.every((id) => UUID_RE.test(id))) {
      res.status(409).json({ success: false, message: 'Some items in your cart are no longer available. Please remove them and try again.' })
      return
    }
    const { data: products, error: productError } = await supabase
      .from('products')
      .select('id, name, price, images, vendor_id')
      .in('id', ids)
      .eq('is_active', true)

    if (productError) throw productError

    const lines = body.items.map((item) => {
      const product = (products || []).find((p) => p.id === item.productId)
      if (!product) throw Object.assign(new Error('One of the items is no longer available'), { statusCode: 409 })
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)))
      return {
        product_id: product.id,
        vendor_id: product.vendor_id,
        name: product.name,
        image_url: product.images?.[0] || null,
        unit_price: product.price,
        quantity,
        line_total: product.price * quantity,
      }
    })

    const subtotal = lines.reduce((sum, l) => sum + l.line_total, 0)
    const deliveryFee = DELIVERY_FEES[body.deliveryMethod]
    const total = subtotal + deliveryFee
    const reference = newReference()

    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        reference,
        user_id: body.userId || null,
        full_name: customer.fullName,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        city: customer.city,
        state: customer.state,
        delivery_method: body.deliveryMethod,
        delivery_fee: deliveryFee,
        subtotal,
        total_amount: total,
        payment_method: body.paymentMethod,
        payment_provider: paystackEnabled ? 'paystack' : 'simulated',
        payment_reference: reference,
      })
      .select()
      .single()

    if (error) throw error

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(lines.map((l) => ({ ...l, order_id: order.id })))

    if (itemsError) {
      await supabase.from('orders').delete().eq('id', order.id)
      throw itemsError
    }

    if (!paystackEnabled) {
      // No Paystack key configured — settle the order so the demo still
      // completes end to end. Nothing is charged.
      const settled = await settleOrder(reference, total, null)
      res.status(201).json({ success: true, data: { ...publicOrder(settled, lines), mode: 'simulated' } })
      return
    }

    let authorizationUrl: string
    try {
      ;({ authorizationUrl } = await initializeTransaction({
        email: customer.email,
        amount: total,
        reference,
        callbackUrl: `${CLIENT_URL}/checkout/callback`,
        metadata: { orderId: order.id, reference },
      }))
    } catch (err: any) {
      // Paystack refused to open a session, so this order can never be paid.
      // Drop it rather than leaving a pending row nobody will ever settle.
      await supabase.from('orders').delete().eq('id', order.id)
      console.error(`[orders] paystack initialize failed for ${reference}: ${err.message}`)
      res.status(502).json({ success: false, message: 'We could not start the payment. Please try again in a moment.' })
      return
    }

    res.status(201).json({
      success: true,
      data: { ...publicOrder(order, lines), mode: 'paystack', checkoutUrl: authorizationUrl },
    })
  } catch (err: any) {
    res.status(err.statusCode || 500).json({ success: false, message: err.message })
  }
})

// GET /api/orders/verify/:reference — called when Paystack sends the buyer back
router.get('/verify/:reference', async (req: Request, res: Response) => {
  try {
    const { data: order, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('reference', req.params.reference)
      .single()

    if (error || !order) {
      res.status(404).json({ success: false, message: 'Order not found' })
      return
    }

    if (order.payment_status === 'paid' || order.payment_provider === 'simulated') {
      res.json({ success: true, data: publicOrder(order, order.order_items) })
      return
    }

    const result = await verifyTransaction(order.reference)
    if (result.status !== 'success') {
      res.json({ success: true, data: publicOrder(order, order.order_items) })
      return
    }
    if (result.amount !== order.total_amount) {
      res.status(409).json({ success: false, message: 'Paid amount does not match the order total' })
      return
    }

    const settled = await settleOrder(order.reference, result.amount, result.paidAt)
    res.json({ success: true, data: publicOrder(settled, order.order_items) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/orders/webhook — Paystack's server-to-server confirmation.
// The redirect above can be abandoned; this is what makes settlement reliable.
router.post('/webhook', async (req: Request, res: Response) => {
  const rawBody = (req as Request & { rawBody?: Buffer }).rawBody
  if (!rawBody || !isValidWebhookSignature(rawBody, req.headers['x-paystack-signature'] as string)) {
    res.status(401).json({ success: false, message: 'Invalid signature' })
    return
  }

  // Acknowledge immediately — Paystack retries on anything but a 200.
  res.sendStatus(200)

  const event = req.body as { event?: string; data?: { reference?: string; amount?: number; paid_at?: string } }
  if (event.event !== 'charge.success' || !event.data?.reference) return

  try {
    const { data: order } = await supabase
      .from('orders')
      .select('total_amount, payment_status')
      .eq('reference', event.data.reference)
      .single()

    if (!order || order.payment_status === 'paid') return
    if (Math.round((event.data.amount || 0) / 100) !== order.total_amount) {
      console.error(`[webhook] amount mismatch for ${event.data.reference}`)
      return
    }
    await settleOrder(event.data.reference, order.total_amount, event.data.paid_at || null)
  } catch (err: any) {
    console.error(`[webhook] ${event.data.reference}: ${err.message}`)
  }
})

/** Payment succeeded: the money is now held in escrow until delivery is confirmed. */
async function settleOrder(reference: string, _amount: number, paidAt: string | null) {
  const { data, error } = await supabase
    .from('orders')
    .update({
      payment_status: 'paid',
      status: 'paid',
      escrow_status: 'held',
      paid_at: paidAt || new Date().toISOString(),
    })
    .eq('reference', reference)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * What we're willing to return for an order looked up by reference. Deliberately
 * omits the delivery address and phone — the reference alone shouldn't expose
 * where a customer lives.
 */
function publicOrder(o: any, items: any[]) {
  return {
    reference: o.reference,
    status: o.status,
    paymentStatus: o.payment_status,
    escrowStatus: o.escrow_status,
    paymentMethod: o.payment_method,
    deliveryMethod: o.delivery_method,
    subtotal: o.subtotal,
    deliveryFee: o.delivery_fee,
    total: o.total_amount,
    createdAt: o.created_at,
    paidAt: o.paid_at,
    items: (items || []).map((i: any) => ({
      name: i.name,
      imageUrl: i.image_url,
      unitPrice: i.unit_price,
      quantity: i.quantity,
      lineTotal: i.line_total,
    })),
  }
}

export default router
