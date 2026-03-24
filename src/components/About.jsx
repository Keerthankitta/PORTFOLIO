import { useEffect, useRef, useState } from 'react'
import './About.css'

function CountUp({ target, suffix = '', decimal = false }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const duration = 1500
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          setVal(decimal ? (p * target).toFixed(1) : Math.floor(p * target))
          if (p < 1) requestAnimationFrame(tick)
          else setVal(decimal ? target.toFixed(1) : target)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, decimal])

  return <span ref={ref} className="stat-num">{val}{suffix}</span>
}

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-label">01 / About</div>
        <div className="about-grid">
          <div className="about-left reveal from-left">
            <h2 className="section-title">Who I Am</h2>
            <p>I'm a graduating MCA student from Srinivas Institute of Technology, Mangalore, with a passion for building systems that solve real-world problems.</p>
            <p>My focus spans machine learning, cloud deployment, and full-stack web development. I thrive in collaborative environments and enjoy turning complex challenges into clean, working solutions.</p>
            <div className="about-stats">
              <div className="stat">
                <CountUp target={8.8} decimal suffix="" />
                <span className="stat-label">CGPA (MCA)</span>
              </div>
              <div className="stat">
                <CountUp target={4} suffix="+" />
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <CountUp target={3} suffix="" />
                <span className="stat-label">Internships</span>
              </div>
            </div>
          </div>

          <div className="about-right reveal from-right">
            <div className="edu-card">
              <div className="edu-icon"><i className="fas fa-graduation-cap"/></div>
              <div className="edu-info">
                <span className="edu-year">2023 – 2025</span>
                <h4>Master of Computer Application</h4>
                <p>Srinivas Institute of Technology, Mangalore</p>
                <span className="edu-grade">CGPA: 8.8 / 10</span>
              </div>
            </div>
            <div className="edu-card">
              <div className="edu-icon"><i className="fas fa-university"/></div>
              <div className="edu-info">
                <span className="edu-year">2020 – 2023</span>
                <h4>Bachelor of Computer Application</h4>
                <p>SDM College, Ujire, Dharmasthala</p>
                <span className="edu-grade">CGPA: 7.3 / 10</span>
              </div>
            </div>
            <div className="lang-row">
              <span className="lang-label">Languages:</span>
              {['English','Kannada','Hindi'].map(l => (
                <span key={l} className="lang-pill">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
