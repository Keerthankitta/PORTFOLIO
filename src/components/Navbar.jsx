import { useState, useEffect } from 'react'
import './Navbar.css'

const links = ['About','Skills','Projects','Experience','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">KS<span className="dot">.</span></div>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l}><button onClick={() => scrollTo(l)}>{l}</button></li>
          ))}
        </ul>
        <a href="mailto:keerthangowda637@gmail.com" className="nav-cta">Hire Me</a>
        <button className={`hamburger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
          <span/><span/><span/>
        </button>
      </nav>

      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map(l => (
          <button key={l} onClick={() => scrollTo(l)}>{l}</button>
        ))}
      </div>
    </>
  )
}
