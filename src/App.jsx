import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import QuranRecitation from './pages/QuranRecitation'
import QuranReading from './pages/QuranReading'
import QuranTranslation from './pages/QuranTranslation'
import QuranMemorization from './pages/QuranMemorization'
import FeeStructure from './pages/FeeStructure'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppInner() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/quran-recitation" element={<QuranRecitation />} />
          <Route path="/courses/quran-reading" element={<QuranReading />} />
          <Route path="/courses/quran-translation" element={<QuranTranslation />} />
          <Route path="/courses/quran-memorization" element={<QuranMemorization />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  )
}
