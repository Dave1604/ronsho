import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../lib/cart'
import { useAuth } from '../../lib/auth'

const LINKS = [
  ['/', 'Explore'],
  ['/tailors', 'Tailors'],
  ['/fabrics', 'Fabrics'],
  ['/search', 'Ready Made'],
]

export default function Navbar() {
  const location = useLocation()
  const { count, open } = useCart()
  const { user, openAuth, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const initial = (user?.user_metadata?.full_name || user?.email || '?').charAt(0).toUpperCase()

  useEffect(() => setNavOpen(false), [location.pathname])

  return (
    <nav>
      <div className="nl">
        <Link to="/">
          <img src="/logo.svg" alt="Ronsho" />
        </Link>
      </div>

      <ul className="nm">
        {LINKS.map(([to, label]) => (
          <li key={to}><Link to={to} className={location.pathname === to ? 'active' : ''}>{label}</Link></li>
        ))}
      </ul>

      <div className="nr">
        <button className="btr">
          <img src="/try-on-btn.svg" alt="Try it on" />
        </button>
        <Link to="/vendor" className="bvd">Become a Vendor</Link>
        <div className="ni">
          <button onClick={open} aria-label="Open cart" style={{ position: 'relative', display: 'flex', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" x1="3" y1="6" x2="21" y2="6"/>
              <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {count > 0 && (
              <span style={{ position: 'absolute', top: '-6px', right: '-7px', background: '#FFC015', color: '#191917', fontSize: '10px', fontWeight: 700, minWidth: '17px', height: '17px', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{count}</span>
            )}
          </button>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setMenuOpen((v) => !v)} aria-label="Account" className="flex items-center justify-center rounded-full" style={{ width: '34px', height: '34px', background: '#FFC015', color: '#191917', fontWeight: 700, fontSize: '14px', border: 'none', cursor: 'pointer' }}>
                {initial}
              </button>
              {menuOpen && (
                <div style={{ position: 'absolute', top: '44px', right: 0, background: '#fff', borderRadius: '14px', boxShadow: '0 12px 40px rgba(0,0,0,0.2)', padding: '8px', minWidth: '200px', zIndex: 120 }}>
                  <div style={{ padding: '10px 12px', borderBottom: '1px solid #f0f0ec' }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#191917' }}>{user.user_metadata?.full_name || 'Signed in'}</p>
                    <p style={{ fontSize: '12px', color: '#999', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</p>
                  </div>
                  <button onClick={() => { setMenuOpen(false); signOut() }} style={{ width: '100%', textAlign: 'left', padding: '10px 12px', fontSize: '13px', color: '#c0392b', background: 'none', border: 'none', cursor: 'pointer' }}>Sign out</button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={openAuth} aria-label="Sign in" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                <path stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" cx="12" cy="7" r="4"/>
              </svg>
            </button>
          )}
        </div>
        <button className="nb" onClick={() => setNavOpen((v) => !v)} aria-label={navOpen ? 'Close menu' : 'Open menu'} aria-expanded={navOpen}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinecap="round">
            {navOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" /></>}
          </svg>
        </button>
      </div>

      {navOpen && (
        <div className="nd">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} className={location.pathname === to ? 'active' : ''}>{label}</Link>
          ))}
          <Link to="/vendor" className="bvd">Become a Vendor</Link>
        </div>
      )}
    </nav>
  )
}
