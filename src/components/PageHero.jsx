import React from 'react'
import './PageHero.css'

export default function PageHero({ title, subtitle, arabic, bg }) {
  return (
    <section className="page-hero pattern-dark" style={bg ? { backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
      <div className="page-hero__overlay" />
      <div className="page-hero__content animate-fadeInUp">
        {arabic && <p className="bismillah">{arabic}</p>}
        <div className="gold-divider" />
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
      {/* Islamic geometric corners */}
      <div className="page-hero__corner page-hero__corner--tl" />
      <div className="page-hero__corner page-hero__corner--br" />
    </section>
  )
}
