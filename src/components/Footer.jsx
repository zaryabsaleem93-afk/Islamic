import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer pattern-dark">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <svg viewBox="0 0 40 40" fill="none">
                  <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                  <polygon points="20,8 32,15 32,25 20,32 8,25 8,15" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <circle cx="20" cy="20" r="4" fill="currentColor"/>
                </svg>
                <span>Qariumair</span>
              </div>
              <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
              <p className="footer__desc">
                Online Qur'an and Islamic Sciences teaching service provider. 
                Serving students in UK, USA and worldwide since 2015.
              </p>
              <div className="footer__social">
                <a href="mailto:info@qariumair.com" aria-label="Email" className="footer__social-link">✉</a>
                <a href="https://wa.me/923318030120" aria-label="WhatsApp" className="footer__social-link">📱</a>
                <a href="https://skype.com" aria-label="Skype" className="footer__social-link">💬</a>
              </div>
            </div>

            {/* General Links */}
            <div className="footer__col">
              <h4>General Links</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/about#intro">Introduction</Link></li>
                <li><Link to="/about#testimonials">Parents Comments</Link></li>
                <li><Link to="/about#faqs">FAQs</Link></li>
                <li><Link to="/about#benefits">Quran Benefits</Link></li>
                <li><Link to="/about#privacy">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/courses">Our Courses</Link></li>
                <li><Link to="/courses/quran-recitation">Quran Recitation</Link></li>
                <li><Link to="/courses/quran-reading">Quran Reading</Link></li>
                <li><Link to="/courses/quran-translation">Quran Translation</Link></li>
                <li><Link to="/courses/quran-memorization">Quran Memorization</Link></li>
                <li><Link to="/fee-structure">Fee Structure</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4>Contact Us</h4>
              <ul className="footer__contact">
                <li>
                  <span className="footer__contact-icon">📍</span>
                  <span>Online — Serving UK & USA<br/>Worldwide Students Welcome</span>
                </li>
                <li>
                  <span className="footer__contact-icon">📧</span>
                  <a href="mailto:info@qariumair.com">info@qariumair.com</a>
                </li>
                <li>
                  <span className="footer__contact-icon">🕐</span>
                  <span>Flexible Timings Available<br/>24/7 Enquiries</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© 2019 – {new Date().getFullYear()} Qari Umair. All Rights Reserved.</p>
          <p className="footer__ayah">
            "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ" — Read in the name of your Lord who created (96:1)
          </p>
        </div>
      </div>
    </footer>
  )
}
