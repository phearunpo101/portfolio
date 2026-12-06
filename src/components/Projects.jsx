import MacWindow from './MacWindow.jsx'

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <MacWindow title="Projects — Finder" icon="bi-folder2">
          <div className="mac-inset-panel projects-empty-state">
            <div className="project-icon-badge mx-auto mb-3">
              <i className="bi bi-folder2-open"></i>
            </div>
            <h3 className="project-name">No Projects Yet</h3>
            <p className="project-desc mx-auto mb-4" style={{ maxWidth: '480px' }}>
              This folder is currently empty. I&apos;m working on new software and web engineering
              projects — check back soon or follow my GitHub for upcoming releases.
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
        </MacWindow>
      </div>
    </section>
  )
}

export default Projects
