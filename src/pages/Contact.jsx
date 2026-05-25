import React, { useState } from 'react'
import PageHero from '../components/PageHero'
import './Contact.css'

const countries = [
  'Afghanistan','Albania','Algeria','Australia','Austria','Bangladesh','Belgium','Brazil',
  'Canada','China','Denmark','Egypt','Finland','France','Germany','Ghana','Greece','Hungary',
  'India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan',
  'Kazakhstan','Kenya','Kuwait','Lebanon','Libya','Malaysia','Maldives','Morocco','Netherlands',
  'New Zealand','Nigeria','Norway','Oman','Pakistan','Philippines','Poland','Portugal',
  'Qatar','Romania','Russia','Saudi Arabia','Senegal','Singapore','Somalia','South Africa',
  'Spain','Sri Lanka','Sudan','Sweden','Switzerland','Syria','Tanzania','Thailand','Tunisia',
  'Turkey','Uganda','Ukraine','United Arab Emirates','United Kingdom','United States',
  'Uzbekistan','Yemen','Zimbabwe'
]

const sources = ['Google','Yahoo','MSN','Online Advertisement','Online Search Result',
  'Print Advertisement','Radio/TV Advertisement','Community Fair/Festival','Friend/Family Referral']

const initialForm = {
  name: '', age: '', email: '', country: '', phone: '',
  source: '', date: '', time: '', message: ''
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <div className="contact-page page-enter">
      <PageHero
        title="Contact Us"
        subtitle="Get in touch to book a free trial class or ask any questions"
        arabic="تَوَاصَلْ مَعَنَا"
      />

      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">

            {/* Info Panel */}
            <div className="contact-info animate-fadeInLeft">
              <p className="bismillah" style={{textAlign:'left'}}>اتَّصِلْ بِنَا</p>
              <h2 className="section-title" style={{textAlign:'left', fontSize:'2rem'}}>Get In Touch</h2>
              <div className="gold-divider" style={{margin:'1rem 0 2rem'}} />

              <p className="contact-info__intro">
                We would love to hear from you! Whether you want to enroll in a course, 
                ask questions about our teaching methodology, or simply learn more about 
                Qariumair — we are here to help.
              </p>

              <div className="contact-info__cards">
                <div className="contact-info__card">
                  <span className="contact-info__card-icon">📧</span>
                  <div>
                    <h4>Email Us</h4>
                    <a href="mailto:info@qariumair.com">info@qariumair.com</a>
                  </div>
                </div>
                <div className="contact-info__card">
                  <span className="contact-info__card-icon">📱</span>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>	03318030120</p>
                  </div>
                </div>
                <div className="contact-info__card">
                  <span className="contact-info__card-icon">🌍</span>
                  <div>
                    <h4>We Serve</h4>
                    <p>UK, USA & Worldwide Students</p>
                  </div>
                </div>
                <div className="contact-info__card">
                  <span className="contact-info__card-icon">🕐</span>
                  <div>
                    <h4>Class Timings</h4>
                    <p>Flexible — based on your timezone</p>
                  </div>
                </div>
              </div>

              <div className="contact-info__ayah">
                <p className="bismillah" style={{fontSize:'1.1rem', textAlign:'left'}}>
                  وَمَنْ يَتَّقِ اللهَ يَجْعَلْ لَهُ مَخْرَجًا
                </p>
                <p style={{fontSize:'0.82rem', color:'var(--text-mid)', marginTop:'0.4rem', fontStyle:'italic'}}>
                  "And whoever fears Allah — He will make for him a way out." — Quran 65:2
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap animate-fadeInRight">
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success__icon">✅</div>
                  <h3>JazakAllah Khair!</h3>
                  <p>Your message has been received. We will get back to you within 24 hours, In sha Allah.</p>
                  <p className="bismillah" style={{marginTop:'1rem'}}>إِنْ شَاءَ اللهُ</p>
                  <button className="btn-outline" style={{marginTop:'1.5rem'}} onClick={() => { setForm(initialForm); setSubmitted(false) }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <h3 className="contact-form__title">Register for Free Trial</h3>
                  <p className="contact-form__subtitle">Fill in the form below and we'll reach out to schedule your free class</p>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name <span className="required">*</span></label>
                      <input
                        type="text" id="name" name="name"
                        value={form.name} onChange={handleChange}
                        placeholder="Your full name"
                        className={errors.name ? 'error' : ''}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="age">Age</label>
                      <select id="age" name="age" value={form.age} onChange={handleChange}>
                        <option value="">Select age</option>
                        {Array.from({length: 100}, (_, i) => i + 1).map(n => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address <span className="required">*</span></label>
                      <input
                        type="email" id="email" name="email"
                        value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className={errors.email ? 'error' : ''}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp</label>
                      <input
                        type="tel" id="phone" name="phone"
                        value={form.phone} onChange={handleChange}
                        placeholder="+44 / +1 ..."
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="country">Country</label>
                      <select id="country" name="country" value={form.country} onChange={handleChange}>
                        <option value="">Select Country</option>
                        {countries.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="source">How did you hear about us?</label>
                      <select id="source" name="source" value={form.source} onChange={handleChange}>
                        <option value="">Select...</option>
                        {sources.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date</label>
                      <input type="date" id="date" name="date" value={form.date} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Preferred Time</label>
                      <select id="time" name="time" value={form.time} onChange={handleChange}>
                        <option value="">Select time</option>
                        {Array.from({length: 24}, (_, i) => `${String(i+1).padStart(2,'0')}:00`).map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group form-group--full">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message" name="message"
                      value={form.message} onChange={handleChange}
                      placeholder="Tell us about your learning goals, current level, or any questions..."
                      rows="4"
                    />
                  </div>

                  <button type="submit" className="btn-primary contact-form__submit">
                    <span>Send Message — Free Trial Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder / Connect section */}
      <section className="contact-connect pattern-dark">
        <div className="container" style={{textAlign:'center'}}>
          <p className="bismillah">نَحْنُ هُنَا مِنْ أَجْلِكَ</p>
          <h2 className="section-title" style={{color:'var(--white)'}}>We Are Here For You</h2>
          <div className="gold-divider" />
          <p style={{color:'rgba(255,255,255,0.6)', maxWidth:'600px', margin:'0 auto 2rem', lineHeight:'1.8'}}>
            Our mission is to make Quranic education accessible to every Muslim, wherever they are in the world. 
            Do not hesitate to reach out — our team responds within 24 hours, In sha Allah.
          </p>
          <div className="connect-badges">
            <div className="connect-badge"><span>🇬🇧</span> UK Students Welcome</div>
            <div className="connect-badge"><span>🇺🇸</span> USA Students Welcome</div>
            <div className="connect-badge"><span>🌍</span> Worldwide Accepted</div>
          </div>
        </div>
      </section>
    </div>
  )
}
