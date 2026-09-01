import { useState } from 'react'
import { Fabric } from '../../types'

interface FabricCardProps {
  fabric: Fabric
}

export default function FabricCard({ fabric }: FabricCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="bg-white rounded-[20px] overflow-hidden"
      style={{
        border: '1px solid #e8e8e4',
        boxShadow: isHovered ? '0 8px 28px rgba(0,0,0,.12)' : 'none',
        transition: 'box-shadow 0.3s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        <img
          loading="lazy"
          decoding="async"
          src={fabric.images[0]}
          alt={fabric.name}
          className="w-full h-full object-cover"
          style={{
            transform: isHovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.4s ease',
          }}
        />

        {/* Material label */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{ background: 'rgba(25,25,23,0.75)', color: '#FFC015', fontSize: '10px' }}
        >
          {fabric.material}
        </div>

        {/* Wishlist heart */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all"
          style={{
            background: isWishlisted ? '#FF698D' : 'rgba(255,255,255,0.9)',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.2s, background 0.2s',
          }}
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={isWishlisted ? 'white' : 'none'}
            stroke={isWishlisted ? 'white' : '#666'}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Stock badge */}
        {!fabric.inStock && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.4)' }}
          >
            <span
              className="px-4 py-2 rounded-full font-semibold text-white"
              style={{ background: 'rgba(0,0,0,0.7)', fontSize: '12px' }}
            >
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="font-medium mb-1" style={{ fontSize: '16px' }}>{fabric.name}</p>

        {/* Vendor */}
        <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>{fabric.vendorName}</p>

        {/* Color swatches */}
        <div className="flex gap-1.5 mb-3">
          {fabric.colors.map((color, idx) => (
            <div
              key={idx}
              className="rounded-full border-2 border-white"
              style={{
                width: '16px',
                height: '16px',
                background: color,
                boxShadow: '0 0 0 1px rgba(0,0,0,0.1)',
              }}
            />
          ))}
        </div>

        {/* Price */}
        <p className="font-bold mb-4" style={{ fontSize: '15px' }}>
          ₦{fabric.pricePerYard.toLocaleString()}<span style={{ fontSize: '12px', fontWeight: 400, color: '#888' }}>/yard</span>
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            className="flex-1 rounded-full text-sm font-medium"
            style={{
              height: '38px',
              border: '1.5px solid #191917',
              background: 'transparent',
              color: '#191917',
              fontSize: '13px',
              transition: 'background 0.2s',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#191917'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = '#191917'
            }}
            disabled={!fabric.inStock}
          >
            Send to Tailor
          </button>
          <button
            className="flex-1 rounded-full text-sm font-semibold"
            style={{
              height: '38px',
              background: fabric.inStock ? '#FFC015' : '#e8e8e4',
              color: fabric.inStock ? '#191917' : '#aaa',
              fontSize: '13px',
            }}
            disabled={!fabric.inStock}
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  )
}
