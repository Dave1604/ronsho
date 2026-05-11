import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav>
      <div className="nl">
        <Link to="/">
          <img src="/logo.svg" alt="Ronsho" />
        </Link>
      </div>

      <ul className="nm">
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Explore</Link></li>
        <li><Link to="/tailors" className={location.pathname === '/tailors' ? 'active' : ''}>Tailors</Link></li>
        <li><Link to="/fabrics" className={location.pathname === '/fabrics' ? 'active' : ''}>Fabrics</Link></li>
        <li><Link to="/search" className={location.pathname === '/search' ? 'active' : ''}>Ready Made</Link></li>
      </ul>

      <div className="nr">
        <button className="btr">
          <img src="/try-on-btn.svg" alt="Try it on" />
        </button>
        <button className="bvd">Become a Vendor</button>
        <div className="ni">
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" x1="3" y1="6" x2="21" y2="6"/>
            <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>
    </nav>
  )
}
