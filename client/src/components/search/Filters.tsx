import { useState } from 'react'

interface FiltersProps {
  onFiltersChange: (filters: FilterState) => void
  initialFilters?: Partial<FilterState>
}

export interface FilterState {
  categories: string[]
  minPrice: number
  maxPrice: number
  ratings: number[]
  colors: string[]
  fabrics: string[]
  styles: string[]
  deliveryDate: string
}

const CATEGORIES = ['Men', 'Women', 'Kids', 'Couple', 'Corporate']
const FABRICS = ['Ankara', 'Aso-oke', 'Adire', 'Lace', 'Brocade', 'George', 'Cotton', 'Wool Blend']
const STYLES = ['Agbada', 'Senator', 'Kaftan', 'Bridal', 'Corporate', 'Ankara', 'Casual', 'Traditional']
const COLOR_OPTIONS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Red', hex: '#e74c3c' },
  { name: 'Blue', hex: '#2980b9' },
  { name: 'Green', hex: '#27ae60' },
  { name: 'Gold', hex: '#c8a96e' },
  { name: 'Purple', hex: '#8e44ad' },
  { name: 'Pink', hex: '#FF698D' },
]

export default function Filters({ onFiltersChange, initialFilters }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: initialFilters?.categories || [],
    minPrice: initialFilters?.minPrice || 0,
    maxPrice: initialFilters?.maxPrice || 500000,
    ratings: initialFilters?.ratings || [],
    colors: initialFilters?.colors || [],
    fabrics: initialFilters?.fabrics || [],
    styles: initialFilters?.styles || [],
    deliveryDate: initialFilters?.deliveryDate || '',
  })

  const update = (changes: Partial<FilterState>) => {
    const updated = { ...filters, ...changes }
    setFilters(updated)
    onFiltersChange(updated)
  }

  const toggleArrayItem = (arr: string[], item: string): string[] =>
    arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]

  const toggleRating = (r: number) =>
    update({ ratings: filters.ratings.includes(r) ? filters.ratings.filter((x) => x !== r) : [...filters.ratings, r] })

  return (
    <div className="flex flex-col gap-6" style={{ fontSize: '14px' }}>
      {/* Category pills */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Category</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => update({ categories: toggleArrayItem(filters.categories, cat) })}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: filters.categories.includes(cat) ? '#191917' : 'transparent',
                color: filters.categories.includes(cat) ? '#fff' : '#191917',
                border: `1px solid ${filters.categories.includes(cat) ? '#191917' : '#e8e8e4'}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Price range */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Price Range</h3>
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '12px', color: '#888' }}>₦{filters.minPrice.toLocaleString()}</span>
          <span className="flex-1 text-center" style={{ fontSize: '12px', color: '#aaa' }}>—</span>
          <span style={{ fontSize: '12px', color: '#888' }}>₦{filters.maxPrice.toLocaleString()}</span>
        </div>
        <div className="flex flex-col gap-3">
          <div>
            <label style={{ fontSize: '11px', color: '#aaa', display: 'block', marginBottom: '4px' }}>Min price</label>
            <input
              type="range"
              min={0}
              max={500000}
              step={5000}
              value={filters.minPrice}
              onChange={(e) => update({ minPrice: Number(e.target.value) })}
              className="w-full"
              style={{ accentColor: '#FFC015' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '11px', color: '#aaa', display: 'block', marginBottom: '4px' }}>Max price</label>
            <input
              type="range"
              min={0}
              max={500000}
              step={5000}
              value={filters.maxPrice}
              onChange={(e) => update({ maxPrice: Number(e.target.value) })}
              className="w-full"
              style={{ accentColor: '#FFC015' }}
            />
          </div>
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Rating */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Rating</h3>
        <div className="flex flex-col gap-2">
          {[5, 4, 3, 2].map((r) => (
            <label key={r} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.ratings.includes(r)}
                onChange={() => toggleRating(r)}
                className="rounded"
                style={{ accentColor: '#FFC015', width: '16px', height: '16px' }}
              />
              <span style={{ fontSize: '13px' }}>
                {Array(r).fill('★').join('')}
                {Array(5 - r).fill('☆').join('')}
              </span>
              <span style={{ fontSize: '11px', color: '#aaa' }}>{r}.0 & up</span>
            </label>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Colors */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Color</h3>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c.hex}
              onClick={() => update({ colors: toggleArrayItem(filters.colors, c.hex) })}
              title={c.name}
              className="rounded-full transition-all"
              style={{
                width: '26px',
                height: '26px',
                background: c.hex,
                border: filters.colors.includes(c.hex)
                  ? '3px solid #FFC015'
                  : '2px solid rgba(0,0,0,0.1)',
                boxShadow: filters.colors.includes(c.hex) ? '0 0 0 1px #FFC015' : 'none',
              }}
              aria-label={c.name}
            />
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Fabric */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Fabric</h3>
        <div className="flex flex-col gap-2">
          {FABRICS.map((f) => (
            <label key={f} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.fabrics.includes(f)}
                onChange={() => update({ fabrics: toggleArrayItem(filters.fabrics, f) })}
                style={{ accentColor: '#FFC015', width: '16px', height: '16px' }}
              />
              <span style={{ fontSize: '13px' }}>{f}</span>
            </label>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Style */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Style</h3>
        <div className="flex flex-col gap-2">
          {STYLES.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.styles.includes(s)}
                onChange={() => update({ styles: toggleArrayItem(filters.styles, s) })}
                style={{ accentColor: '#FFC015', width: '16px', height: '16px' }}
              />
              <span style={{ fontSize: '13px' }}>{s}</span>
            </label>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e4' }} />

      {/* Delivery date */}
      <div>
        <h3 className="font-semibold mb-3" style={{ fontSize: '13px', color: '#191917' }}>Delivery By</h3>
        <input
          type="date"
          value={filters.deliveryDate}
          onChange={(e) => update({ deliveryDate: e.target.value })}
          min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
          className="w-full rounded-lg px-3 py-2 outline-none"
          style={{
            border: '1px solid #e8e8e4',
            fontSize: '13px',
          }}
        />
      </div>

      {/* Clear all */}
      <button
        onClick={() => {
          const cleared: FilterState = {
            categories: [],
            minPrice: 0,
            maxPrice: 500000,
            ratings: [],
            colors: [],
            fabrics: [],
            styles: [],
            deliveryDate: '',
          }
          setFilters(cleared)
          onFiltersChange(cleared)
        }}
        className="w-full py-2.5 rounded-full font-medium text-sm"
        style={{
          border: '1.5px solid #e8e8e4',
          background: 'transparent',
          color: '#888',
          transition: 'border-color 0.2s',
        }}
        onMouseOver={(e) => (e.currentTarget.style.borderColor = '#191917')}
        onMouseOut={(e) => (e.currentTarget.style.borderColor = '#e8e8e4')}
      >
        Clear All Filters
      </button>
    </div>
  )
}
