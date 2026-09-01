import { Link } from 'react-router-dom'

const COLUMNS = [
  { title: 'Company', links: [['About Us', '/'], ['Our Team', '/'], ['Careers', '/'], ['Press', '/']] },
  { title: 'Marketplace', links: [['Find a Tailor', '/tailors'], ['Ready Made', '/search'], ['Fabrics', '/fabrics'], ['Become a Vendor', '/vendor']] },
  { title: 'Support', links: [['Help Center', '/'], ['Contact Us', '/'], ['Privacy Policy', '/'], ['Terms of Use', '/']] },
]

const SOCIALS = [
  { label: 'Instagram', path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .4 1.4.9.5.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.4 1-.9 1.4-.4.5-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.4-1.4-.9-.5-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.4-1 .9-1.4.4-.5.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2z M12 7.2a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6zm0 7.9a3.1 3.1 0 110-6.2 3.1 3.1 0 010 6.2zm4.9-8.1a1.1 1.1 0 100 2.3 1.1 1.1 0 000-2.3z' },
  { label: 'X', path: 'M17.5 3h3l-6.6 7.5L22 21h-6l-4.7-6.1L5.9 21H2.9l7-8L2 3h6.2l4.3 5.6L17.5 3zm-1 16h1.7L7.6 4.7H5.8L16.5 19z' },
  { label: 'TikTok', path: 'M16 3c.3 2.1 1.5 3.7 3.6 3.9v2.4c-1.3.1-2.5-.3-3.6-1v5.3c0 4-3.6 6.8-7.3 5.2-2.6-1.1-3.4-4.4-1.6-6.7 1-1.3 2.6-1.9 4.2-1.7v2.5c-.4-.1-.9-.1-1.3 0-1.2.3-1.8 1.5-1.3 2.6.5 1.2 2.2 1.4 3 .3.3-.4.4-.8.4-1.3V3H16z' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0d0d0d', color: '#fff' }}>
      <div style={{ padding: '56px var(--m) 0', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '40px' }} className="ft-grid">
        {/* Brand + newsletter */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/logo.svg" alt="Ronsho" style={{ height: '28px' }} />
          </div>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, maxWidth: '300px', marginBottom: '20px' }}>
            Nigeria&rsquo;s trusted fashion marketplace — connecting you with skilled tailors, authentic fabrics, and ready-made style, protected by escrow.
          </p>
          <p style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Get style drops & offers</p>
          <div className="flex gap-2" style={{ maxWidth: '320px' }}>
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 rounded-full outline-none"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', padding: '11px 16px', fontSize: '13px' }}
            />
            <button className="rounded-full font-semibold flex-shrink-0" style={{ background: '#FFC015', color: '#191917', padding: '0 20px', fontSize: '13px' }}>Subscribe</button>
          </div>
          <div className="flex gap-3 mt-5">
            {SOCIALS.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} onClick={(e) => e.preventDefault()}
                className="flex items-center justify-center rounded-full"
                style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>{col.title}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Trust / payments row */}
      <div style={{ padding: '28px var(--m)', marginTop: '40px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
        className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          Secure escrow payments — your money is protected until delivery
        </div>
        <div className="flex items-center gap-2">
          {['Paystack', 'Visa', 'Mastercard', 'Verve', 'Bank Transfer'].map((p) => (
            <span key={p} style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '6px', padding: '5px 10px', whiteSpace: 'nowrap' }}>{p}</span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: '18px var(--m)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
        className="flex items-center justify-between flex-wrap gap-2">
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>© 2026 Ronsho. All rights reserved.</p>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>Proudly made in Nigeria</p>
      </div>
    </footer>
  )
}
