import React from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import './Courses.css'

const courses = [
  {
    title: 'Quran Recitation',
    arabic: 'تَلَاوَةُ الْقُرْآنِ',
    icon: '🎙️',
    desc: 'Master the art of beautiful Quranic recitation with proper Tajweed rules, Makharij al-Huruf, and the melodious styles of the Prophet ﷺ. Suitable for all levels from beginners to advanced learners.',
    highlights: ['Makharij al-Huruf', 'Tajweed Rules', 'Ghunna & Idghaam', 'Qalqalah Letters'],
    link: '/courses/quran-recitation',
    color: 'var(--emerald)',
    duration: '3-6 months',
    level: 'All Levels',
  },
  {
    title: 'Quran Reading',
    arabic: 'قِرَاءَةُ الْقُرْآنِ',
    icon: '📖',
    desc: 'Learn to read the Arabic script of the Quran fluently. Starting from Noorani Qaida for complete beginners, progressing to smooth reading of the Holy Quran with understanding.',
    highlights: ['Noorani Qaida', 'Arabic Letters', 'Harakat & Signs', 'Fluent Reading'],
    link: '/courses/quran-reading',
    color: '#1a5c8c',
    duration: '4-8 months',
    level: 'Beginners',
  },
  {
    title: 'Quran Translation',
    arabic: 'تَفْسِيرُ الْقُرْآنِ',
    icon: '📜',
    desc: 'Understand the profound meanings of the Holy Quran through detailed Tafseer and Translation. Connect with the divine message and apply its wisdom in your daily life.',
    highlights: ['Word-by-Word Meaning', 'Tafseer Al Quran', 'Asbab al-Nuzul', 'Practical Application'],
    link: '/courses/quran-translation',
    color: '#7c3c8c',
    duration: 'Ongoing',
    level: 'Intermediate',
  },
  {
    title: 'Quran Memorization',
    arabic: 'حِفْظُ الْقُرْآنِ',
    icon: '🧠',
    desc: 'Become a Hafiz of the Holy Quran with our structured memorization program. Professional guidance, proven techniques, and regular revision sessions to ensure lasting memorization.',
    highlights: ['Structured Program', 'Regular Revision', 'Memory Techniques', 'Sanad & Ijazah'],
    link: '/courses/quran-memorization',
    color: '#8c4a1a',
    duration: '2-3 years',
    level: 'All Levels',
  },
]

export default function Courses() {
  return (
    <div className="courses-page page-enter">
      <PageHero
        title="Our Courses"
        subtitle="Comprehensive Quranic education tailored to your level and schedule"
        arabic="عِلْمُ الْقُرْآنِ"
      />

      <section className="courses-overview">
        <div className="container">
          <p className="bismillah">دُوراتُنَا</p>
          <h2 className="section-title">Programs We Offer</h2>
          <p className="section-subtitle">Professional online Quran education for students of all ages worldwide</p>
          <div className="gold-divider" />

          <div className="courses-cards">
            {courses.map((c, i) => (
              <div key={i} className="course-detail-card animate-fadeInUp" style={{animationDelay:`${i*0.15}s`, '--accent': c.color}}>
                <div className="course-detail-card__header">
                  <span className="course-detail-card__icon">{c.icon}</span>
                  <div>
                    <p className="course-detail-card__arabic">{c.arabic}</p>
                    <h3>{c.title}</h3>
                  </div>
                </div>
                <p className="course-detail-card__desc">{c.desc}</p>
                <ul className="course-detail-card__highlights">
                  {c.highlights.map((h, j) => (
                    <li key={j}><span className="highlight-dot" />  {h}</li>
                  ))}
                </ul>
                <div className="course-detail-card__meta">
                  <span>⏱ {c.duration}</span>
                  <span>📊 {c.level}</span>
                </div>
                <Link to={c.link} className="btn-primary"><span>Learn More</span></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why learn with us */}
      <section className="courses-why pattern-dark">
        <div className="container">
          <h2 className="section-title" style={{color:'var(--white)'}}>Why Learn With Us?</h2>
          <div className="gold-divider" />
          <div className="why-grid">
            {[
              { icon: '👨‍🏫', title: 'Expert Instructor', desc: 'Certified scholar with Sanad tracing back to Prophet Muhammad ﷺ' },
              { icon: '🌐', title: 'Learn Anywhere', desc: 'Online classes accessible from anywhere in the world' },
              { icon: '📱', title: 'Modern Tools', desc: 'Skype, screen sharing, and recorded sessions for effective learning' },
              { icon: '⭐', title: 'Free Trial', desc: 'Start with a free trial class before committing to any plan' },
              { icon: '👨‍👩‍👧', title: 'All Ages', desc: 'Classes designed for children, teens, and adults alike' },
              { icon: '🔄', title: 'Flexible Plans', desc: 'Multiple fee plans to suit your budget and schedule' },
            ].map((w, i) => (
              <div key={i} className="why-mini-card">
                <span>{w.icon}</span>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
