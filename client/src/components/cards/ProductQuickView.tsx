import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Product } from '../../types'
import { useCart } from '../../lib/cart'

/**
 * Quick-view modal — opens when a product card is clicked so buyers can inspect
 * an outfit without leaving the page (industry-standard for fashion commerce).
 */
export default function ProductQuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const [active, setActive] = useState(0)
  const { add } = useCart()

  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const images = product.images.length ? product.images : ['']

  // Portal to body so the fixed overlay escapes any transformed ancestor
  // (product cards use transform for hover/scroll animations).
  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: 'rgba(15,15,14,0.6)', backdropFilter: 'blur(4px)', padding: '24px', animation: 'qv-fade 0.2s ease' }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[24px] overflow-hidden flex flex-col md:flex-row w-full relative"
        style={{ maxWidth: '860px', maxHeight: '88dvh', boxShadow: '0 24px 80px rgba(0,0,0,0.35)', animation: 'qv-pop 0.24s cubic-bezier(0.2,0.9,0.3,1.2)' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full"
          style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.9)', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="2.2"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        {/* Image side */}
        {/* Fixed media height on mobile so the details below stay reachable. */}
        <div className="md:w-1/2 flex-shrink-0 flex flex-col" style={{ background: '#f4f4f0', height: 'var(--qv-media)' }}>
          <div className="relative flex-1" style={{ minHeight: 'var(--qv-media-min)' }}>
            <img src={images[active]} alt={product.name} className="w-full h-full object-cover" style={{ maxHeight: '520px' }} />
            {product.tags[0] && (
              <span
                className="absolute top-4 left-4 px-3 py-1 rounded-full font-semibold"
                style={{
                  fontSize: '11px',
                  background: product.tags[0] === 'Sale' ? '#e53935' : product.tags[0] === 'New' ? '#FFC015' : product.tags[0] === 'Top Rated' ? '#9C55F9' : '#191917',
                  color: product.tags[0] === 'New' ? '#191917' : '#fff',
                }}
              >
                {product.tags[0]}
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 p-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="rounded-lg overflow-hidden flex-shrink-0"
                  style={{ width: '52px', height: '52px', border: i === active ? '2px solid #191917' : '2px solid transparent' }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detail side */}
        <div className="md:w-1/2 flex flex-col p-6 overflow-y-auto">
          <div className="flex items-center gap-2 mb-3">
            {product.vendorLogo && <img src={product.vendorLogo} alt={product.vendorName} className="w-7 h-7 rounded-full object-cover" />}
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#666' }}>{product.vendorName}</span>
            <span className="flex items-center gap-1 ml-auto" style={{ fontSize: '13px', color: '#888' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFC015"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              {product.rating} <span style={{ color: '#bbb' }}>({product.reviewCount})</span>
            </span>
          </div>

          <h2 className="font-bold mb-2" style={{ fontSize: '24px', lineHeight: 1.2 }}>{product.name}</h2>

          <div className="flex items-baseline gap-2 mb-4">
            <span style={{ fontSize: '26px', fontWeight: 700 }}>₦{product.price.toLocaleString()}</span>
            {product.originalPrice && <span style={{ fontSize: '15px', color: '#e53935', textDecoration: 'line-through' }}>₦{product.originalPrice.toLocaleString()}</span>}
            {discount > 0 && <span className="px-2 py-0.5 rounded-full font-semibold" style={{ fontSize: '12px', background: 'rgba(229,57,53,0.1)', color: '#e53935' }}>-{discount}%</span>}
          </div>

          <div className="flex flex-col gap-3 mb-5">
            {(product.style || product.fabric) && (
              <Meta label="Style" value={[product.style, product.fabric].filter(Boolean).join(' · ')} />
            )}
            <Meta label="Delivery" value={product.deliveryDays} />
            {product.colors.length > 0 && (
              <div className="flex items-center gap-3">
                <span style={{ fontSize: '13px', color: '#888', width: '70px' }}>Colours</span>
                <div className="flex gap-1.5">
                  {product.colors.map((c, i) => <span key={i} className="rounded-full" style={{ width: '20px', height: '20px', background: c, border: '1px solid #e0e0da' }} />)}
                </div>
              </div>
            )}
          </div>

          {/* Escrow reassurance */}
          <div className="flex items-center gap-2 rounded-xl p-3 mb-5" style={{ background: 'rgba(34,197,94,0.08)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            <span style={{ fontSize: '12px', color: '#15803D' }}>Payment protected — held in escrow until you confirm delivery.</span>
          </div>

          {/* Sticky so the primary action stays reachable without scrolling the sheet. */}
          <div className="mt-auto flex gap-3 sticky bottom-0 bg-white" style={{ paddingTop: '10px' }}>
            <button onClick={() => { add(product); onClose() }} className="flex-1 rounded-full font-semibold" style={{ height: '48px', background: '#FFC015', color: '#191917', fontSize: '15px' }}>Add to Cart</button>
            <button className="rounded-full font-medium" style={{ height: '48px', padding: '0 20px', border: '1.5px solid #e8e8e4', fontSize: '15px' }}>Save</button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span style={{ fontSize: '13px', color: '#888', width: '70px' }}>{label}</span>
      <span style={{ fontSize: '13px', color: '#191917', fontWeight: 500 }}>{value}</span>
    </div>
  )
}
