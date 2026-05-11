import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SearchWidget from '../components/search/SearchWidget'
import StickySearchBar from '../components/search/StickySearchBar'
import SectionBanner from '../components/sections/SectionBanner'
import ProductGrid from '../components/sections/ProductGrid'
import CategorySlider from '../components/sections/CategorySlider'
import WhereFromSlider from '../components/sections/WhereFromSlider'
import {
  mockProducts,
  mockCategories,
  mockCulturalGroups,
} from '../lib/mockData'
import { Product } from '../types'

const WORDS = ['Tailors', 'Fabrics', 'Ready Made', 'Style', 'Ronsho']

function getProductsByCategory(cat: Product['category'], count = 8) {
  const filtered = mockProducts.filter((p) => p.category === cat)
  while (filtered.length < count) {
    filtered.push(...mockProducts.slice(0, count - filtered.length))
  }
  return filtered.slice(0, count)
}

function measureWord(w: string): number {
  const t = document.createElement('span')
  t.style.cssText = 'position:absolute;visibility:hidden;top:-9999px;font-size:64px;font-weight:500;font-family:GCArturm,sans-serif;white-space:nowrap;'
  t.textContent = w
  document.body.appendChild(t)
  const wd = t.offsetWidth
  document.body.removeChild(t)
  return wd
}

export default function Home() {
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

    wrap.style.width = measureWord(WORDS[0]) + 'px'

    const timer = setInterval(() => {
      const ni = (idxRef.current + 1) % WORDS.length
      const nw = WORDS[ni]
      nxt.textContent = nw
      nxt.style.transition = 'none'
      nxt.style.transform = 'translateY(0)'
      nxt.style.opacity = '1'
      nxt.getBoundingClientRect() // force reflow
      requestAnimationFrame(() => {
        wrap.style.width = measureWord(nw) + 'px'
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
    return () => clearInterval(timer)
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

  const discountedProducts = getProductsByCategory('discounted')
  const newProducts = [...mockProducts.filter((p) => p.category === 'new'), ...mockProducts.slice(0, 8)].slice(0, 8)
  const menProducts = getProductsByCategory('men')
  const womenProducts = getProductsByCategory('women')
  const kidsProducts = getProductsByCategory('kids')
  const coupleProducts = getProductsByCategory('couple')
  const corporateProducts = getProductsByCategory('corporate')
  const sectionImages = mockProducts.map((p) => p.images[0])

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

      {/* ── DISCOUNTED ── */}
      <div className="sec">
        <div className="sh">
          <h2 className="st">Discounted Items %</h2>
          <Link className="sa" to="/search?category=discounted">See All &#8594;</Link>
        </div>
        <ProductGrid products={discountedProducts} />
      </div>

      {/* ── NEW ARRIVALS ── */}
      <div className="sec">
        <SectionBanner
          title="New Arrivals"
          gradient="linear-gradient(135deg, #FF698D, #FF55E0)"
          circleImages={sectionImages.slice(0, 4)}
        />
        <ProductGrid products={newProducts} />
      </div>

      {/* ── CATEGORY SLIDER (dark) ── */}
      <CategorySlider categories={mockCategories} />

      {/* ── MEN ── */}
      <div className="sec">
        <SectionBanner
          title="Men"
          gradient="linear-gradient(135deg, #5A8FFF, #8EB4FF)"
          circleImages={sectionImages.slice(4, 8)}
        />
        <ProductGrid products={menProducts} />
      </div>

      {/* ── WOMEN ── */}
      <div className="sec">
        <SectionBanner
          title="Women"
          gradient="linear-gradient(135deg, #FF5F8F, #FF9DC6)"
          circleImages={sectionImages.slice(8, 12)}
        />
        <ProductGrid products={womenProducts} />
      </div>

      {/* ── KIDS ── */}
      <div className="sec">
        <SectionBanner
          title="Kids"
          gradient="linear-gradient(135deg, #8BFFA0, #FDFF8B)"
          circleImages={sectionImages.slice(0, 4)}
          titleColor="#191917"
        />
        <ProductGrid products={kidsProducts} />
      </div>

      {/* ── COUPLE ── */}
      <div className="sec">
        <SectionBanner
          title="Couple"
          gradient="linear-gradient(135deg, #FF8C5A, #FF5F8F)"
          circleImages={sectionImages.slice(4, 8)}
        />
        <ProductGrid products={coupleProducts} />
      </div>

      {/* ── CORPORATE ── */}
      <div className="sec">
        <SectionBanner
          title="Corporate"
          gradient="linear-gradient(135deg, #1a1a1a, #3a3a3a)"
          circleImages={sectionImages.slice(8, 12)}
        />
        <ProductGrid products={corporateProducts} />
      </div>

      {/* ── WHERE FROM (dark) ── */}
      <WhereFromSlider groups={mockCulturalGroups} />

      {/* ── APP CTA ── */}
      <div className="ac-wrap" style={{ background: '#0d0d0d' }}>
        <div className="ac">
          <div className="ac-img">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=420&auto=format&fit=crop"
              alt="Fashion model"
            />
          </div>
          <div className="acd">
            <h2>Your Style.<br />Your Culture.<br />Your Ronsho.</h2>
            <p>Sign up today and connect with the best tailors, discover authentic fabrics, and celebrate Nigerian fashion like never before.</p>
            <div className="ac-actions">
              <button className="bsu">Sign Up Free</button>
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
