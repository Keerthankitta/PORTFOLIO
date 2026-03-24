import './Experience.css'

const internships = [
  {
    icon: 'fab fa-aws',
    tag: 'Internship',
    title: 'AWS & DevOps',
    org: 'MicroDegree Solution',
    desc: 'Gained hands-on experience with Amazon Web Services, EC2 deployments, and DevOps practices including CI/CD pipelines and cloud infrastructure management.',
  },
  {
    icon: 'fas fa-robot',
    tag: 'Internship',
    title: 'Machine Learning',
    org: 'Srinivas Institute of Technology, Mangalore',
    desc: 'Worked on supervised and unsupervised learning models, applying Python and scikit-learn for data analysis and predictive modeling projects.',
  },
  {
    icon: 'fas fa-microchip',
    tag: 'Internship',
    title: 'Machine Learning',
    org: 'Zephyr Technologies, Mangalore',
    desc: 'Applied machine learning techniques to real-world datasets, building and evaluating classification and regression models in an industry setting.',
  },
]

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-label">04 / Experience</div>
        <h2 className="section-title reveal">Internships</h2>
        <div className="timeline">
          {internships.map((item, i) => (
            <div
              key={i}
              className={`timeline-item reveal ${i % 2 === 0 ? 'from-left' : 'from-right'} delay-${i + 1}`}
            >
              <div className="timeline-dot">
                <i className={item.icon} />
              </div>
              <div className="timeline-content">
                <span className="timeline-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <span className="timeline-org">{item.org}</span>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
