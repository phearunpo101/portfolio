function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-num">03.</span>
            Featured Projects
            <span className="section-line"></span>
          </h2>
        </div>

        <div className="bento-card projects-empty-state">
          <div className="project-icon-badge mx-auto mb-3">
            <i className="bi bi-code-square"></i>
          </div>
          <h3 className="project-name">No Projects Yet</h3>
          <p className="project-desc mx-auto mb-4" style={{ maxWidth: '480px' }}>
            I&apos;m currently working on new software and web engineering projects. Check back soon
            or follow my GitHub for upcoming releases.
          </p>
          <a
            href="https://github.com/phearunpo101"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-dev"
          >
            <i className="fab fa-github"></i> Follow on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
