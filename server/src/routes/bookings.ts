import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'
import { CreateBookingRequest } from '../types'

const router = Router()

// POST /api/bookings
router.post('/', async (req: Request, res: Response) => {
  try {
    const body = req.body as CreateBookingRequest

    const requiredFields: (keyof CreateBookingRequest)[] = ['userId', 'tailorId', 'style', 'deliveryDate', 'packageId']
    const missing = requiredFields.filter((f) => !body[f])
    if (missing.length) {
      res.status(400).json({ success: false, message: `Missing required fields: ${missing.join(', ')}` })
      return
    }

    // Validate package exists and belongs to vendor
    const { data: pkg, error: pkgError } = await supabase
      .from('packages')
      .select('*, vendors(*)')
      .eq('id', body.packageId)
      .eq('vendor_id', body.tailorId)
      .eq('is_active', true)
      .single()

    if (pkgError || !pkg) {
      res.status(404).json({ success: false, message: 'Package not found for this tailor' })
      return
    }

    const deliveryDate = new Date(body.deliveryDate)
    const minDate = new Date()
    minDate.setDate(minDate.getDate() + pkg.delivery_days)
    if (deliveryDate < minDate) {
      res.status(400).json({ success: false, message: `Delivery date must be at least ${pkg.delivery_days} days from now for the ${pkg.name} package` })
      return
    }

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        user_id: body.userId,
        vendor_id: body.tailorId,
        package_id: body.packageId,
        style: body.style,
        fabric_preference: body.fabricPreference || null,
        delivery_date: body.deliveryDate,
        notes: body.notes || null,
        total_amount: pkg.price,
        status: 'pending',
        payment_status: 'unpaid',
      })
      .select()
      .single()

    if (error) throw error

    res.status(201).json({ success: true, data: formatBooking(booking, pkg.vendors?.shop_name, pkg.name), message: 'Booking created successfully' })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/bookings/:userId
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    const { status, page = '1', pageSize = '10' } = req.query

    let query = supabase
      .from('bookings')
      .select(`*, vendors!bookings_vendor_id_fkey(shop_name, logo_url), packages!bookings_package_id_fkey(name)`, { count: 'exact' })
      .eq('user_id', req.params.userId)
      .order('created_at', { ascending: false })

    if (status && typeof status === 'string') {
      query = query.eq('status', status)
    }

    const pageNum = parseInt(page as string) || 1
    const pageSizeNum = parseInt(pageSize as string) || 10
    const from = (pageNum - 1) * pageSizeNum
    query = query.range(from, from + pageSizeNum - 1)

    const { data, error, count } = await query
    if (error) throw error

    const formatted = (data || []).map((b: any) =>
      formatBooking(b, b.vendors?.shop_name, b.packages?.name, b.vendors?.logo_url)
    )

    res.json({ success: true, data: formatted, total: count || 0, page: pageNum, pageSize: pageSizeNum, totalPages: Math.ceil((count || 0) / pageSizeNum) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// PATCH /api/bookings/:bookingId/status
router.patch('/:bookingId/status', async (req: Request, res: Response) => {
  try {
    const validStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled']
    if (!validStatuses.includes(req.body.status)) {
      res.status(400).json({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` })
      return
    }

    const { data, error } = await supabase
      .from('bookings')
      .update({ status: req.body.status })
      .eq('id', req.params.bookingId)
      .select()
      .single()

    if (error || !data) {
      res.status(404).json({ success: false, message: 'Booking not found' })
      return
    }

    res.json({ success: true, data: formatBooking(data), message: 'Booking status updated' })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

function formatBooking(b: any, tailorName?: string, packageName?: string, tailorLogo?: string) {
  return {
    id: b.id,
    userId: b.user_id,
    tailorId: b.vendor_id,
    tailorName: tailorName || '',
    tailorLogo: tailorLogo || null,
    packageId: b.package_id,
    packageName: packageName || '',
    style: b.style,
    fabricPreference: b.fabric_preference || '',
    deliveryDate: b.delivery_date,
    notes: b.notes || '',
    status: b.status,
    totalAmount: b.total_amount,
    paymentStatus: b.payment_status,
    createdAt: b.created_at,
  }
}

export default router
