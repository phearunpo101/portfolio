const copyrightYear = new Date().getFullYear()

const DOCK_ITEMS = [
  { id: 'home', href: '#home', label: 'Home', icon: 'bi-house-fill' },
  { id: 'about', href: '#about', label: 'About', icon: 'bi-person-fill' },
  { id: 'skills', href: '#skills', label: 'Skills', icon: 'bi-cpu-fill' },
  { id: 'projects', href: '#projects', label: 'Projects', icon: 'bi-folder-fill' },
  { id: 'contact', href: '#contact', label: 'Mail', icon: 'bi-envelope-fill' },
  {
    id: 'github',
    href: 'https://github.com/phearunpo101',
    label: 'GitHub',
    icon: 'fab fa-github',
    external: true,
  },
  {
    id: 'resume',
    href: './my_cv.html',
    label: 'Resume',
    icon: 'bi-file-earmark-text-fill',
    external: true,
  },
]

function Footer({ activeSection }) {
  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <p className="mb-0">
            Designed in macOS style by Phearun Po &middot; &copy; {copyrightYear}
          </p>
          <a href="#home" className="footer-top-link">
            Back to top <i className="bi bi-arrow-up-short"></i>
          </a>
        </div>
      </footer>

      <nav className="mac-dock" aria-label="Quick Dock Navigation">
        {DOCK_ITEMS.map((item, idx) => {
          const isActive = !item.external && activeSection === item.id
          const showDivider = item.external && !DOCK_ITEMS[idx - 1]?.external
          return (
            <span className="mac-dock-slot" key={item.label}>
              {showDivider && <span className="mac-dock-divider" aria-hidden="true"></span>}
              <a
                href={item.href}
                className={`mac-dock-item ${isActive ? 'active' : ''}`}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? 'location' : undefined}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <i className={item.icon}></i>
                <span className="mac-dock-tooltip">{item.label}</span>
                {isActive && <span className="mac-dock-active-dot" aria-hidden="true"></span>}
              </a>
            </span>
          )
        })}
      </nav>
    </>
  )
}

export default Footer
