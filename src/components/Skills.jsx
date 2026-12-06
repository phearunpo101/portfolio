const CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'bi bi-code-slash',
    skills: [
      { name: 'C', icon: 'devicon-c-plain' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
      { name: 'JavaScript (ES6+)', icon: 'fab fa-js' },
      { name: 'Python', icon: 'fab fa-python' },
      { name: 'Java', icon: 'fab fa-java' },
    ],
  },
  {
    title: 'Web Technologies',
    icon: 'bi bi-window-stack',
    skills: [
      { name: 'React', icon: 'fab fa-react' },
      { name: 'HTML5', icon: 'fab fa-html5' },
      { name: 'CSS3', icon: 'fab fa-css3-alt' },
      { name: 'Bootstrap 5', icon: 'fab fa-bootstrap' },
      { name: 'Vite', icon: 'bi bi-lightning-charge' },
    ],
  },
  {
    title: 'Tools & Concepts',
    icon: 'bi bi-tools',
    skills: [
      { name: 'Data Structures & Algorithms', icon: 'bi bi-diagram-3' },
      { name: 'Git & GitHub', icon: 'fab fa-github' },
      { name: 'REST APIs', icon: 'bi bi-cloud-arrow-down' },
      { name: 'Computer Networking', icon: 'fas fa-network-wired' },
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="mac-window">
          <div className="mac-titlebar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="mac-dot mac-close"></span>
              <span className="mac-dot mac-min"></span>
              <span className="mac-dot mac-max"></span>
            </div>
            <div className="mac-window-title">
              <i className="bi bi-cpu me-1"></i> Technical Skills — Developer Stack
            </div>
            <div className="mac-titlebar-spacer"></div>
          </div>

          <div className="mac-window-body">
            <div className="row g-3 g-md-4">
              {CATEGORIES.map((cat) => (
                <div className="col-12 col-md-6 col-lg-4" key={cat.title}>
                  <div className="stack-category">
                    <div className="stack-category-header">
                      <div className="stack-category-title">
                        <span className="stack-icon-badge">
                          <i className={cat.icon}></i>
                        </span>
                        {cat.title}
                      </div>
                      <span className="stack-count">{cat.skills.length}</span>
                    </div>
                    <div className="tech-grid">
                      {cat.skills.map((s) => (
                        <div className="tech-chip" key={s.name}>
                          <i className={s.icon}></i> {s.name}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
