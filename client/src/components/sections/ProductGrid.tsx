import { Product } from '../../types'
import ProductCard from '../cards/ProductCard'

interface ProductGridProps {
  products: Product[]
  columns?: 3 | 4
}

export default function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  return (
    <div
      className="pg grid gap-3"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {products.map((product, idx) => (
        <div
          key={`${product.id}-${idx}`}
          className="animate-float-in"
          // Subtle column-staggered cascade. CSS `both` fill-mode guarantees the
          // card ends visible (no more grey-out if a card starts in view).
          style={{ animationDelay: `${(idx % columns) * 0.07}s` }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  )
}
