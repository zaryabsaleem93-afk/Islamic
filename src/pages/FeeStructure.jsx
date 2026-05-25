import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import './FeeStructure.css'

const plans = [
  {
    id: 'A',
    price: 'Rs 2500',
    period: 'per month',
    schedule: 'Fri, Sat, Sun',
    duration: '40 Minutes per class',
    sessions: '3 sessions/week',
    tag: null,
  },
  {
    id: 'B',
    price: 'Rs 3000',
    period: 'per month',
    schedule: 'Mon to Thu',
    duration: '30 Minutes per class',
    sessions: '4 sessions/week',
    tag: 'Popular',
  },
  {
    id: 'C',
    price: 'Rs 3000',
    period: 'per month',
    schedule: 'Mon to Fri',
    duration: '30 Minutes per class',
    sessions: '5 sessions/week',
    tag: 'Best Value',
  },
  {
    id: 'D',
    price: 'Rs 3500',
    period: 'per month',
    schedule: 'Mon to Sat',
    duration: '30 Minutes per class',
    sessions: '6 sessions/week',
    tag: null,
  },
]

const paymentMethods = [
  { name: 'Bank Transfer', icon: '🏦', desc: 'Direct international bank transfer' },
  { name: 'PayPal', icon: '💳', desc: 'Secure online payment' },
  { name: 'Western Union', icon: '🌍', desc: 'Global money transfer' },
  { name: 'Small World', icon: '🌐', desc: 'International money transfers' },
  { name: 'Ria Money', icon: '💸', desc: 'Fast international transfers' },
  { name: 'MoneyGram', icon: '📤', desc: 'Worldwide money transfers' },
]

export default function FeeStructure() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="fee-page page-enter">
      <PageHero
        title="Fee Structure"
        subtitle="Affordable plans designed for students in UK, USA and worldwide"
        arabic="الرُّسُومُ الدِّرَاسِيَّةُ"
      />

      {/* Plans */}
      <section className="fee-plans">
        <div className="container">
          <p className="bismillah">اخْتَرْ خِطَّتَكَ</p>
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-subtitle">All plans include a free trial class before enrollment</p>
          <div className="gold-divider" />

          <div className="plans-grid">
            {plans.map((plan, i) => (
              <div
                key={plan.id}
                className={`plan-card animate-scaleIn ${plan.tag ? 'plan-card--featured' : ''} ${selected === plan.id ? 'plan-card--selected' : ''}`}
                style={{animationDelay:`${i*0.12}s`}}
                onClick={() => setSelected(plan.id)}
              >
                {plan.tag && <div className="plan-card__tag">{plan.tag}</div>}
                <div className="plan-card__letter">{plan.id}</div>
                <div className="plan-card__price">
                  <span className="plan-card__amount">{plan.price}</span>
                  <span className="plan-card__period">{plan.period}</span>
                </div>
                <div className="gold-divider" />
                <ul className="plan-card__details">
                  <li>
                    <span className="plan-icon">📅</span>
                    <span>{plan.schedule}</span>
                  </li>
                  <li>
                    <span className="plan-icon">⏱</span>
                    <span>{plan.duration}</span>
                  </li>
                  <li>
                    <span className="plan-icon">🔄</span>
                    <span>{plan.sessions}</span>
                  </li>
                  <li>
                    <span className="plan-icon">📖</span>
                    <span>All courses included</span>
                  </li>
                  <li>
                    <span className="plan-icon">✅</span>
                    <span>Free trial class</span>
                  </li>
                </ul>
                <Link
                  to={`/contact?plan=${plan.id}`}
                  className={plan.tag ? 'btn-primary' : 'btn-outline'}
                  style={{display:'block', textAlign:'center'}}
                >
                  {plan.tag ? <span>Sign Up</span> : 'Sign Up'}
                </Link>
              </div>
            ))}
          </div>

          <div className="fee-note animate-fadeInUp">
            <div className="fee-note__icon">ℹ️</div>
            <p>
              All prices are in <strong>British Pounds (£)</strong>. We also accept payments in USD, EUR, and other currencies. 
              Contact us for a custom plan that suits your schedule and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="payment-methods pattern-bg">
        <div className="container">
          <h2 className="section-title">How to Pay</h2>
          <p className="section-subtitle">Multiple convenient payment options worldwide</p>
          <div className="gold-divider" />
          <p className="payment-intro">
            In the current world we are living in, the banking system has played a great role in our society. 
            It's very easy — no matter where you are or how far away you are — you can send money through 
            bank account or by using any of the methods below:
          </p>
          <div className="payment-grid">
            {paymentMethods.map((m, i) => (
              <div key={i} className="payment-card animate-scaleIn" style={{animationDelay:`${i*0.1}s`}}>
                <span className="payment-card__icon">{m.icon}</span>
                <h4>{m.name}</h4>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ on fees */}
      <section className="fee-faq pattern-dark">
        <div className="container">
          <h2 className="section-title" style={{color:'var(--white)'}}>Fee FAQs</h2>
          <div className="gold-divider" />
          <div className="fee-faq__grid">
            {[
              { q: 'Is there a registration fee?', a: 'No. There is no registration or setup fee. You simply choose your plan and start.' },
              { q: 'What if I miss a class?', a: 'Missed classes can be rescheduled at mutual convenience. We understand life gets busy.' },
              { q: 'When is the payment due?', a: 'Payment is due at the beginning of each month, before sessions begin for that month.' },
              { q: 'Can I upgrade my plan?', a: 'Yes, you can upgrade or change your plan at the end of any month based on your availability.' },
            ].map((faq, i) => (
              <div key={i} className="fee-faq__card">
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fee-cta">
        <div className="container" style={{textAlign:'center'}}>
          <div className="ornament">✦ ✦ ✦</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--charcoal)', margin:'0.5rem 0 1rem'}}>
            Start with a Free Trial
          </h2>
          <p style={{color:'var(--text-mid)', marginBottom:'2rem'}}>
            Experience our teaching quality before committing to any plan
          </p>
          <Link to="/contact" className="btn-primary"><span>Book Your Free Trial Class</span></Link>
        </div>
      </section>
    </div>
  )
}
