import { useState, useMemo } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { api } from '../lib/api'
import { useApi } from '../hooks/useApi'
import { ErrorState } from '../components/ui/DataStates'
import { Package } from '../types'

/**
 * Custom-order flow — the emotional core of the buyer journey (and the vendor demo).
 * Multi-step: Style → Fabric → Measurements → Package → Review.
 *
 * Runs in demo mode: the final "Place Order" doesn't hit a real payment provider
 * yet. Escrow/Paystack checkout is the next roadmap step (see PRODUCT_ROADMAP.md).
 */

type FabricMode = 'tailor' | 'self'
type MeasureMode = 'self' | 'agent'

const STYLE_PRESETS = ['Agbada', 'Senator', 'Kaftan', 'Aso-ebi', 'Bridal Gown', 'Ankara Dress', 'Two-piece', 'Corporate Suit', 'Traditional Wrapper']
const FABRIC_PRESETS = ['Ankara', 'Aso-oke', 'Lace', 'Adire', 'Guinea Brocade', 'Senator Material', 'Cashmere', 'George', 'Velvet']
const OCCASIONS = ['Wedding', 'Owambe / Party', 'Corporate', 'Traditional', 'Anniversary', 'Casual', 'Burial']

// Self-measure wizard fields, each with a plain-language hint.
const MEASUREMENTS: { key: string; label: string; hint: string }[] = [
  { key: 'neck', label: 'Neck', hint: 'Around the base of the neck' },
  { key: 'shoulder', label: 'Shoulder', hint: 'Seam to seam across the back' },
  { key: 'chest', label: 'Chest / Bust', hint: 'Fullest part, under the arms' },
  { key: 'waist', label: 'Waist', hint: 'Natural waistline' },
  { key: 'hip', label: 'Hip', hint: 'Fullest part of the hips' },
  { key: 'sleeve', label: 'Sleeve length', hint: 'Shoulder to wrist' },
  { key: 'topLength', label: 'Top / Gown length', hint: 'Shoulder down to desired hem' },
  { key: 'trouserLength', label: 'Trouser length', hint: 'Waist to ankle' },
  { key: 'thigh', label: 'Thigh', hint: 'Fullest part of the thigh' },
  { key: 'wrist', label: 'Wrist / Cuff', hint: 'Around the wrist' },
]

const STEPS = ['Style', 'Fabric', 'Measurements', 'Package', 'Review'] as const

interface PrefillState {
  style?: string
  fabric?: string
  deliveryDate?: string
  packageId?: string
  startStep?: number
}

export default function OrderFlow() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const prefill = (location.state || {}) as PrefillState

  const { data: tailor, loading, error, refetch } = useApi(() => api.tailors.get(id!), [id])

  const [step, setStep] = useState(prefill.startStep ?? 0)
  const [placed, setPlaced] = useState(false)

  // Form state
  const [style, setStyle] = useState(prefill.style || '')
  const [occasion, setOccasion] = useState('')
  const [styleNotes, setStyleNotes] = useState('')
  const [fabricMode, setFabricMode] = useState<FabricMode>('tailor')
  const [fabric, setFabric] = useState(prefill.fabric || '')
  const [color, setColor] = useState('')
  const [measureMode, setMeasureMode] = useState<MeasureMode>('self')
  const [measurements, setMeasurements] = useState<Record<string, string>>({})
  const [unit, setUnit] = useState<'in' | 'cm'>('in')
  const [saveProfile, setSaveProfile] = useState(true)
  const [agentAddress, setAgentAddress] = useState('')
  const [agentDate, setAgentDate] = useState('')
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(prefill.packageId || null)
  const [deliveryDate, setDeliveryDate] = useState(prefill.deliveryDate || '')

  const activePackage: Package | undefined = useMemo(() => {
    if (!tailor) return undefined
    return tailor.packages.find((p) => p.id === selectedPackageId) || tailor.packages[0]
  }, [tailor, selectedPackageId])

  // ---- states ----
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ padding: '120px var(--m)' }}>
          <div className="ronsho-shimmer rounded-2xl" style={{ height: '24px', width: '320px' }} />
        </div>
      </div>
    )
  }
  if (error || !tailor) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ paddingTop: '120px' }}>
          {error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : (
            <div className="text-center" style={{ padding: '64px 16px' }}>
              <h1 className="text-2xl font-bold mb-2">Tailor not found</h1>
              <Link to="/tailors" style={{ color: '#FF698D' }}>← Back to Tailors</Link>
            </div>
          )}
        </div>
        <Footer />
      </div>
    )
  }

  const measuredCount = Object.values(measurements).filter((v) => v.trim()).length

  // ---- step validation (light — this is a demo) ----
  const canContinue = (() => {
    switch (step) {
      case 0: return style.trim().length > 0
      case 1: return fabricMode === 'tailor' || fabric.trim().length > 0
      case 2: return measureMode === 'self' ? measuredCount >= 4 : agentAddress.trim().length > 0 && agentDate.length > 0
      case 3: return !!activePackage && deliveryDate.length > 0
      default: return true
    }
  })()

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const back = () => (step === 0 ? navigate(`/tailors/${id}`) : setStep((s) => s - 1))

  // ---- confirmation screen ----
  if (placed) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ maxWidth: '620px', margin: '0 auto', padding: '120px 24px 80px', textAlign: 'center' }}>
          <div
            className="mx-auto mb-6 flex items-center justify-center rounded-full"
            style={{ width: '76px', height: '76px', background: 'rgba(34,197,94,0.12)' }}
          >
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <h1 className="font-bold mb-3" style={{ fontSize: '28px' }}>Order request sent to {tailor.name}!</h1>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.6, marginBottom: '24px' }}>
            {tailor.name} will confirm your {style || 'custom outfit'} shortly. Your payment of{' '}
            <strong>₦{(activePackage?.price || 0).toLocaleString()}</strong> is held safely in Ronsho escrow —
            it's only released once you receive and confirm your order.
          </p>
          <div
            className="flex items-center gap-2.5 rounded-xl p-4 mb-8 text-left"
            style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0">
              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <p style={{ fontSize: '13px', color: '#15803D' }}>
              <strong>Demo mode:</strong> no real payment was taken. Paystack escrow checkout is the next feature we're wiring up.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Link to="/tailors" className="rounded-full font-semibold" style={{ padding: '12px 28px', background: '#191917', color: '#fff', fontSize: '15px' }}>
              Browse more tailors
            </Link>
            <Link to={`/tailors/${id}`} className="rounded-full font-medium" style={{ padding: '12px 28px', border: '1.5px solid #e8e8e4', fontSize: '15px' }}>
              Back to {tailor.name}
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '110px 24px 80px' }}>
        {/* Header */}
        <p style={{ fontSize: '13px', color: '#888', marginBottom: '6px' }}>
          <Link to={`/tailors/${id}`} style={{ color: '#FF698D' }}>← {tailor.name}</Link>
        </p>
        <h1 className="font-bold mb-6" style={{ fontSize: '26px' }}>Custom order</h1>

        {/* Stepper */}
        <div className="flex items-center mb-10">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center" style={{ flex: i < STEPS.length - 1 ? 1 : 'none' }}>
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center justify-center rounded-full font-semibold flex-shrink-0"
                  style={{
                    width: '30px', height: '30px', fontSize: '13px',
                    background: i < step ? '#22C55E' : i === step ? '#191917' : '#f0f0ec',
                    color: i <= step ? '#fff' : '#aaa',
                  }}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="hidden md:inline" style={{ fontSize: '13px', fontWeight: i === step ? 600 : 400, color: i === step ? '#191917' : '#999' }}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: '2px', background: i < step ? '#22C55E' : '#f0f0ec', margin: '0 12px' }} />
              )}
            </div>
          ))}
        </div>

        {/* ---- Step content ---- */}
        <div style={{ minHeight: '320px' }}>
          {/* Step 0: Style */}
          {step === 0 && (
            <div>
              <h2 className="font-bold mb-1" style={{ fontSize: '20px' }}>What would you like made?</h2>
              <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>Pick a style or describe your own.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {Array.from(new Set([...(tailor.specialties || []), ...STYLE_PRESETS])).map((s) => (
                  <Chip key={s} active={style === s} onClick={() => setStyle(s)}>{s}</Chip>
                ))}
              </div>
              <Field label="Style / outfit">
                <input value={style} onChange={(e) => setStyle(e.target.value)} placeholder="e.g. Agbada with hand embroidery" style={inputStyle} />
              </Field>
              <Field label="Occasion">
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((o) => <Chip key={o} active={occasion === o} onClick={() => setOccasion(o)}>{o}</Chip>)}
                </div>
              </Field>
              <Field label="Design notes (optional)">
                <textarea value={styleNotes} onChange={(e) => setStyleNotes(e.target.value)} rows={3} placeholder="Colours, embroidery, references, anything specific…" style={{ ...inputStyle, resize: 'none' }} />
              </Field>
            </div>
          )}

          {/* Step 1: Fabric */}
          {step === 1 && (
            <div>
              <h2 className="font-bold mb-1" style={{ fontSize: '20px' }}>Fabric</h2>
              <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>Who provides the fabric for this outfit?</p>
              <div className="rg1 grid gap-3 mb-6" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <SelectCard active={fabricMode === 'tailor'} onClick={() => setFabricMode('tailor')} title={`${tailor.name} sources it`} sub="Tailor supplies the fabric to your spec" />
                <SelectCard active={fabricMode === 'self'} onClick={() => setFabricMode('self')} title="I'll provide the fabric" sub="You send or drop off your own material" />
              </div>
              <Field label="Preferred fabric">
                <div className="flex flex-wrap gap-2 mb-3">
                  {FABRIC_PRESETS.map((f) => <Chip key={f} active={fabric === f} onClick={() => setFabric(f)}>{f}</Chip>)}
                </div>
                <input value={fabric} onChange={(e) => setFabric(e.target.value)} placeholder="e.g. Royal blue Aso-oke" style={inputStyle} />
              </Field>
              <Field label="Preferred colour(s)">
                <input value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Wine & gold" style={inputStyle} />
              </Field>
            </div>
          )}

          {/* Step 2: Measurements */}
          {step === 2 && (
            <div>
              <h2 className="font-bold mb-1" style={{ fontSize: '20px' }}>Measurements</h2>
              <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>How would you like to provide your measurements?</p>
              <div className="rg1 grid gap-3 mb-6" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <SelectCard active={measureMode === 'self'} onClick={() => setMeasureMode('self')} title="I'll measure myself" sub="Guided step-by-step — takes ~5 minutes" />
                <SelectCard active={measureMode === 'agent'} onClick={() => setMeasureMode('agent')} title="Send a measurement agent" sub="A Ronsho agent visits and measures you" />
              </div>

              {measureMode === 'self' ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span style={{ fontSize: '13px', color: '#888' }}>{measuredCount} of {MEASUREMENTS.length} filled · at least 4 to continue</span>
                    <div className="flex rounded-full overflow-hidden" style={{ border: '1.5px solid #e8e8e4' }}>
                      {(['in', 'cm'] as const).map((u) => (
                        <button key={u} onClick={() => setUnit(u)} style={{ padding: '5px 14px', fontSize: '12px', fontWeight: 600, background: unit === u ? '#191917' : '#fff', color: unit === u ? '#fff' : '#888' }}>{u}</button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                    {MEASUREMENTS.map((m) => (
                      <div key={m.key}>
                        <label style={{ fontSize: '13px', fontWeight: 500, display: 'block', marginBottom: '4px' }}>{m.label}</label>
                        <div className="flex items-center" style={{ border: '1.5px solid #e8e8e4', borderRadius: '12px', overflow: 'hidden' }}>
                          <input
                            type="number" inputMode="decimal" value={measurements[m.key] || ''}
                            onChange={(e) => setMeasurements((prev) => ({ ...prev, [m.key]: e.target.value }))}
                            placeholder="0"
                            style={{ flex: 1, padding: '11px 14px', outline: 'none', fontSize: '14px', border: 'none', minWidth: 0 }}
                          />
                          <span style={{ padding: '0 12px', fontSize: '12px', color: '#aaa' }}>{unit}</span>
                        </div>
                        <span style={{ fontSize: '11px', color: '#bbb' }}>{m.hint}</span>
                      </div>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 mt-5" style={{ fontSize: '13px', color: '#555', cursor: 'pointer' }}>
                    <input type="checkbox" checked={saveProfile} onChange={(e) => setSaveProfile(e.target.checked)} />
                    Save these measurements to my profile for next time
                  </label>
                </div>
              ) : (
                <div>
                  <div className="flex items-start gap-2.5 rounded-xl p-4 mb-5" style={{ background: '#FFF8E6', border: '1px solid rgba(255,192,21,0.4)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    <p style={{ fontSize: '13px', color: '#7a5b00', lineHeight: 1.5 }}>
                      A trained Ronsho measurement agent will visit your address, take professional measurements, and add them to your order — so the fit is perfect even if you're ordering from abroad.
                    </p>
                  </div>
                  <Field label="Address for the visit">
                    <textarea value={agentAddress} onChange={(e) => setAgentAddress(e.target.value)} rows={2} placeholder="Street, area, city, state" style={{ ...inputStyle, resize: 'none' }} />
                  </Field>
                  <Field label="Preferred date">
                    <input type="date" value={agentDate} min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} onChange={(e) => setAgentDate(e.target.value)} style={inputStyle} />
                  </Field>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Package */}
          {step === 3 && (
            <div>
              <h2 className="font-bold mb-1" style={{ fontSize: '20px' }}>Choose a package</h2>
              <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>From {tailor.name}'s offerings.</p>
              <div className="rg1 grid gap-4 mb-6" style={{ gridTemplateColumns: `repeat(${Math.min(tailor.packages.length, 3)}, 1fr)` }}>
                {tailor.packages.map((pkg) => {
                  const on = activePackage?.id === pkg.id
                  return (
                    <div key={pkg.id} onClick={() => setSelectedPackageId(pkg.id)} className="rounded-[18px] p-5 cursor-pointer transition-all"
                      style={{ border: `2px solid ${on ? '#FFC015' : '#e8e8e4'}`, background: on ? 'rgba(255,192,21,0.05)' : '#fff' }}>
                      <div className="font-semibold mb-1" style={{ fontSize: '14px' }}>{pkg.name}</div>
                      <div className="font-bold mb-1" style={{ fontSize: '24px' }}>₦{pkg.price.toLocaleString()}</div>
                      <div style={{ fontSize: '12px', color: '#888', marginBottom: '12px' }}>{pkg.deliveryDays} days delivery</div>
                      <ul className="flex flex-col gap-1.5">
                        {pkg.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2" style={{ fontSize: '12px', color: '#555' }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>{f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
              <Field label="Needed by (delivery date)">
                <input type="date" value={deliveryDate}
                  min={new Date(Date.now() + 86400000 * (activePackage?.deliveryDays || 7)).toISOString().split('T')[0]}
                  onChange={(e) => setDeliveryDate(e.target.value)} style={inputStyle} />
              </Field>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && activePackage && (
            <div>
              <h2 className="font-bold mb-5" style={{ fontSize: '20px' }}>Review your order</h2>
              <div className="rounded-[16px] overflow-hidden mb-5" style={{ border: '1px solid #e8e8e4' }}>
                <Row label="Tailor" value={tailor.name} />
                <Row label="Style" value={style || '—'} />
                {occasion && <Row label="Occasion" value={occasion} />}
                <Row label="Fabric" value={`${fabric || 'To be discussed'}${fabricMode === 'self' ? ' (you provide)' : ''}`} />
                {color && <Row label="Colour" value={color} />}
                <Row label="Measurements" value={measureMode === 'self' ? `${measuredCount} provided (${unit})` : `Agent visit — ${agentDate || 'date TBC'}`} />
                <Row label="Package" value={`${activePackage.name} · ${activePackage.deliveryDays} days`} />
                <Row label="Delivery by" value={deliveryDate || '—'} />
                <Row label="Total" value={`₦${activePackage.price.toLocaleString()}`} bold />
              </div>

              <div className="flex items-start gap-2.5 rounded-xl p-4 mb-6" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p style={{ fontSize: '13px', color: '#15803D', lineHeight: 1.5 }}>
                  <strong>Payment protected by Ronsho escrow.</strong> Your ₦{activePackage.price.toLocaleString()} is held securely and only released to {tailor.name} after you confirm delivery.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ---- Nav buttons ---- */}
        <div className="flex items-center justify-between mt-8 pt-6" style={{ borderTop: '1px solid #e8e8e4' }}>
          <button onClick={back} className="rounded-full font-medium" style={{ padding: '12px 24px', border: '1.5px solid #e8e8e4', fontSize: '14px' }}>
            {step === 0 ? 'Cancel' : 'Back'}
          </button>
          {step < STEPS.length - 1 ? (
            <button onClick={next} disabled={!canContinue} className="rounded-full font-semibold"
              style={{ padding: '12px 32px', background: canContinue ? '#191917' : '#e8e8e4', color: canContinue ? '#fff' : '#aaa', fontSize: '15px', cursor: canContinue ? 'pointer' : 'not-allowed' }}>
              Continue
            </button>
          ) : (
            <button onClick={() => setPlaced(true)} className="rounded-full font-semibold"
              style={{ padding: '14px 36px', background: '#FFC015', color: '#191917', fontSize: '16px' }}>
              Place Order &amp; Pay to Escrow — ₦{(activePackage?.price || 0).toLocaleString()}
            </button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

// ---- small presentational helpers ----
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e8e8e4', outline: 'none', fontSize: '14px',
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <label style={{ fontSize: '13px', fontWeight: 500, display: 'block', marginBottom: '6px' }}>{label}</label>
      {children}
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className="rounded-full font-medium transition-all"
      style={{ padding: '8px 16px', fontSize: '13px', border: `1.5px solid ${active ? '#191917' : '#e8e8e4'}`, background: active ? '#191917' : '#fff', color: active ? '#fff' : '#555' }}>
      {children}
    </button>
  )
}

function SelectCard({ active, onClick, title, sub }: { active: boolean; onClick: () => void; title: string; sub: string }) {
  return (
    <div onClick={onClick} className="rounded-[16px] p-4 cursor-pointer transition-all"
      style={{ border: `2px solid ${active ? '#FFC015' : '#e8e8e4'}`, background: active ? 'rgba(255,192,21,0.05)' : '#fff' }}>
      <div className="flex items-center justify-between mb-1">
        <span className="font-semibold" style={{ fontSize: '14px' }}>{title}</span>
        <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: '18px', height: '18px', border: `2px solid ${active ? '#FFC015' : '#ccc'}`, background: active ? '#FFC015' : '#fff' }}>
          {active && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#191917' }} />}
        </div>
      </div>
      <span style={{ fontSize: '12px', color: '#888', lineHeight: 1.4 }}>{sub}</span>
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between" style={{ padding: '13px 18px', borderBottom: '1px solid #f2f2ee' }}>
      <span style={{ fontSize: '13px', color: '#888' }}>{label}</span>
      <span style={{ fontSize: bold ? '16px' : '14px', fontWeight: bold ? 700 : 500, color: '#191917' }}>{value}</span>
    </div>
  )
}
