import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import { useCart } from '../lib/cart'
import { useAuth } from '../lib/auth'
import { api } from '../lib/api'

/**
 * Checkout — collects delivery + payment details, then creates the order server-side
 * and hands off to Paystack. The buyer comes back to /checkout/callback, where the
 * payment is verified and the money moves into escrow.
 *
 * Prices shown here are a preview; the amount charged is always recomputed from the
 * database by the API. The fees below mirror DELIVERY_FEES in server/src/routes/orders.ts.
 */

const DELIVERY = [
  { id: 'local', label: 'Local dispatch', sub: 'Same city · 1–2 days', fee: 2500 },
  { id: 'gig', label: 'GIG Logistics', sub: 'Nationwide · 2–4 days', fee: 4000 },
  { id: 'dhl', label: 'DHL Express', sub: 'Fastest · nationwide', fee: 6500 },
]
const PAYMENT = [
  { id: 'card', label: 'Debit / Credit Card', sub: 'Paystack · Visa, Mastercard, Verve' },
  { id: 'transfer', label: 'Bank Transfer', sub: 'Paystack · pay from your bank app' },
]
const NAIRA = (n: number) => `₦${n.toLocaleString()}`

export default function Checkout() {
  const { items, subtotal } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [delivery, setDelivery] = useState('gig')
  const [payment, setPayment] = useState('card')
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', address: '', city: '', state: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const fee = DELIVERY.find((d) => d.id === delivery)?.fee ?? 0
  const total = subtotal + fee
  const complete = Object.values(form).every(Boolean)
  const canPlace = complete && items.length > 0 && !submitting

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const place = async () => {
    setSubmitting(true)
    setError('')
    try {
      const { data } = await api.orders.create({
        userId: user?.id,
        items: items.map((l) => ({ productId: l.product.id, quantity: l.qty })),
        deliveryMethod: delivery,
        paymentMethod: payment,
        customer: form,
      })
      // Paystack takes it from here; otherwise the order is already settled.
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
        return
      }
      navigate(`/checkout/callback?reference=${data.reference}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place your order. Please try again.')
      setSubmitting(false)
    }
  }

  // ---- Empty cart ----
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="text-center" style={{ padding: '140px 24px' }}>
          <h1 className="font-bold mb-2" style={{ fontSize: '24px' }}>Your cart is empty</h1>
          <p style={{ color: '#888', marginBottom: '18px' }}>Add some outfits before checking out.</p>
          <Link to="/search" className="rounded-full font-semibold" style={{ padding: '12px 28px', background: '#FFC015', color: '#191917' }}>Browse Ready Made</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <h1 className="font-bold mb-6" style={{ fontSize: '26px' }}>Checkout</h1>

        <div className="flex gap-8 items-start flex-col lg:flex-row">
          {/* Left: form */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-8">
            {/* Contact + delivery address */}
            <section>
              <h2 className="font-bold mb-4" style={{ fontSize: '17px' }}>Delivery details</h2>
              <div className="rg1 grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <Input label="Full name" value={form.fullName} onChange={set('fullName')} autoComplete="name" span2 />
                <Input label="Phone number" value={form.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="0801 234 5678" />
                {/* Paystack requires an email — it's where the payment receipt goes. */}
                <Input label="Email" value={form.email} onChange={set('email')} type="email" inputMode="email" autoComplete="email" />
                <Input label="Delivery address" value={form.address} onChange={set('address')} autoComplete="street-address" span2 />
                <Input label="City" value={form.city} onChange={set('city')} autoComplete="address-level2" />
                <Input label="State" value={form.state} onChange={set('state')} autoComplete="address-level1" />
              </div>
            </section>

            {/* Delivery method */}
            <section>
              <h2 className="font-bold mb-4" style={{ fontSize: '17px' }}>Delivery method</h2>
              <div className="flex flex-col gap-2.5">
                {DELIVERY.map((d) => (
                  <Option key={d.id} active={delivery === d.id} onClick={() => setDelivery(d.id)} title={d.label} sub={d.sub} right={NAIRA(d.fee)} />
                ))}
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="font-bold mb-4" style={{ fontSize: '17px' }}>Payment</h2>
              <div className="flex flex-col gap-2.5">
                {PAYMENT.map((p) => (
                  <Option key={p.id} active={payment === p.id} onClick={() => setPayment(p.id)} title={p.label} sub={p.sub} />
                ))}
              </div>
            </section>
          </div>

          {/* Right: order summary */}
          <aside className="w-full lg:w-[360px] flex-shrink-0 rounded-[18px]" style={{ border: '1px solid #eee', padding: '22px', position: 'sticky', top: '20px' }}>
            <h2 className="font-bold mb-4" style={{ fontSize: '17px' }}>Order summary</h2>
            <div className="flex flex-col gap-3 mb-4" style={{ maxHeight: '260px', overflowY: 'auto' }}>
              {items.map((l) => (
                <div key={l.product.id} className="flex gap-3 items-center">
                  <img src={l.product.images[0]} alt={l.product.name} className="rounded-lg object-cover flex-shrink-0" style={{ width: '48px', height: '56px' }} />
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-1" style={{ fontSize: '13px', fontWeight: 500 }}>{l.product.name}</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>Qty {l.qty}</p>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{NAIRA(l.product.price * l.qty)}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2" style={{ borderTop: '1px solid #f0f0ec', paddingTop: '14px' }}>
              <Row label="Subtotal" value={NAIRA(subtotal)} />
              <Row label="Delivery" value={NAIRA(fee)} />
              <div className="flex items-center justify-between" style={{ paddingTop: '8px' }}>
                <span className="font-bold" style={{ fontSize: '15px' }}>Total</span>
                <span className="font-bold" style={{ fontSize: '20px' }}>{NAIRA(total)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg my-4" style={{ background: 'rgba(34,197,94,0.08)', padding: '10px 12px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <span style={{ fontSize: '12px', color: '#15803D' }}>Held in escrow — released only when you confirm delivery</span>
            </div>

            {error && (
              <div className="rounded-lg mb-3" style={{ background: 'rgba(220,38,38,0.07)', border: '1px solid rgba(220,38,38,0.2)', padding: '10px 12px' }}>
                <p style={{ fontSize: '12px', color: '#B91C1C' }}>{error}</p>
              </div>
            )}

            <button onClick={place} disabled={!canPlace} className="w-full rounded-full font-semibold" style={{ height: '50px', background: canPlace ? '#FFC015' : '#eee', color: canPlace ? '#191917' : '#aaa', fontSize: '16px', cursor: canPlace ? 'pointer' : 'not-allowed' }}>
              {submitting ? 'Taking you to payment…' : `Pay ${NAIRA(total)}`}
            </button>
            {!complete && <p style={{ fontSize: '11px', color: '#bbb', textAlign: 'center', marginTop: '8px' }}>Fill in your delivery details to continue</p>}
          </aside>
        </div>
      </div>
    </div>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  span2?: boolean
}

function Input({ label, span2, ...props }: InputProps) {
  return (
    <label style={{ gridColumn: span2 ? '1 / -1' : undefined, display: 'block' }}>
      <span style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#666', marginBottom: '5px' }}>{label}</span>
      <input
        {...props}
        // 16px keeps iOS Safari from zooming the page on focus.
        style={{ width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e8e8e4', outline: 'none', fontSize: '16px' }}
      />
    </label>
  )
}

function Option({ active, onClick, title, sub, right }: { active: boolean; onClick: () => void; title: string; sub: string; right?: string }) {
  return (
    <div onClick={onClick} className="flex items-center gap-3 rounded-[14px] cursor-pointer" style={{ padding: '14px 16px', border: `2px solid ${active ? '#FFC015' : '#e8e8e4'}`, background: active ? 'rgba(255,192,21,0.05)' : '#fff' }}>
      <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: '18px', height: '18px', border: `2px solid ${active ? '#FFC015' : '#ccc'}` }}>
        {active && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#191917' }} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold" style={{ fontSize: '14px' }}>{title}</p>
        <p style={{ fontSize: '12px', color: '#888' }}>{sub}</p>
      </div>
      {right && <span className="font-semibold" style={{ fontSize: '14px' }}>{right}</span>}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span style={{ fontSize: '14px', color: '#666' }}>{label}</span>
      <span style={{ fontSize: '14px', fontWeight: 500 }}>{value}</span>
    </div>
  )
}
