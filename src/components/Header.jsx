import { useState, useEffect } from 'react'

const links = [
  ['home', 'Home'], ['about', 'About'], ['projects', 'Projects'],
  ['skills', 'Skills'], ['timeline', 'Experience'], ['education', 'Education']
]

export default function Header({ navOpen, toggleNav, scrolled }) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = document.querySelectorAll('main section')
    function track() {
      let current = 'home'
      for (const section of sections) {
        const { top, height } = section.getBoundingClientRect()
        if (height && top <= 130) current = section.id
      }
      setActive(current)
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : ''} onKeyDown={e => {
      if (e.key === 'Escape') toggleNav(false)
    }}>
      <div className="container header-inner" onClick={e => {
        if (e.target.closest('a')) toggleNav(false)
      }}>
        <a className="brand" href="#home">Lakshan<span>.</span></a>
        <nav className={navOpen ? 'open' : ''} aria-label="Main" id="navigation">
          {links.map(([id, label]) =>
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
          )}
        </nav>
        <a className="btn btn-primary talk" href="#contact">Hire me <span>↗</span></a>
        <button className="menu" aria-controls="navigation" aria-expanded={navOpen}
          aria-label={navOpen ? 'Close menu' : 'Open menu'} onClick={() => toggleNav()}>
          {navOpen ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}
