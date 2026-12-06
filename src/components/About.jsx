const QUICK_FACTS = [
  { label: 'University', value: 'RUPP - Faculty of Engineering', icon: 'bi-mortarboard' },
  { label: 'Degree', value: 'B.Eng. in IT Engineering', icon: 'bi-award' },
  { label: 'Academic Standing', value: 'Junior (Year 3) Student', icon: 'bi-calendar3' },
  { label: 'Location', value: 'Phnom Penh, Cambodia', icon: 'bi-geo-alt' },
  { label: 'Languages', value: 'Khmer & English', icon: 'bi-translate' },
  { label: 'Focus', value: 'Software Engineering', icon: 'bi-cpu' },
]

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="mac-window">
          <div className="mac-titlebar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="mac-dot mac-close"></span>
              <span className="mac-dot mac-min"></span>
              <span className="mac-dot mac-max"></span>
            </div>
            <div className="mac-window-title">
              <i className="bi bi-person-vcard me-1"></i> About Me — System Information
            </div>
            <div className="mac-titlebar-spacer"></div>
          </div>

          <div className="mac-window-body">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-7">
                <div className="mac-inset-panel h-100">
                  <div className="bento-eyebrow">
                    <i className="bi bi-person-badge"></i> Overview
                  </div>
                  <p className="about-paragraph">
                    I am a Junior (Year 3) student pursuing a Bachelor of Engineering in Information
                    Technology Engineering at the Royal University of Phnom Penh (RUPP). My
                    programming journey started with C and C++, where I built strong foundations in
                    object-oriented programming, data structures, and memory management.
                  </p>
                  <p className="about-paragraph">
                    As I progressed, I discovered my passion for web development. I enjoy taking
                    ideas and building functional, interactive applications using JavaScript and
                    React. Whether it&apos;s creating a class management tool or visualizing sorting
                    algorithms step-by-step, I enjoy solving practical problems with code.
                  </p>
                  <p className="about-paragraph mb-0">
                    I&apos;m actively seeking an internship opportunity in software development or
                    web engineering where I can learn from experienced engineers and contribute to
                    real projects.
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
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
