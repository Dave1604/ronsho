import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const COLORS = [
  { name: 'Any Color', hex: 'any', swatch: 'conic-gradient(red,yellow,lime,aqua,blue,magenta,red)', textColor: 'rgba(255,255,255,0.5)' },
  { name: 'Purple',    hex: '#9C55F9', swatch: '#9C55F9',  textColor: '#9C55F9' },
  { name: 'Red',       hex: '#E53935', swatch: '#E53935',  textColor: '#E53935' },
  { name: 'Blue',      hex: '#1E88E5', swatch: '#1E88E5',  textColor: '#1E88E5' },
  { name: 'Green',     hex: '#43A047', swatch: '#43A047',  textColor: '#43A047' },
  { name: 'Yellow',    hex: '#FFC015', swatch: '#FFC015',  textColor: '#FFC015' },
  { name: 'Pink',      hex: '#FF698D', swatch: '#FF698D',  textColor: '#FF698D' },
  { name: 'Black',     hex: '#191917', swatch: '#191917',  textColor: '#ffffff', swatchBorder: 'rgba(255,255,255,.4)' },
  { name: 'White',     hex: '#FFFFFF', swatch: '#FFFFFF',  textColor: '#ffffff' },
]

export default function SearchWidget() {
  const [style, setStyle] = useState('')
  const [date, setDate] = useState('')
  const [colorOpen, setColorOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState(COLORS[0])
  const colorFieldRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (colorFieldRef.current && !colorFieldRef.current.contains(e.target as Node)) {
        setColorOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  function handleSearch() {
    const params = new URLSearchParams()
    if (style) params.set('q', style)
    if (date) params.set('date', date)
    if (selectedColor.hex !== 'any') params.set('color', selectedColor.hex)
    navigate(`/search?${params.toString()}`)
  }

  return (
    <div className="hs">
      {/* Style */}
      <div className="sf">
        <label>Style</label>
        <input
          type="text"
          placeholder="Type in a Style e.g Agbada"
          value={style}
          onChange={e => setStyle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
      </div>

      <div className="sd" />

      {/* Delivery Date */}
      <div className="sf">
        <label>Delivery Date</label>
        <input
          type="text"
          id="date-input"
          placeholder="DD / MM / YYYY"
          value={date}
          onChange={e => setDate(e.target.value)}
          readOnly
          style={{ cursor: 'pointer' }}
          onClick={e => {
            const inp = e.currentTarget as HTMLInputElement
            // swap to date type so native picker opens
            inp.type = 'date'
            inp.focus()
          }}
          onBlur={e => {
            if (!e.currentTarget.value) e.currentTarget.type = 'text'
          }}
        />
      </div>

      <div className="sd" />

      {/* Color */}
      <div className={`sf sf-color${colorOpen ? ' open' : ''}`} ref={colorFieldRef}>
        <label>Color</label>
        <div
          className="color-row"
          onClick={e => { e.stopPropagation(); setColorOpen(o => !o) }}
        >
          <span
            className="color-swatch"
            style={{ background: selectedColor.swatch, border: selectedColor.swatchBorder ? `3px solid ${selectedColor.swatchBorder}` : '3px solid white' }}
          />
          <input
            className="color-input"
            type="text"
            placeholder="Any Color"
            value={selectedColor.hex === 'any' ? '' : selectedColor.name}
            readOnly
            style={{ color: selectedColor.textColor }}
          />
        </div>
        <span className="chevron-icon">&#8964;</span>
        <div className="color-dropdown">
          {COLORS.map(c => (
            <div
              key={c.name}
              className="color-opt"
              onClick={e => { e.stopPropagation(); setSelectedColor(c); setColorOpen(false) }}
            >
              <span
                className="color-opt-swatch"
                style={{ background: c.swatch, border: c.swatchBorder ? `2px solid ${c.swatchBorder}` : '2px solid rgba(255,255,255,.2)' }}
              />
              <span className="color-opt-name">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search button */}
      <button className="bs" onClick={handleSearch}>
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>
        Search
      </button>
    </div>
  )
}
