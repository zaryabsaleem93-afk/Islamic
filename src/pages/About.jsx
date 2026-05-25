import React from 'react'
import PageHero from '../components/PageHero'
import './About.css'

const faqs = [
  { q: 'Who can join the classes?', a: 'Our classes are open to all ages — children, adults, brothers and sisters from all parts of the world.' },
  { q: 'What platform is used for teaching?', a: 'We use Skype for live interactive sessions, along with screen sharing and recorded lectures.' },
  { q: 'Do you offer a free trial class?', a: 'Yes! We offer a free trial class for all new students. Contact us to schedule yours today.' },
  { q: 'What are the class timings?', a: 'We offer flexible timings to accommodate students from UK, USA, and other time zones worldwide.' },
  { q: 'Is the teacher qualified?', a: 'Al Sheikh Qari Umair graduated from Jamiatul Uloom Al Islamia, Lahore, and is well-versed in the 7 modes of Quranic recitation (Al Qiraat Al Sab\'a).' },
]

const benefits = [
  { icon: '💚', title: 'Spiritual Healing', desc: 'The recitation of the Quran heals the sick and brings peace to the heart.' },
  { icon: '📖', title: 'Guidance for All', desc: 'Understanding the Quran provides a straight path to its readers in this world and hereafter.' },
  { icon: '🏆', title: 'Great Rewards', desc: 'Every letter of the Quran carries rewards multiplied tenfold for the reader.' },
  { icon: '🌟', title: 'Tranquility & Peace', desc: 'The Quran is a companion that gives enormous benefits in terms of tranquility and peace.' },
  { icon: '🕌', title: 'Divine Obligation', desc: 'It is compulsory for every Muslim to be able to read and recite the Quran properly.' },
  { icon: '🌍', title: 'Intercession', desc: 'The Quran will intercede for its companion on the Day of Judgement.' },
]

export default function About() {
  return (
    <div className="about page-enter">
      <PageHero
        title="About Us"
        subtitle="Learn about Qariumair and our mission to spread Quranic education worldwide"
        arabic="مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ"
      />

      {/* About Content */}
      <section className="about-main">
        <div className="container">
          <div className="about-grid">
            <div className="about-text animate-fadeInLeft">
              <p className="bismillah" style={{textAlign:'left'}}>عَنَّا</p>
              <h2 className="section-title" style={{textAlign:'left'}}>Our Story</h2>
              <div className="gold-divider" style={{margin:'1rem 0 2rem'}} />
              <p>
                It is obligatory on every Muslim to read Qur'an with correct pronunciation and intonation. 
                The prime objective of <strong>qariumair.com</strong> is to make the reciter proficient in 
                reciting the Qur'an, observing the correct pronunciation of every letter with the rulings 
                and characteristics which apply to it, without any exaggeration or deficiency.
              </p>
              <p>
                Keeping in mind this objective, <strong>Al Sheikh Qari Umair</strong> started his online 
                classes for learners from different parts of the world in <strong>2015</strong>. The website 
                for a mass audience was launched in <strong>2018</strong>.
              </p>
              <p>
                Al Sheikh Qari Umair is well versed in the <strong>7 modes of recitation of the Qur'an</strong> 
                known as <em>Al Qiraat Al Sab'a</em> (القراءات السبعة).
              </p>
              <p>
                <strong>Qariumair.com</strong> is an online Qur'an and Islamic Sciences teaching service provider. 
                The purpose of this website is to provide Quran learning facility with ease and without hassle 
                to those who are unable to find a reliable Quran teacher in their area.
              </p>
            </div>
            <div className="about-profile animate-fadeInRight">
              <div className="profile-card">
                <div className="profile-card__avatar">
                  <div className="profile-card__avatar-inner">
                    <span>قاري</span>
                    <span>عمير</span>
                  </div>
                </div>
                <h3>Al Sheikh Al Qari Umair</h3>
                <p className="profile-card__title">Founder & Lead Instructor</p>
                <div className="profile-card__badges">
                  <span>Hafiz al-Quran</span>
                  <span>7 Qiraat Certified</span>
                  <span>10+ Years Teaching</span>
                </div>
                <div className="profile-card__info">
                  <p>🎓 Jamiatul Uloom Al Islamia, Gulshan e Ravi, Lahore</p>
                  <p>🕌 Leads Taraweeh in Madinah Al Munawarah & Makkah Al Mukarramah</p>
                  <p>🌍 Teaching students in UK, USA & worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quran Benefits */}
      <section className="benefits pattern-bg" id="benefits">
        <div className="container">
          <p className="bismillah">فَضَائِلُ الْقُرْآنِ</p>
          <h2 className="section-title">Benefits of Reciting the Holy Quran</h2>
          <p className="section-subtitle">Allah's greatest gift to humanity</p>
          <div className="gold-divider" />
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card animate-scaleIn" style={{animationDelay: `${i*0.1}s`}}>
                <span className="benefit-card__icon">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="faqs" id="faqs">
        <div className="container">
          <p className="bismillah">الأسئلة الشائعة</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="gold-divider" />
          <div className="faqs-list">
            {faqs.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials pattern-dark" id="testimonials">
        <div className="container">
          <p className="bismillah">شَهَادَاتُ أَوْلِيَاءِ الأُمُورِ</p>
          <h2 className="section-title" style={{color:'var(--white)'}}>What Parents Say</h2>
          <div className="gold-divider" />
          <div className="testimonials-grid">
            {[
              { name: 'Sister Sarah (UK)', text: 'My children have improved tremendously in their Quran recitation. Qari Umair is a very patient and dedicated teacher.' },
              { name: 'Brother Ahmed (USA)', text: 'Excellent teaching methodology. The flexible timings make it very convenient for our schedule. Highly recommended!' },
              { name: 'Sister Fatima (Canada)', text: 'The classes are very interactive and my daughter looks forward to every session. JazakAllah Khair!' },
            ].map((t, i) => (
              <div key={i} className="testimonial-card animate-fadeInUp" style={{animationDelay:`${i*0.15}s`}}>
                <div className="testimonial-card__quote">"</div>
                <p>{t.text}</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.name[0]}</div>
                  <span>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function FAQItem({ q, a, delay }) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`} style={{animationDelay:`${delay}s`}}>
      <button className="faq-item__q" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq-item__icon">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-item__a">
        <p>{a}</p>
      </div>
    </div>
  )
}
