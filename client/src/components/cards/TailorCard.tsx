import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Tailor } from '../../types'

interface TailorCardProps {
  tailor: Tailor
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ fontSize: '11px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} style={{ color: star <= Math.round(rating) ? '#FFC015' : '#d0d0d0' }}>
          ★
        </span>
      ))}
    </span>
  )
}

export default function TailorCard({ tailor }: TailorCardProps) {
  const [hoveredImg, setHoveredImg] = useState<number | null>(null)

  const portfolioDisplay = tailor.portfolioImages.slice(0, 3)

  return (
    <div
      className="bg-white rounded-[20px] overflow-hidden"
      style={{ border: '1px solid #e8e8e4', transition: 'box-shadow 0.3s ease' }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,.12)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      {/* Portfolio grid (3 images) */}
      <div className="relative grid grid-cols-3 gap-0.5 overflow-hidden" style={{ height: '200px' }}>
        {portfolioDisplay.map((img, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden"
            onMouseEnter={() => setHoveredImg(idx)}
            onMouseLeave={() => setHoveredImg(null)}
          >
            <img
              loading="lazy"
              decoding="async"
              src={img}
              alt={`Portfolio ${idx + 1}`}
              className="w-full h-full object-cover"
              style={{
                transform: hoveredImg === idx ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 0.4s ease',
              }}
            />
          </div>
        ))}

        {/* Logo badge */}
        {tailor.logoUrl && (
          <div
            className="absolute bottom-3 left-3 rounded-full overflow-hidden"
            style={{
              width: '52px',
              height: '52px',
              border: '3px solid white',
              boxShadow: '0 2px 8px rgba(0,0,0,.15)',
            }}
          >
            <img loading="lazy" decoding="async" src={tailor.logoUrl} alt={tailor.name} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Featured badge */}
        {tailor.featured && (
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: '#FFC015', color: '#191917', fontSize: '10px', fontWeight: 700 }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Info area */}
      <div className="p-4">
        {/* Name & verified */}
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-base">{tailor.name}</h3>
          {tailor.verified && (
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: '18px', height: '18px', background: '#22C55E' }}
              title="Verified Tailor"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
          )}
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mb-2" style={{ color: '#888', fontSize: '13px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {tailor.location}
        </div>

        {/* Rating & reviews */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={tailor.rating} />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#555' }}>{tailor.rating}</span>
          <span style={{ fontSize: '12px', color: '#aaa' }}>({tailor.reviewCount} reviews)</span>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tailor.specialties.slice(0, 3).map((s) => (
            <span
              key={s}
              className="px-2.5 py-0.5 rounded-full text-xs"
              style={{ background: '#f5f5f5', color: '#555', fontSize: '11px' }}
            >
              {s}
            </span>
          ))}
          {tailor.specialties.length > 3 && (
            <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ background: '#f5f5f5', color: '#888', fontSize: '11px' }}>
              +{tailor.specialties.length - 3}
            </span>
          )}
        </div>

        {/* Delivery & price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1" style={{ color: '#666', fontSize: '12px' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {tailor.deliveryDays}
          </div>
          <div>
            <span style={{ fontSize: '12px', color: '#aaa' }}>from </span>
            <span style={{ fontSize: '15px', fontWeight: 700 }}>₦{tailor.priceFrom.toLocaleString()}</span>
          </div>
        </div>

        {/* Book button */}
        <Link
          to={`/tailors/${tailor.id}`}
          className="block w-full text-center rounded-full font-semibold"
          style={{
            height: '44px',
            lineHeight: '44px',
            background: '#FFC015',
            color: '#191917',
            fontSize: '14px',
            transition: 'opacity 0.2s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
          onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
        >
          Book Now
        </Link>
      </div>
    </div>
  )
}
