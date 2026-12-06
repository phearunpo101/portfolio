import { useState, useEffect } from 'react'

const ROLES = [
  'IT Engineering Student',
  'Web Developer',
  'Software Engineer',
  'AI Engineer',
  'AI Researcher',
  'Python Developer',
  'C Programmer',
  'C++ Programmer',
  'JavaScript Programmer',
  'Java Developer',
]

function Hero() {
  const [roleText, setRoleText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIdx % ROLES.length]
    const speed = deleting ? 35 : 80

    let pauseTimer
    const timer = setTimeout(() => {
      if (!deleting && roleText === current) {
        pauseTimer = setTimeout(() => setDeleting(true), 1400)
      } else if (deleting && roleText === '') {
        setDeleting(false)
        setRoleIdx((prev) => (prev + 1) % ROLES.length)
      } else {
        setRoleText(
          deleting ? current.slice(0, roleText.length - 1) : current.slice(0, roleText.length + 1)
        )
      }
    }, speed)

    return () => {
      clearTimeout(timer)
      if (pauseTimer) clearTimeout(pauseTimer)
    }
  }, [roleText, deleting, roleIdx])

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="mac-window hero-window">
          <div className="mac-titlebar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="mac-dot mac-close"></span>
              <span className="mac-dot mac-min"></span>
              <span className="mac-dot mac-max"></span>
            </div>
            <div className="mac-window-title">
              <i className="bi bi-terminal me-1"></i> phearun — portfolio.app
            </div>
            <div className="mac-titlebar-spacer"></div>
          </div>

          <div className="mac-window-body hero-window-body">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7">
                <div className="status-badge">
                  <span className="status-dot"></span>
                  Open to Internships &amp; Projects
                </div>

                <h1 className="hero-title">
                  Hi, I&apos;m <span className="text-gradient">Phearun Po</span>
                </h1>

                <div className="hero-subtitle">
                  <span className="hero-prompt">&gt;_</span>
                  <span>{roleText}</span>
                  <span className="typing-cursor">|</span>
                </div>

                <p className="hero-bio">
                  Junior (Year 3) student pursuing a Bachelor of Engineering in Information
                  Technology Engineering at the Royal University of Phnom Penh (RUPP).
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="btn-primary-dev">
                    <i className="bi bi-folder2-open"></i> View Projects
                  </a>
                  <a href="#contact" className="btn-outline-dev">
                    <i className="bi bi-envelope"></i> Contact Me
                  </a>
                  <a
                    href="./my_cv.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dev"
                  >
                    <i className="bi bi-file-earmark-person"></i> Resume (CV)
                  </a>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="hero-right-stack">
                  <div className="hero-avatar-box">
                    <div className="avatar-frame">
                      <img src="./avatar_transparent.png" alt="Po Phearun" />
                    </div>
                  </div>

                  <div className="code-box">
                    <div className="mac-header">
                      <div className="mac-dot mac-close"></div>
                      <div className="mac-dot mac-min"></div>
                      <div className="mac-dot mac-max"></div>
                      <span className="mac-title">developer.js</span>
                    </div>
                    <div className="code-content">
                      <div>
                        <span className="kw">const</span> <span className="prop">developer</span> = &#123;
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">name</span>: <span className="str">&quot;Po Phearun&quot;</span>,
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">university</span>: <span className="str">&quot;RUPP&quot;</span>,
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">faculty</span>: <span className="str">&quot;Faculty of Engineering&quot;</span>,
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">degree</span>: <span className="str">&quot;B.Eng. IT Engineering&quot;</span>,
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">year</span>: <span className="num">3</span>,
                      </div>
                      <div style={{ paddingLeft: '1.1rem' }}>
                        <span className="prop">status</span>: <span className="str">&quot;Open to Internships&quot;</span>
                      </div>
                      <div>&#125;;</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
