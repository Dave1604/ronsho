import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface StickySearchBarProps {
  visible: boolean
}

export default function StickySearchBar({ visible }: StickySearchBarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center py-4 px-4"
      style={{
        background: 'rgba(21,21,21,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.4s ease',
      }}
    >
      <div
        className="flex items-center rounded-full overflow-hidden"
        style={{
          maxWidth: '600px',
          width: '100%',
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.15)',
          height: '50px',
        }}
      >
        <svg
          className="ml-4 flex-shrink-0"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          placeholder="Search styles, fabrics, tailors..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-white placeholder-white/40 outline-none px-3"
          style={{ fontSize: '15px' }}
        />
        <button
          onClick={handleSearch}
          className="h-full px-6 font-semibold text-sm flex-shrink-0"
          style={{
            background: '#FFC015',
            color: '#191917',
            borderRadius: '0 999px 999px 0',
          }}
        >
          Search
        </button>
      </div>
    </div>
  )
}
