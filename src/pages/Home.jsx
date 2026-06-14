import { Link } from 'react-router-dom'
import { useEffect } from 'react'

const categories = [
  { icon: '🚗', name: 'Vehicles', count: '24,800+' },
  { icon: '🏠', name: 'Real Estate', count: '8,400+' },
  { icon: '🎸', name: 'Instruments', count: '12,100+' },
  { icon: '👗', name: 'Fashion', count: '38,600+' },
  { icon: '📱', name: 'Electronics', count: '19,900+' },
  { icon: '🪑', name: 'Furniture', count: '9,700+' },
  { icon: '⚽', name: 'Sports', count: '7,300+' },
  { icon: '🧸', name: 'Toys & Games', count: '5,500+' },
]

const features = [
  { icon: '🛡️', title: 'Verified Users Only', desc: 'Every seller is identity-verified with a valid government ID before listing.', color: '#ec4899' },
  { icon: '🏷️', title: 'Bid or Buy', desc: 'Sellers can open listings for bidding. Get the best price through fair competition.', color: '#a855f7' },
  { icon: '🚚', title: 'Doorstep Delivery', desc: 'Hire a nearby verified delivery partner to bring your purchase right to your door.', color: '#facc15' },
]

const steps = [
  { num: '01', title: 'Create Account', desc: 'Sign up as buyer/seller or delivery partner.', color: '#ec4899' },
  { num: '02', title: 'Verify Identity', desc: 'Upload a valid government ID. Takes 2 minutes.', color: '#a855f7' },
  { num: '03', title: 'List or Browse', desc: 'Upload photos, set price, or browse thousands of listings.', color: '#facc15' },
  { num: '04', title: 'Deal & Deliver', desc: 'Agree on price, then choose a delivery partner.', color: '#2dd4bf' },
]

const floatingItems = [
  { id: 'f0', emoji: '🛒', size: 260, top: 60,   left: '72%', speedY: 0.5,  speedR: 0.04 },
  { id: 'f1', emoji: '🛍️', size: 220, top: 120,  left: '4%',  speedY: 0.35, speedR: -0.03 },
  { id: 'f2', emoji: '📦', size: 180, top: 500,  left: '80%', speedY: 0.6,  speedR: 0.05 },
  { id: 'f3', emoji: '🚚', size: 200, top: 800,  left: '2%',  speedY: 0.45, speedR: -0.04 },
  { id: 'f4', emoji: '🏷️', size: 160, top: 1100, left: '85%', speedY: 0.55, speedR: 0.03 },
  { id: 'f5', emoji: '💳', size: 170, top: 1400, left: '5%',  speedY: 0.4,  speedR: -0.05 },
  { id: 'f6', emoji: '⭐', size: 140, top: 1800, left: '75%', speedY: 0.5,  speedR: 0.06 },
  { id: 'f7', emoji: '🏪', size: 190, top: 2200, left: '8%',  speedY: 0.38, speedR: -0.03 },
]

const Home = () => {

  useEffect(() => {
    // Scroll-driven parallax for floating items
    const handleScroll = () => {
      const scrollY = window.scrollY
      floatingItems.forEach((item) => {
        const el = document.getElementById(item.id)
        if (!el) return
        const translateY = scrollY * item.speedY
        const rotate = scrollY * item.speedR
        const rotateX = Math.sin(scrollY * 0.003) * 20
        const rotateY = Math.cos(scrollY * 0.002) * 15
        const scale = 1 + Math.sin(scrollY * 0.002 + floatingItems.indexOf(item)) * 0.08
        el.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Generic scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0) scale(1)'
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(40px) scale(0.95)'
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
      observer.observe(el)
    })

    // Staggered pop-in for categories
    const catObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.cat-card').forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1'
                card.style.transform = 'translateY(0) scale(1) rotateY(0deg)'
              }, i * 100)
            })
            catObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05 }
    )
    const catGrid = document.querySelector('.cat-grid')
    if (catGrid) {
      catGrid.querySelectorAll('.cat-card').forEach((card) => {
        card.style.opacity = '0'
        card.style.transform = 'translateY(60px) scale(0.7) rotateY(25deg)'
        card.style.transition = 'opacity 0.5s cubic-bezier(0.34,1.56,0.64,1), transform 0.5s cubic-bezier(0.34,1.56,0.64,1)'
      })
      catObserver.observe(catGrid)
    }

    // Staggered pop-in for features
    const featObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.feat-card').forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1'
                card.style.transform = 'translateY(0) scale(1)'
              }, i * 150)
            })
            featObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05 }
    )
    const featGrid = document.querySelector('.feat-grid')
    if (featGrid) {
      featGrid.querySelectorAll('.feat-card').forEach((card) => {
        card.style.opacity = '0'
        card.style.transform = 'translateY(70px) scale(0.8)'
        card.style.transition = 'opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)'
      })
      featObserver.observe(featGrid)
    }

    // Staggered pop-in for steps
    const stepsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.step-card').forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1'
                card.style.transform = 'translateY(0) scale(1)'
              }, i * 180)
            })
            stepsObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05 }
    )
    const stepsGrid = document.querySelector('.steps-grid')
    if (stepsGrid) {
      stepsGrid.querySelectorAll('.step-card').forEach((card) => {
        card.style.opacity = '0'
        card.style.transform = 'translateY(70px) scale(0.8)'
        card.style.transition = 'opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)'
      })
      stepsObserver.observe(stepsGrid)
    }

    return () => {
      observer.disconnect()
      catObserver.disconnect()
      featObserver.disconnect()
      stepsObserver.disconnect()
    }
  }, [])

  const cardBase = {
    background: 'rgba(26,0,64,0.85)',
    border: '1px solid #3b0764',
    borderRadius: '20px',
    backdropFilter: 'blur(12px)',
    transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
  }

  return (
    <div style={{ backgroundColor: '#12002E', minHeight: '100vh', color: 'white', position: 'relative', overflowX: 'hidden' }}>

      <style>{`
        @keyframes bobble {
          0%, 100% { margin-top: 0px; }
          50%       { margin-top: -20px; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%       { transform: scale(1.5); opacity: 0.6; }
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 30px rgba(168,85,247,0.5), 0 0 60px rgba(168,85,247,0.2); }
          50%       { text-shadow: 0 0 60px rgba(236,72,153,0.8), 0 0 120px rgba(168,85,247,0.5); }
        }
        .float-bg {
          position: absolute;
          pointer-events: none;
          user-select: none;
          z-index: 0;
          will-change: transform;
          transform-style: preserve-3d;
          animation: bobble 4s ease-in-out infinite;
          filter: drop-shadow(0 16px 40px rgba(168,85,247,0.5));
        }
        .cat-card:hover {
          border-color: #a855f7 !important;
          transform: translateY(-12px) scale(1.06) rotateX(6deg) !important;
          box-shadow: 0 28px 56px rgba(168,85,247,0.35) !important;
        }
        .feat-card:hover {
          transform: translateY(-12px) rotateY(5deg) !important;
          box-shadow: 0 28px 56px rgba(168,85,247,0.25) !important;
        }
        .step-card:hover {
          transform: translateY(-12px) rotateX(6deg) !important;
        }
        .hero-btn-main:hover {
          transform: translateY(-4px) scale(1.05) !important;
          box-shadow: 0 24px 56px rgba(168,85,247,0.7) !important;
        }
        .hero-btn-sec:hover {
          background: rgba(255,255,255,0.1) !important;
          transform: translateY(-4px) !important;
        }
      `}</style>

      {/* 3D FLOATING BACKGROUND ITEMS */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, perspective: '1000px', overflow: 'hidden' }}>
        {floatingItems.map((item, i) => (
          <div key={item.id} id={item.id} className="float-bg"
            style={{
              position: 'absolute', top: `${item.top}px`, left: item.left,
              fontSize: `${item.size}px`, opacity: 0.2,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3.5 + i * 0.4}s`,
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      {/* ===================== HERO ===================== */}
      <section style={{ position: 'relative', padding: '130px 24px 110px', textAlign: 'center', zIndex: 1 }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '900px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(123,47,247,0.22), transparent)',
          pointerEvents: 'none'
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '820px', margin: '0 auto' }}>

          <div className="scroll-reveal" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '8px 22px', borderRadius: '999px',
            background: 'rgba(250,204,21,0.1)', border: '1px solid rgba(250,204,21,0.35)',
            color: '#facc15', fontSize: '14px', fontWeight: 600, marginBottom: '28px'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#facc15', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
            Now Live — Buy, Sell & Deliver Anything
          </div>

          <h1 className="scroll-reveal" style={{
            fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: 900,
            lineHeight: 1.05, marginBottom: '28px', letterSpacing: '-2.5px',
            animation: 'glow 3s ease-in-out infinite'
          }}>
            Everything Has a{' '}
            <span className="gradient-text">New Home Here</span>
          </h1>

          <p className="scroll-reveal" style={{ color: '#9ca3af', fontSize: '18px', maxWidth: '560px', margin: '0 auto 44px', lineHeight: 1.75 }}>
            Kartigo is your all-in-one marketplace to buy and sell cars, instruments, clothes, land — anything legal — with built-in bidding and doorstep delivery.
          </p>

          <div className="scroll-reveal" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/sell" className="hero-btn-main" style={{
              padding: '17px 38px', borderRadius: '999px',
              background: 'linear-gradient(135deg, #ec4899, #a855f7)',
              color: 'white', fontWeight: 700, fontSize: '16px', textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(168,85,247,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s', display: 'inline-block'
            }}>🛒 Start Selling Today</Link>
            <Link to="/listings" className="hero-btn-sec" style={{
              padding: '17px 38px', borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white', fontWeight: 700, fontSize: '16px',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px',
              transition: 'background 0.2s, transform 0.2s', background: 'transparent'
            }}>Explore Listings →</Link>
          </div>

          <div className="scroll-reveal" style={{ display: 'flex', gap: '56px', justifyContent: 'center', marginTop: '70px', flexWrap: 'wrap' }}>
            {[{ num: '125,000+', label: 'Active Listings' }, { num: '48,000+', label: 'Verified Sellers' }, { num: '12,000+', label: 'Delivery Partners' }].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div className="gradient-text" style={{ fontSize: '34px', fontWeight: 900 }}>{stat.num}</div>
                <div style={{ color: '#6b7280', fontSize: '14px', marginTop: '6px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CATEGORIES ===================== */}
      <section style={{ padding: '90px 24px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ color: '#facc15', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Browse by Category</p>
          <h2 style={{ fontSize: '40px', fontWeight: 900 }}>Find Exactly What You Need</h2>
          <p style={{ color: '#6b7280', marginTop: '12px', fontSize: '15px' }}>Thousands of real listings from real people near you</p>
        </div>
        <div className="cat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '20px' }}>
          {categories.map((cat) => (
            <Link to="/listings" key={cat.name} className="cat-card"
              style={{ ...cardBase, padding: '28px 16px', textAlign: 'center', textDecoration: 'none', color: 'white', display: 'block', cursor: 'pointer' }}
            >
              <div style={{ fontSize: '44px', marginBottom: '14px', filter: 'drop-shadow(0 6px 16px rgba(168,85,247,0.4))' }}>{cat.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '15px' }}>{cat.name}</div>
              <div style={{ color: '#6b7280', fontSize: '12px', marginTop: '6px' }}>{cat.count} listings</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================== FEATURES ===================== */}
      <section style={{ padding: '90px 24px', background: 'rgba(255,255,255,0.015)', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ color: '#facc15', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Why Kartigo</p>
            <h2 style={{ fontSize: '40px', fontWeight: 900 }}>Built for Trust & Convenience</h2>
          </div>
          <div className="feat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {features.map((f) => (
              <div key={f.title} className="feat-card"
                style={{ ...cardBase, padding: '36px' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = f.color; e.currentTarget.style.boxShadow = `0 28px 56px ${f.color}44` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#3b0764'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ fontSize: '48px', marginBottom: '20px', filter: `drop-shadow(0 6px 20px ${f.color}80)` }}>{f.icon}</div>
                <h3 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '12px', color: f.color }}>{f.title}</h3>
                <p style={{ color: '#9ca3af', lineHeight: 1.75, fontSize: '14px' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section style={{ padding: '90px 24px', maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ color: '#facc15', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Simple Process</p>
          <h2 style={{ fontSize: '40px', fontWeight: 900 }}>How Kartigo Works</h2>
        </div>
        <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {steps.map((step) => (
            <div key={step.num} className="step-card"
              style={{ ...cardBase, padding: '36px' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = step.color; e.currentTarget.style.boxShadow = `0 24px 48px ${step.color}30` }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#3b0764'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: '40px', fontWeight: 900, color: step.color, marginBottom: '18px', filter: `drop-shadow(0 4px 12px ${step.color}80)` }}>{step.num}</div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '10px' }}>{step.title}</h3>
              <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: 1.75 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="scroll-reveal" style={{ padding: '100px 24px', textAlign: 'center', borderTop: '1px solid #3b0764', position: 'relative', zIndex: 1 }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '600px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(123,47,247,0.15), transparent)',
          pointerEvents: 'none'
        }} />
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, marginBottom: '18px' }}>Ready to Join Kartigo?</h2>
        <p style={{ color: '#9ca3af', fontSize: '17px', marginBottom: '44px' }}>Join thousands of sellers, buyers, and delivery partners already on the platform.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="hero-btn-main" style={{
            padding: '18px 48px', borderRadius: '999px',
            background: 'linear-gradient(135deg, #ec4899, #a855f7)',
            color: 'white', fontWeight: 700, fontSize: '16px', textDecoration: 'none',
            boxShadow: '0 8px 32px rgba(168,85,247,0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s', display: 'inline-block'
          }}>Register as Buyer/Seller</Link>
          <Link to="/register" className="hero-btn-sec" style={{
            padding: '18px 48px', borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white', fontWeight: 700, fontSize: '16px', textDecoration: 'none',
            transition: 'background 0.2s, transform 0.2s', background: 'transparent',
            display: 'inline-block'
          }}>Join as Delivery Partner</Link>
        </div>
      </section>

    </div>
  )
}

export default Home