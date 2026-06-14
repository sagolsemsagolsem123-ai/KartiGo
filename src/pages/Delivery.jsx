import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { db } from '../firebase/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import toast from 'react-hot-toast'

const deliveryPartners = [
  { id: 1, name: 'Ravi Kumar', vehicle: '🏍️ Bike', city: 'Mumbai', rating: 4.9, deliveries: 234, price: '₹50–150', avatar: 'RK', color: '#ec4899' },
  { id: 2, name: 'Suresh Patil', vehicle: '🛵 Scooter', city: 'Mumbai', rating: 4.7, deliveries: 189, price: '₹40–120', avatar: 'SP', color: '#a855f7' },
  { id: 3, name: 'Amit Singh', vehicle: '🚗 Car', city: 'Delhi', rating: 4.8, deliveries: 312, price: '₹100–300', avatar: 'AS', color: '#facc15' },
  { id: 4, name: 'Priya Nair', vehicle: '🏍️ Bike', city: 'Bangalore', rating: 5.0, deliveries: 156, price: '₹50–150', avatar: 'PN', color: '#2dd4bf' },
  { id: 5, name: 'Deepak Rao', vehicle: '🚐 Van', city: 'Pune', rating: 4.6, deliveries: 98, price: '₹200–500', avatar: 'DR', color: '#f97316' },
  { id: 6, name: 'Kiran Mehta', vehicle: '🛵 Scooter', city: 'Hyderabad', rating: 4.8, deliveries: 201, price: '₹40–120', avatar: 'KM', color: '#06b6d4' },
]

const Delivery = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('find') // 'find' or 'register'
  const [cityFilter, setCityFilter] = useState('All')
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    fullName: '', phone: '', city: '',
    vehicle: 'bike', experience: '', idNumber: '',
  })

  const cities = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad']

  const filtered = cityFilter === 'All'
    ? deliveryPartners
    : deliveryPartners.filter(p => p.city === cityFilter)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleRegister = async e => {
    e.preventDefault()
    if (!currentUser) { toast.error('Please login first!'); navigate('/login'); return }
    if (!form.fullName || !form.phone || !form.city || !form.idNumber) {
      toast.error('Please fill all fields!'); return
    }
    setLoading(true)
    try {
      await addDoc(collection(db, 'deliveryPartners'), {
        ...form, uid: currentUser.uid,
        email: currentUser.email,
        rating: 5.0, deliveries: 0,
        status: 'pending', createdAt: serverTimestamp()
      })
      toast.success('Application submitted! We\'ll verify and activate your account. 🎉')
      setForm({ fullName: '', phone: '', city: '', vehicle: 'bike', experience: '', idNumber: '' })
    } catch {
      toast.error('Submission failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764',
    color: 'white', fontSize: '14px', outline: 'none',
    transition: 'border-color 0.2s', fontFamily: 'inherit', boxSizing: 'border-box'
  }

  const labelStyle = {
    display: 'block', fontSize: '13px', fontWeight: 600,
    color: '#9ca3af', marginBottom: '8px'
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#12002E', color: 'white' }}>

      <style>{`
        input:focus, select:focus, textarea:focus {
          border-color: #a855f7 !important;
          box-shadow: 0 0 0 3px rgba(168,85,247,0.15) !important;
          outline: none;
        }
        .partner-card {
          background: rgba(26,0,64,0.85);
          border: 1px solid #3b0764;
          border-radius: 20px;
          padding: 24px;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
          backdrop-filter: blur(10px);
        }
        .partner-card:hover {
          transform: translateY(-6px);
          border-color: #a855f7;
          box-shadow: 0 20px 48px rgba(168,85,247,0.2);
        }
        @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
      `}</style>

      {/* Floating bg */}
      {['🏍️', '📦'].map((e, i) => (
        <div key={i} style={{
          position: 'fixed', fontSize: ['180px', '150px'][i], opacity: 0.05,
          top: ['10%', '55%'][i], left: ['-5%', '85%'][i],
          pointerEvents: 'none', userSelect: 'none',
          animation: `float${i} ${5 + i}s ease-in-out infinite`
        }}>{e}</div>
      ))}

      {/* HERO */}
      <div style={{
        background: 'rgba(26,0,64,0.6)', borderBottom: '1px solid #3b0764',
        padding: '60px 24px', textAlign: 'center', position: 'relative'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(123,47,247,0.2), transparent)',
          pointerEvents: 'none'
        }} />
        <h1 style={{ fontSize: 'clamp(28px,5vw,48px)', fontWeight: 900, marginBottom: '12px' }}>
          Kartigo Delivery Network 🚚
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '16px', maxWidth: '540px', margin: '0 auto 32px', lineHeight: 1.7 }}>
          Hire a verified delivery partner to bring your purchase to your doorstep — or join as a delivery partner and earn extra income!
        </p>

        {/* Tabs */}
        <div style={{ display: 'inline-flex', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '14px', border: '1px solid #3b0764' }}>
          {[
            { key: 'find', label: '🔍 Find Delivery Partner' },
            { key: 'register', label: '🏍️ Become a Partner' },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{
                padding: '10px 24px', borderRadius: '10px', fontSize: '14px',
                fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', border: 'none',
                background: tab === t.key ? 'linear-gradient(135deg,#ec4899,#a855f7)' : 'transparent',
                color: tab === t.key ? 'white' : '#9ca3af',
                boxShadow: tab === t.key ? '0 4px 16px rgba(168,85,247,0.3)' : 'none',
                transition: 'all 0.2s'
              }}
            >{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>

        {/* FIND DELIVERY PARTNERS */}
        {tab === 'find' && (
          <>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '16px', marginBottom: '40px' }}>
              {[
                { num: '12,000+', label: 'Active Partners', icon: '🏍️' },
                { num: '4.8★', label: 'Average Rating', icon: '⭐' },
                { num: '30 min', label: 'Avg Response Time', icon: '⚡' },
                { num: '50+', label: 'Cities Covered', icon: '🌍' },
              ].map(s => (
                <div key={s.label} style={{
                  background: 'rgba(26,0,64,0.85)', border: '1px solid #3b0764',
                  borderRadius: '16px', padding: '20px', textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{ fontSize: '32px', marginBottom: '8px' }}>{s.icon}</div>
                  <div style={{
                    fontSize: '24px', fontWeight: 900, marginBottom: '4px',
                    background: 'linear-gradient(90deg,#ec4899,#a855f7)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                  }}>{s.num}</div>
                  <div style={{ color: '#6b7280', fontSize: '13px' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* City Filter */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ color: '#6b7280', fontSize: '14px', fontWeight: 600 }}>Filter by city:</span>
              {cities.map(c => (
                <button key={c} onClick={() => setCityFilter(c)}
                  style={{
                    padding: '7px 18px', borderRadius: '999px', fontSize: '13px',
                    fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                    border: `1px solid ${cityFilter === c ? '#a855f7' : '#3b0764'}`,
                    background: cityFilter === c ? 'rgba(168,85,247,0.15)' : 'transparent',
                    color: cityFilter === c ? '#a855f7' : '#9ca3af',
                    transition: 'all 0.2s'
                  }}
                >{c}</button>
              ))}
            </div>

            {/* Partners Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '20px' }}>
              {filtered.map(partner => (
                <div key={partner.id} className="partner-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '50%',
                      background: `${partner.color}22`, border: `2px solid ${partner.color}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '16px', fontWeight: 800, color: partner.color, flexShrink: 0
                    }}>{partner.avatar}</div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '16px', marginBottom: '2px' }}>{partner.name}</p>
                      <p style={{ color: '#6b7280', fontSize: '13px' }}>{partner.vehicle} • {partner.city}</p>
                    </div>
                    <div style={{
                      marginLeft: 'auto', textAlign: 'right',
                      background: 'rgba(250,204,21,0.1)', border: '1px solid rgba(250,204,21,0.3)',
                      borderRadius: '10px', padding: '6px 12px'
                    }}>
                      <p style={{ color: '#facc15', fontSize: '16px', fontWeight: 800 }}>⭐ {partner.rating}</p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '12px' }}>
                      <p style={{ color: '#6b7280', fontSize: '11px', marginBottom: '3px' }}>DELIVERIES</p>
                      <p style={{ fontWeight: 700, fontSize: '15px' }}>{partner.deliveries}+</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '12px' }}>
                      <p style={{ color: '#6b7280', fontSize: '11px', marginBottom: '3px' }}>PRICE RANGE</p>
                      <p style={{ fontWeight: 700, fontSize: '15px', color: '#25d366' }}>{partner.price}</p>
                    </div>
                  </div>

                  <button style={{
                    width: '100%', padding: '12px', borderRadius: '10px',
                    background: `linear-gradient(135deg, ${partner.color}, #a855f7)`,
                    color: 'white', fontWeight: 700, fontSize: '14px',
                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    boxShadow: `0 4px 16px ${partner.color}40`
                  }}
                    onClick={() => { if (!currentUser) { toast.error('Please login to hire a partner!'); navigate('/login') } else { toast.success(`Contacting ${partner.name}...`) } }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${partner.color}60` }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 4px 16px ${partner.color}40` }}
                  >📦 Hire {partner.name.split(' ')[0]}</button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* REGISTER AS DELIVERY PARTNER */}
        {tab === 'register' && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            {/* Benefits */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '16px', marginBottom: '40px' }}>
              {[
                { icon: '💰', title: 'Earn Daily', desc: 'Flexible income on your schedule' },
                { icon: '🗺️', title: 'Your Area', desc: 'Deliver only in your city' },
                { icon: '⭐', title: 'Build Rating', desc: 'More deliveries = more earnings' },
                { icon: '🛡️', title: 'Verified Badge', desc: 'Trust badge after ID check' },
              ].map(b => (
                <div key={b.title} style={{
                  background: 'rgba(26,0,64,0.85)', border: '1px solid #3b0764',
                  borderRadius: '16px', padding: '20px', textAlign: 'center'
                }}>
                  <div style={{ fontSize: '32px', marginBottom: '8px' }}>{b.icon}</div>
                  <p style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{b.title}</p>
                  <p style={{ color: '#6b7280', fontSize: '12px', lineHeight: 1.5 }}>{b.desc}</p>
                </div>
              ))}
            </div>

            <div style={{
              background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
              borderRadius: '24px', padding: '40px', backdropFilter: 'blur(12px)'
            }}>
              <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '6px' }}>
                🏍️ Join as Delivery Partner
              </h2>
              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '28px' }}>
                Fill in your details and we'll verify your account within 24 hours
              </p>

              <form onSubmit={handleRegister}>
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>Full Name</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange}
                    placeholder="Your full name" style={inputStyle} />
                </div>
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                    placeholder="+91 98765 43210" style={inputStyle} />
                </div>
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>City</label>
                  <input name="city" value={form.city} onChange={handleChange}
                    placeholder="Your city" style={inputStyle} />
                </div>
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>Vehicle Type</label>
                  <select name="vehicle" value={form.vehicle} onChange={handleChange} style={inputStyle}>
                    <option value="bike" style={{ background: '#12002E' }}>🏍️ Bike</option>
                    <option value="scooter" style={{ background: '#12002E' }}>🛵 Scooter</option>
                    <option value="car" style={{ background: '#12002E' }}>🚗 Car</option>
                    <option value="van" style={{ background: '#12002E' }}>🚐 Van</option>
                    <option value="truck" style={{ background: '#12002E' }}>🚚 Truck</option>
                  </select>
                </div>
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>Years of Driving Experience</label>
                  <input name="experience" type="number" value={form.experience} onChange={handleChange}
                    placeholder="e.g. 3" style={inputStyle} />
                </div>
                <div style={{ marginBottom: '28px' }}>
                  <label style={labelStyle}>Government ID Number (Driving License / Aadhar)</label>
                  <input name="idNumber" value={form.idNumber} onChange={handleChange}
                    placeholder="Enter your ID number" style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} style={{
                  width: '100%', padding: '15px', borderRadius: '12px',
                  background: loading ? '#3b0764' : 'linear-gradient(135deg,#ec4899,#a855f7)',
                  color: 'white', fontWeight: 700, fontSize: '16px',
                  border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit', boxShadow: '0 8px 24px rgba(168,85,247,0.35)'
                }}>
                  {loading ? '⏳ Submitting...' : '🚀 Submit Application'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Delivery