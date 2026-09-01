/**
 * Shared loading / error / empty states so every data-backed page feels
 * consistent. These replace the "instantly-full-of-mock-data" illusion with
 * honest states — a key perceived-quality signal (see PRODUCT_ROADMAP.md §4 UX).
 */

interface SkeletonGridProps {
  count?: number
  columns?: number
  /** Aspect-ratio-ish height of each card placeholder. */
  height?: number
}

export function SkeletonGrid({ count = 4, columns = 4, height = 300 }: SkeletonGridProps) {
  return (
    <div className="rg grid gap-5" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-[16px] overflow-hidden" style={{ background: '#f2f2ee' }}>
          <div className="ronsho-shimmer" style={{ height }} />
        </div>
      ))}
    </div>
  )
}

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="text-center" style={{ padding: '64px 16px' }}>
      <p style={{ fontSize: '17px', color: '#191917', fontWeight: 600, marginBottom: '6px' }}>
        We couldn&rsquo;t load this right now
      </p>
      {/* The raw server message stays, but as detail rather than the headline. */}
      <p style={{ fontSize: '13px', color: '#999', maxWidth: '340px', margin: '0 auto' }}>
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full font-medium"
          style={{
            marginTop: '12px',
            padding: '10px 24px',
            background: '#191917',
            color: '#fff',
            fontSize: '14px',
          }}
        >
          Try again
        </button>
      )}
    </div>
  )
}

interface EmptyStateProps {
  title: string
  subtitle?: string
}

export function EmptyState({ title, subtitle }: EmptyStateProps) {
  return (
    <div className="text-center" style={{ padding: '64px 16px' }}>
      <p style={{ fontSize: '16px', color: '#555', fontWeight: 500 }}>{title}</p>
      {subtitle && (
        <p style={{ fontSize: '14px', color: '#999', marginTop: '6px' }}>{subtitle}</p>
      )}
    </div>
  )
}
