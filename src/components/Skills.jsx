import './Skills.css'

const groups = [
  {
    icon: 'fas fa-code',
    title: 'Programming',
    tags: ['Python', 'Java', 'C++', 'HTML & CSS'],
  },
  {
    icon: 'fas fa-cloud',
    title: 'Cloud & Infra',
    tags: ['AWS EC2', 'DevOps', 'SSH', 'Apache / Nginx'],
  },
  {
    icon: 'fas fa-brain',
    title: 'AI / ML',
    tags: ['Machine Learning', 'Deep Learning', 'CNNs', 'TensorFlow', 'Keras'],
  },
  {
    icon: 'fas fa-database',
    title: 'Databases & Stack',
    tags: ['MySQL', 'MongoDB', 'MERN Stack'],
  },
  {
    icon: 'fas fa-users',
    title: 'Soft Skills',
    tags: ['Leadership', 'Teamwork', 'Quick Learner', 'Communication'],
  },
]

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-label">02 / Skills</div>
        <h2 className="section-title reveal">What I Work With</h2>
        <div className="skills-grid">
          {groups.map((g, i) => (
            <div key={g.title} className={`skill-card reveal delay-${(i % 4) + 1}`}>
              <div className="skill-card-icon"><i className={g.icon}/></div>
              <h3>{g.title}</h3>
              <div className="skill-tags">
                {g.tags.map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
