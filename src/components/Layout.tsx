import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { COMPANY_INFO } from '../data/company'
import {
  ChevronDownIcon,
  CloseIcon,
  FacebookIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  NavaBioMark,
  PhoneIcon,
  YouTubeIcon,
} from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const closeMenus = () => {
    setMenuOpen(false)
    setProductsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProductsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isTransparent = isHome && !scrolled && !menuOpen

  return (
    <div className="app-shell">
      <header className={`site-header ${isTransparent ? 'transparent' : 'solid'}`}>
        <div className="container nav-bar">
          <Link to="/" className="brand-link">
            <NavaBioMark light={isTransparent} />
            <span className="brand-wordmark">
              <span className="brand-title">NAVABIO</span>
              <span className="brand-sub">Animal Health</span>
            </span>
          </Link>

          <nav className="nav-center" aria-label="Primary">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>

            <div className="nav-item" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-link ${location.pathname.startsWith('/products') || location.pathname.startsWith('/product/') ? 'active' : ''}`}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((prev) => !prev)}
              >
                <span>Products</span>
                <ChevronDownIcon />
              </button>

              {productsOpen && (
                <div className="nav-dropdown" role="menu">
                  <Link to="/products/cattle" className="dropdown-link" role="menuitem" onClick={closeMenus}>
                    <span className="dropdown-dot" />
                    <span>Cattle &amp; Livestock</span>
                  </Link>
                  <Link to="/products/poultry" className="dropdown-link" role="menuitem" onClick={closeMenus}>
                    <span className="dropdown-dot" />
                    <span>Poultry</span>
                  </Link>
                  <Link to="/products/aquaculture" className="dropdown-link" role="menuitem" onClick={closeMenus}>
                    <span className="dropdown-dot" />
                    <span>Aquaculture</span>
                  </Link>
                  <div className="dropdown-divider" />
                  <Link to="/products" className="dropdown-link" role="menuitem" onClick={closeMenus}>
                    <span className="dropdown-dot" />
                    <span>View All Products</span>
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/insights" className="nav-link">
              Veterinary Insights
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About Us
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>

          <div className="nav-right">
            <div className="header-socials" aria-label="Social media links">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="NavaBio on Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="NavaBio on LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="NavaBio on YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>

            <Link to="/contact" className="btn-pill-cta">
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
          aria-label="Mobile navigation"
        >
          <NavLink to="/" end className="nav-link" onClick={closeMenus}>
            Home
          </NavLink>
          <NavLink to="/products" className="nav-link" onClick={closeMenus}>
            All Products
          </NavLink>
          <NavLink to="/products/poultry" className="nav-link" onClick={closeMenus}>
            Poultry
          </NavLink>
          <NavLink to="/products/cattle" className="nav-link" onClick={closeMenus}>
            Cattle &amp; Livestock
          </NavLink>
          <NavLink to="/products/aquaculture" className="nav-link" onClick={closeMenus}>
            Aquaculture
          </NavLink>
          <NavLink to="/insights" className="nav-link" onClick={closeMenus}>
            Veterinary Insights
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={closeMenus}>
            About Us
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={closeMenus}>
            Contact
          </NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand-link" style={{ marginBottom: '1rem' }}>
                <NavaBioMark light />
                <span className="brand-wordmark">
                  <span className="brand-title">NAVABIO</span>
                  <span className="brand-sub">Animal Health</span>
                </span>
              </Link>
              <p style={{ color: 'var(--ink-400)', fontSize: '0.9rem', maxWidth: '32ch' }}>
                {COMPANY_INFO.tagline}
              </p>
            </div>

            <div>
              <h2 className="footer-heading">Quick Links</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/insights">Veterinary Insights</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Our Portfolios</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/products/poultry">Poultry</Link>
                </li>
                <li>
                  <Link to="/products/cattle">Cattle &amp; Livestock</Link>
                </li>
                <li>
                  <Link to="/products/aquaculture">Aquaculture</Link>
                </li>
                <li>
                  <Link to="/products">All Formulations</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Contact</h2>
              <ul className="footer-links">
                <li className="footer-contact-row">
                  <MapPinIcon />
                  <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="footer-contact-row">
                  <PhoneIcon />
                  <span>{COMPANY_INFO.phone}</span>
                </li>
                <li className="footer-contact-row">
                  <MailIcon />
                  <span>{COMPANY_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.</span>
            <div className="footer-legal">
              <Link to="/about">Quality Philosophy</Link>
              <Link to="/contact">Advisory Desk</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
