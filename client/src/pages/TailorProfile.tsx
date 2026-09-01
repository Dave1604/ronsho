import { useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import RatingStars from '../components/ui/RatingStars'
import { mockReviews } from '../lib/mockData'
import { api } from '../lib/api'
import { useApi } from '../hooks/useApi'
import { ErrorState } from '../components/ui/DataStates'
import { Package } from '../types'

type Tab = 'overview' | 'portfolio' | 'reviews' | 'packages'

export default function TailorProfile() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [bookingStyle, setBookingStyle] = useState('')
  const [bookingFabric, setBookingFabric] = useState('')
  const [bookingDate, setBookingDate] = useState('')
  const [bookingNotes, setBookingNotes] = useState('')
  const [isSaved, setIsSaved] = useState(false)
  const orderRef = useRef<HTMLElement>(null)

  const { data: tailor, loading, error, refetch } = useApi(
    () => api.tailors.get(id!),
    [id]
  )

  const scrollToOrder = () => {
    orderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // ---- Loading / error / not-found states ----
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ background: '#191917', height: '340px' }} />
        <div style={{ padding: '40px var(--m)' }}>
          <div className="ronsho-shimmer rounded-2xl" style={{ height: '28px', width: '260px', marginBottom: '20px' }} />
          <div className="ronsho-shimmer rounded-2xl" style={{ height: '16px', width: '80%', marginBottom: '10px' }} />
          <div className="ronsho-shimmer rounded-2xl" style={{ height: '16px', width: '60%' }} />
        </div>
      </div>
    )
  }

  if (error || !tailor) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div style={{ paddingTop: '120px' }}>
          {error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : (
            <div className="text-center" style={{ padding: '64px 16px' }}>
              <h1 className="text-2xl font-bold mb-2">Tailor not found</h1>
              <p style={{ color: '#888', marginBottom: '16px' }}>This tailor may no longer be available.</p>
              <Link to="/tailors" className="font-medium" style={{ color: '#FF698D' }}>← Back to Tailors</Link>
            </div>
          )}
        </div>
        <Footer />
      </div>
    )
  }

  const activePackage = selectedPackage || tailor.packages[1] || tailor.packages[0]

  const ratingBreakdown = [5, 4, 3, 2, 1].map((r) => {
    const count = mockReviews.filter((rv) => rv.rating === r).length
    return { rating: r, count, percent: mockReviews.length ? (count / mockReviews.length) * 100 : 0 }
  })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero section */}
      <div
        style={{
          background: '#191917',
          paddingTop: '100px',
          paddingLeft: 'var(--m)',
          paddingRight: 'var(--m)',
          paddingBottom: '40px',
        }}
      >
        {/* Breadcrumb */}
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '24px' }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.4)' }}>Home</Link>
          <span className="mx-2">›</span>
          <Link to="/tailors" style={{ color: 'rgba(255,255,255,0.4)' }}>Tailors</Link>
          <span className="mx-2">›</span>
          <span style={{ color: 'rgba(255,255,255,0.7)' }}>{tailor.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Profile photo */}
          <div className="flex-shrink-0">
            <div
              className="relative"
              style={{ width: '160px', height: '160px' }}
            >
              <img
                src={tailor.logoUrl || 'https://images.pexels.com/photos/27898171/pexels-photo-27898171.jpeg?auto=compress&cs=tinysrgb&w=160'}
                alt={tailor.name}
                className="w-full h-full object-cover rounded-[18px]"
              />
              {tailor.verified && (
                <div
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: '#22C55E', border: '3px solid #191917' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-white font-bold" style={{ fontSize: '32px' }}>{tailor.name}</h1>
              {tailor.verified && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(34,197,94,0.15)', color: '#22C55E', fontSize: '12px' }}
                >
                  Verified Tailor
                </span>
              )}
              {tailor.featured && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(255,192,21,0.15)', color: '#FFC015', fontSize: '12px' }}
                >
                  Featured
                </span>
              )}
            </div>

            {/* Tagline (bio excerpt) */}
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', marginBottom: '16px', maxWidth: '600px' }}>
              {tailor.bio.split('.')[0]}.
            </p>

            {/* Meta row */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {tailor.location}
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                {tailor.responseTime} response
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Member since {tailor.memberSince}
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                Speaks {tailor.languages.join(', ')}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => navigate(`/tailors/${id}/order`)}
                className="rounded-full font-semibold"
                style={{ height: '48px', padding: '0 32px', background: '#FFC015', color: '#191917', fontSize: '15px' }}
              >
                Start Custom Order
              </button>
              <button
                className="rounded-full font-medium"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  background: 'transparent',
                  color: '#fff',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  fontSize: '15px',
                }}
              >
                Send Message
              </button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="rounded-full font-medium flex items-center gap-2"
                style={{
                  height: '48px',
                  padding: '0 20px',
                  background: 'transparent',
                  color: isSaved ? '#FF698D' : 'rgba(255,255,255,0.6)',
                  border: `1.5px solid ${isSaved ? '#FF698D' : 'rgba(255,255,255,0.3)'}`,
                  fontSize: '15px',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill={isSaved ? '#FF698D' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {isSaved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="sticky z-20 border-b"
        style={{
          top: '0',
          background: 'white',
          borderColor: '#e8e8e4',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        }}
      >
        <div
          className="flex items-center justify-center gap-12 py-4"
          style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
        >
          {[
            { label: 'Orders', value: tailor.ordersCompleted.toLocaleString() },
            { label: 'Reviews', value: tailor.reviewCount.toLocaleString() },
            { label: 'Avg Rating', value: tailor.rating.toString() },
            { label: 'Avg Delivery', value: tailor.deliveryDays },
            { label: 'Experience', value: `${new Date().getFullYear() - parseInt(tailor.memberSince)} yrs` },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="font-bold" style={{ fontSize: '20px' }}>{value}</div>
              <div style={{ fontSize: '12px', color: '#888' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky tabs */}
      <div
        className="sticky z-10 bg-white border-b"
        style={{ top: '73px', borderColor: '#e8e8e4' }}
      >
        <div
          className="flex gap-1"
          style={{ paddingLeft: 'var(--m)', paddingRight: 'var(--m)' }}
        >
          {(['overview', 'portfolio', 'reviews', 'packages'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="py-4 px-5 font-medium capitalize transition-colors relative"
              style={{
                fontSize: '15px',
                color: activeTab === tab ? '#191917' : '#888',
                borderBottom: activeTab === tab ? '2.5px solid #191917' : '2.5px solid transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main content + sidebar */}
      <div
        className="flex gap-8 items-start"
        style={{
          paddingLeft: 'var(--m)',
          paddingRight: 'var(--m)',
          paddingTop: '40px',
          paddingBottom: '64px',
        }}
      >
        {/* Content */}
        <div className="flex-1 min-w-0">

          {/* Overview tab */}
          {activeTab === 'overview' && (
            <div>
              <section className="mb-10">
                <h2 className="font-bold mb-4" style={{ fontSize: '20px' }}>About {tailor.name}</h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#555', maxWidth: '680px' }}>
                  {tailor.bio}
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-bold mb-4" style={{ fontSize: '20px' }}>Specialties</h2>
                <div className="flex flex-wrap gap-2">
                  {tailor.specialties.map((s) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-full font-medium"
                      style={{
                        background: '#FFC015',
                        color: '#191917',
                        fontSize: '14px',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              {/* Portfolio preview */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold" style={{ fontSize: '20px' }}>Portfolio</h2>
                  <button onClick={() => setActiveTab('portfolio')} style={{ fontSize: '13px', color: '#FF698D', fontWeight: 500 }}>
                    View All →
                  </button>
                </div>
                <div className="rg grid gap-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  {tailor.portfolioImages.slice(0, 6).map((img, idx) => (
                    <div key={idx} className="rounded-[12px] overflow-hidden" style={{ aspectRatio: '1', cursor: 'pointer' }}>
                      <img src={img} alt={`Portfolio ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Portfolio tab */}
          {activeTab === 'portfolio' && (
            <div>
              <h2 className="font-bold mb-6" style={{ fontSize: '20px' }}>Portfolio ({tailor.portfolioImages.length} photos)</h2>
              <div className="rg grid gap-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {tailor.portfolioImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="rounded-[14px] overflow-hidden"
                    style={{ aspectRatio: '4/5', cursor: 'pointer' }}
                  >
                    <img
                      src={img}
                      alt={`Portfolio ${idx + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews tab */}
          {activeTab === 'reviews' && (
            <div>
              <h2 className="font-bold mb-6" style={{ fontSize: '20px' }}>
                Reviews ({mockReviews.length})
              </h2>

              {/* Rating summary */}
              <div className="flex gap-8 mb-8 p-6 rounded-[16px]" style={{ background: '#f9f9f8' }}>
                <div className="text-center flex-shrink-0">
                  <div style={{ fontSize: '56px', fontWeight: 700, lineHeight: 1 }}>{tailor.rating}</div>
                  <RatingStars rating={tailor.rating} size={16} showNumber={false} />
                  <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>{tailor.reviewCount} reviews</div>
                </div>
                <div className="flex-1">
                  {ratingBreakdown.map(({ rating: r, count, percent }) => (
                    <div key={r} className="flex items-center gap-3 mb-2">
                      <span style={{ fontSize: '13px', color: '#555', minWidth: '20px' }}>{r}</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFC015"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <div className="flex-1 rounded-full overflow-hidden" style={{ height: '8px', background: '#e8e8e4' }}>
                        <div style={{ width: `${percent}%`, height: '100%', background: '#FFC015', borderRadius: '999px' }} />
                      </div>
                      <span style={{ fontSize: '12px', color: '#888', minWidth: '20px' }}>{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review cards */}
              <div className="flex flex-col gap-6">
                {mockReviews.map((review) => (
                  <div key={review.id} className="pb-6" style={{ borderBottom: '1px solid #e8e8e4' }}>
                    <div className="flex items-center gap-3 mb-3">
                      {review.userAvatar && (
                        <img src={review.userAvatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover" />
                      )}
                      <div>
                        <div className="font-semibold" style={{ fontSize: '14px' }}>{review.userName}</div>
                        <div style={{ fontSize: '12px', color: '#aaa' }}>
                          {new Date(review.createdAt).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                      <div className="ml-auto">
                        <RatingStars rating={review.rating} size={13} showNumber={false} />
                      </div>
                    </div>
                    <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.7 }}>{review.comment}</p>
                    {review.images && review.images.length > 0 && (
                      <div className="flex gap-2 mt-3">
                        {review.images.map((img, i) => (
                          <img key={i} src={img} alt="" className="rounded-lg object-cover" style={{ width: '72px', height: '72px' }} />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Packages tab */}
          {activeTab === 'packages' && (
            <div>
              <h2 className="font-bold mb-6" style={{ fontSize: '20px' }}>Packages</h2>
              <div className="rg grid gap-5" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {tailor.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-[20px] p-6 cursor-pointer transition-all"
                    style={{
                      border: `2px solid ${selectedPackage?.id === pkg.id ? '#FFC015' : '#e8e8e4'}`,
                      background: selectedPackage?.id === pkg.id ? 'rgba(255,192,21,0.04)' : 'white',
                      boxShadow: selectedPackage?.id === pkg.id ? '0 4px 20px rgba(255,192,21,0.15)' : 'none',
                    }}
                    onClick={() => setSelectedPackage(pkg)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="font-semibold px-3 py-1 rounded-full text-sm"
                        style={{
                          background: pkg.name === 'Basic' ? '#f5f5f5' : pkg.name === 'Premium' ? '#9C55F9' : '#191917',
                          color: pkg.name === 'Basic' ? '#555' : '#fff',
                        }}
                      >
                        {pkg.name}
                      </span>
                      {selectedPackage?.id === pkg.id && (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#FFC015' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                      )}
                    </div>
                    <div className="font-bold mb-1" style={{ fontSize: '28px' }}>₦{pkg.price.toLocaleString()}</div>
                    <div style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>Delivery in {pkg.deliveryDays} days</div>
                    <ul className="flex flex-col gap-2">
                      {pkg.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2" style={{ fontSize: '13px', color: '#555' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <button
                      className="w-full mt-5 rounded-full font-semibold"
                      style={{
                        height: '44px',
                        background: selectedPackage?.id === pkg.id ? '#FFC015' : 'transparent',
                        color: selectedPackage?.id === pkg.id ? '#191917' : '#191917',
                        border: `1.5px solid ${selectedPackage?.id === pkg.id ? '#FFC015' : '#e8e8e4'}`,
                        fontSize: '14px',
                      }}
                      onClick={() => setSelectedPackage(pkg)}
                    >
                      {selectedPackage?.id === pkg.id ? 'Selected' : 'Select Package'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking sidebar */}
        <aside
          ref={orderRef}
          className="flex-shrink-0 hidden lg:block"
          style={{
            width: '340px',
            position: 'sticky',
            top: '140px',
          }}
        >
          {/* Package selector */}
          <div
            className="rounded-[20px] p-6 mb-5"
            style={{ border: '1.5px solid #e8e8e4' }}
          >
            <h3 className="font-bold mb-4" style={{ fontSize: '16px' }}>Select Package</h3>
            <div className="flex gap-2 mb-4">
              {tailor.packages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: activePackage.id === pkg.id ? '#191917' : '#f5f5f5',
                    color: activePackage.id === pkg.id ? '#fff' : '#555',
                    fontSize: '12px',
                  }}
                >
                  {pkg.name}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-baseline mb-4">
              <span className="font-bold" style={{ fontSize: '28px' }}>₦{activePackage.price.toLocaleString()}</span>
              <span style={{ fontSize: '13px', color: '#888' }}>{activePackage.deliveryDays} days delivery</span>
            </div>

            <ul className="flex flex-col gap-2 mb-5">
              {activePackage.features.map((feat, i) => (
                <li key={i} className="flex items-center gap-2" style={{ fontSize: '13px', color: '#555' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Booking form */}
          <div
            className="rounded-[20px] p-6"
            style={{ border: '1.5px solid #e8e8e4' }}
          >
            <h3 className="font-bold mb-1" style={{ fontSize: '16px' }}>Start your custom order</h3>
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>
              Tell {tailor.name} what you want made. You'll add measurements at the next step.
            </p>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block font-medium mb-1.5" style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Style / Outfit Type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Agbada, Senator, Bridal gown..."
                  value={bookingStyle}
                  onChange={(e) => setBookingStyle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                  style={{ border: '1.5px solid #e8e8e4', fontSize: '14px' }}
                />
              </div>

              <div>
                <label className="block font-medium mb-1.5" style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Fabric Preference
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ankara, Lace, Aso-oke..."
                  value={bookingFabric}
                  onChange={(e) => setBookingFabric(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                  style={{ border: '1.5px solid #e8e8e4', fontSize: '14px' }}
                />
              </div>

              <div>
                <label className="block font-medium mb-1.5" style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Delivery Date
                </label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min={new Date(Date.now() + 86400000 * activePackage.deliveryDays).toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                  style={{ border: '1.5px solid #e8e8e4', fontSize: '14px' }}
                />
              </div>

              <div>
                <label className="block font-medium mb-1.5" style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Additional Notes
                </label>
                <textarea
                  placeholder="Measurements, special requests..."
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl outline-none resize-none text-sm"
                  style={{ border: '1.5px solid #e8e8e4', fontSize: '14px' }}
                />
              </div>

              {/* Escrow trust badge */}
              <div
                className="flex items-start gap-2.5 rounded-xl p-3"
                style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p style={{ fontSize: '12px', color: '#15803D', lineHeight: 1.5 }}>
                  <strong>Payment protected.</strong> Ronsho holds your money in escrow and only releases it to the tailor once you confirm delivery.
                </p>
              </div>

              <button
                onClick={() => navigate(`/tailors/${id}/order`, {
                  state: {
                    style: bookingStyle,
                    fabric: bookingFabric,
                    deliveryDate: bookingDate,
                    packageId: activePackage.id,
                    startStep: 2,
                  },
                })}
                className="w-full rounded-full font-semibold"
                style={{ height: '50px', background: '#FFC015', color: '#191917', fontSize: '16px' }}
              >
                Continue to Measurements → ₦{activePackage.price.toLocaleString()}
              </button>
              <p style={{ fontSize: '11px', color: '#aaa', textAlign: 'center' }}>
                No charge yet — you'll review everything before paying.
              </p>
            </div>
          </div>

          {/* Details card */}
          <div
            className="rounded-[16px] p-4 mt-4"
            style={{ background: '#f9f9f8' }}
          >
            <div className="flex flex-col gap-2">
              {[
                { label: 'Delivery', value: tailor.deliveryDays },
                { label: 'Response', value: tailor.responseTime },
                { label: 'Orders done', value: tailor.ordersCompleted.toLocaleString() },
                { label: 'Languages', value: tailor.languages.join(', ') },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span style={{ fontSize: '13px', color: '#888' }}>{label}</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#191917' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  )
}
