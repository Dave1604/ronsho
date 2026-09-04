import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SearchWidget from '../components/search/SearchWidget'
import StickySearchBar from '../components/search/StickySearchBar'
import SectionBanner from '../components/sections/SectionBanner'
import ProductGrid from '../components/sections/ProductGrid'
import CategorySlider from '../components/sections/CategorySlider'
import WhereFromSlider from '../components/sections/WhereFromSlider'
import { SkeletonGrid, ErrorState } from '../components/ui/DataStates'
import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import {
  mockCategories,
  mockCulturalGroups,
} from '../lib/mockData'

const WORDS = ['Tailors', 'Fabrics', 'Ready Made', 'Style', 'Ronsho']

// The banner rows between the category slider and the cultural slider. Each one
// hides itself when its category has nothing in it — better an absent row than
// a heading over an empty grid.
interface CategoryRow {
  key: string
  title: string
  gradient: string
  titleColor?: string
}
const CATEGORY_ROWS: CategoryRow[] = [
  { key: 'men', title: 'Men', gradient: 'linear-gradient(135deg, #5A8FFF, #8EB4FF)' },
  { key: 'women', title: 'Women', gradient: 'linear-gradient(135deg, #FF5F8F, #FF9DC6)' },
  { key: 'kids', title: 'Kids', gradient: 'linear-gradient(135deg, #8BFFA0, #FDFF8B)', titleColor: '#191917' },
  { key: 'couple', title: 'Couple', gradient: 'linear-gradient(135deg, #FF8C5A, #FF5F8F)' },
  { key: 'corporate', title: 'Corporate', gradient: 'linear-gradient(135deg, #1a1a1a, #3a3a3a)' },
]

// Measure at the word's *rendered* size — the font-size shrinks on mobile, so a
// hardcoded 64px would size the wrap far too wide there.
function measureWord(w: string, fontSize: string): number {
  const t = document.createElement('span')
  t.style.cssText = `position:absolute;visibility:hidden;top:-9999px;font-size:${fontSize};font-weight:500;font-family:GCArturm,sans-serif;white-space:nowrap;`
  t.textContent = w
  document.body.appendChild(t)
  const wd = t.offsetWidth
  document.body.removeChild(t)
  return wd
}

export default function Home() {
  // One request for the whole catalogue, sliced per section below. Seven
  // category requests would be seven round trips on a slow connection.
  const { data, loading, error, refetch } = useApi(() => api.products.list({ pageSize: 100 }), [])
  const products = useMemo(() => data ?? [], [data])
  const byCategory = (cat: string) => products.filter((p) => p.category === cat)

  const heroRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const wordCurRef = useRef<HTMLSpanElement>(null)
  const wordNxtRef = useRef<HTMLSpanElement>(null)
  const wrapRef = useRef<HTMLSpanElement>(null)
  const idxRef = useRef(0)

  // Exact rotating word animation from HTML JS
  useEffect(() => {
    const wrap = wrapRef.current
    const cur = wordCurRef.current
    const nxt = wordNxtRef.current
    if (!wrap || !cur || !nxt) return

    // Fix the wrap to the widest word so it never resizes mid-swap (prevents
    // the rotating word from colliding with the text that follows it).
    const sizeWrap = () => {
      const fs = getComputedStyle(cur).fontSize
      wrap.style.width = Math.max(...WORDS.map((w) => measureWord(w, fs))) + 4 + 'px'
    }
    sizeWrap()
    window.addEventListener('resize', sizeWrap)

    const timer = setInterval(() => {
      const ni = (idxRef.current + 1) % WORDS.length
      const nw = WORDS[ni]
      nxt.textContent = nw
      nxt.style.transition = 'none'
      nxt.style.transform = 'translateY(0)'
      nxt.style.opacity = '1'
      nxt.getBoundingClientRect() // force reflow
      requestAnimationFrame(() => {
        cur.style.transition = 'transform 0.52s cubic-bezier(0.76,0,0.24,1),opacity 0.4s ease'
        cur.style.transform = 'translateY(-110%)'
        cur.style.opacity = '0'
        nxt.style.transition = 'transform 0.52s cubic-bezier(0.76,0,0.24,1)'
        nxt.style.transform = 'translateY(-110%)'
        setTimeout(() => {
          cur.textContent = nw
          cur.style.transition = 'none'
          cur.style.transform = 'translateY(0)'
          cur.style.opacity = '1'
          nxt.style.transition = 'none'
          nxt.style.transform = 'translateY(0)'
          nxt.textContent = ''
          idxRef.current = ni
        }, 540)
      })
    }, 2800)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', sizeWrap)
    }
  }, [])

  // Sticky search bar visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const bar = stickyRef.current
        if (bar) bar.classList.toggle('visible', !entry.isIntersecting)
      },
      { threshold: 0 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  const discountedProducts = byCategory('discounted')
  const newProducts = byCategory('new')

  return (
    <div>
      <Navbar />

      {/* ── HERO ── */}
      <section className="hero" ref={heroRef}>
        <div className="hi">
          <img src="/hero/hero1.jpg" alt="" />
          <img src="/hero/hero2.jpg" alt="" />
          <img src="/hero/hero3.jpg" alt="" />
        </div>
        <div className="ho" />
        <div className="hc">
          <div className="hero-search-wrap">
            <SearchWidget />
          </div>
          <div className="hero-tagline-wrap">
            <h1 className="ht">
              <span className="ht-shop">Shop</span>
              <span className="rotating-wrap" ref={wrapRef}>
                <span className="rotating-word" ref={wordCurRef}>{WORDS[0]}</span>
                <span className="rotating-word-next" ref={wordNxtRef} />
              </span>
              <span className="ht-rest">for Weddings, Events &amp; Anniversaries</span>
            </h1>
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <div className="pb-wrap">
        <div className="pb">
          <div className="pb-text">
            <h2>Shop items Up to <strong>90%</strong> OFF</h2>
            <p>Agbadas, Kaftans, Dresses, Two piece and More.</p>
          </div>
          <img className="pb-img" src="/promo-model.png" alt="90% off" />
        </div>
      </div>

      {error ? (
        <div className="sec">
          <ErrorState message={error} onRetry={refetch} />
        </div>
      ) : (
        <>
          {/* ── DISCOUNTED ── */}
          {(loading || discountedProducts.length > 0) && (
            <div className="sec">
              <div className="sh">
                <h2 className="st">Discounted Items %</h2>
                <Link className="sa" to="/search?category=discounted">See All &#8594;</Link>
              </div>
              {loading ? <SkeletonGrid count={4} columns={4} height={300} /> : <ProductGrid products={discountedProducts} />}
            </div>
          )}

          {/* ── NEW ARRIVALS ── */}
          {(loading || newProducts.length > 0) && (
            <div className="sec">
              <SectionBanner
                title="New Arrivals"
                gradient="linear-gradient(135deg, #FF698D, #FF55E0)"
                circleImages={newProducts.map((p) => p.images[0]).filter(Boolean).slice(0, 4)}
              />
              {loading ? <SkeletonGrid count={4} columns={4} height={300} /> : <ProductGrid products={newProducts} />}
            </div>
          )}

          {/* ── CATEGORY SLIDER (dark) ── */}
          <CategorySlider categories={mockCategories} />

          {/* ── MEN / WOMEN / KIDS / COUPLE / CORPORATE ── */}
          {CATEGORY_ROWS.map((row) => {
            const items = byCategory(row.key)
            if (!loading && items.length === 0) return null
            return (
              <div className="sec" key={row.key}>
                <SectionBanner
                  title={row.title}
                  gradient={row.gradient}
                  // Show this row's own products, so the Women banner isn't
                  // illustrated with menswear.
                  circleImages={items.map((p) => p.images[0]).filter(Boolean).slice(0, 4)}
                  titleColor={row.titleColor}
                />
                {loading ? <SkeletonGrid count={4} columns={4} height={300} /> : <ProductGrid products={items} />}
              </div>
            )
          })}
        </>
      )}

      {/* ── WHERE FROM (dark) ── */}
      <WhereFromSlider groups={mockCulturalGroups} />

      {/* ── APP CTA ── */}
      <div className="ac-wrap" style={{ background: '#0d0d0d' }}>
        <div className="ac">
          <div className="ac-img">
            <img
              src="https://images.pexels.com/photos/32853982/pexels-photo-32853982.jpeg?auto=compress&cs=tinysrgb&w=500"
              alt="Fashion model"
            />
          </div>
          <div className="acd">
            <h2>Your Style.<br />Your Culture.<br />Your Ronsho.</h2>
            <p>Connect with the best tailors, discover authentic fabrics, and shop ready-made Nigerian fashion — with every order protected by escrow.</p>
            <div className="ac-actions">
              <button className="bsu">Sign Up Free</button>
              <Link to="/tailors" className="bsu-alt">Explore Tailors</Link>
            </div>
            <div className="ac-trust">
              {['Escrow-protected payments', '200+ verified tailors', 'Nationwide delivery'].map((t) => (
                <span key={t} className="ac-chip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* ── STICKY SEARCH BAR ── */}
      <div className="sticky-search" ref={stickyRef}>
        <div className="sticky-search-input">
          <svg width="16" height="16" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Search styles, tailors, fabrics..." />
        </div>
        <button className="sticky-search-btn">Search</button>
      </div>
    </div>
  )
}
