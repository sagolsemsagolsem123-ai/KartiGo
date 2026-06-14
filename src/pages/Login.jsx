import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../firebase/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import toast from 'react-hot-toast'

const Login = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields!')
      return
    }
    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password)
      toast.success('Welcome back! 🎉')
      navigate('/')
    } catch (err) {
      if (err.code === 'auth/user-not-found') toast.error('No account found with this email!')
      else if (err.code === 'auth/wrong-password') toast.error('Wrong password!')
      else if (err.code === 'auth/invalid-credential') toast.error('Invalid email or password!')
      else toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '14px 16px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764',
    color: 'white', fontSize: '15px', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s', fontFamily: 'inherit',
  }

  const labelStyle = {
    display: 'block', fontSize: '13px', fontWeight: 600,
    color: '#9ca3af', marginBottom: '8px', letterSpacing: '0.5px',
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#12002E',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px', position: 'relative', overflow: 'hidden'
    }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(123,47,247,0.18), transparent)',
        pointerEvents: 'none'
      }} />

      {/* Floating emojis */}
      {[
        { emoji: '🔐', size: 160, top: '5%', left: '-3%', anim: 'float0' },
        { emoji: '🛒', size: 200, top: '55%', left: '82%', anim: 'float1' },
        { emoji: '🛍️', size: 140, top: '70%', left: '-2%', anim: 'float2' },
      ].map((item, i) => (
        <div key={i} style={{
          position: 'absolute', fontSize: `${item.size}px`, opacity: 0.07,
          top: item.top, left: item.left, pointerEvents: 'none', userSelect: 'none',
          filter: 'drop-shadow(0 8px 24px rgba(168,85,247,0.3))',
          animation: `${item.anim} ${5 + i}s ease-in-out infinite`
        }}>{item.emoji}</div>
      ))}

      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0) rotate(-5deg)} 50%{transform:translateY(-20px) rotate(5deg)} }
        @keyframes float1 { 0%,100%{transform:translateY(0) rotate(3deg)} 50%{transform:translateY(-18px) rotate(-3deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-24px) rotate(6deg)} }
        input:focus { border-color: #a855f7 !important; box-shadow: 0 0 0 3px rgba(168,85,247,0.15) !important; }
      `}</style>

      <div style={{ width: '100%', maxWidth: '460px', position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontSize: '34px', fontWeight: 900,
              background: 'linear-gradient(90deg, #ec4899, #a855f7, #facc15)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>Kartigo</span>
          </Link>
          <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '8px' }}>
            Welcome back! Login to your account
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(26,0,64,0.9)', border: '1px solid #3b0764',
          borderRadius: '24px', padding: '44px 40px', backdropFilter: 'blur(12px)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px', textAlign: 'center' }}>
            Login to Kartigo
          </h2>
          <p style={{ color: '#6b7280', fontSize: '14px', textAlign: 'center', marginBottom: '32px' }}>
            Enter your credentials to continue
          </p>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Email Address</label>
              <input
                name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="you@email.com"
                style={inputStyle}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ ...labelStyle, marginBottom: 0 }}>Password</label>
                <span style={{ fontSize: '13px', color: '#a855f7', cursor: 'pointer', fontWeight: 600 }}>
                  Forgot password?
                </span>
              </div>
              <input
                name="password" type="password" value={form.password}
                onChange={handleChange} placeholder="Enter your password"
                style={inputStyle}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '15px', borderRadius: '12px',
                background: loading
                  ? '#3b0764'
                  : 'linear-gradient(135deg, #ec4899, #a855f7)',
                color: 'white', fontWeight: 700, fontSize: '16px',
                border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', transition: 'opacity 0.2s, transform 0.2s',
                boxShadow: '0 8px 24px rgba(168,85,247,0.35)'
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {loading ? '⏳ Logging in...' : '🔐 Login to Kartigo'}
            </button>

          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '28px 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#3b0764' }} />
            <span style={{ color: '#6b7280', fontSize: '13px' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: '#3b0764' }} />
          </div>

          {/* Register links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Link to="/register" style={{
              padding: '12px', borderRadius: '12px', textAlign: 'center',
              border: '1px solid #3b0764', color: '#a855f7',
              textDecoration: 'none', fontSize: '13px', fontWeight: 600,
              transition: 'border-color 0.2s, background 0.2s',
              background: 'rgba(168,85,247,0.05)'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#a855f7'; e.currentTarget.style.background = 'rgba(168,85,247,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#3b0764'; e.currentTarget.style.background = 'rgba(168,85,247,0.05)' }}
            >
              🛒 Register as Customer
            </Link>
            <Link to="/register" style={{
              padding: '12px', borderRadius: '12px', textAlign: 'center',
              border: '1px solid #3b0764', color: '#ec4899',
              textDecoration: 'none', fontSize: '13px', fontWeight: 600,
              transition: 'border-color 0.2s, background 0.2s',
              background: 'rgba(236,72,153,0.05)'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#ec4899'; e.currentTarget.style.background = 'rgba(236,72,153,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#3b0764'; e.currentTarget.style.background = 'rgba(236,72,153,0.05)' }}
            >
              🏍️ Register as Delivery
            </Link>
          </div>

          <p style={{ textAlign: 'center', marginTop: '24px', color: '#6b7280', fontSize: '13px' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#a855f7', fontWeight: 700, textDecoration: 'none' }}>
              Register for free
            </Link>
          </p>
        </div>

        {/* Security note */}
        <div style={{
          marginTop: '20px', textAlign: 'center',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
        }}>
          <span style={{ fontSize: '14px' }}>🔒</span>
          <span style={{ color: '#4b5563', fontSize: '12px' }}>
            Your data is encrypted and secure with Firebase
          </span>
        </div>
      </div>
    </div>
  )
}

export default Login