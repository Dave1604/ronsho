import { useState } from 'react'
import { Product } from '../../types'

interface ProductCardProps {
  product: Product
  animationDelay?: number
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ fontSize: '9px', letterSpacing: '1px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= Math.round(rating) ? 'star-filled' : 'star-empty'}>
          ★
        </span>
      ))}
    </span>
  )
}

export default function ProductCard({ product, animationDelay = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div
      className="product-card relative bg-white rounded-[20px] overflow-hidden flex flex-col"
      style={{
        height: '381px',
        border: '1px solid #e8e8e4',
        transition: 'box-shadow 0.3s ease',
        boxShadow: isHovered ? '0 8px 28px rgba(0,0,0,.12)' : 'none',
        animationDelay: `${animationDelay}s`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image area */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: '276px' }}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="card-image w-full h-full object-cover"
        />

        {/* Delivery badge */}
        <div
          className="delivery-badge absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white"
          style={{ fontSize: '11px', fontWeight: 500 }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          {product.deliveryDays}
        </div>

        {/* Tag badge */}
        {product.tags.length > 0 && (
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              background: product.tags[0] === 'Sale' ? '#e53935' :
                         product.tags[0] === 'New' ? '#FFC015' :
                         product.tags[0] === 'Top Rated' ? '#9C55F9' : '#191917',
              color: product.tags[0] === 'New' ? '#191917' : '#fff',
              fontSize: '10px',
            }}
          >
            {product.tags[0]}
          </div>
        )}

        {/* Chevron navigation */}
        <div className="absolute bottom-3 right-3 flex gap-1">
          <button
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: '#191917' }}
            aria-label="Previous"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: '#FFC015' }}
            aria-label="Next"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="3">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Info area */}
      <div className="flex flex-col justify-between p-3 flex-1">
        {/* Product name */}
        <p
          className="font-normal leading-snug line-clamp-2"
          style={{ fontSize: '18px', fontWeight: 400 }}
        >
          {product.name}
        </p>

        {/* Vendor row */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-2">
            {product.vendorLogo && (
              <img
                src={product.vendorLogo}
                alt={product.vendorName}
                className="w-5 h-5 rounded-full object-cover"
              />
            )}
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#888' }}>
              {product.vendorName}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#555' }}>
              {product.rating}
            </span>
            <StarRating rating={product.rating} />
          </div>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '15px', fontWeight: 700 }}>
              ₦{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span
                style={{ fontSize: '12px', fontWeight: 400, color: '#e53935', textDecoration: 'line-through' }}
              >
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
            {discount > 0 && (
              <span style={{ fontSize: '10px', color: '#e53935', fontWeight: 600 }}>
                -{discount}%
              </span>
            )}
          </div>

          {/* Try On hover button */}
          <button
            className="try-on-btn btn-gradient text-white text-xs font-semibold px-3 py-1.5 rounded-full"
          >
            Try On
          </button>
        </div>
      </div>
    </div>
  )
}
