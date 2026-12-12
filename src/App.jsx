import Studio from './components/Studio'
import ScrollProcessor from './components/ScrollProcessor'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Accept optional explicit boolean: toggleNav(true) opens, toggleNav(false) closes, toggleNav() toggles.
  const toggleNav = (value) => {
    setNavOpen(prev => typeof value === 'boolean' ? value : !prev)
  }

  return (
    <div className="portfolio">
      <Header navOpen={navOpen} toggleNav={toggleNav} scrolled={scrolled} />
      <ScrollProcessor />
      <main id="main">
        <Hero />
        <About />
        <section id="projects" aria-label="Project showcase">
          <Studio />
        </section>
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
