import './Contact.css'

const cards = [
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    display: 'keerthangowda637@gmail.com',
    href: 'mailto:keerthangowda637@gmail.com',
  },
  {
    icon: 'fas fa-phone',
    label: 'Phone',
    display: '+91 6361658801',
    href: 'tel:6361658801',
  },
  {
    icon: 'fab fa-linkedin-in',
    label: 'LinkedIn',
    display: 'keerthan-s',
    href: 'https://www.linkedin.com/in/keerthan-s-135126273/',
  },
  {
    icon: 'fab fa-github',
    label: 'GitHub',
    display: 'Keerthankitta',
    href: 'https://github.com/Keerthankitta',
  },
]

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-label">05 / Contact</div>
        <h2 className="section-title reveal">Let's Connect</h2>
        <p className="contact-sub reveal delay-1">
          I'm actively looking for opportunities. Whether you have a question, a project idea,
          or just want to say hi — my inbox is open.
        </p>

        <div className="contact-grid">
          {cards.map((c, i) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className={`contact-card reveal delay-${i + 1}`}
            >
              <div className="contact-icon"><i className={c.icon} /></div>
              <span className="contact-label">{c.label}</span>
              <span className="contact-val">{c.display}</span>
            </a>
          ))}
        </div>

        <div className="contact-cta reveal delay-2">
          <a href="mailto:keerthangowda637@gmail.com" className="btn-primary btn-large">
            Say Hello &nbsp;<i className="fas fa-paper-plane" />
          </a>
        </div>
      </div>
    </section>
  )
}
