import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setCoursesOpen(false)
  }, [location])

  const courses = [
    { path: '/courses/quran-recitation', label: 'Quran Recitation' },
    { path: '/courses/quran-reading', label: 'Quran Reading' },
    { path: '/courses/quran-translation', label: 'Quran Translation' },
    { path: '/courses/quran-memorization', label: 'Quran Memorization' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <polygon points="20,8 32,15 32,25 20,32 8,25 8,15" fill="none" stroke="currentColor" strokeWidth="1"/>
              <circle cx="20" cy="20" r="4" fill="currentColor"/>
            </svg>
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-main">Qariumair</span>
            <span className="navbar__logo-sub">Online Quran Academy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li
            className="navbar__dropdown"
            onMouseEnter={() => setCoursesOpen(true)}
            onMouseLeave={() => setCoursesOpen(false)}
          >
            <button className={`navbar__dropdown-btn ${courses.some(c => location.pathname === c.path) ? 'active' : ''}`}>
              Courses <span className="navbar__arrow">▾</span>
            </button>
            <ul className={`navbar__dropdown-menu ${coursesOpen ? 'open' : ''}`}>
              {courses.map(c => (
                <li key={c.path}><NavLink to={c.path}>{c.label}</NavLink></li>
              ))}
            </ul>
          </li>
          <li><NavLink to="/fee-structure">Fee Structure</NavLink></li>
          <li><NavLink to="/contact">Contact Us</NavLink></li>
        </ul>

        <Link to="https://wa.me/923318030120" className="navbar__cta">
          <span>Free Trial</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`navbar__burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span/><span/><span/>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${menuOpen ? 'open' : ''}`}>
        <ul>
          <li><NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>About Us</NavLink></li>
          <li className="mobile-dropdown">
            <button onClick={() => setCoursesOpen(!coursesOpen)}>
              Courses <span className={`navbar__arrow ${coursesOpen ? 'up' : ''}`}>▾</span>
            </button>
            {coursesOpen && (
              <ul className="mobile-submenu">
                {courses.map(c => (
                  <li key={c.path}><NavLink to={c.path} onClick={() => setMenuOpen(false)}>{c.label}</NavLink></li>
                ))}
              </ul>
            )}
          </li>
          <li><NavLink to="/fee-structure" onClick={() => setMenuOpen(false)}>Fee Structure</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</NavLink></li>
          <li>
            <NavLink to="https://wa.me/923318030120" className="mobile-cta" onClick={() => setMenuOpen(false)}>
              Free Trial Class
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}
