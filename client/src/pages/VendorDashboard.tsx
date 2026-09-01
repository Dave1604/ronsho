import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import { api } from '../lib/api'
import { useApi } from '../hooks/useApi'
import { ErrorState } from '../components/ui/DataStates'

/**
 * Vendor Dashboard — the "closer" in the vendor pitch. Shows a tailor exactly
 * what they care about: orders coming in, money held safely in escrow, and
 * earnings. Runs on demo order data (no real bookings/auth yet); the vendor
 * identity is pulled live from the API so the header is real.
 *
 * Ties to strategy (PRODUCT_ROADMAP.md §6): shows the Founding-Vendor 0%
 * commission perk — a concrete reason for a tailor to join now.
 */

const NAIRA = (n: number) => `₦${n.toLocaleString()}`

type OrderStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed'

interface DemoOrder {
  id: string
  customer: string
  style: string
  pkg: 'Basic' | 'Premium' | 'Luxury'
  amount: number
  status: OrderStatus
  due: string
}

// Representative order book for the demo.
const ORDERS: DemoOrder[] = [
  { id: 'RS-2043', customer: 'Chidinma Okeke', style: 'Aso-ebi Bridal Set', pkg: 'Luxury', amount: 150000, status: 'in_progress', due: '2026-08-05' },
  { id: 'RS-2041', customer: 'Yusuf Ibrahim', style: 'Wedding Agbada (3-pc)', pkg: 'Luxury', amount: 150000, status: 'in_progress', due: '2026-08-09' },
  { id: 'RS-2039', customer: 'Emeka Nwosu', style: 'Embroidered Agbada', pkg: 'Premium', amount: 65000, status: 'confirmed', due: '2026-08-12' },
  { id: 'RS-2038', customer: 'Blessing John', style: 'Corporate Two-piece', pkg: 'Premium', amount: 70000, status: 'confirmed', due: '2026-08-14' },
  { id: 'RS-2035', customer: 'Fatima Bello', style: 'Kaftan', pkg: 'Basic', amount: 25000, status: 'pending', due: '2026-08-18' },
  { id: 'RS-2031', customer: 'Tunde Adeyemi', style: 'Senator Suit', pkg: 'Premium', amount: 65000, status: 'completed', due: '2026-07-15' },
  { id: 'RS-2028', customer: 'Amara Okafor', style: 'Aso-oke Gele & Wrapper', pkg: 'Premium', amount: 58000, status: 'completed', due: '2026-07-10' },
  { id: 'RS-2024', customer: 'Ngozi Eze', style: 'Ankara Gown', pkg: 'Basic', amount: 32000, status: 'completed', due: '2026-07-04' },
]

const STATUS_META: Record<OrderStatus, { label: string; color: string; bg: string; escrow: string }> = {
  pending:     { label: 'Awaiting payment', color: '#B45309', bg: 'rgba(245,158,11,0.12)', escrow: 'Not funded yet' },
  confirmed:   { label: 'Confirmed',         color: '#1D4ED8', bg: 'rgba(37,99,235,0.12)',  escrow: 'In escrow' },
  in_progress: { label: 'In progress',       color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', escrow: 'In escrow' },
  completed:   { label: 'Delivered',         color: '#15803D', bg: 'rgba(34,197,94,0.12)',  escrow: 'Released' },
}

// Founding-vendor perk for the demo (see commission model in the roadmap).
const COMMISSION_RATE = 0 // 0% — Founding Vendor. Standard rate is 15%.

export default function VendorDashboard() {
  // "Current vendor" = first tailor from the API (demo stand-in for the logged-in vendor).
  const { data: tailors, loading, error, refetch } = useApi(() => api.tailors.list({ pageSize: 1 }), [])
  const vendor = tailors?.[0]

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: '#f7f7f4' }}>
        <Navbar />
        <div style={{ padding: '120px var(--m)' }}>
          <div className="ronsho-shimmer rounded-2xl" style={{ height: '28px', width: '280px', marginBottom: '20px' }} />
          <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[0, 1, 2, 3].map((i) => <div key={i} className="ronsho-shimmer rounded-2xl" style={{ height: '110px' }} />)}
          </div>
        </div>
      </div>
    )
  }
  if (error || !vendor) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ paddingTop: '120px' }}><ErrorState message={error || 'No vendor found'} onRetry={refetch} /></div>
      </div>
    )
  }

  // ---- derived numbers ----
  const held = ORDERS.filter((o) => o.status === 'confirmed' || o.status === 'in_progress').reduce((s, o) => s + o.amount, 0)
  const delivered = ORDERS.filter((o) => o.status === 'completed')
  const grossEarned = delivered.reduce((s, o) => s + o.amount, 0)
  const fee = Math.round(grossEarned * COMMISSION_RATE)
  const netEarned = grossEarned - fee
  const activeCount = ORDERS.filter((o) => o.status === 'confirmed' || o.status === 'in_progress').length
  const pendingCount = ORDERS.filter((o) => o.status === 'pending').length

  const kpis = [
    { label: 'Available to withdraw', value: NAIRA(netEarned), sub: `${delivered.length} orders delivered`, accent: '#16A34A' },
    { label: 'Held in escrow', value: NAIRA(held), sub: `${activeCount} orders in progress`, accent: '#7C3AED' },
    { label: 'Active orders', value: String(activeCount), sub: `${pendingCount} awaiting payment`, accent: '#191917' },
    { label: 'Avg rating', value: `${vendor.rating.toFixed(1)} ★`, sub: `${vendor.reviewCount} reviews`, accent: '#FFC015' },
  ]

  return (
    <div className="min-h-screen" style={{ background: '#f7f7f4' }}>
      <Navbar />

      <div style={{ paddingTop: '100px', paddingLeft: 'var(--m)', paddingRight: 'var(--m)', paddingBottom: '64px' }}>

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4" style={{ marginBottom: '28px' }}>
          <div className="flex items-center gap-4">
            <img
              src={vendor.logoUrl || 'https://images.pexels.com/photos/27898171/pexels-photo-27898171.jpeg?auto=compress&cs=tinysrgb&w=120'}
              alt={vendor.name}
              className="rounded-2xl object-cover"
              style={{ width: '64px', height: '64px' }}
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold" style={{ fontSize: '24px' }}>{vendor.name}</h1>
                {vendor.verified && (
                  <span className="px-2.5 py-1 rounded-full font-semibold" style={{ background: 'rgba(34,197,94,0.14)', color: '#16A34A', fontSize: '11px' }}>Verified</span>
                )}
                <span className="px-2.5 py-1 rounded-full font-semibold" style={{ background: 'rgba(255,192,21,0.18)', color: '#8a6400', fontSize: '11px' }}>Founding Vendor · 0% fee</span>
              </div>
              <p style={{ fontSize: '13px', color: '#888', marginTop: '2px' }}>Vendor dashboard · {vendor.location}</p>
            </div>
          </div>
          <Link to={`/tailors/${vendor.id}`} className="rounded-full font-medium" style={{ padding: '10px 20px', border: '1.5px solid #ddd', background: '#fff', fontSize: '14px' }}>
            View public storefront →
          </Link>
        </div>

        {/* KPI cards */}
        <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '24px' }}>
          {kpis.map((k) => (
            <div key={k.label} className="rounded-[18px] p-5" style={{ background: '#fff', border: '1px solid #ececE6' }}>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '10px' }}>{k.label}</div>
              <div className="font-bold" style={{ fontSize: '26px', color: k.accent, lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontSize: '12px', color: '#aaa', marginTop: '8px' }}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-5 items-start flex-col lg:flex-row">
          {/* Orders */}
          <div className="flex-1 min-w-0 w-full rounded-[18px]" style={{ background: '#fff', border: '1px solid #ececE6' }}>
            <div className="flex items-center justify-between" style={{ padding: '18px 22px', borderBottom: '1px solid #f0f0ec' }}>
              <h2 className="font-bold" style={{ fontSize: '17px' }}>Orders</h2>
              <span style={{ fontSize: '13px', color: '#888' }}>{ORDERS.length} total</span>
            </div>

            {/* header row */}
            <div className="hidden md:grid" style={{ gridTemplateColumns: '1.4fr 1.6fr 1fr 1.1fr 1fr', padding: '12px 22px', fontSize: '11px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f5f5f1' }}>
              <span>Customer</span><span>Style</span><span>Amount</span><span>Status</span><span>Escrow</span>
            </div>

            {ORDERS.map((o) => {
              const meta = STATUS_META[o.status]
              return (
                <div key={o.id} className="order-row grid items-center" style={{ gridTemplateColumns: '1.4fr 1.6fr 1fr 1.1fr 1fr', padding: '14px 22px', borderBottom: '1px solid #f5f5f1', fontSize: '14px' }}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="rounded-full flex items-center justify-center flex-shrink-0 font-semibold" style={{ width: '32px', height: '32px', background: '#f0f0ec', fontSize: '12px', color: '#555' }}>
                      {o.customer.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium truncate" style={{ fontSize: '13px' }}>{o.customer}</div>
                      <div style={{ fontSize: '11px', color: '#aaa' }}>{o.id}</div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate" style={{ fontSize: '13px' }}>{o.style}</div>
                    <div style={{ fontSize: '11px', color: '#aaa' }}>{o.pkg} · due {new Date(o.due).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</div>
                  </div>
                  <div className="font-semibold" style={{ fontSize: '14px' }}>{NAIRA(o.amount)}</div>
                  <div>
                    <span className="rounded-full font-semibold" style={{ padding: '4px 10px', fontSize: '11px', color: meta.color, background: meta.bg }}>{meta.label}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: o.status === 'completed' ? '#16A34A' : o.status === 'pending' ? '#B45309' : '#7C3AED', fontWeight: 500 }}>{meta.escrow}</div>
                </div>
              )
            })}
          </div>

          {/* Side panel: earnings + escrow explainer */}
          <div className="flex-shrink-0 w-full lg:w-[320px] flex flex-col gap-5">
            <div className="rounded-[18px] p-6" style={{ background: '#191917', color: '#fff' }}>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>Available balance</div>
              <div className="font-bold" style={{ fontSize: '32px', marginBottom: '4px' }}>{NAIRA(netEarned)}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '20px' }}>
                Ronsho fee: {COMMISSION_RATE === 0 ? '₦0 (Founding Vendor 0%)' : NAIRA(fee)}
              </div>
              <button className="w-full rounded-full font-semibold" style={{ height: '46px', background: '#FFC015', color: '#191917', fontSize: '15px' }}>
                Withdraw to bank
              </button>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: '10px' }}>Paid via Paystack · usually within 24h</p>
            </div>

            <div className="rounded-[18px] p-5" style={{ background: '#fff', border: '1px solid #ececE6' }}>
              <div className="flex items-center gap-2 mb-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                <h3 className="font-bold" style={{ fontSize: '14px' }}>How escrow protects you</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>
                When a customer orders, their payment is held by Ronsho — so you know the money is real before you start cutting fabric. It's released to your balance as soon as they confirm delivery.
              </p>
              <div className="flex items-center justify-between" style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #f0f0ec' }}>
                <span style={{ fontSize: '13px', color: '#888' }}>Currently in escrow</span>
                <span className="font-bold" style={{ fontSize: '15px', color: '#7C3AED' }}>{NAIRA(held)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
