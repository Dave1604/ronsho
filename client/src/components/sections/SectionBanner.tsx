interface SectionBannerProps {
  title: string
  gradient: string
  circleImages: string[]
  titleColor?: string
  seeAllHref?: string
}

export default function SectionBanner({
  title,
  gradient,
  circleImages,
  titleColor = '#fff',
  seeAllHref = '#',
}: SectionBannerProps) {
  return (
    <div
      className="flex items-center justify-between rounded-[16px] px-8 py-5 mb-4"
      style={{
        background: gradient,
        minHeight: '110px',
      }}
    >
      {/* Title & see all */}
      <div>
        <h2
          className="font-medium mb-1"
          style={{ fontSize: '28px', fontWeight: 500, color: titleColor }}
        >
          {title}
        </h2>
        <a
          href={seeAllHref}
          className="font-medium hover:underline"
          style={{ fontSize: '13px', color: titleColor === '#191917' ? '#FF698D' : 'rgba(255,255,255,0.75)' }}
        >
          See All →
        </a>
      </div>

      {/* Circle images */}
      <div className="flex items-center" style={{ gap: '16px' }}>
        {circleImages.slice(0, 4).map((img, idx) => (
          <div
            key={idx}
            className="rounded-full overflow-hidden flex-shrink-0"
            style={{
              width: '80px',
              height: '80px',
              border: '2px solid rgba(255,255,255,0.5)',
            }}
          >
            <img
              src={img}
              alt={`Preview ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
