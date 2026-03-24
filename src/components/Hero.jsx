import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-tag reveal delay-1 visible">MCA Graduate · Developer · ML Enthusiast</div>
        <h1 className="hero-name reveal delay-2 visible">
          Keerthan<br/><span className="outline">S</span>
        </h1>
        <p className="hero-desc reveal delay-3 visible">
          Building intelligent systems & scalable web apps with Python, AWS & Deep Learning.
        </p>
        <div className="hero-cta reveal delay-4 visible">
          <button className="btn-primary" onClick={() => scrollTo('projects')}>View Projects</button>
          <button className="btn-ghost" onClick={() => scrollTo('contact')}>Get In Touch</button>
        </div>
        <div className="hero-socials reveal delay-4 visible">
          <a href="https://www.linkedin.com/in/keerthan-s-135126273/" target="_blank" rel="noreferrer" title="LinkedIn">
            <i className="fab fa-linkedin-in"/>
          </a>
          <a href="https://github.com/Keerthankitta" target="_blank" rel="noreferrer" title="GitHub">
            <i className="fab fa-github"/>
          </a>
          <a href="mailto:keerthangowda637@gmail.com" title="Email">
            <i className="fas fa-envelope"/>
          </a>
        </div>
      </div>

      <div className="hero-visual reveal from-right delay-3 visible">
        <div className="avatar-ring">
          <div className="avatar-inner">
            <span className="avatar-letters">KS</span>
          </div>
          <div className="ring ring1"/>
          <div className="ring ring2"/>
          <div className="ring ring3"/>
        </div>
        <div className="float-badge badge1"><i className="fab fa-aws"/> AWS</div>
        <div className="float-badge badge2"><i className="fab fa-python"/> ML</div>
        <div className="float-badge badge3">8.8 CGPA</div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-line"/>
        <span>Scroll</span>
      </div>
    </section>
  )
}
