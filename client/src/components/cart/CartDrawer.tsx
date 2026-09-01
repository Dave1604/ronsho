import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../lib/cart'

export default function CartDrawer() {
  const { items, subtotal, count, isOpen, close, remove, setQty } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[300] flex justify-end" style={{ animation: 'qv-fade 0.2s ease' }}>
      <div onClick={close} className="absolute inset-0" style={{ background: 'rgba(15,15,14,0.5)' }} />
      <aside
        className="relative bg-white h-full flex flex-col"
        style={{ width: '400px', maxWidth: '92vw', boxShadow: '-8px 0 40px rgba(0,0,0,0.2)', animation: 'cart-slide 0.28s cubic-bezier(0.2,0.8,0.2,1)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between" style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
          <h2 className="font-bold" style={{ fontSize: '18px' }}>Your Cart{count > 0 && <span style={{ color: '#888', fontWeight: 500 }}> · {count}</span>}</h2>
          <button onClick={close} aria-label="Close" className="flex items-center justify-center rounded-full" style={{ width: '34px', height: '34px', background: '#f4f4f0' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="2.2"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center" style={{ padding: '24px' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.7" style={{ marginBottom: '14px' }}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>Your cart is empty</p>
            <p style={{ fontSize: '13px', color: '#999' }}>Add outfits to get started.</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto" style={{ padding: '12px 20px' }}>
            {items.map((l) => (
              <div key={l.product.id} className="flex gap-3" style={{ padding: '14px 0', borderBottom: '1px solid #f2f2ee' }}>
                <img src={l.product.images[0]} alt={l.product.name} className="rounded-xl object-cover flex-shrink-0" style={{ width: '68px', height: '80px' }} />
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium line-clamp-2" style={{ fontSize: '14px' }}>{l.product.name}</p>
                    <button onClick={() => remove(l.product.id)} aria-label="Remove" style={{ color: '#bbb', flexShrink: 0 }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <p style={{ fontSize: '12px', color: '#999' }}>{l.product.vendorName}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center rounded-full" style={{ border: '1px solid #e4e4de' }}>
                      <button onClick={() => setQty(l.product.id, l.qty - 1)} aria-label="Decrease" style={{ width: '26px', height: '26px', fontSize: '16px', color: '#555' }}>−</button>
                      <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{l.qty}</span>
                      <button onClick={() => setQty(l.product.id, l.qty + 1)} aria-label="Increase" style={{ width: '26px', height: '26px', fontSize: '15px', color: '#555' }}>+</button>
                    </div>
                    <span className="font-bold" style={{ fontSize: '14px' }}>₦{(l.product.price * l.qty).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '18px 20px', borderTop: '1px solid #eee' }}>
            <div className="flex items-center gap-2 rounded-lg mb-3" style={{ background: 'rgba(34,197,94,0.08)', padding: '9px 12px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <span style={{ fontSize: '12px', color: '#15803D' }}>Protected by escrow until you confirm delivery</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontSize: '14px', color: '#666' }}>Subtotal</span>
              <span className="font-bold" style={{ fontSize: '20px' }}>₦{subtotal.toLocaleString()}</span>
            </div>
            <button onClick={() => { close(); navigate('/checkout') }} className="w-full rounded-full font-semibold" style={{ height: '50px', background: '#FFC015', color: '#191917', fontSize: '16px' }}>
              Checkout — ₦{subtotal.toLocaleString()}
            </button>
          </div>
        )}
      </aside>
    </div>,
    document.body,
  )
}
