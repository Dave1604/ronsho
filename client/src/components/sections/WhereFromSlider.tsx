import { useDragScroll } from '../../hooks/useDragScroll'
import { CulturalGroup } from '../../types'

interface WhereFromSliderProps {
  groups: CulturalGroup[]
}

export default function WhereFromSlider({ groups }: WhereFromSliderProps) {
  const sliderRef = useDragScroll()

  return (
    <section style={{ background: '#0d0d0d', paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
      <div
        className="flex items-center justify-between mb-6"
        style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
      >
        <h2 className="font-bold text-white" style={{ fontSize: '20px' }}>
          Where Are You From?
        </h2>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          Shop your cultural fashion
        </p>
      </div>

      <div
        ref={sliderRef}
        className="flex overflow-x-auto scrollbar-hide select-none"
        style={{
          gap: '16px',
          paddingLeft: 'var(--slider-pad)',
          paddingRight: 'var(--m)',
          paddingBottom: '8px',
        }}
      >
        {groups.map((group) => (
          <a
            key={group.id}
            href={`/search?q=${group.name}`}
            className="where-from-card flex-shrink-0 relative overflow-hidden rounded-[14px]"
            style={{
              width: 'var(--wc-w)',
              height: 'var(--wc-h)',
              textDecoration: 'none',
            }}
          >
            {/* Background image */}
            <img
              loading="lazy"
              decoding="async"
              src={group.image}
              alt={group.name}
              className="where-from-img absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark overlay */}
            <div className="card-overlay absolute inset-0" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3
                className="font-bold text-white mb-1"
                style={{ fontSize: '20px', fontWeight: 700 }}
              >
                {group.name}
              </h3>
              <p
                className="text-white"
                style={{ fontSize: '13px', opacity: 0.75, lineHeight: 1.5 }}
              >
                {group.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
