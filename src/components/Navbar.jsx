import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { auth } from '../firebase/firebase'
import { signOut } from 'firebase/auth'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await signOut(auth)
      toast.success('Logged out successfully!')
      navigate('/')
      setMenuOpen(false)
    } catch (error) {
      toast.error('Failed to log out')
    }
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/listings', label: 'Browse' },
    { to: '/sell', label: 'Sell' },
    { to: '/delivery', label: 'Delivery' },
  ]

  return (
    <>
      <style>{`
        .kartigo-nav {
          position: sticky; top: 0; z-index: 999;
          background: rgba(18,0,46,0.95);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 24px; height: 64px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo { text-decoration: none; display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .nav-logo-text {
          font-size: 22px; font-weight: 900; letter-spacing: -0.5px;
          background: linear-gradient(90deg, #ec4899, #a855f7, #facc15);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .nav-links-desktop { display: flex; align-items: center; gap: 4px; }
        .nav-link {
          color: #9ca3af; text-decoration: none; font-size: 14px;
          font-weight: 500; padding: 7px 14px; border-radius: 8px;
          transition: color 0.2s, background 0.2s;
        }
        .nav-link:hover { color: white; background: rgba(255,255,255,0.07); }
        .nav-auth-desktop { display: flex; align-items: center; gap: 10px; }
        .nav-btn-login {
          padding: 8px 20px; border-radius: 999px;
          border: 1px solid rgba(168,85,247,0.5); color: #a855f7;
          text-decoration: none; font-size: 13px; font-weight: 600;
          transition: all 0.2s; background: transparent;
        }
        .nav-btn-login:hover { background: rgba(168,85,247,0.12); border-color: #a855f7; }
        .nav-btn-register {
          padding: 8px 20px; border-radius: 999px;
          background: linear-gradient(135deg, #ec4899, #a855f7);
          color: white; text-decoration: none; font-size: 13px; font-weight: 600;
          box-shadow: 0 4px 16px rgba(168,85,247,0.35);
          transition: transform 0.2s, box-shadow 0.2s; border: none;
        }
        .nav-btn-register:hover { transform: scale(1.05); box-shadow: 0 8px 24px rgba(168,85,247,0.5); }
        .nav-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #ec4899, #a855f7);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 800; color: white;
          cursor: pointer; flex-shrink: 0; text-decoration: none;
          border: 2px solid rgba(168,85,247,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .nav-avatar:hover { transform: scale(1.1); box-shadow: 0 4px 16px rgba(168,85,247,0.4); }
        .hamburger-btn {
          display: none; flex-direction: column; justify-content: center;
          align-items: center; gap: 5px; width: 40px; height: 40px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px; cursor: pointer; transition: background 0.2s;
        }
        .hamburger-btn:hover { background: rgba(255,255,255,0.1); }
        .hbar { width: 20px; height: 2px; background: white; border-radius: 2px; transition: all 0.3s ease; }
        .hbar.open1 { transform: rotate(45deg) translate(5px, 5px); }
        .hbar.open2 { opacity: 0; transform: translateX(-8px); }
        .hbar.open3 { transform: rotate(-45deg) translate(5px, -5px); }
        .mobile-menu {
          display: none; background: rgba(15,0,40,0.98);
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 8px 24px 24px; animation: slideDown 0.25s ease;
        }
        .mobile-menu.open { display: block; }
        .mobile-nav-link {
          display: block; color: #9ca3af; text-decoration: none;
          font-size: 16px; font-weight: 500; padding: 16px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05); transition: color 0.2s;
        }
        .mobile-nav-link:hover { color: white; }
        .mobile-auth { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; }
        .mobile-auth-btn {
          padding: 13px; border-radius: 12px; font-size: 15px; font-weight: 600;
          text-align: center; text-decoration: none; cursor: pointer;
          font-family: inherit; border: none; transition: opacity 0.2s;
        }
        @keyframes slideDown { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        @media (max-width: 768px) {
          .nav-links-desktop { display: none; }
          .nav-auth-desktop { display: none; }
          .hamburger-btn { display: flex; }
        }
        @media (min-width: 769px) { .mobile-menu { display: none !important; } }
      `}</style>

      <nav className="kartigo-nav">
        <div className="nav-inner">

          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span style={{ fontSize: '22px' }}>🛒</span>
            <span className="nav-logo-text">Kartigo</span>
          </Link>

          {/* Desktop Links */}
          <div className="nav-links-desktop">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="nav-link">{link.label}</Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="nav-auth-desktop">
            {currentUser ? (
              <>
                <Link to="/sell" style={{
                  padding: '8px 16px', borderRadius: '999px',
                  background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.3)',
                  color: '#ec4899', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(236,72,153,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(236,72,153,0.1)'}
                >+ List Item</Link>
                <Link to="/dashboard" className="nav-avatar" title={currentUser.email}>
                  {currentUser.email?.[0]?.toUpperCase() || '?'}
                </Link>
                <button onClick={handleLogout} style={{
                  padding: '8px 18px', borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.1)', color: '#6b7280',
                  background: 'transparent', fontSize: '13px', fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#6b7280'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
                >Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-btn-login">Login</Link>
                <Link to="/register" className="nav-btn-register">Register</Link>
              </>
            )}
          </div>

          {/* Hamburger */}
          <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`hbar ${menuOpen ? 'open1' : ''}`} />
            <div className={`hbar ${menuOpen ? 'open2' : ''}`} />
            <div className={`hbar ${menuOpen ? 'open3' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="mobile-auth">
            {currentUser ? (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="mobile-auth-btn" style={{
                  border: '1px solid rgba(168,85,247,0.5)', color: '#a855f7', background: 'rgba(168,85,247,0.05)'
                }}>👤 My Dashboard</Link>
                <Link to="/sell" onClick={() => setMenuOpen(false)} className="mobile-auth-btn" style={{
                  border: '1px solid rgba(236,72,153,0.5)', color: '#ec4899', background: 'rgba(236,72,153,0.05)'
                }}>+ List an Item</Link>
                <button onClick={handleLogout} className="mobile-auth-btn" style={{
                  border: '1px solid rgba(255,255,255,0.1)', color: '#6b7280', background: 'transparent'
                }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="mobile-auth-btn" style={{
                  border: '1px solid rgba(168,85,247,0.5)', color: '#a855f7', background: 'rgba(168,85,247,0.05)'
                }}>Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="mobile-auth-btn" style={{
                  background: 'linear-gradient(135deg, #ec4899, #a855f7)', color: 'white'
                }}>Register for Free</Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar