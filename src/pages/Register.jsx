import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import toast from 'react-hot-toast'

const Register = () => {
  const navigate = useNavigate()
  const [role, setRole] = useState('customer') // 'customer' or 'delivery'
  const [step, setStep] = useState(1) // step 1 = role select, step 2 = form
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    idType: 'driving_license',
    idNumber: '',
    vehicle: 'bike', // only for delivery
    city: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters!')
      return
    }
    if (!form.fullName || !form.email || !form.phone || !form.idNumber || !form.city) {
      toast.error('Please fill in all fields!')
      return
    }

    setLoading(true)
    try {
      const userCred = await createUserWithEmailAndPassword(auth, form.email, form.password)
      const uid = userCred.user.uid

      await setDoc(doc(db, 'users', uid), {
        uid,
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        city: form.city,
        role,
        idType: form.idType,
        idNumber: form.idNumber,
        verified: false,
        createdAt: new Date(),
        ...(role === 'delivery' && { vehicle: form.vehicle }),
      })

      toast.success('Account created successfully! 🎉')
      navigate('/')
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        toast.error('This email is already registered!')
      } else {
        toast.error('Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid #3b0764',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#9ca3af',
    marginBottom: '8px',
    letterSpacing: '0.5px',
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#12002E',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px', position: 'relative', overflow: 'hidden'
    }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(123,47,247,0.2), transparent)',
        pointerEvents: 'none'
      }} />

      {/* Floating background emojis */}
      {['🛒', '🛍️', '📦'].map((emoji, i) => (
        <div key={i} style={{
          position: 'absolute',
          fontSize: ['180px', '140px', '120px'][i],
          opacity: 0.06,
          top: ['10%', '60%', '20%'][i],
          left: ['-5%', '80%', '85%'][i],
          pointerEvents: 'none',
          userSelect: 'none',
          filter: 'drop-shadow(0 8px 24px rgba(168,85,247,0.3))',
          animation: `float${i} ${5 + i}s ease-in-out infinite`,
        }}>{emoji}</div>
      ))}

      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0) rotate(-5deg)} 50%{transform:translateY(-20px) rotate(5deg)} }
        @keyframes float1 { 0%,100%{transform:translateY(0) rotate(3deg)} 50%{transform:translateY(-15px) rotate(-3deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-25px) rotate(8deg)} }
        input:focus { border-color: #a855f7 !important; box-shadow: 0 0 0 3px rgba(168,85,247,0.15); }
        select:focus { border-color: #a855f7 !important; }
      `}</style>

      <div style={{ width: '100%', maxWidth: '520px', position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontSize: '32px', fontWeight: 900,
              background: 'linear-gradient(90deg, #ec4899, #a855f7, #facc15)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>Kartigo</span>
          </Link>
          <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '6px' }}>Create your free account</p>
        </div>

        {/* STEP 1 — Choose Role */}
        {step === 1 && (
          <div style={{
            background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
            borderRadius: '24px', padding: '40px', backdropFilter: 'blur(12px)'
          }}>
            <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '8px', textAlign: 'center' }}>
              Who are you joining as?
            </h2>
            <p style={{ color: '#6b7280', fontSize: '14px', textAlign: 'center', marginBottom: '32px' }}>
              Choose your account type. You can register for both separately.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
              {/* Customer Card */}
              <div
                onClick={() => setRole('customer')}
                style={{
                  padding: '28px 16px', borderRadius: '16px', textAlign: 'center',
                  border: `2px solid ${role === 'customer' ? '#a855f7' : '#3b0764'}`,
                  background: role === 'customer' ? 'rgba(168,85,247,0.1)' : 'rgba(255,255,255,0.03)',
                  cursor: 'pointer', transition: 'all 0.2s',
                  boxShadow: role === 'customer' ? '0 0 24px rgba(168,85,247,0.2)' : 'none'
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🛒</div>
                <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>Customer</div>
                <div style={{ color: '#6b7280', fontSize: '12px', lineHeight: 1.5 }}>Buy and sell products on Kartigo</div>
              </div>

              {/* Delivery Card */}
              <div
                onClick={() => setRole('delivery')}
                style={{
                  padding: '28px 16px', borderRadius: '16px', textAlign: 'center',
                  border: `2px solid ${role === 'delivery' ? '#ec4899' : '#3b0764'}`,
                  background: role === 'delivery' ? 'rgba(236,72,153,0.1)' : 'rgba(255,255,255,0.03)',
                  cursor: 'pointer', transition: 'all 0.2s',
                  boxShadow: role === 'delivery' ? '0 0 24px rgba(236,72,153,0.2)' : 'none'
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🏍️</div>
                <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>Delivery Partner</div>
                <div style={{ color: '#6b7280', fontSize: '12px', lineHeight: 1.5 }}>Earn by delivering products</div>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              style={{
                width: '100%', padding: '15px', borderRadius: '12px',
                background: role === 'customer'
                  ? 'linear-gradient(135deg, #a855f7, #7c3aed)'
                  : 'linear-gradient(135deg, #ec4899, #be185d)',
                color: 'white', fontWeight: 700, fontSize: '16px',
                border: 'none', cursor: 'pointer', transition: 'opacity 0.2s',
                fontFamily: 'inherit'
              }}
            >
              Continue as {role === 'customer' ? 'Customer' : 'Delivery Partner'} →
            </button>

            <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280', fontSize: '14px' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#a855f7', fontWeight: 600, textDecoration: 'none' }}>Login here</Link>
            </p>
          </div>
        )}

        {/* STEP 2 — Registration Form */}
        {step === 2 && (
          <div style={{
            background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
            borderRadius: '24px', padding: '40px', backdropFilter: 'blur(12px)'
          }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
              <button
                onClick={() => setStep(1)}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764', borderRadius: '10px', color: 'white', padding: '8px 14px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '14px' }}
              >← Back</button>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800 }}>
                  {role === 'customer' ? '🛒 Customer Account' : '🏍️ Delivery Partner Account'}
                </h2>
                <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '2px' }}>Fill in your details below</p>
              </div>
            </div>

            <form onSubmit={handleRegister}>

              {/* Full Name */}
              <div style={{ marginBottom: '18px' }}>
                <label style={labelStyle}>Full Name</label>
                <input name="fullName" value={form.fullName} onChange={handleChange}
                  placeholder="Enter your full name" style={inputStyle} />
              </div>

              {/* Email */}
              <div style={{ marginBottom: '18px' }}>
                <label style={labelStyle}>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="you@email.com" style={inputStyle} />
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '18px' }}>
                <label style={labelStyle}>Phone Number</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                  placeholder="+91 98765 43210" style={inputStyle} />
              </div>

              {/* City */}
              <div style={{ marginBottom: '18px' }}>
                <label style={labelStyle}>City</label>
                <input name="city" value={form.city} onChange={handleChange}
                  placeholder="Your city" style={inputStyle} />
              </div>

              {/* Vehicle type — only for delivery */}
              {role === 'delivery' && (
                <div style={{ marginBottom: '18px' }}>
                  <label style={labelStyle}>Vehicle Type</label>
                  <select name="vehicle" value={form.vehicle} onChange={handleChange}
                    style={{ ...inputStyle, color: form.vehicle ? 'white' : '#6b7280' }}>
                    <option value="bike">🏍️ Bike</option>
                    <option value="scooter">🛵 Scooter</option>
                    <option value="car">🚗 Car</option>
                    <option value="van">🚐 Van</option>
                    <option value="truck">🚚 Truck</option>
                  </select>
                </div>
              )}

              {/* ID Verification */}
              <div style={{
                background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)',
                borderRadius: '14px', padding: '20px', marginBottom: '18px'
              }}>
                <p style={{ color: '#a855f7', fontSize: '13px', fontWeight: 700, marginBottom: '14px' }}>
                  🛡️ Identity Verification (Required)
                </p>
                <div style={{ marginBottom: '12px' }}>
                  <label style={labelStyle}>ID Type</label>
                  <select name="idType" value={form.idType} onChange={handleChange} style={inputStyle}>
                    <option value="driving_license">Driving License</option>
                    <option value="aadhar">Aadhar Card</option>
                    <option value="passport">Passport</option>
                    <option value="voter_id">Voter ID</option>
                    <option value="pan">PAN Card</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>ID Number</label>
                  <input name="idNumber" value={form.idNumber} onChange={handleChange}
                    placeholder="Enter your ID number" style={inputStyle} />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: '18px' }}>
                <label style={labelStyle}>Password</label>
                <input name="password" type="password" value={form.password} onChange={handleChange}
                  placeholder="At least 6 characters" style={inputStyle} />
              </div>

              {/* Confirm Password */}
              <div style={{ marginBottom: '28px' }}>
                <label style={labelStyle}>Confirm Password</label>
                <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange}
                  placeholder="Repeat your password" style={inputStyle} />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', padding: '15px', borderRadius: '12px',
                  background: loading ? '#3b0764' : role === 'customer'
                    ? 'linear-gradient(135deg, #a855f7, #7c3aed)'
                    : 'linear-gradient(135deg, #ec4899, #be185d)',
                  color: 'white', fontWeight: 700, fontSize: '16px',
                  border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit', transition: 'opacity 0.2s'
                }}
              >
                {loading ? '⏳ Creating account...' : `🎉 Create ${role === 'customer' ? 'Customer' : 'Delivery Partner'} Account`}
              </button>

              <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280', fontSize: '13px' }}>
                By registering you agree to our{' '}
                <span style={{ color: '#a855f7', cursor: 'pointer' }}>Terms of Service</span>
                {' '}and{' '}
                <span style={{ color: '#a855f7', cursor: 'pointer' }}>Privacy Policy</span>
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default Register