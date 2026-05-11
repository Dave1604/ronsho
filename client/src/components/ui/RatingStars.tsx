interface RatingStarsProps {
  rating: number
  size?: number
  showNumber?: boolean
  reviewCount?: number
}

export default function RatingStars({ rating, size = 14, showNumber = true, reviewCount }: RatingStarsProps) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center" style={{ gap: '1px' }}>
        {Array(fullStars).fill(null).map((_, i) => (
          <svg key={`f${i}`} width={size} height={size} viewBox="0 0 24 24" fill="#FFC015">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
        {hasHalf && (
          <svg width={size} height={size} viewBox="0 0 24 24">
            <defs>
              <linearGradient id="half">
                <stop offset="50%" stopColor="#FFC015"/>
                <stop offset="50%" stopColor="#d0d0d0"/>
              </linearGradient>
            </defs>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)"/>
          </svg>
        )}
        {Array(emptyStars).fill(null).map((_, i) => (
          <svg key={`e${i}`} width={size} height={size} viewBox="0 0 24 24" fill="#d0d0d0">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
      </div>
      {showNumber && (
        <span className="font-semibold" style={{ fontSize: size, color: '#555' }}>{rating}</span>
      )}
      {reviewCount !== undefined && (
        <span style={{ fontSize: size - 1, color: '#aaa' }}>({reviewCount})</span>
      )}
    </div>
  )
}
