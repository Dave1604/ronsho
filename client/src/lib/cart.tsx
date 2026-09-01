import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Product } from '../types'

export interface CartLine {
  product: Product
  qty: number
}

interface CartContextValue {
  items: CartLine[]
  count: number
  subtotal: number
  isOpen: boolean
  add: (product: Product, qty?: number) => void
  remove: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
  open: () => void
  close: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'ronsho_cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as CartLine[]) : []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { /* ignore */ }
  }, [items])

  const add = useCallback((product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((l) => l.product.id === product.id)
      if (existing) return prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { product, qty }]
    })
    setIsOpen(true)
  }, [])

  const remove = useCallback((productId: string) => {
    setItems((prev) => prev.filter((l) => l.product.id !== productId))
  }, [])

  const setQty = useCallback((productId: string, qty: number) => {
    setItems((prev) =>
      prev.flatMap((l) => (l.product.id === productId ? (qty <= 0 ? [] : [{ ...l, qty }]) : [l]))
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const count = items.reduce((s, l) => s + l.qty, 0)
  const subtotal = items.reduce((s, l) => s + l.product.price * l.qty, 0)

  return (
    <CartContext.Provider value={{ items, count, subtotal, isOpen, add, remove, setQty, clear, open, close }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
