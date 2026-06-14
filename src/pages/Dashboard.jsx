import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { db } from '../firebase/firebase'
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('listings')
  const [myListings, setMyListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    if (!currentUser) {
      navigate('/login')
      return
    }
    fetchMyListings()
  }, [currentUser])

  const fetchMyListings = async () => {
    setLoading(true)
    try {
      const q = query(collection(db, 'listings'), where('sellerId', '==', currentUser.uid))
      const snap = await getDocs(q)
      setMyListings(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (err) {
      console.error(err)
      toast.error('Failed to load listings')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return
    setDeleting(id)
    try {
      await deleteDoc(doc(db, 'listings', id))
      setMyListings(prev => prev.filter(l => l.id !== id))
      toast.success('Listing deleted!')
    } catch {
      toast.error('Failed to delete listing')
    } finally {
      setDeleting(null)
    }
  }

  const handleLogout = async () => {
    const { auth } = await import('../firebase/firebase')
    const { signOut } = await import('firebase/auth')
    await signOut(auth)
    toast.success('Logged out!')
    navigate('/')
  }

  const formatPrice = (p) => {
    if (!p) return '₹0'
    if (p >= 100000) return `₹${(p / 100000).toFixed(1)}L`
    if (p >= 1000) return `₹${(p / 1000).toFixed(0)}K`
    return `₹${p}`
  }

  const totalBids = myListings.reduce((acc, l) => acc + (l.bids?.length || 0), 0)
  const activeAuctions = myListings.filter(l => l.isBidding).length

  if (!currentUser) return null

  return (
    <div style={{
      backgroundColor: '#12002E',
      minHeight: '100vh',
      color: 'white',
      paddingBottom: '80px'
    }}>
      <style>{`
        .dash-tab {
          padding: 10px 24px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
          border: 1px solid #3b0764;
        }
        .listing-row {
          background: rgba(26,0,64,0.85);
          border: 1px solid #3b0764;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: border-color 0.2s;
          flex-wrap: wrap;
        }
        .listing-row:hover { border-color: #a855f7; }
      `}</style>

      {/* DASHBOARD HEADER */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(26,0,64,0.9), rgba(18,0,46,0.95))',
        borderBottom: '1px solid #3b0764',
        padding: '40px 24px 32px',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          {/* User Info Row */}
          <div style={{
            display: 'flex', alignItems: 'center',
            gap: '20px', marginBottom: '36px', flexWrap: 'wrap'
          }}>
            <div style={{
              width: '72px', height: '72px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #ec4899, #a855f7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '28px', fontWeight: 900, flexShrink: 0,
              boxShadow: '0 8px 32px rgba(168,85,247,0.4)',
              border: '3px solid rgba(168,85,247,0.3)'
            }}>
              {currentUser.email?.[0]?.toUpperCase() || '?'}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 'clamp(20px,4vw,30px)', fontWeight: 900, marginBottom: '6px' }}>
                My Dashboard 👤
              </h1>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>{currentUser.email}</p>
            </div>
            <Link to="/sell" style={{
              padding: '12px 24px', borderRadius: '999px',
              background: 'linear-gradient(135deg, #ec4899, #a855f7)',
              color: 'white', textDecoration: 'none',
              fontWeight: 700, fontSize: '14px',
              boxShadow: '0 4px 16px rgba(168,85,247,0.35)',
              whiteSpace: 'nowrap', flexShrink: 0
            }}>+ List New Item</Link>
          </div>

          {/* Stats Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '16px'
          }}>
            {[
              { label: 'My Listings', value: myListings.length, icon: '🏷️', color: '#a855f7' },
              { label: 'Total Bids', value: totalBids, icon: '🏆', color: '#ec4899' },
              { label: 'Live Auctions', value: activeAuctions, icon: '🔴', color: '#facc15' },
              { label: 'Status', value: 'Active ✅', icon: '🛡️', color: '#25d366' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(26,0,64,0.8)',
                border: `1px solid ${s.color}44`,
                borderRadius: '16px',
                padding: '20px',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{
                  fontSize: '24px', fontWeight: 900,
                  color: s.color, marginBottom: '4px'
                }}>{s.value}</div>
                <div style={{ color: '#6b7280', fontSize: '13px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Tab Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {[
            { key: 'listings', label: '🏷️ My Listings' },
            { key: 'bids', label: '🏆 Bids Received' },
            { key: 'account', label: '⚙️ Account' },
          ].map(t => (
            <button key={t.key} className="dash-tab"
              onClick={() => setTab(t.key)}
              style={{
                background: tab === t.key
                  ? 'linear-gradient(135deg,#ec4899,#a855f7)'
                  : 'rgba(255,255,255,0.03)',
                color: tab === t.key ? 'white' : '#9ca3af',
                borderColor: tab === t.key ? 'transparent' : '#3b0764',
                boxShadow: tab === t.key ? '0 4px 16px rgba(168,85,247,0.3)' : 'none'
              }}
            >{t.label}</button>
          ))}
        </div>

        {/* ===== MY LISTINGS TAB ===== */}
        {tab === 'listings' && (
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                <p>Loading your listings...</p>
              </div>
            ) : myListings.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '80px 24px',
                background: 'rgba(26,0,64,0.6)', borderRadius: '24px',
                border: '2px dashed #3b0764'
              }}>
                <div style={{ fontSize: '72px', marginBottom: '20px' }}>📦</div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>
                  No listings yet
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '28px', fontSize: '15px' }}>
                  You haven't listed anything yet. Start selling today!
                </p>
                <Link to="/sell" style={{
                  padding: '14px 36px', borderRadius: '999px',
                  background: 'linear-gradient(135deg,#ec4899,#a855f7)',
                  color: 'white', textDecoration: 'none',
                  fontWeight: 700, fontSize: '15px',
                  boxShadow: '0 4px 16px rgba(168,85,247,0.35)'
                }}>+ List Your First Item</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '8px' }}>
                  You have <span style={{ color: 'white', fontWeight: 700 }}>{myListings.length}</span> listing{myListings.length !== 1 ? 's' : ''}
                </p>
                {myListings.map(listing => (
                  <div key={listing.id} className="listing-row">
                    {/* Thumbnail */}
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '14px', flexShrink: 0,
                      background: 'linear-gradient(135deg,#1e0050,#3a0080)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '32px', overflow: 'hidden'
                    }}>
                      {listing.imageUrl
                        ? <img src={listing.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        : (listing.emoji || '📦')}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: '160px' }}>
                      <h3 style={{
                        fontWeight: 700, fontSize: '16px', marginBottom: '6px',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                      }}>
                        {listing.title}
                      </h3>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <span style={{ color: '#6b7280', fontSize: '13px' }}>📍 {listing.city}</span>
                        <span style={{ color: '#6b7280', fontSize: '13px' }}>• {listing.category}</span>
                        {listing.isBidding && (
                          <span style={{ color: '#ec4899', fontSize: '13px', fontWeight: 600 }}>
                            🔴 Live Bid
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price & Bids */}
                    <div style={{ textAlign: 'center', flexShrink: 0 }}>
                      <div style={{
                        fontSize: '20px', fontWeight: 900,
                        background: 'linear-gradient(90deg,#ec4899,#a855f7)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                      }}>{formatPrice(listing.price)}</div>
                      <div style={{ color: '#6b7280', fontSize: '12px', marginTop: '2px' }}>
                        {listing.bids?.length || 0} bids
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                      <Link to={`/product/${listing.id}`} style={{
                        padding: '9px 18px', borderRadius: '10px',
                        background: 'rgba(168,85,247,0.1)',
                        border: '1px solid rgba(168,85,247,0.3)',
                        color: '#a855f7', textDecoration: 'none',
                        fontSize: '13px', fontWeight: 600,
                        transition: 'background 0.2s'
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,85,247,0.2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(168,85,247,0.1)'}
                      >👁️ View</Link>
                      <button
                        onClick={() => handleDelete(listing.id)}
                        disabled={deleting === listing.id}
                        style={{
                          padding: '9px 18px', borderRadius: '10px',
                          background: 'rgba(236,72,153,0.1)',
                          border: '1px solid rgba(236,72,153,0.3)',
                          color: '#ec4899', fontSize: '13px', fontWeight: 600,
                          cursor: deleting === listing.id ? 'not-allowed' : 'pointer',
                          fontFamily: 'inherit', transition: 'background 0.2s'
                        }}
                        onMouseEnter={e => { if (deleting !== listing.id) e.currentTarget.style.background = 'rgba(236,72,153,0.2)' }}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(236,72,153,0.1)'}
                      >
                        {deleting === listing.id ? '⏳' : '🗑️ Delete'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== BIDS RECEIVED TAB ===== */}
        {tab === 'bids' && (
          <div>
            {myListings.filter(l => l.bids?.length > 0).length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '80px 24px',
                background: 'rgba(26,0,64,0.6)', borderRadius: '24px',
                border: '2px dashed #3b0764'
              }}>
                <div style={{ fontSize: '72px', marginBottom: '20px' }}>🏆</div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>No bids yet</h3>
                <p style={{ color: '#6b7280', fontSize: '15px' }}>
                  Enable bidding on your listings to receive bids from buyers!
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {myListings.filter(l => l.bids?.length > 0).map(listing => (
                  <div key={listing.id} style={{
                    background: 'rgba(26,0,64,0.85)', border: '1px solid #3b0764',
                    borderRadius: '20px', padding: '28px'
                  }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px'
                    }}>
                      <div>
                        <h3 style={{ fontWeight: 700, fontSize: '17px', marginBottom: '4px' }}>
                          {listing.title}
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '13px' }}>
                          {listing.bids.length} bid{listing.bids.length !== 1 ? 's' : ''} received
                        </p>
                      </div>
                      <Link to={`/product/${listing.id}`} style={{
                        padding: '9px 18px', borderRadius: '10px',
                        background: 'rgba(168,85,247,0.1)',
                        border: '1px solid rgba(168,85,247,0.3)',
                        color: '#a855f7', textDecoration: 'none',
                        fontSize: '13px', fontWeight: 600
                      }}>View Listing</Link>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[...listing.bids]
                        .sort((a, b) => b.amount - a.amount)
                        .map((bid, i) => (
                          <div key={i} style={{
                            display: 'flex', justifyContent: 'space-between',
                            alignItems: 'center', padding: '14px 18px', borderRadius: '12px',
                            background: i === 0 ? 'rgba(168,85,247,0.1)' : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${i === 0 ? '#a855f7' : '#3b0764'}`
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: i === 0 ? 'linear-gradient(135deg,#ec4899,#a855f7)' : 'rgba(255,255,255,0.08)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '14px', fontWeight: 700
                              }}>
                                {i === 0 ? '👑' : `#${i + 1}`}
                              </div>
                              <div>
                                <p style={{ fontWeight: 600, fontSize: '14px', color: i === 0 ? 'white' : '#9ca3af' }}>
                                  {bid.bidderEmail?.split('@')[0] || 'Anonymous'}
                                </p>
                                {i === 0 && (
                                  <p style={{ color: '#a855f7', fontSize: '11px', marginTop: '2px' }}>
                                    👑 Highest bidder
                                  </p>
                                )}
                              </div>
                            </div>
                            <p style={{
                              fontSize: '20px', fontWeight: 900,
                              color: i === 0 ? '#ec4899' : '#9ca3af'
                            }}>
                              ₹{bid.amount?.toLocaleString()}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== ACCOUNT TAB ===== */}
        {tab === 'account' && (
          <div style={{ maxWidth: '540px' }}>
            <div style={{
              background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
              borderRadius: '24px', padding: '36px'
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '28px' }}>⚙️ Account Details</h3>

              {[
                { label: 'Email Address', value: currentUser.email, icon: '📧' },
                { label: 'Account ID', value: currentUser.uid?.slice(0, 20) + '...', icon: '🔑' },
                { label: 'Account Type', value: 'Customer Account', icon: '👤' },
                { label: 'Listings Created', value: myListings.length, icon: '🏷️' },
                { label: 'Total Bids Received', value: totalBids, icon: '🏆' },
                { label: 'Status', value: 'Active & Verified ✅', icon: '🛡️' },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '16px', borderRadius: '14px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid #3b0764', marginBottom: '12px'
                }}>
                  <span style={{ fontSize: '24px', flexShrink: 0 }}>{item.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: '#6b7280', fontSize: '12px', fontWeight: 600, marginBottom: '3px' }}>
                      {item.label}
                    </p>
                    <p style={{
                      color: 'white', fontSize: '14px', fontWeight: 600,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                    }}>{item.value}</p>
                  </div>
                </div>
              ))}

              <div style={{
                marginTop: '8px', padding: '20px', borderRadius: '16px',
                background: 'rgba(250,204,21,0.06)',
                border: '1px solid rgba(250,204,21,0.2)'
              }}>
                <p style={{ color: '#facc15', fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                  🛡️ Identity Verification
                </p>
                <p style={{ color: '#6b7280', fontSize: '13px', lineHeight: 1.7 }}>
                  Your ID has been submitted and is being reviewed. Verification is processed within 24 hours. You can still list and bid during this time.
                </p>
              </div>

              <button onClick={handleLogout} style={{
                width: '100%', marginTop: '28px', padding: '14px',
                borderRadius: '14px',
                background: 'rgba(236,72,153,0.08)',
                border: '1px solid rgba(236,72,153,0.3)',
                color: '#ec4899', fontWeight: 700, fontSize: '15px',
                cursor: 'pointer', fontFamily: 'inherit',
                transition: 'background 0.2s, transform 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(236,72,153,0.18)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(236,72,153,0.08)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >🚪 Logout from Kartigo</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard