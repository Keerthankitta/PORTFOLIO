import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">KS<span className="dot">.</span></div>
          <p>Designed & built by Keerthan S · Mangalore, India</p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/keerthan-s-135126273/" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin-in" />
            </a>
            <a href="https://github.com/Keerthankitta" target="_blank" rel="noreferrer">
              <i className="fab fa-github" />
            </a>
            <a href="mailto:keerthangowda637@gmail.com">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
