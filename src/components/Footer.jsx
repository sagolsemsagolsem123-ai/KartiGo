import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#0a0020',
      borderTop: '1px solid #3b0764',
      color: 'white', marginTop: 'auto'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 32px' }}>

        {/* Top section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '24px' }}>🛒</span>
              <span style={{
                fontSize: '24px', fontWeight: 900,
                background: 'linear-gradient(90deg, #ec4899, #a855f7, #facc15)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
              }}>Kartigo</span>
            </Link>
            <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.8, maxWidth: '240px' }}>
              Your all-in-one marketplace to buy, sell, and deliver anything — safely and easily.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              {['𝕏', 'in', 'f', '▶'].map((s, i) => (
                <div key={i} style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid #3b0764',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s',
                  color: '#6b7280'
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(168,85,247,0.15)'; e.currentTarget.style.color = 'white' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#6b7280' }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px', color: 'white', letterSpacing: '1px', textTransform: 'uppercase' }}>Platform</h4>
            {[
              { to: '/listings', label: 'Browse Listings' },
              { to: '/sell', label: 'Post an Ad' },
              { to: '/listings', label: 'Live Auctions' },
              { to: '/delivery', label: 'Delivery Partners' },
            ].map(link => (
              <Link key={link.label} to={link.to} style={{
                display: 'block', color: '#6b7280', textDecoration: 'none',
                fontSize: '14px', marginBottom: '10px', transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
              >{link.label}</Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px', color: 'white', letterSpacing: '1px', textTransform: 'uppercase' }}>Company</h4>
            {['About Us', 'Careers', 'Press', 'Blog', 'Contact'].map(item => (
              <a key={item} href="#" style={{
                display: 'block', color: '#6b7280', textDecoration: 'none',
                fontSize: '14px', marginBottom: '10px', transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
              >{item}</a>
            ))}
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px', color: 'white', letterSpacing: '1px', textTransform: 'uppercase' }}>Legal</h4>
            {['Terms of Service', 'Privacy Policy', 'Prohibited Items', 'Cookie Policy', 'Refund Policy'].map(item => (
              <a key={item} href="#" style={{
                display: 'block', color: '#6b7280', textDecoration: 'none',
                fontSize: '14px', marginBottom: '10px', transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
              >{item}</a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div style={{
          background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)',
          borderRadius: '20px', padding: '32px', marginBottom: '40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '20px'
        }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px' }}>Stay in the loop 📬</h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Get notified about new listings and deals in your city.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input placeholder="you@email.com" style={{
              padding: '12px 16px', borderRadius: '10px',
              background: 'rgba(255,255,255,0.06)', border: '1px solid #3b0764',
              color: 'white', fontSize: '14px', outline: 'none', fontFamily: 'inherit',
              minWidth: '220px'
            }} />
            <button style={{
              padding: '12px 24px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #ec4899, #a855f7)',
              color: 'white', fontWeight: 700, fontSize: '14px',
              border: 'none', cursor: 'pointer', fontFamily: 'inherit',
              transition: 'transform 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >Subscribe</button>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid #3b0764', paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '12px'
        }}>
          <p style={{ color: '#4b5563', fontSize: '13px' }}>
            © 2025 Kartigo. All rights reserved. Made with ❤️ in India.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Terms', 'Privacy', 'Cookies'].map(item => (
              <a key={item} href="#" style={{
                color: '#4b5563', textDecoration: 'none', fontSize: '13px', transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#a855f7'}
                onMouseLeave={e => e.currentTarget.style.color = '#4b5563'}
              >{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer