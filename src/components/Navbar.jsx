import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) setMenuOpen(false)
  }

  const navItems = [
    { label: 'HOME', num: '01', href: '#', action: 'close' },
    { label: 'ABOUT', num: '02', href: '#about' },
    { label: 'THESIS', num: '03', href: '#thesis' },
    { label: 'SELLERS', num: '04', href: '#sellers' },
    { label: 'CONTACT', num: '05', href: '#contact' },
  ]

  return (
    <>
      <style>{`
        .nav-bar {
          width: 100%;
          padding: 24px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
        }
        .nav-left {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .nav-logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #000;
          text-transform: uppercase;
        }
        .nav-sub {
          font-size: 11px;
          font-style: italic;
          letter-spacing: 0.08em;
          color: #555;
          margin-top: 2px;
        }
        .nav-right {
          font-size: 18px;
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          color: #000;
          padding: 0;
        }
        .menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.3);
          z-index: 9999;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .menu-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        .menu-panel {
          position: absolute;
          right: -100%;
          top: 0;
          height: 100%;
          width: 90%;
          max-width: 600px;
          background: #fff;
          padding: 48px 56px;
          transition: right 0.4s ease;
        }
        .menu-overlay.open .menu-panel {
          right: 0;
        }
        .menu-close {
          position: absolute;
          top: 24px;
          right: 32px;
          font-size: 18px;
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          color: #111;
          padding: 0;
        }
        .menu-items {
          margin-top: 100px;
        }
        .menu-item {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 44px;
        }
        .menu-item a {
          font-size: 52px;
          font-weight: 700;
          text-decoration: none;
          color: #111;
          line-height: 1;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .menu-item a:hover {
          opacity: 0.7;
        }
        .menu-number {
          font-size: 18px;
          color: #ff5a1f;
          transform: translateY(-10px);
          display: inline-block;
        }
        @media (max-width: 600px) {
          .menu-item a { font-size: 38px; }
          .menu-items { margin-top: 80px; }
          .menu-panel { padding: 40px 28px; }
        }
      `}</style>

      <div className="nav-bar">
        <div className="nav-left">
          <span className="nav-logo">SV Capital</span>
          <span className="nav-sub">SuperVeloce</span>
        </div>
        <button className="nav-right" onClick={() => setMenuOpen(true)}>Menu +</button>
      </div>

      <div
        className={`menu-overlay${menuOpen ? ' open' : ''}`}
        onClick={handleOverlayClick}
      >
        <div className="menu-panel">
          <button className="menu-close" onClick={() => setMenuOpen(false)}>Close ✕</button>
          <div className="menu-items">
            {navItems.map((item) => (
              <div className="menu-item" key={item.num}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setMenuOpen(false)
                  }}
                >
                  {item.label}
                </a>
                <span className="menu-number">{item.num}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
