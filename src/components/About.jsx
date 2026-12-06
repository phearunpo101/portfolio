import MacWindow from './MacWindow.jsx'

const QUICK_FACTS = [
  { label: 'University', value: 'RUPP - Faculty of Engineering', icon: 'bi-bank' },
  { label: 'Degree', value: 'B.Eng. in IT Engineering', icon: 'bi-mortarboard' },
  { label: 'Status', value: 'Open to Internships', icon: 'bi-check-circle' },
  { label: 'Location', value: 'Phnom Penh, Cambodia', icon: 'bi-geo-alt' },
  { label: 'Languages', value: 'Khmer & English', icon: 'bi-translate' },
  { label: 'Focus', value: 'Software Engineering', icon: 'bi-cpu' },
]

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <MacWindow title="About Me — System Information" icon="bi-person-vcard">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-7">
              <div className="mac-inset-panel h-100">
                <div className="bento-eyebrow">
                  <i className="bi bi-person-badge"></i> Overview
                </div>
                <p className="about-paragraph">
                  I&apos;m an IT Engineering student at RUPP focused on software engineering, web
                  development, and cloud/AI fundamentals. I started with C and C++ for algorithms
                  and systems thinking, and now enjoy building fast, thoughtful web apps with
                  JavaScript, React, and Python.
                </p>
                <p className="about-paragraph mb-0">
                  Backed by four AWS Academy certifications in AI, Machine Learning, and Cloud
                  Security, I&apos;m open to internship opportunities where I can learn fast and
                  ship meaningful software.
                </p>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="quick-facts h-100">
                {QUICK_FACTS.map((fact) => (
                  <div className="fact-item" key={fact.label}>
                    <div className="fact-icon">
                      <i className={`bi ${fact.icon}`}></i>
                    </div>
                    <div>
                      <div className="fact-label">{fact.label}</div>
                      <div className="fact-value">{fact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MacWindow>
      </div>
    </section>
  )
}

export default About
