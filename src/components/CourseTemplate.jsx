import React from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import './CourseTemplate.css'

export default function CourseTemplate({ course }) {
  const { title, arabic, ayah, ayahTranslation, intro, curriculum, objectives, whoFor, color } = course

  return (
    <div className="course-template page-enter">
      <PageHero
        title={title}
        subtitle={intro.slice(0, 120) + '...'}
        arabic={arabic}
      />

      {/* Intro */}
      <section className="ct-intro">
        <div className="container">
          <div className="ct-intro__grid">
            <div className="ct-intro__text animate-fadeInLeft">
              <div className="ct-intro__ayah">
                <p className="bismillah" style={{textAlign:'left', fontSize:'1.3rem'}}>{ayah}</p>
                <p className="ct-intro__ayah-trans">{ayahTranslation}</p>
              </div>
              <h2 className="section-title" style={{textAlign:'left'}}>{title} Course</h2>
              <div className="gold-divider" style={{margin:'1rem 0 2rem'}} />
              <p className="ct-intro__para">{intro}</p>
              <Link to="/contact" className="btn-primary" style={{marginTop:'1.5rem'}}><span>Enroll Now — Free Trial</span></Link>
            </div>
            <div className="ct-intro__sidebar animate-fadeInRight">
              <div className="ct-sidebar">
                <h3>Course Overview</h3>
                <ul>
                  {[
                    { label: 'Level', value: course.level || 'All Levels' },
                    { label: 'Duration', value: course.duration || 'Flexible' },
                    { label: 'Mode', value: 'Live Online (Skype)' },
                    { label: 'Language', value: 'English / Urdu' },
                    { label: 'Trial', value: 'Free First Class' },
                  ].map((item, i) => (
                    <li key={i}>
                      <span className="ct-sidebar__label">{item.label}</span>
                      <span className="ct-sidebar__val">{item.value}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/fee-structure" className="btn-outline" style={{display:'block', textAlign:'center', marginTop:'1.5rem'}}>View Fee Plans</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="ct-objectives pattern-bg">
        <div className="container">
          <h2 className="section-title">Learning Objectives</h2>
          <div className="gold-divider" />
          <div className="ct-objectives__grid">
            {objectives.map((o, i) => (
              <div key={i} className="ct-objective animate-scaleIn" style={{animationDelay:`${i*0.1}s`, '--accent': color}}>
                <div className="ct-objective__num">{String(i+1).padStart(2,'0')}</div>
                <p>{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="ct-curriculum">
        <div className="container">
          <h2 className="section-title">Course Curriculum</h2>
          <div className="gold-divider" />
          <div className="ct-curriculum__list">
            {curriculum.map((module, i) => (
              <div key={i} className="ct-module animate-fadeInLeft" style={{animationDelay:`${i*0.1}s`, '--accent': color}}>
                <div className="ct-module__header">
                  <span className="ct-module__num">Module {i+1}</span>
                  <h3>{module.title}</h3>
                </div>
                <ul>
                  {module.topics.map((t, j) => (
                    <li key={j}><span className="ct-module__bullet" />  {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="ct-whofor pattern-dark">
        <div className="container">
          <h2 className="section-title" style={{color:'var(--white)'}}>Who Is This Course For?</h2>
          <div className="gold-divider" />
          <div className="ct-whofor__grid">
            {whoFor.map((w, i) => (
              <div key={i} className="ct-whofor__card">
                <span>{w.icon}</span>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ct-cta">
        <div className="container">
          <div className="ct-cta__inner" style={{'--accent': color}}>
            <div className="ornament">❋</div>
            <h2>Ready to Begin Your Journey?</h2>
            <p>Join hundreds of students learning the Holy Quran with expert guidance from anywhere in the world.</p>
            <div className="ct-cta__btns">
              <Link to="/contact" className="btn-primary"><span>Register for Free Trial</span></Link>
              <Link to="/courses" className="btn-outline">View All Courses</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
