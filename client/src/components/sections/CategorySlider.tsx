import { useDragScroll } from '../../hooks/useDragScroll'
import { Category } from '../../types'

interface CategorySliderProps {
  categories: Category[]
}

export default function CategorySlider({ categories }: CategorySliderProps) {
  const sliderRef = useDragScroll()

  return (
    <section style={{ background: '#0d0d0d', padding: `var(--gap) 0` }}>
      <div
        className="flex items-center justify-between mb-6"
        style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
      >
        <h2 className="font-bold text-white" style={{ fontSize: '20px' }}>
          Shop by Category
        </h2>
        <a
          href="/search"
          className="font-medium hover:underline"
          style={{ fontSize: '13px', color: '#FF698D' }}
        >
          See All →
        </a>
      </div>

      <div
        ref={sliderRef}
        className="flex overflow-x-auto scrollbar-hide select-none"
        style={{
          gap: '32px',
          paddingLeft: 'var(--slider-pad)',
          paddingRight: 'var(--m)',
          paddingBottom: '8px',
        }}
      >
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`/search?q=${cat.slug}`}
            className="category-circle flex-shrink-0 flex flex-col items-center gap-3"
            style={{ textDecoration: 'none' }}
          >
            <div
              className="rounded-full overflow-hidden flex-shrink-0"
              style={{
                width: 'var(--ci-size)',
                height: 'var(--ci-size)',
                border: '3px solid rgba(255,255,255,0.15)',
                position: 'relative',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 rounded-full flex items-end justify-center pb-6"
                style={{ background: 'rgba(0,0,0,0.38)', transition: 'background 0.3s ease' }}
              />
            </div>
            <span
              className="font-semibold text-white text-center"
              style={{ fontSize: 'var(--ci-label)', fontWeight: 600 }}
            >
              {cat.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
