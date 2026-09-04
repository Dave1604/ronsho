import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FabricCard from '../components/cards/FabricCard'
import { SkeletonGrid, ErrorState } from '../components/ui/DataStates'
import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'

const OCCASIONS = ['All', 'Wedding', 'Owambe', 'Corporate', 'Casual', 'Traditional', 'Events', 'Bridal']

export default function Fabrics() {
  const [activeType, setActiveType] = useState('All')
  const [activeOccasion, setActiveOccasion] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // One request for the catalogue; the type/occasion chips filter in memory so
  // switching them stays instant on a slow connection.
  const { data, loading, error, refetch } = useApi(() => api.fabrics.list({ pageSize: 100 }), [])
  const allFabrics = useMemo(() => data ?? [], [data])

  // Chips come from what's actually in stock, so we never offer a filter that
  // returns nothing.
  const fabricTypes = useMemo(
    () => ['All', ...Array.from(new Set(allFabrics.map((f) => f.material))).sort()],
    [allFabrics]
  )

  const filteredFabrics = useMemo(() => {
    let result = [...allFabrics]

    if (activeType !== 'All') {
      result = result.filter((f) => f.material === activeType)
    }

    if (activeOccasion !== 'All') {
      result = result.filter((f) => f.occasions.includes(activeOccasion))
    }

    if (searchQuery) {
      const lower = searchQuery.toLowerCase()
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(lower) ||
          f.material.toLowerCase().includes(lower) ||
          f.vendorName.toLowerCase().includes(lower)
      )
    }

    return result
  }, [allFabrics, activeType, activeOccasion, searchQuery])

  const byMaterial = (m: string) => allFabrics.filter((f) => f.material === m)
  const ankaraFabrics = byMaterial('Ankara')
  const asoOkeFabrics = byMaterial('Aso-oke')
  const adireFabrics = byMaterial('Adire')
  const laceFabrics = byMaterial('Lace')

  const isFiltered = activeType !== 'All' || activeOccasion !== 'All' || searchQuery

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Banner */}
      <div
        className="relative flex items-end"
        style={{
          height: '307px',
          background: '#191917',
          paddingTop: '100px',
          paddingLeft: 'var(--m)',
          paddingRight: 'var(--m)',
          paddingBottom: '40px',
          overflow: 'hidden',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1552710307-537199cd41c0?w=1200&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(25,25,23,0.95), rgba(25,25,23,0.45))' }}
        />
        <div className="relative z-10">
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="mx-2">›</span>Fabrics
          </p>
          <h1 className="font-medium text-white" style={{ fontSize: '72px', lineHeight: 1 }}>Fabrics</h1>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', marginTop: '12px' }}>
            {loading ? 'Loading fabrics…' : `${allFabrics.length} premium Nigerian fabrics from trusted vendors`}
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div
        className="sticky z-30 bg-white border-b"
        style={{ top: '0', borderColor: '#e8e8e4' }}
      >
        <div
          className="overflow-x-auto scrollbar-hide"
          style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
        >
          {/* Fabric type chips */}
          <div className="flex items-center gap-3 py-3">
            <span className="font-medium flex-shrink-0" style={{ fontSize: '13px', color: '#888' }}>Type:</span>
            {fabricTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className="flex-shrink-0 px-4 rounded-full text-sm font-medium transition-all"
                style={{
                  height: '36px',
                  background: activeType === type ? '#191917' : 'transparent',
                  color: activeType === type ? '#fff' : '#555',
                  border: `1.5px solid ${activeType === type ? '#191917' : '#e8e8e4'}`,
                  fontSize: '13px',
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Occasion chips */}
          <div className="flex items-center gap-3 pb-3">
            <span className="font-medium flex-shrink-0" style={{ fontSize: '13px', color: '#888' }}>Occasion:</span>
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                onClick={() => setActiveOccasion(occ)}
                className="flex-shrink-0 px-4 rounded-full text-sm font-medium transition-all"
                style={{
                  height: '36px',
                  background: activeOccasion === occ ? '#FFC015' : 'transparent',
                  color: activeOccasion === occ ? '#191917' : '#555',
                  border: `1.5px solid ${activeOccasion === occ ? '#FFC015' : '#e8e8e4'}`,
                  fontSize: '13px',
                }}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}>

        {loading ? (
          <section style={{ paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
            <SkeletonGrid count={8} columns={4} height={260} />
          </section>
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : allFabrics.length === 0 ? (
          <div className="text-center" style={{ padding: '80px 16px' }}>
            <p style={{ fontSize: '17px', fontWeight: 600, marginBottom: '6px' }}>No fabrics listed yet</p>
            <p style={{ fontSize: '14px', color: '#888', marginBottom: '16px' }}>Browse tailors while vendors add their fabric stock.</p>
            <Link to="/tailors" className="rounded-full font-semibold" style={{ padding: '12px 28px', background: '#FFC015', color: '#191917', fontSize: '14px' }}>Find a Tailor</Link>
          </div>
        ) : /* If filtered — show results */ isFiltered ? (
          <section style={{ paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold" style={{ fontSize: '20px' }}>
                {filteredFabrics.length} Fabrics
                {activeType !== 'All' && ` — ${activeType}`}
                {activeOccasion !== 'All' && ` for ${activeOccasion}`}
              </h2>
              <button
                onClick={() => { setActiveType('All'); setActiveOccasion('All'); setSearchQuery('') }}
                style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}
              >
                Clear filters
              </button>
            </div>
            {filteredFabrics.length === 0 ? (
              <div className="text-center py-20">
                <p style={{ fontSize: '16px', color: '#888' }}>No fabrics match your filters.</p>
              </div>
            ) : (
              <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {filteredFabrics.map((fabric) => (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Ankara section */}
            {ankaraFabrics.length > 0 && (
            <section style={{ paddingTop: 'var(--gap)', paddingBottom: 'var(--gap)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold" style={{ fontSize: '20px' }}>Ankara</h2>
                  <p style={{ fontSize: '13px', color: '#888' }}>Vibrant African prints for every occasion</p>
                </div>
                <button onClick={() => setActiveType('Ankara')} style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}>See All →</button>
              </div>
              <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {ankaraFabrics.map((fabric) => (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ))}
              </div>
            </section>
            )}

            {/* Aso-oke section */}
            {asoOkeFabrics.length > 0 && (
            <section style={{ paddingBottom: 'var(--gap)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold" style={{ fontSize: '20px' }}>Aso-oke</h2>
                  <p style={{ fontSize: '13px', color: '#888' }}>Traditional Yoruba handwoven fabric</p>
                </div>
                <button onClick={() => setActiveType('Aso-oke')} style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}>See All →</button>
              </div>
              <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {asoOkeFabrics.map((fabric) => (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ))}
              </div>
            </section>
            )}

            {/* Mid-page feature banner */}
            <div
              className="relative overflow-hidden rounded-[20px] flex items-center justify-between mb-14"
              style={{
                background: 'linear-gradient(135deg, #191917, #2d2d2b)',
                padding: '48px 56px',
                minHeight: '180px',
              }}
            >
              <div>
                <h2 className="text-white font-bold mb-2" style={{ fontSize: '32px' }}>
                  Pick your fabric.
                </h2>
                <h2 style={{ fontSize: '32px', color: '#FFC015', fontWeight: 700 }}>
                  We'll find your tailor.
                </h2>
                <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', marginTop: '12px' }}>
                  Select any fabric and we'll instantly match you with expert tailors who work with it.
                </p>
              </div>
              <Link
                to="/tailors"
                className="flex-shrink-0 rounded-full font-semibold px-8"
                style={{ height: '52px', lineHeight: '52px', background: '#FFC015', color: '#191917', fontSize: '15px' }}
              >
                Find a Tailor
              </Link>
              {/* Decorative circles */}
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-5" style={{ background: '#FFC015' }} />
              <div className="absolute right-20 -bottom-8 w-24 h-24 rounded-full opacity-5" style={{ background: '#9C55F9' }} />
            </div>

            {/* Adire section */}
            {adireFabrics.length > 0 && (
            <section style={{ paddingBottom: 'var(--gap)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold" style={{ fontSize: '20px' }}>Adire</h2>
                  <p style={{ fontSize: '13px', color: '#888' }}>Authentic tie-dye and resist-dyeing traditions</p>
                </div>
                <button onClick={() => setActiveType('Adire')} style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}>See All →</button>
              </div>
              <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {adireFabrics.map((fabric) => (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ))}
              </div>
            </section>
            )}

            {/* Lace section */}
            {laceFabrics.length > 0 && (
            <section style={{ paddingBottom: 'var(--gap)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold" style={{ fontSize: '20px' }}>Lace</h2>
                  <p style={{ fontSize: '13px', color: '#888' }}>Elegant French and Swiss lace for weddings & events</p>
                </div>
                <button onClick={() => setActiveType('Lace')} style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}>See All →</button>
              </div>
              <div className="rg grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {laceFabrics.map((fabric) => (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ))}
              </div>
            </section>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
