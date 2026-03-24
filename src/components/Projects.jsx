import './Projects.css'

const projects = [
  {
    icon: 'fas fa-traffic-light',
    tag: 'Deep Learning',
    title: 'Traffic Sign Detection',
    desc: 'A CNN-based computer vision system for real-time traffic sign classification. Trained on labeled datasets with image preprocessing, model training, and live detection — supporting autonomous vehicles and ADAS.',
    stack: ['Python', 'CNN', 'TensorFlow', 'Keras'],
    github: 'https://github.com/Keerthankitta',
  },
  {
    icon: 'fas fa-bell',
    tag: 'Full Stack',
    title: 'Emergency Response System',
    desc: 'A MERN stack web app for managing emergency alerts, incident reporting, and response coordination. Features user auth, admin panel, and real-time alert management for public safety operations.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/Keerthankitta',
  },
  {
    icon: 'fab fa-aws',
    tag: 'Cloud',
    title: 'AWS EC2 Web Deployment',
    desc: 'Deployed a production website on AWS EC2 — launching instances, configuring security groups, SSH connectivity, and setting up Apache/Nginx web servers for live hosting.',
    stack: ['AWS EC2', 'Apache', 'Nginx', 'SSH'],
    github: 'https://github.com/Keerthankitta',
  },
  {
    icon: 'fas fa-apple-alt',
    tag: 'Computer Vision',
    title: 'Fruit Image Classification',
    desc: 'A deep learning classification system using CNNs to identify and categorize various fruit images with high accuracy. Built with Python, TensorFlow, and Keras for practical image recognition.',
    stack: ['Python', 'CNN', 'TensorFlow', 'Keras'],
    github: 'https://github.com/Keerthankitta',
  },
]

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-label">03 / Projects</div>
        <h2 className="section-title reveal">Things I've Built</h2>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={p.title} className={`project-card reveal delay-${(i % 3) + 1}`}>
              <div className="project-top">
                <div className="project-icon"><i className={p.icon}/></div>
                <a href={p.github} target="_blank" rel="noreferrer" className="project-gh">
                  <i className="fab fa-github"/>
                </a>
              </div>
              <span className="project-tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-stack">
                {p.stack.map(s => <span key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
