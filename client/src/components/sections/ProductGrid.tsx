import { useRef, useEffect } from 'react'
import { Product } from '../../types'
import ProductCard from '../cards/ProductCard'

interface ProductGridProps {
  products: Product[]
  columns?: 3 | 4
}

export default function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cards = grid.querySelectorAll('[data-card]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const idx = Number(el.dataset.index || 0)
            const col = idx % columns
            el.style.animationDelay = `${col * 0.1}s`
            el.style.opacity = '1'
            el.classList.add('animate-float-in')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.12 }
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [products, columns])

  return (
    <div
      ref={gridRef}
      className="grid gap-3"
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
      }}
    >
      {products.map((product, idx) => (
        <div
          key={product.id}
          data-card
          data-index={idx}
          style={{ opacity: 0 }}
        >
          <ProductCard product={product} animationDelay={0} />
        </div>
      ))}
    </div>
  )
}
