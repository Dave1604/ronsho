import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import TailorCard from '../components/cards/TailorCard'
import { api } from '../lib/api'
import { useApi } from '../hooks/useApi'
import { SkeletonGrid, ErrorState } from '../components/ui/DataStates'

const STYLE_CHIPS = ['Men', 'Women', 'Agbada', 'Bridal', 'Senator', 'Kaftan', 'Corporate', 'Ankara', 'Aso-ebi', 'Kids']

const CATEGORY_CARDS = [
  { name: 'Agbada Specialists', image: 'https://images.pexels.com/photos/37227513/pexels-photo-37227513.jpeg?auto=compress&cs=tinysrgb&w=600', count: 24 },
  { name: 'Bridal Designers', image: 'https://images.pexels.com/photos/27898171/pexels-photo-27898171.jpeg?auto=compress&cs=tinysrgb&w=300', count: 18 },
  { name: 'Corporate Tailors', image: 'https://images.pexels.com/photos/34214461/pexels-photo-34214461.jpeg?auto=compress&cs=tinysrgb&w=300', count: 31 },
  { name: 'Ankara Styles', image: 'https://images.pexels.com/photos/34550152/pexels-photo-34550152.jpeg?auto=compress&cs=tinysrgb&w=300', count: 42 },
  { name: 'Kids Fashion', image: 'https://images.pexels.com/photos/37616472/pexels-photo-37616472.jpeg?auto=compress&cs=tinysrgb&w=300', count: 15 },
  { name: 'Traditional Wear', image: 'https://images.pexels.com/photos/7616577/pexels-photo-7616577.jpeg?auto=compress&cs=tinysrgb&w=300', count: 29 },
]

export default function Tailors() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeChips, setActiveChips] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'orders'>('rating')

  // Live data from the API. Filtering/sorting stays client-side for now; when
  // the catalogue grows, push these into the query (see api.tailors.list).
  const { data: tailors, loading, error, refetch } = useApi(
    () => api.tailors.list({ pageSize: 50 }),
    []
  )

  const toggleChip = (chip: string) => {
    setActiveChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    )
  }

  const filteredTailors = useMemo(() => {
    let result = [...(tailors ?? [])]

    if (searchQuery) {
      const lower = searchQuery.toLowerCase()
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(lower) ||
          t.location.toLowerCase().includes(lower) ||
          t.specialties.some((s) => s.toLowerCase().includes(lower))
      )
    }

    if (activeChips.length > 0) {
      result = result.filter((t) =>
        activeChips.some((chip) =>
          t.specialties.some((s) => s.toLowerCase().includes(chip.toLowerCase()))
        )
      )
    }

    if (minRating > 0) {
      result = result.filter((t) => t.rating >= minRating)
    }

    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'price':
        result.sort((a, b) => a.priceFrom - b.priceFrom)
        break
      case 'orders':
        result.sort((a, b) => b.ordersCompleted - a.ordersCompleted)
        break
    }

    return result
  }, [tailors, searchQuery, activeChips, minRating, sortBy])

  const topRated = filteredTailors.filter((t) => t.rating >= 4.8).slice(0, 4)
  const nearYou = filteredTailors.filter((t) => t.location.includes('Lagos')).slice(0, 4)
  const recommended = filteredTailors.filter((t) => t.featured).slice(0, 4)
  const allTailors = filteredTailors

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Banner */}
      <div
        className="relative flex items-end justify-start"
        style={{
          height: '307px',
          background: '#191917',
          paddingTop: '100px',
          paddingLeft: 'var(--m)',
          paddingBottom: '40px',
          overflow: 'hidden',
        }}
      >
        {/* BG image */}
        <img
          src="https://images.pexels.com/photos/37810843/pexels-photo-37810843.jpeg?auto=compress&cs=tinysrgb&w=300"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(25,25,23,0.95), rgba(25,25,23,0.4))' }}
        />
        <div className="relative z-10">
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontWeight: 500 }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="mx-2">›</span>Tailors
          </p>
          <h1
            className="font-medium text-white"
            style={{ fontSize: '72px', lineHeight: 1 }}
          >
            Tailors
          </h1>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', marginTop: '12px' }}>
            {allTailors.length} skilled tailors ready to craft your perfect outfit
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div
        className="sticky z-30 bg-white border-b"
        style={{ top: '0', borderColor: '#e8e8e4' }}
      >
        <div
          className="flex items-center gap-4 py-4 overflow-x-auto scrollbar-hide"
          style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
        >
          {/* Search */}
          <div
            className="flex items-center gap-2 flex-shrink-0 rounded-full px-4"
            style={{ height: '40px', border: '1.5px solid #e8e8e4', minWidth: '200px' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search tailors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-sm flex-1"
              style={{ fontSize: '13px' }}
            />
          </div>

          {/* Style chips */}
          {STYLE_CHIPS.map((chip) => (
            <button
              key={chip}
              onClick={() => toggleChip(chip)}
              className="flex-shrink-0 px-4 rounded-full text-sm font-medium transition-all"
              style={{
                height: '40px',
                background: activeChips.includes(chip) ? '#191917' : 'transparent',
                color: activeChips.includes(chip) ? '#fff' : '#555',
                border: `1.5px solid ${activeChips.includes(chip) ? '#191917' : '#e8e8e4'}`,
                fontSize: '13px',
              }}
            >
              {chip}
            </button>
          ))}

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="flex-shrink-0 rounded-full px-4 outline-none text-sm ml-auto"
            style={{ height: '40px', border: '1.5px solid #e8e8e4', fontSize: '13px', paddingRight: '32px' }}
          >
            <option value="rating">Sort: Top Rated</option>
            <option value="price">Sort: Price</option>
            <option value="orders">Sort: Most Orders</option>
          </select>
        </div>
      </div>

      <div style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}>

        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : loading ? (
          <section style={{ paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>Top Rated</h2>
            </div>
            <SkeletonGrid count={4} columns={4} />
          </section>
        ) : (
        <>

        {/* Top Rated section */}
        {topRated.length > 0 && (
          <section style={{ paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>Top Rated</h2>
              <span style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500, cursor: 'pointer' }}>See All →</span>
            </div>
            <div className="rg grid gap-5" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {topRated.map((tailor) => (
                <TailorCard key={tailor.id} tailor={tailor} />
              ))}
            </div>
          </section>
        )}

        {/* Near You */}
        {nearYou.length > 0 && (
          <section style={{ paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>Near You in Lagos</h2>
              <span style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500, cursor: 'pointer' }}>See All →</span>
            </div>
            <div className="rg grid gap-5" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {nearYou.map((tailor) => (
                <TailorCard key={tailor.id} tailor={tailor} />
              ))}
            </div>
          </section>
        )}

        {/* Recommended */}
        {recommended.length > 0 && (
          <section style={{ paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>Recommended for You</h2>
              <span style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500, cursor: 'pointer' }}>See All →</span>
            </div>
            <div className="rg grid gap-5" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {recommended.map((tailor) => (
                <TailorCard key={tailor.id} tailor={tailor} />
              ))}
            </div>
          </section>
        )}

        {/* Browse by Category */}
        <section style={{ paddingBottom: 'var(--gap)' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold" style={{ fontSize: '20px' }}>Browse by Category</h2>
          </div>
          <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.name}
                to={`/tailors?specialty=${encodeURIComponent(cat.name)}`}
                className="relative overflow-hidden rounded-[16px] flex items-end"
                style={{ height: '180px', textDecoration: 'none' }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
                />
                <div className="relative z-10 p-5">
                  <h3 className="font-semibold text-white mb-0.5" style={{ fontSize: '16px' }}>{cat.name}</h3>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{cat.count} tailors</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All tailors (search result) */}
        {searchQuery || activeChips.length > 0 ? (
          <section style={{ paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>
                {filteredTailors.length} Tailors Found
              </h2>
            </div>
            {filteredTailors.length === 0 ? (
              <div className="text-center py-16">
                <p style={{ fontSize: '16px', color: '#888' }}>No tailors match your search. Try different filters.</p>
              </div>
            ) : (
              <div className="rg grid gap-5" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {filteredTailors.map((tailor) => (
                  <TailorCard key={tailor.id} tailor={tailor} />
                ))}
              </div>
            )}
          </section>
        ) : null}
        </>
        )}
      </div>

      <Footer />
    </div>
  )
}
