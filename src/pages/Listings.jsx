import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../firebase/firebase'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'

const categories = ['All', 'Vehicles', 'Real Estate', 'Instruments', 'Fashion', 'Electronics', 'Furniture', 'Sports', 'Toys & Games']

const categoryIcons = {
  'All': '🏪', 'Vehicles': '🚗', 'Real Estate': '🏠', 'Instruments': '🎸',
  'Fashion': '👗', 'Electronics': '📱', 'Furniture': '🪑', 'Sports': '⚽', 'Toys & Games': '🧸'
}

// Demo listings shown when no real listings exist yet
const demoListings = [
  { id: 'd1', title: 'Honda City 2020 - Petrol', price: 850000, category: 'Vehicles', city: 'Mumbai', isBidding: true, emoji: '🚗', desc: 'Well maintained, single owner, 45000 km driven.' },
  { id: 'd2', title: 'Fender Stratocaster Guitar', price: 45000, category: 'Instruments', city: 'Bangalore', isBidding: true, emoji: '🎸', desc: 'Vintage 1978 sunburst. Excellent condition.' },
  { id: 'd3', title: '2BHK Flat for Sale', price: 4500000, category: 'Real Estate', city: 'Pune', isBidding: false, emoji: '🏠', desc: 'Spacious 2BHK flat in prime location.' },
  { id: 'd4', title: 'iPhone 15 Pro Max 256GB', price: 95000, category: 'Electronics', city: 'Delhi', isBidding: false, emoji: '📱', desc: 'Brand new sealed box, space black.' },
  { id: 'd5', title: 'Designer Lehenga Set', price: 12000, category: 'Fashion', city: 'Jaipur', isBidding: true, emoji: '👗', desc: 'Beautifully embroidered bridal lehenga.' },
  { id: 'd6', title: 'Royal Enfield Thunderbird', price: 120000, category: 'Vehicles', city: 'Chennai', isBidding: true, emoji: '🏍️', desc: '2019 model, 30000 km, good condition.' },
  { id: 'd7', title: 'Teak Wood Dining Table', price: 35000, category: 'Furniture', city: 'Kochi', isBidding: false, emoji: '🪑', desc: '6-seater pure teak wood dining set.' },
  { id: 'd8', title: 'Sony PlayStation 5', price: 55000, category: 'Electronics', city: 'Hyderabad', isBidding: true, emoji: '🎮', desc: 'PS5 disc edition with 2 controllers.' },
]

const Listings = () => {
  const [listings, setListings] = useState([])
  const [filtered, setFiltered] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const q = query(collection(db, 'listings'), orderBy('createdAt', 'desc'))
        const snap = await getDocs(q)
        const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setListings(data.length > 0 ? data : demoListings)
      } catch {
        setListings(demoListings)
      } finally {
        setLoading(false)
      }
    }
    fetchListings()
  }, [])

  useEffect(() => {
    let result = [...listings]
    if (activeCategory !== 'All') {
      result = result.filter(l => l.category === activeCategory)
    }
    if (search.trim()) {
      result = result.filter(l =>
        l.title?.toLowerCase().includes(search.toLowerCase()) ||
        l.city?.toLowerCase().includes(search.toLowerCase())
      )
    }
    if (sortBy === 'price_low') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price_high') result.sort((a, b) => b.price - a.price)
    setFiltered(result)
  }, [listings, activeCategory, search, sortBy])

  const formatPrice = (price) => {
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)}L`
    if (price >= 1000) return `₹${(price / 1000).toFixed(0)}K`
    return `₹${price}`
  }

  return (
    <div style={{ backgroundColor: '#12002E', minHeight: '100vh', color: 'white' }}>

      <style>{`
        .listing-card {
          background: rgba(26,0,64,0.85);
          border: 1px solid #3b0764;
          border-radius: 20px;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
          cursor: pointer;
          text-decoration: none;
          color: white;
          display: block;
          backdrop-filter: blur(10px);
        }
        .listing-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: #a855f7;
          box-shadow: 0 20px 48px rgba(168,85,247,0.25);
        }
        .cat-pill {
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid #3b0764;
          background: rgba(255,255,255,0.03);
          color: #9ca3af;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          font-family: inherit;
        }
        .cat-pill:hover {
          border-color: #a855f7;
          color: white;
        }
        .cat-pill.active {
          background: linear-gradient(135deg, #ec4899, #a855f7);
          border-color: transparent;
          color: white;
          box-shadow: 0 4px 16px rgba(168,85,247,0.3);
        }
        .search-input:focus {
          border-color: #a855f7 !important;
          box-shadow: 0 0 0 3px rgba(168,85,247,0.15) !important;
          outline: none;
        }
      `}</style>

      {/* HEADER */}
      <div style={{
        background: 'rgba(26,0,64,0.6)', borderBottom: '1px solid #3b0764',
        padding: '40px 24px 32px', backdropFilter: 'blur(12px)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(28px,5vw,44px)', fontWeight: 900, marginBottom: '8px' }}>
            Browse Listings 🛍️
          </h1>
          <p style={{ color: '#6b7280', fontSize: '15px', marginBottom: '28px' }}>
            Discover thousands of items from verified sellers near you
          </p>

          {/* Search + Sort */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <input
              className="search-input"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍  Search listings, cities..."
              style={{
                flex: 1, minWidth: '200px', padding: '13px 18px',
                borderRadius: '12px', background: 'rgba(255,255,255,0.06)',
                border: '1px solid #3b0764', color: 'white',
                fontSize: '14px', fontFamily: 'inherit',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
            />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                padding: '13px 18px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid #3b0764', color: 'white',
                fontSize: '14px', fontFamily: 'inherit', cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="newest" style={{ background: '#12002E' }}>Newest First</option>
              <option value="price_low" style={{ background: '#12002E' }}>Price: Low to High</option>
              <option value="price_high" style={{ background: '#12002E' }}>Price: High to Low</option>
            </select>
          </div>

          {/* Category Pills */}
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {categoryIcons[cat]} {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* LISTINGS GRID */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Results count */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Showing <span style={{ color: 'white', fontWeight: 700 }}>{filtered.length}</span> listings
            {activeCategory !== 'All' && <span style={{ color: '#a855f7' }}> in {activeCategory}</span>}
          </p>
          <Link to="/sell" style={{
            padding: '10px 22px', borderRadius: '999px',
            background: 'linear-gradient(135deg, #ec4899, #a855f7)',
            color: 'white', textDecoration: 'none',
            fontSize: '13px', fontWeight: 700,
            boxShadow: '0 4px 16px rgba(168,85,247,0.3)'
          }}>+ List an Item</Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
            <p>Loading listings...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ color: 'white', marginBottom: '8px' }}>No listings found</h3>
            <p>Try a different category or search term</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {filtered.map((listing, i) => (
              <Link to={`/product/${listing.id}`} key={listing.id} className="listing-card"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Image / Emoji area */}
                <div style={{
                  height: '180px', background: 'linear-gradient(135deg, #1e0050, #3a0080)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '72px', position: 'relative',
                  borderBottom: '1px solid #3b0764'
                }}>
                  {listing.imageUrl ? (
                    <img src={listing.imageUrl} alt={listing.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ filter: 'drop-shadow(0 8px 24px rgba(168,85,247,0.5))' }}>
                      {listing.emoji || categoryIcons[listing.category] || '📦'}
                    </span>
                  )}

                  {/* Bidding badge */}
                  {listing.isBidding && (
                    <div style={{
                      position: 'absolute', top: '12px', right: '12px',
                      padding: '4px 12px', borderRadius: '999px',
                      background: 'rgba(236,72,153,0.15)',
                      border: '1px solid rgba(236,72,153,0.4)',
                      color: '#ec4899', fontSize: '11px', fontWeight: 700,
                      backdropFilter: 'blur(8px)'
                    }}>🔴 LIVE BID</div>
                  )}

                  {/* Category badge */}
                  <div style={{
                    position: 'absolute', top: '12px', left: '12px',
                    padding: '4px 12px', borderRadius: '999px',
                    background: 'rgba(168,85,247,0.15)',
                    border: '1px solid rgba(168,85,247,0.3)',
                    color: '#a855f7', fontSize: '11px', fontWeight: 700,
                    backdropFilter: 'blur(8px)'
                  }}>{listing.category}</div>
                </div>

                {/* Info */}
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '8px', lineHeight: 1.3 }}>
                    {listing.title}
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '16px', lineHeight: 1.5 }}>
                    {listing.desc?.slice(0, 70)}{listing.desc?.length > 70 ? '...' : ''}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{
                        fontSize: '20px', fontWeight: 900,
                        background: 'linear-gradient(90deg, #ec4899, #a855f7)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                      }}>
                        {formatPrice(listing.price)}
                      </div>
                      {listing.isBidding && (
                        <div style={{ color: '#6b7280', fontSize: '11px', marginTop: '2px' }}>Starting bid</div>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6b7280', fontSize: '13px' }}>
                      <span>📍</span>
                      <span>{listing.city}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Listings