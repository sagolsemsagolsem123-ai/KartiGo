import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { db } from '../firebase/firebase'
import { doc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const demoListings = {
  'd1': { id: 'd1', title: 'Honda City 2020 - Petrol', price: 850000, category: 'Vehicles', city: 'Mumbai', isBidding: true, emoji: '🚗', desc: 'Well maintained, single owner, 45000 km driven. Full service history available. All papers clear. Excellent condition inside and out.', condition: 'Good', phone: '+91 98765 43210', sellerEmail: 'seller@example.com', negotiable: true, bids: [{ amount: 860000, bidderEmail: 'buyer1@email.com' }, { amount: 875000, bidderEmail: 'buyer2@email.com' }] },
  'd2': { id: 'd2', title: 'Fender Stratocaster Guitar', price: 45000, category: 'Instruments', city: 'Bangalore', isBidding: true, emoji: '🎸', desc: 'Vintage 1978 sunburst Fender Stratocaster. Excellent condition with original case. A rare find for serious musicians and collectors.', condition: 'Like New', phone: '+91 91234 56789', sellerEmail: 'guitarist@example.com', negotiable: false, bids: [] },
  'd3': { id: 'd3', title: '2BHK Flat for Sale', price: 4500000, category: 'Real Estate', city: 'Pune', isBidding: false, emoji: '🏠', desc: 'Spacious 2BHK flat in prime location. 1200 sqft, 3rd floor, east facing. Gated community with gym and swimming pool.', condition: 'Good', phone: '+91 99887 76655', sellerEmail: 'realty@example.com', negotiable: true, bids: [] },
  'd4': { id: 'd4', title: 'iPhone 15 Pro Max 256GB', price: 95000, category: 'Electronics', city: 'Delhi', isBidding: false, emoji: '📱', desc: 'Brand new sealed box, space black. Indian warranty. Bill and all accessories included.', condition: 'Brand New', phone: '+91 98001 12345', sellerEmail: 'phones@example.com', negotiable: false, bids: [] },
}

const ProductDetail = () => {
  const { id } = useParams()
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bidAmount, setBidAmount] = useState('')
  const [bidding, setBidding] = useState(false)
  const [tab, setTab] = useState('details')

  useEffect(() => {
    const fetch = async () => {
      try {
        if (id.startsWith('d')) {
          setListing(demoListings[id] || null)
        } else {
          const snap = await getDoc(doc(db, 'listings', id))
          if (snap.exists()) setListing({ id: snap.id, ...snap.data() })
        }
      } catch {
        setListing(demoListings[id] || null)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const highestBid = listing?.bids?.length > 0
    ? Math.max(...listing.bids.map(b => b.amount))
    : listing?.price

  const handleBid = async () => {
    if (!currentUser) { toast.error('Please login to place a bid!'); navigate('/login'); return }
    if (!bidAmount || isNaN(bidAmount)) { toast.error('Enter a valid bid amount!'); return }
    const amount = Number(bidAmount)
    if (amount <= highestBid) { toast.error(`Your bid must be higher than ₹${highestBid?.toLocaleString()}!`); return }

    setBidding(true)
    try {
      if (!id.startsWith('d')) {
        await updateDoc(doc(db, 'listings', id), {
          bids: arrayUnion({ amount, bidderEmail: currentUser.email, time: new Date().toISOString() })
        })
        setListing(prev => ({ ...prev, bids: [...(prev.bids || []), { amount, bidderEmail: currentUser.email }] }))
      } else {
        setListing(prev => ({ ...prev, bids: [...(prev.bids || []), { amount, bidderEmail: currentUser?.email || 'you@email.com' }] }))
      }
      toast.success(`Bid of ₹${amount.toLocaleString()} placed! 🎉`)
      setBidAmount('')
    } catch {
      toast.error('Failed to place bid. Try again.')
    } finally {
      setBidding(false)
    }
  }

  const formatPrice = (p) => {
    if (!p) return '₹0'
    if (p >= 100000) return `₹${(p / 100000).toFixed(1)}L`
    if (p >= 1000) return `₹${(p / 1000).toFixed(0)}K`
    return `₹${p}`
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#12002E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
        <p style={{ color: '#6b7280' }}>Loading...</p>
      </div>
    </div>
  )

  if (!listing) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#12002E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
        <h2 style={{ marginBottom: '8px' }}>Listing not found</h2>
        <Link to="/listings" style={{ color: '#a855f7' }}>← Back to listings</Link>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#12002E', color: 'white' }}>

      <style>{`
        .tab-btn {
          padding: 10px 24px; border-radius: 999px; font-size: 14px;
          font-weight: 600; cursor: pointer; border: none;
          font-family: inherit; transition: all 0.2s;
        }
        .bid-input:focus { border-color: #a855f7 !important; box-shadow: 0 0 0 3px rgba(168,85,247,0.15) !important; outline: none; }
      `}</style>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Back button */}
        <Link to="/listings" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          color: '#6b7280', textDecoration: 'none', fontSize: '14px',
          marginBottom: '32px', transition: 'color 0.2s'
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'white'}
          onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
        >← Back to Listings</Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>

          {/* LEFT — Image + Details */}
          <div>
            {/* Image */}
            <div style={{
              height: '380px', borderRadius: '24px',
              background: 'linear-gradient(135deg, #1e0050, #3a0080)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '120px', marginBottom: '24px',
              border: '1px solid #3b0764', position: 'relative', overflow: 'hidden'
            }}>
              {listing.imageUrl ? (
                <img src={listing.imageUrl} alt={listing.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ filter: 'drop-shadow(0 16px 48px rgba(168,85,247,0.6))' }}>
                  {listing.emoji || '📦'}
                </span>
              )}

              {listing.isBidding && (
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  padding: '6px 16px', borderRadius: '999px',
                  background: 'rgba(236,72,153,0.15)',
                  border: '1px solid rgba(236,72,153,0.5)',
                  color: '#ec4899', fontSize: '13px', fontWeight: 700,
                  backdropFilter: 'blur(8px)'
                }}>🔴 LIVE AUCTION</div>
              )}
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
              {['details', 'bids'].map(t => (
                <button key={t} className="tab-btn"
                  onClick={() => setTab(t)}
                  style={{
                    background: tab === t ? 'linear-gradient(135deg,#ec4899,#a855f7)' : 'rgba(255,255,255,0.05)',
                    color: tab === t ? 'white' : '#9ca3af',
                    boxShadow: tab === t ? '0 4px 16px rgba(168,85,247,0.3)' : 'none',
                    border: tab === t ? 'none' : '1px solid #3b0764'
                  }}
                >
                  {t === 'details' ? '📋 Details' : `🏆 Bids (${listing.bids?.length || 0})`}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {tab === 'details' && (
              <div style={{
                background: 'rgba(26,0,64,0.85)', border: '1px solid #3b0764',
                borderRadius: '20px', padding: '28px', backdropFilter: 'blur(12px)'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '16px', color: '#a855f7' }}>Item Description</h3>
                <p style={{ color: '#9ca3af', lineHeight: 1.8, fontSize: '15px', marginBottom: '24px' }}>{listing.desc}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {[
                    { label: 'Category', value: listing.category },
                    { label: 'Condition', value: listing.condition || 'Not specified' },
                    { label: 'Location', value: listing.city },
                    { label: 'Negotiable', value: listing.negotiable ? '✅ Yes' : '❌ No' },
                    { label: 'Listed by', value: listing.sellerEmail?.split('@')[0] },
                    { label: 'Listing ID', value: `#${listing.id?.slice(0, 8)}` },
                  ].map(item => (
                    <div key={item.label} style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '12px', padding: '14px'
                    }}>
                      <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '4px', fontWeight: 600 }}>{item.label}</p>
                      <p style={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'bids' && (
              <div style={{
                background: 'rgba(26,0,64,0.85)', border: '1px solid #3b0764',
                borderRadius: '20px', padding: '28px', backdropFilter: 'blur(12px)'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '20px', color: '#a855f7' }}>
                  🏆 Bid History
                </h3>
                {!listing.isBidding ? (
                  <p style={{ color: '#6b7280', textAlign: 'center', padding: '32px 0' }}>
                    This listing does not have bidding enabled.
                  </p>
                ) : listing.bids?.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '32px 0' }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎯</div>
                    <p style={{ color: '#6b7280' }}>No bids yet — be the first to bid!</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[...listing.bids].reverse().map((bid, i) => (
                      <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '14px 18px', borderRadius: '12px',
                        background: i === 0 ? 'rgba(168,85,247,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${i === 0 ? '#a855f7' : '#3b0764'}`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {i === 0 && <span>👑</span>}
                          <div>
                            <p style={{ fontSize: '13px', fontWeight: 600, color: i === 0 ? 'white' : '#9ca3af' }}>
                              {bid.bidderEmail?.split('@')[0] || 'Anonymous'}
                            </p>
                            {i === 0 && <p style={{ fontSize: '11px', color: '#a855f7' }}>Highest bidder</p>}
                          </div>
                        </div>
                        <p style={{
                          fontSize: '18px', fontWeight: 900,
                          color: i === 0 ? '#ec4899' : '#9ca3af'
                        }}>₹{bid.amount?.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT — Price + Actions */}
          <div style={{ position: 'sticky', top: '88px' }}>
            <div style={{
              background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
              borderRadius: '24px', padding: '28px', backdropFilter: 'blur(12px)',
              marginBottom: '16px'
            }}>
              {/* Title */}
              <h1 style={{ fontSize: '22px', fontWeight: 900, marginBottom: '8px', lineHeight: 1.3 }}>
                {listing.title}
              </h1>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '4px 12px', borderRadius: '999px', fontSize: '12px',
                  background: 'rgba(168,85,247,0.12)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)'
                }}>{listing.category}</span>
                <span style={{
                  padding: '4px 12px', borderRadius: '999px', fontSize: '12px',
                  background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid #3b0764'
                }}>📍 {listing.city}</span>
              </div>

              {/* Price */}
              <div style={{
                background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)',
                borderRadius: '16px', padding: '20px', marginBottom: '20px'
              }}>
                <p style={{ color: '#6b7280', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
                  {listing.isBidding ? 'CURRENT HIGHEST BID' : 'ASKING PRICE'}
                </p>
                <p style={{
                  fontSize: '36px', fontWeight: 900,
                  background: 'linear-gradient(90deg, #ec4899, #a855f7)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                }}>
                  {formatPrice(listing.isBidding ? highestBid : listing.price)}
                </p>
                {listing.isBidding && (
                  <p style={{ color: '#6b7280', fontSize: '12px', marginTop: '4px' }}>
                    Starting price: {formatPrice(listing.price)}
                  </p>
                )}
                {listing.negotiable && !listing.isBidding && (
                  <p style={{ color: '#25d366', fontSize: '12px', marginTop: '6px', fontWeight: 600 }}>
                    ✅ Price is negotiable
                  </p>
                )}
              </div>

              {/* Bid Box */}
              {listing.isBidding && (
                <div style={{
                  background: 'rgba(236,72,153,0.06)', border: '1px solid rgba(236,72,153,0.2)',
                  borderRadius: '16px', padding: '20px', marginBottom: '20px'
                }}>
                  <p style={{ color: '#ec4899', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
                    🔴 Place Your Bid
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      className="bid-input"
                      type="number"
                      value={bidAmount}
                      onChange={e => setBidAmount(e.target.value)}
                      placeholder={`Min ₹${(highestBid + 1).toLocaleString()}`}
                      style={{
                        flex: 1, padding: '12px 14px', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.06)', border: '1px solid #3b0764',
                        color: 'white', fontSize: '14px', fontFamily: 'inherit',
                        transition: 'border-color 0.2s'
                      }}
                    />
                    <button onClick={handleBid} disabled={bidding}
                      style={{
                        padding: '12px 18px', borderRadius: '10px',
                        background: bidding ? '#3b0764' : 'linear-gradient(135deg,#ec4899,#a855f7)',
                        color: 'white', fontWeight: 700, fontSize: '14px',
                        border: 'none', cursor: bidding ? 'not-allowed' : 'pointer',
                        fontFamily: 'inherit', whiteSpace: 'nowrap'
                      }}
                    >{bidding ? '⏳' : '🏆 Bid'}</button>
                  </div>
                  <p style={{ color: '#6b7280', fontSize: '11px', marginTop: '8px' }}>
                    {listing.bids?.length || 0} bids so far
                  </p>
                </div>
              )}

              {/* Contact */}
              <a href={`tel:${listing.phone}`} style={{
                display: 'block', width: '100%', padding: '14px',
                borderRadius: '12px', textAlign: 'center',
                background: 'linear-gradient(135deg, #25d366, #128c7e)',
                color: 'white', textDecoration: 'none',
                fontWeight: 700, fontSize: '15px', marginBottom: '10px',
                boxShadow: '0 4px 16px rgba(37,211,102,0.25)',
                transition: 'transform 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >📞 Call Seller</a>

              <a href={`https://wa.me/${listing.phone?.replace(/\D/g, '')}`}
                target="_blank" rel="noreferrer"
                style={{
                  display: 'block', width: '100%', padding: '14px',
                  borderRadius: '12px', textAlign: 'center',
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  color: '#25d366', textDecoration: 'none',
                  fontWeight: 700, fontSize: '15px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,211,102,0.18)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(37,211,102,0.1)'}
              >💬 WhatsApp Seller</a>
            </div>

            {/* Safety tip */}
            <div style={{
              background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.2)',
              borderRadius: '16px', padding: '16px'
            }}>
              <p style={{ color: '#facc15', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>🛡️ Safety Tips</p>
              <ul style={{ color: '#6b7280', fontSize: '12px', paddingLeft: '16px', lineHeight: 1.8, margin: 0 }}>
                <li>Meet in a public place</li>
                <li>Inspect item before paying</li>
                <li>Never pay in advance</li>
                <li>Use Kartigo delivery for safety</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail