import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { db } from '../firebase/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { uploadImage } from '../utils/uploadImage'
import toast from 'react-hot-toast'

const categories = ['Vehicles', 'Real Estate', 'Instruments', 'Fashion', 'Electronics', 'Furniture', 'Sports', 'Toys & Games', 'Other']
const categoryEmojis = {
  'Vehicles': '🚗', 'Real Estate': '🏠', 'Instruments': '🎸',
  'Fashion': '👗', 'Electronics': '📱', 'Furniture': '🪑',
  'Sports': '⚽', 'Toys & Games': '🧸', 'Other': '📦'
}
const conditions = ['Brand New', 'Like New', 'Good', 'Fair', 'For Parts']

const SellItem = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const [form, setForm] = useState({
    title: '', category: '', condition: 'Good', desc: '',
    price: '', city: '', phone: '',
    isBidding: false, minBidIncrement: '500', negotiable: true,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const processImage = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Please upload an image file!'); return }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB!'); return }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleImageChange = (e) => processImage(e.target.files[0])

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    processImage(e.dataTransfer.files[0])
  }

  const handleStep1 = (e) => {
    e.preventDefault()
    if (!form.title || !form.category || !form.desc) { toast.error('Please fill in all fields!'); return }
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!currentUser) { toast.error('Please login to list an item!'); navigate('/login'); return }
    if (!form.price || !form.city || !form.phone) { toast.error('Please fill in all fields!'); return }

    setLoading(true)
    let imageUrl = null
    try {
      if (imageFile) {
        setUploadingImage(true)
        toast.loading('Uploading image...', { id: 'img' })
        imageUrl = await uploadImage(imageFile)
        toast.dismiss('img')
        toast.success('Image uploaded! ✅')
        setUploadingImage(false)
      }

      const docRef = await addDoc(collection(db, 'listings'), {
        title: form.title, category: form.category, condition: form.condition,
        desc: form.desc, price: Number(form.price), city: form.city,
        phone: form.phone, isBidding: form.isBidding, negotiable: form.negotiable,
        minBidIncrement: form.isBidding ? Number(form.minBidIncrement) : 0,
        emoji: categoryEmojis[form.category] || '📦',
        imageUrl, sellerId: currentUser.uid,
        sellerEmail: currentUser.email, bids: [],
        createdAt: serverTimestamp(),
      })

      toast.success('Item listed successfully! 🎉')
      navigate(`/product/${docRef.id}`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to list item. Please try again.')
    } finally {
      setLoading(false)
      setUploadingImage(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764',
    color: 'white', fontSize: '14px', outline: 'none',
    transition: 'border-color 0.2s', fontFamily: 'inherit', boxSizing: 'border-box',
  }
  const labelStyle = { display: 'block', fontSize: '13px', fontWeight: 600, color: '#9ca3af', marginBottom: '8px' }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#12002E', color: 'white' }}>
      <style>{`
        input:focus, textarea:focus, select:focus {
          border-color: #a855f7 !important;
          box-shadow: 0 0 0 3px rgba(168,85,247,0.15) !important;
        }
        @keyframes floatBg { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        .step-dot { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; transition:all 0.3s; }
        .step-line { flex:1; height:2px; border-radius:2px; transition:background 0.3s; }
      `}</style>

      {/* Floating bg items */}
      {['🏷️', '📸'].map((e, i) => (
        <div key={i} style={{
          position: 'fixed', fontSize: '160px', opacity: 0.05,
          top: ['10%', '60%'][i], left: ['-5%', '85%'][i],
          pointerEvents: 'none', userSelect: 'none',
          animation: `floatBg ${5 + i}s ease-in-out ${i}s infinite`
        }}>{e}</div>
      ))}

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 900, marginBottom: '8px' }}>List Your Item 🏷️</h1>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>Reach thousands of buyers — list in under 2 minutes</p>
        </div>

        {/* Step Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
          {[1, 2].map((s, i) => (
            <>
              <div key={s} className="step-dot" style={{
                background: step >= s ? 'linear-gradient(135deg,#ec4899,#a855f7)' : 'rgba(255,255,255,0.08)',
                color: step >= s ? 'white' : '#6b7280',
                boxShadow: step >= s ? '0 4px 16px rgba(168,85,247,0.4)' : 'none'
              }}>{s}</div>
              {i === 0 && <div className="step-line" style={{ background: step >= 2 ? '#a855f7' : '#3b0764' }} />}
            </>
          ))}
        </div>

        <div style={{
          background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
          borderRadius: '24px', padding: '40px', backdropFilter: 'blur(12px)'
        }}>

          {/* ===== STEP 1 ===== */}
          {step === 1 && (
            <form onSubmit={handleStep1}>
              <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px' }}>📝 Step 1 — Item Details</h2>

              {/* IMAGE UPLOAD */}
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>Product Photo (optional)</label>

                {imagePreview ? (
                  // Show preview
                  <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '2px solid #a855f7' }}>
                    <img src={imagePreview} alt="preview"
                      style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }} />
                    <div style={{
                      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: 0, transition: 'opacity 0.2s'
                    }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '0'}
                    >
                      <label htmlFor="imageUpload" style={{
                        padding: '10px 20px', borderRadius: '10px',
                        background: 'rgba(168,85,247,0.9)', color: 'white',
                        fontWeight: 700, cursor: 'pointer', fontSize: '14px'
                      }}>📷 Change Photo</label>
                    </div>
                    <button type="button" onClick={() => { setImageFile(null); setImagePreview(null) }}
                      style={{
                        position: 'absolute', top: '10px', right: '10px',
                        background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%',
                        width: '32px', height: '32px', color: 'white', fontSize: '16px',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>✕</button>
                  </div>
                ) : (
                  // Upload zone
                  <label htmlFor="imageUpload"
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', gap: '12px',
                      width: '100%', height: '180px', borderRadius: '16px',
                      border: `2px dashed ${dragOver ? '#a855f7' : '#3b0764'}`,
                      background: dragOver ? 'rgba(168,85,247,0.08)' : 'rgba(255,255,255,0.02)',
                      cursor: 'pointer', transition: 'all 0.2s', boxSizing: 'border-box'
                    }}
                  >
                    <span style={{ fontSize: '48px' }}>📸</span>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#a855f7', fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                        Click to upload or drag & drop
                      </p>
                      <p style={{ color: '#6b7280', fontSize: '12px' }}>JPG, PNG, WebP — max 5MB</p>
                    </div>
                  </label>
                )}
                <input id="imageUpload" type="file" accept="image/*"
                  onChange={handleImageChange} style={{ display: 'none' }} />
              </div>

              {/* Title */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Item Title</label>
                <input name="title" value={form.title} onChange={handleChange}
                  placeholder="e.g. Honda City 2020 Petrol Manual" style={inputStyle} />
              </div>

              {/* Category */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Category</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
                  {categories.map(cat => (
                    <div key={cat} onClick={() => setForm(p => ({ ...p, category: cat }))}
                      style={{
                        padding: '12px 8px', borderRadius: '12px', textAlign: 'center',
                        border: `1px solid ${form.category === cat ? '#a855f7' : '#3b0764'}`,
                        background: form.category === cat ? 'rgba(168,85,247,0.12)' : 'rgba(255,255,255,0.03)',
                        cursor: 'pointer', transition: 'all 0.2s', fontSize: '13px', fontWeight: 600,
                        boxShadow: form.category === cat ? '0 0 16px rgba(168,85,247,0.2)' : 'none'
                      }}>
                      <div style={{ fontSize: '24px', marginBottom: '4px' }}>{categoryEmojis[cat]}</div>
                      {cat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Condition</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {conditions.map(c => (
                    <button key={c} type="button" onClick={() => setForm(p => ({ ...p, condition: c }))}
                      style={{
                        padding: '8px 16px', borderRadius: '999px', fontSize: '13px', fontWeight: 600,
                        border: `1px solid ${form.condition === c ? '#a855f7' : '#3b0764'}`,
                        background: form.condition === c ? 'rgba(168,85,247,0.15)' : 'transparent',
                        color: form.condition === c ? '#a855f7' : '#9ca3af',
                        cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s'
                      }}>{c}</button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '28px' }}>
                <label style={labelStyle}>Description</label>
                <textarea name="desc" value={form.desc} onChange={handleChange}
                  placeholder="Describe your item — condition, features, reason for selling..."
                  rows={4} style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} />
              </div>

              <button type="submit" style={{
                width: '100%', padding: '15px', borderRadius: '12px',
                background: 'linear-gradient(135deg,#ec4899,#a855f7)',
                color: 'white', fontWeight: 700, fontSize: '16px',
                border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                boxShadow: '0 8px 24px rgba(168,85,247,0.35)', transition: 'transform 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >Continue to Pricing →</button>
            </form>
          )}

          {/* ===== STEP 2 ===== */}
          {step === 2 && (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <button type="button" onClick={() => setStep(1)} style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764',
                  borderRadius: '10px', color: 'white', padding: '8px 14px',
                  cursor: 'pointer', fontFamily: 'inherit', fontSize: '14px'
                }}>← Back</button>
                <h2 style={{ fontSize: '20px', fontWeight: 800 }}>💰 Step 2 — Pricing & Contact</h2>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Price (₹)</label>
                <input name="price" type="number" value={form.price} onChange={handleChange}
                  placeholder="Enter your asking price" style={inputStyle} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <div style={{
                    width: '48px', height: '26px', borderRadius: '999px',
                    background: form.negotiable ? 'linear-gradient(135deg,#ec4899,#a855f7)' : '#3b0764',
                    position: 'relative', transition: 'background 0.3s', flexShrink: 0, cursor: 'pointer'
                  }} onClick={() => setForm(p => ({ ...p, negotiable: !p.negotiable }))}>
                    <div style={{
                      position: 'absolute', top: '3px', left: form.negotiable ? '25px' : '3px',
                      width: '20px', height: '20px', borderRadius: '50%', background: 'white',
                      transition: 'left 0.3s', boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                    }} />
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#9ca3af' }}>Price is negotiable</span>
                </label>
              </div>

              <div style={{
                background: 'rgba(236,72,153,0.06)', border: '1px solid rgba(236,72,153,0.2)',
                borderRadius: '14px', padding: '20px', marginBottom: '20px'
              }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', marginBottom: form.isBidding ? '16px' : '0' }}>
                  <div style={{
                    width: '48px', height: '26px', borderRadius: '999px',
                    background: form.isBidding ? 'linear-gradient(135deg,#ec4899,#a855f7)' : '#3b0764',
                    position: 'relative', transition: 'background 0.3s', flexShrink: 0, cursor: 'pointer'
                  }} onClick={() => setForm(p => ({ ...p, isBidding: !p.isBidding }))}>
                    <div style={{
                      position: 'absolute', top: '3px', left: form.isBidding ? '25px' : '3px',
                      width: '20px', height: '20px', borderRadius: '50%', background: 'white',
                      transition: 'left 0.3s', boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                    }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'white' }}>🔴 Enable Live Bidding</div>
                    <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>Let buyers compete — get the best price!</div>
                  </div>
                </label>
                {form.isBidding && (
                  <div>
                    <label style={labelStyle}>Minimum Bid Increment (₹)</label>
                    <input name="minBidIncrement" type="number" value={form.minBidIncrement}
                      onChange={handleChange} placeholder="e.g. 500" style={inputStyle} />
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>City / Location</label>
                <input name="city" value={form.city} onChange={handleChange}
                  placeholder="e.g. Mumbai, Bangalore..." style={inputStyle} />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>Contact Phone Number</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                  placeholder="+91 98765 43210" style={inputStyle} />
              </div>

              {/* Preview */}
              <div style={{
                background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.2)',
                borderRadius: '14px', padding: '16px', marginBottom: '24px'
              }}>
                <p style={{ color: '#a855f7', fontSize: '12px', fontWeight: 700, marginBottom: '10px', letterSpacing: '1px' }}>LISTING PREVIEW</p>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  {imagePreview ? (
                    <img src={imagePreview} alt="preview"
                      style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                  ) : (
                    <div style={{
                      width: '60px', height: '60px', borderRadius: '10px', flexShrink: 0,
                      background: 'rgba(168,85,247,0.1)', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: '28px'
                    }}>{categoryEmojis[form.category] || '📦'}</div>
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>{form.title || 'Your item title'}</p>
                    <p style={{ color: '#6b7280', fontSize: '13px' }}>{form.category} • {form.condition} • {form.city || 'Your city'}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{
                      fontSize: '20px', fontWeight: 900,
                      background: 'linear-gradient(90deg,#ec4899,#a855f7)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                    }}>{form.price ? `₹${Number(form.price).toLocaleString()}` : '₹0'}</p>
                    {form.isBidding && <p style={{ color: '#ec4899', fontSize: '11px' }}>🔴 LIVE BID</p>}
                  </div>
                </div>
              </div>

              {!currentUser && (
                <div style={{
                  background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.3)',
                  borderRadius: '12px', padding: '14px', marginBottom: '20px',
                  color: '#facc15', fontSize: '13px', fontWeight: 600, textAlign: 'center'
                }}>⚠️ You need to login to list an item</div>
              )}

              <button type="submit" disabled={loading} style={{
                width: '100%', padding: '15px', borderRadius: '12px',
                background: loading ? '#3b0764' : 'linear-gradient(135deg,#ec4899,#a855f7)',
                color: 'white', fontWeight: 700, fontSize: '16px',
                border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', boxShadow: '0 8px 24px rgba(168,85,247,0.35)'
              }}>
                {loading ? (uploadingImage ? '📸 Uploading image...' : '⏳ Publishing...') : '🚀 Publish Listing'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default SellItem