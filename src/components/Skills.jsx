import MacWindow from './MacWindow.jsx'

const CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'bi bi-code-slash',
    skills: [
      { name: 'C', icon: 'devicon-c-plain colored' },
      { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
      { name: 'JavaScript (ES6+)', icon: 'devicon-javascript-plain colored' },
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'Java', icon: 'devicon-java-plain colored' },
    ],
  },
  {
    title: 'Web Technologies',
    icon: 'bi bi-window-stack',
    skills: [
      { name: 'React', icon: 'devicon-react-original colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'Bootstrap 5', icon: 'devicon-bootstrap-plain colored' },
      { name: 'Vite', icon: 'devicon-vitejs-plain colored' },
    ],
  },
  {
    title: 'Tools & Concepts',
    icon: 'bi bi-tools',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'AWS Cloud & AI', icon: 'devicon-amazonwebservices-plain colored' },
      { name: 'Data Structures & Algorithms', icon: 'bi bi-diagram-3' },
      { name: 'REST APIs', icon: 'bi bi-cloud-arrow-down' },
      { name: 'Computer Networking', icon: 'fas fa-network-wired' },
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <MacWindow title="Technical Skills — Developer Stack" icon="bi-cpu">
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
        </MacWindow>
      </div>
    </section>
  )
}

export default Skills
