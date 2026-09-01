import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Filters, { FilterState } from '../components/search/Filters'
import ProductCard from '../components/cards/ProductCard'
import FilterPill from '../components/ui/FilterPill'
import { api } from '../lib/api'
import { useApi } from '../hooks/useApi'
import { SkeletonGrid, ErrorState } from '../components/ui/DataStates'
import { Product } from '../types'

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
type ViewMode = 'grid' | 'list'

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('relevance')
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    minPrice: 0,
    maxPrice: 500000,
    ratings: [],
    colors: [],
    fabrics: [],
    styles: [],
    deliveryDate: '',
  })

  const q = searchParams.get('q') || ''
  const dateParam = searchParams.get('date') || ''
  const colorParam = searchParams.get('color') || ''

  // Live catalogue from the API. Filtering/sorting stays client-side to keep
  // the rich Filters sidebar working; push into the query as the catalogue grows.
  const { data: products, loading, error, refetch } = useApi(
    () => api.products.list({ pageSize: 100 }),
    []
  )
  const allProducts = products ?? []

  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    // Text search
    if (q) {
      const lower = q.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.style?.toLowerCase().includes(lower) ||
          p.fabric?.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower) ||
          p.vendorName.toLowerCase().includes(lower)
      )
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter((p) =>
        filters.categories.some(
          (cat) => cat.toLowerCase() === p.category.toLowerCase()
        )
      )
    }

    // Price filter
    result = result.filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice)

    // Rating filter
    if (filters.ratings.length > 0) {
      result = result.filter((p) =>
        filters.ratings.some((r) => p.rating >= r)
      )
    }

    // Fabric filter
    if (filters.fabrics.length > 0) {
      result = result.filter((p) =>
        filters.fabrics.some((f) => p.fabric?.toLowerCase() === f.toLowerCase())
      )
    }

    // Style filter
    if (filters.styles.length > 0) {
      result = result.filter((p) =>
        filters.styles.some((s) => p.style?.toLowerCase() === s.toLowerCase())
      )
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result = result.filter((p) => p.tags.includes('New')).concat(result.filter((p) => !p.tags.includes('New')))
        break
    }

    return result
  }, [allProducts, q, filters, sortBy])

  const activeFilterPills: { label: string; onRemove: () => void }[] = []

  if (q) {
    activeFilterPills.push({ label: `"${q}"`, onRemove: () => setSearchParams((prev) => { prev.delete('q'); return prev }) })
  }
  filters.categories.forEach((cat) =>
    activeFilterPills.push({
      label: cat,
      onRemove: () => setFilters((f) => ({ ...f, categories: f.categories.filter((c) => c !== cat) })),
    })
  )
  filters.fabrics.forEach((fab) =>
    activeFilterPills.push({
      label: fab,
      onRemove: () => setFilters((f) => ({ ...f, fabrics: f.fabrics.filter((fc) => fc !== fab) })),
    })
  )
  filters.styles.forEach((sty) =>
    activeFilterPills.push({
      label: sty,
      onRemove: () => setFilters((f) => ({ ...f, styles: f.styles.filter((s) => s !== sty) })),
    })
  )

  const recommendedProducts = allProducts.filter((p) => p.tags.includes('Top Rated') || p.tags.includes('Featured')).slice(0, 8)

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div>
        {/* Search header */}
        <div
          className="border-b"
          style={{
            paddingLeft: 'var(--m)',
            paddingRight: 'var(--m)',
            paddingTop: '32px',
            paddingBottom: '20px',
            borderColor: '#e8e8e4',
          }}
        >
          <h1 className="font-bold mb-1" style={{ fontSize: '24px' }}>
            {q ? `Results for "${q}"` : 'All Products'}
          </h1>
          <p style={{ fontSize: '14px', color: '#888' }}>{filteredProducts.length} items found</p>
        </div>

        {/* Active filter pills */}
        {activeFilterPills.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-2 py-3"
            style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)', borderBottom: '1px solid #e8e8e4' }}
          >
            <span style={{ fontSize: '13px', color: '#888', fontWeight: 500 }}>Active filters:</span>
            {activeFilterPills.map((pill, idx) => (
              <FilterPill key={idx} label={pill.label} onRemove={pill.onRemove} />
            ))}
          </div>
        )}

        {/* Main layout */}
        <div
          className="flex gap-8"
          style={{
            paddingLeft: 'var(--m)',
            paddingRight: 'var(--m)',
            paddingTop: '32px',
            paddingBottom: '64px',
          }}
        >
          {/* Sidebar filters */}
          <aside
            className="flex-shrink-0 hidden lg:block"
            style={{
              width: '280px',
              position: 'sticky',
              top: '116px',
              alignSelf: 'flex-start',
              maxHeight: 'calc(100vh - 130px)',
              overflowY: 'auto',
              paddingRight: '16px',
            }}
          >
            <h2 className="font-bold mb-5" style={{ fontSize: '16px' }}>Filters</h2>
            <Filters onFiltersChange={setFilters} />
          </aside>

          {/* Products section */}
          <div className="flex-1 min-w-0">
            {/* Sort & view toggle */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 rounded-lg font-semibold"
                  style={{ border: '1px solid #e8e8e4', padding: '9px 14px', fontSize: '13px', minHeight: '44px' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18M6 12h12M10 19h4" /></svg>
                  Filters{activeFilterPills.length > 0 ? ` (${activeFilterPills.length})` : ''}
                </button>
                <span className="hidden lg:inline" style={{ fontSize: '13px', color: '#888' }}>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-lg px-3 py-2 outline-none text-sm"
                  style={{ border: '1px solid #e8e8e4', fontSize: '13px' }}
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className="p-2 rounded-lg transition-colors"
                  style={{
                    background: viewMode === 'grid' ? '#191917' : 'transparent',
                    color: viewMode === 'grid' ? '#fff' : '#888',
                    border: '1px solid #e8e8e4',
                  }}
                  aria-label="Grid view"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className="p-2 rounded-lg transition-colors"
                  style={{
                    background: viewMode === 'list' ? '#191917' : 'transparent',
                    color: viewMode === 'list' ? '#fff' : '#888',
                    border: '1px solid #e8e8e4',
                  }}
                  aria-label="List view"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="4" width="18" height="3"/><rect x="3" y="10.5" width="18" height="3"/>
                    <rect x="3" y="17" width="18" height="3"/>
                  </svg>
                </button>
              </div>
            </div>

            {error ? (
              <ErrorState message={error} onRetry={refetch} />
            ) : loading ? (
              <SkeletonGrid count={9} columns={3} height={260} />
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" style={{ margin: '0 auto 16px' }}>
                  <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
                <h3 className="font-semibold mb-2" style={{ fontSize: '20px' }}>No products found</h3>
                <p style={{ fontSize: '15px', color: '#888' }}>Try adjusting your search or filters</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="rg grid gap-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {filteredProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    style={{
                      opacity: 0,
                      animation: `float-in 0.55s ease ${(idx % 3) * 0.1}s forwards`,
                    }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredProducts.map((product) => (
                  <SearchListItem key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recommended for You */}
        <div
          className="border-t"
          style={{
            borderColor: '#e8e8e4',
            paddingTop: 'var(--gap)',
            paddingBottom: 'var(--gap)',
            paddingLeft: 'var(--m)',
            paddingRight: 'var(--m)',
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold" style={{ fontSize: '20px' }}>Recommended for You</h2>
            <Link to="/search" style={{ fontSize: '13px', fontWeight: 500, color: '#FF698D' }}>See All →</Link>
          </div>
          <div className="rg grid gap-3" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {recommendedProducts.map((product, idx) => (
              <div key={product.id} style={{ opacity: 0, animation: `float-in 0.55s ease ${(idx % 4) * 0.1}s forwards` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />

      {/* Mobile filter sheet — the sidebar is desktop-only, so without this
          there is no way to filter on a phone. */}
      {filtersOpen && (
        <div className="lg:hidden fixed inset-0 flex flex-col justify-end" style={{ background: 'rgba(0,0,0,0.45)', zIndex: 200, animation: 'qv-fade .2s ease-out both' }} onClick={() => setFiltersOpen(false)}>
          <div
            className="flex flex-col rounded-t-[20px] bg-white"
            style={{ maxHeight: '86dvh', animation: 'sheet-up .22s ease-out both' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between flex-shrink-0" style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0ec' }}>
              <h2 className="font-bold" style={{ fontSize: '17px' }}>Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="flex items-center justify-center" style={{ width: '44px', height: '44px', margin: '-10px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto" style={{ padding: '16px 20px' }}>
              <Filters onFiltersChange={setFilters} />
            </div>
            <div className="flex-shrink-0" style={{ padding: '12px 20px 20px', borderTop: '1px solid #f0f0ec' }}>
              <button onClick={() => setFiltersOpen(false)} className="w-full rounded-full font-semibold" style={{ height: '50px', background: '#FFC015', color: '#191917', fontSize: '15px' }}>
                Show {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SearchListItem({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div
      className="flex gap-4 rounded-[16px] overflow-hidden"
      style={{ border: '1px solid #e8e8e4', padding: '16px' }}
    >
      <img
        src={product.images[0]}
        alt={product.name}
        className="rounded-xl object-cover flex-shrink-0"
        style={{ width: '120px', height: '140px' }}
      />
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-medium" style={{ fontSize: '16px' }}>{product.name}</h3>
            {product.tags[0] && (
              <span
                className="px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0"
                style={{
                  background: product.tags[0] === 'Sale' ? '#e53935' : product.tags[0] === 'New' ? '#FFC015' : '#9C55F9',
                  color: product.tags[0] === 'New' ? '#191917' : '#fff',
                  fontSize: '10px',
                }}
              >
                {product.tags[0]}
              </span>
            )}
          </div>
          <p style={{ fontSize: '13px', color: '#888' }}>{product.vendorName}</p>
          {product.style && <p style={{ fontSize: '12px', color: '#aaa' }}>{product.style} · {product.fabric}</p>}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '18px', fontWeight: 700 }}>₦{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span style={{ fontSize: '13px', color: '#e53935', textDecoration: 'line-through' }}>
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
            {discount > 0 && (
              <span style={{ fontSize: '11px', color: '#e53935', fontWeight: 600 }}>-{discount}%</span>
            )}
          </div>
          <button
            className="px-5 rounded-full font-semibold text-sm"
            style={{ height: '38px', background: '#FFC015', color: '#191917' }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
