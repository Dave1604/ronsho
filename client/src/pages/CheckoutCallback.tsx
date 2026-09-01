import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import { ErrorState } from '../components/ui/DataStates'
import { useCart } from '../lib/cart'
import { api, OrderSummary } from '../lib/api'

/**
 * Where Paystack sends the buyer back to. Verifies the transaction server-side,
 * then confirms the order — or explains that payment didn't go through and leaves
 * the cart alone so they can retry.
 */

const NAIRA = (n: number) => `₦${n.toLocaleString()}`

export default function CheckoutCallback() {
  const [params] = useSearchParams()
  const { clear } = useCart()
  const reference = params.get('reference') || params.get('trxref') || ''
  const [order, setOrder] = useState<OrderSummary | null>(null)
  const [error, setError] = useState('')
  const cleared = useRef(false)

  useEffect(() => {
    if (!reference) {
      setError('No payment reference was returned.')
      return
    }
    let active = true
    api.orders
      .verify(reference)
      .then(({ data }) => {
        if (!active) return
        setOrder(data)
        if (data.paymentStatus === 'paid' && !cleared.current) {
          cleared.current = true
          clear()
        }
      })
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not confirm your payment.'))
    return () => { active = false }
  }, [reference, clear])

  const shell = (children: React.ReactNode) => (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '110px 24px 80px', textAlign: 'center' }}>{children}</div>
    </div>
  )

  if (error) {
    return shell(
      <>
        <ErrorState message={error} />
        <Link to="/checkout" className="rounded-full font-semibold inline-block" style={{ padding: '13px 32px', background: '#191917', color: '#fff', fontSize: '15px' }}>
          Back to checkout
        </Link>
      </>
    )
  }

  if (!order) {
    return shell(
      <>
        <div className="ronsho-shimmer mx-auto rounded-full mb-6" style={{ width: '76px', height: '76px' }} />
        <h1 className="font-bold mb-2" style={{ fontSize: '24px' }}>Confirming your payment…</h1>
        <p style={{ fontSize: '15px', color: '#666' }}>This takes a couple of seconds. Please don&rsquo;t close this page.</p>
      </>
    )
  }

  // Paystack was abandoned or the charge failed — the cart is still intact.
  if (order.paymentStatus !== 'paid') {
    return shell(
      <>
        <div className="mx-auto mb-6 flex items-center justify-center rounded-full" style={{ width: '76px', height: '76px', background: 'rgba(220,38,38,0.1)' }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </div>
        <h1 className="font-bold mb-2" style={{ fontSize: '26px' }}>Payment wasn&rsquo;t completed</h1>
        <p style={{ fontSize: '15px', color: '#666', lineHeight: 1.6, marginBottom: '24px' }}>
          Nothing was charged and your cart is still saved. Order <strong>{order.reference}</strong> is waiting for payment.
        </p>
        <Link to="/checkout" className="rounded-full font-semibold" style={{ padding: '13px 32px', background: '#FFC015', color: '#191917', fontSize: '15px' }}>
          Try payment again
        </Link>
      </>
    )
  }

  return shell(
    <>
      <div className="mx-auto mb-6 flex items-center justify-center rounded-full" style={{ width: '76px', height: '76px', background: 'rgba(34,197,94,0.12)' }}>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
      </div>
      <h1 className="font-bold mb-2" style={{ fontSize: '28px' }}>Order confirmed!</h1>
      <p style={{ fontSize: '15px', color: '#666', marginBottom: '4px' }}>Order reference <strong>{order.reference}</strong></p>
      <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.6, marginBottom: '24px' }}>
        Your payment of <strong>{NAIRA(order.total)}</strong> is held safely in Ronsho escrow. We&rsquo;ll notify the vendors and you&rsquo;ll get updates as your order is prepared and shipped.
      </p>

      <div className="rounded-[16px] text-left mb-6" style={{ border: '1px solid #eee', padding: '18px' }}>
        {order.items.map((item, i) => (
          <div key={i} className="flex gap-3 items-center" style={{ marginBottom: i === order.items.length - 1 ? 0 : '12px' }}>
            {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="rounded-lg object-cover flex-shrink-0" style={{ width: '44px', height: '52px' }} loading="lazy" decoding="async" />}
            <div className="flex-1 min-w-0">
              <p className="line-clamp-1" style={{ fontSize: '13px', fontWeight: 500 }}>{item.name}</p>
              <p style={{ fontSize: '12px', color: '#999' }}>Qty {item.quantity}</p>
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>{NAIRA(item.lineTotal)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between" style={{ borderTop: '1px solid #f0f0ec', marginTop: '14px', paddingTop: '12px' }}>
          <span style={{ fontSize: '13px', color: '#666' }}>Delivery</span>
          <span style={{ fontSize: '13px', fontWeight: 500 }}>{NAIRA(order.deliveryFee)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 rounded-xl p-4 mb-8 text-left" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
        <p style={{ fontSize: '13px', color: '#15803D' }}>
          Held in escrow — the vendors are only paid once you confirm your order arrived.
        </p>
      </div>

      <Link to="/" className="rounded-full font-semibold" style={{ padding: '13px 32px', background: '#191917', color: '#fff', fontSize: '15px' }}>Continue shopping</Link>
    </>
  )
}
