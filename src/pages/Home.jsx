import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

const slides = [
  {
    arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    ayah: '"And recite the Quran with measured recitation." — Quran 73:4',
    heading: 'Learn Quran Online',
    subheading: 'with Expert Qari from UK & USA',
    cta: 'Start Free Trial',
    ctaLink: 'https://wa.me/923318030120',
  },
  {
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    ayah: '"The best of you are those who learn the Quran and teach it." — Prophet ﷺ',
    heading: 'Tajweed & Memorization',
    subheading: 'Courses for All Ages — Kids & Adults',
    cta: 'Explore Courses',
    ctaLink: '/courses',
  },
  {
    arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    ayah: '"Read in the name of your Lord who created." — Quran 96:1',
    heading: 'Serving Students Worldwide',
    subheading: 'Flexible timings, interactive classes via Skype',
    cta: 'View Fee Structure',
    ctaLink: '/fee-structure',
  },
]

const features = [
  { icon: '🕌', title: 'Individual Learning', desc: 'Personalized attention to each student depending upon their learning needs by a professional Quran tutor.' },
  { icon: '⏰', title: 'Adjustable Timings', desc: 'Flexible and convenient class timings depending upon the schedule of our students globally.' },
  { icon: '🎥', title: 'Interactive Classes', desc: 'Video streaming on Skype, recorded lectures, screen sharing and other social media tools.' },
  { icon: '📜', title: 'Certified Teacher', desc: 'Our teacher graduated from Jamiatul Uloom Al Islamia, Lahore — a well-reputed Islamic institution.' },
]

const courses = [
  { title: 'Quran Recitation', arabic: 'تلاوةُ القرآن', desc: 'Master the art of Quranic recitation with correct Makharij and Tajweed rules.', link: '/courses/quran-recitation', color: '#0d6b4f' },
  { title: 'Quran Reading', arabic: 'قراءةُ القرآن', desc: 'Learn to read Arabic script fluently from Noorani Qaida to the complete Quran.', link: '/courses/quran-reading', color: '#1a5c8c' },
  { title: 'Quran Translation', arabic: 'تفسيرُ القرآن', desc: 'Understand the meanings of the Quran through detailed Tafseer and Translation.', link: '/courses/quran-translation', color: '#7c3c8c' },
  { title: 'Quran Memorization', arabic: 'حفظُ القرآن', desc: 'Memorize the Holy Quran with professional guidance and effective techniques.', link: '/courses/quran-memorization', color: '#8c4a1a' },
]

const stats = [
  { number: '500+', label: 'Students Enrolled' },
  { number: '9+', label: 'Years of Experience' },
  { number: '20+', label: 'Countries Served' },
  { number: '7', label: 'Qiraat Modes' },
]

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [heroVisible, setHeroVisible] = useState(true)
  const [featRef, featVisible] = useInView()
  const [courseRef, courseVisible] = useInView()
  const [statsRef, statsVisible] = useInView()
  const [whyRef, whyVisible] = useInView()

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const current = slides[slide]

  return (
    <div className="home">
      {/* Hero Slider */}
      <section className="hero pattern-dark">
        <div className="hero__overlay" />
        {/* Geometric ornament */}
        <div className="hero__ornament hero__ornament--left">
          <svg viewBox="0 0 200 200" fill="none">
            <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" stroke="#c9a84c" strokeWidth="1" opacity="0.4"/>
            <polygon points="100,30 170,67.5 170,132.5 100,170 30,132.5 30,67.5" stroke="#c9a84c" strokeWidth="1" opacity="0.3"/>
            <polygon points="100,50 150,80 150,120 100,150 50,120 50,80" stroke="#c9a84c" strokeWidth="1" opacity="0.2"/>
            <circle cx="100" cy="100" r="8" fill="#c9a84c" opacity="0.4"/>
          </svg>
        </div>
        <div className="hero__ornament hero__ornament--right">
          <svg viewBox="0 0 200 200" fill="none">
            <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" stroke="#c9a84c" strokeWidth="1" opacity="0.4"/>
            <polygon points="100,30 170,67.5 170,132.5 100,170 30,132.5 30,67.5" stroke="#c9a84c" strokeWidth="1" opacity="0.3"/>
            <polygon points="100,50 150,80 150,120 100,150 50,120 50,80" stroke="#c9a84c" strokeWidth="1" opacity="0.2"/>
            <circle cx="100" cy="100" r="8" fill="#c9a84c" opacity="0.4"/>
          </svg>
        </div>

        <div className="hero__content animate-fadeInUp">
          <p className="hero__arabic" key={'ar-' + slide}>{current.arabic}</p>
          <p className="hero__ayah" key={'ay-' + slide}>{current.ayah}</p>
          <div className="gold-divider" />
          <h1 className="hero__title" key={'h-' + slide}>{current.heading}</h1>
          <p className="hero__sub" key={'s-' + slide}>{current.subheading}</p>
          <div className="hero__btns">
            <Link to={current.ctaLink} className="btn-primary"><span>{current.cta}</span></Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
        </div>

        {/* Slide dots */}
        <div className="hero__dots">
          {slides.map((_, i) => (
            <button key={i} className={`hero__dot ${i === slide ? 'active' : ''}`} onClick={() => setSlide(i)} />
          ))}
        </div>

        {/* Scroll indicator */}
     {/*  <div className="hero__scroll">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>   */}
      </section>

      {/* Why Join Section */}
      <section className="why-join pattern-bg" ref={whyRef}>
        <div className="container">
          <div className={`why-join__text ${whyVisible ? 'animate-fadeInUp' : ''}`}>
            <p className="bismillah">لماذا تنضم إلينا؟</p>
            <h2 className="section-title">Why Join Qariumair?</h2>
            <div className="gold-divider" />
            <p className="why-join__para">
              Quran is a miraculous book sent by Allah the Almighty which is a source of guidance and 
              success for all Mankind. The recitation of the Quran heals the sick. Understanding of the 
              Qur'an provides a straight path to its readers. Quran is a companion that gives enormous 
              benefits to its readers in terms of tranquility, peace, and promise of rewards in this 
              world and hereafter.
            </p>
            <p className="why-join__para">
              It is compulsory for every Muslim to be able to read and recite the Quran properly, 
              therefore it is essential to learn the skills of Quran reading.
            </p>
            <Link to="/courses" className="btn-primary"><span>View Our Courses</span></Link>
          </div>
          <div className={`why-join__image ${whyVisible ? 'animate-fadeInRight' : ''}`}>
            <div className="why-join__image-inner">
              <div className="why-join__badge">
                <span className="why-join__badge-num">9+</span>
                <span className="why-join__badge-label">Years<br/>Online</span>
              </div>
              <div className="why-join__quote">
                <p className="bismillah" style={{fontSize:'1.4rem'}}>مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللهِ فَلَهُ بِهِ حَسَنَةٌ</p>
                <p style={{fontSize:'0.82rem',color:'var(--text-mid)',marginTop:'0.5rem',fontStyle:'italic'}}>
                  "Whoever reads a letter from the Book of Allah will receive a reward." — Prophet ﷺ
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats pattern-dark" ref={statsRef}>
        <div className="container">
          <div className="stats__grid">
            {stats.map((s, i) => (
              <div key={i} className={`stat-card ${statsVisible ? `animate-scaleIn delay-${i+1}` : ''}`}>
                <span className="stat-card__num">{s.number}</span>
                <span className="stat-card__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="home-courses" ref={courseRef}>
        <div className="container">
          <p className="bismillah">دوراتنا</p>
          <h2 className={`section-title ${courseVisible ? 'animate-fadeInUp' : ''}`}>Our Courses</h2>
          <p className={`section-subtitle ${courseVisible ? 'animate-fadeInUp delay-1' : ''}`}>Professional Quran Education for All Ages</p>
          <div className="gold-divider" />
          <div className="courses-grid">
            {courses.map((c, i) => (
              <Link
                to={c.link}
                key={i}
                className={`course-card ${courseVisible ? `animate-fadeInUp delay-${i+2}` : ''}`}
                style={{'--accent': c.color}}
              >
                <div className="course-card__top">
                  <p className="course-card__arabic">{c.arabic}</p>
                  <h3 className="course-card__title">{c.title}</h3>
                </div>
                <p className="course-card__desc">{c.desc}</p>
                <span className="course-card__link">Explore Course →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features pattern-bg" ref={featRef}>
        <div className="container">
          <p className="bismillah">مميزاتنا</p>
          <h2 className={`section-title ${featVisible ? 'animate-fadeInUp' : ''}`}>Details of Our Program</h2>
          <p className={`section-subtitle ${featVisible ? 'animate-fadeInUp delay-1' : ''}`}>
            A comprehensive Islamic education system designed for modern learners
          </p>
          <div className="gold-divider" />
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`feature-card ${featVisible ? `animate-fadeInUp delay-${i+2}` : ''}`}>
                <div className="feature-card__icon">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner pattern-dark">
        <div className="cta-banner__inner">
          <div className="ornament">✦ ✦ ✦</div>
          <h2>Start Your Quranic Journey Today</h2>
          <p>Book a free trial class and experience the difference of professional Quran teaching</p>
          <div className="cta-banner__btns">
            <Link to="https://wa.me/923318030120" className="btn-primary"><span>Book Free Trial</span></Link>
            <Link to="/fee-structure" className="btn-outline">View Fees</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
