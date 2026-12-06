const copyrightYear = new Date().getFullYear()

const DOCK_APPS = [
  {
    id: 'resume',
    label: 'Resume (CV)',
    icon: 'bi-file-earmark-text-fill',
    variant: 'dock-cv',
    isCv: true,
    group: 'local',
  },
  {
    id: 'github',
    href: 'https://github.com/phearunpo101',
    label: 'GitHub',
    icon: 'fab fa-github',
    variant: 'dock-github',
    external: true,
    group: 'social',
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/phearun-po-69a8323bb/',
    label: 'LinkedIn',
    icon: 'fab fa-linkedin-in',
    variant: 'dock-linkedin',
    external: true,
    group: 'social',
  },
  {
    id: 'telegram',
    href: 'https://t.me/opnuraehplaereht',
    label: 'Telegram',
    icon: 'bi-telegram',
    variant: 'dock-telegram',
    external: true,
    group: 'social',
  },
  {
    id: 'email',
    href: 'mailto:phearunpo101@gmail.com',
    label: 'Email',
    icon: 'bi-envelope-fill',
    variant: 'dock-mail',
    external: false,
    group: 'social',
  },
]

function Footer({ showCv, onOpenCv, onNavigateSection }) {
  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <p className="mb-0">
            Designed in macOS style by Phearun Po &middot; &copy; {copyrightYear}
          </p>
          <a href="#home" className="footer-top-link" onClick={onNavigateSection}>
            Back to top <i className="bi bi-arrow-up-short"></i>
          </a>
        </div>
      </footer>

      <nav className="mac-dock" aria-label="Quick Apps Dock">
        {DOCK_APPS.map((item, idx) => {
          const isActive = Boolean(item.isCv && showCv)
          const showDivider = item.group === 'social' && DOCK_APPS[idx - 1]?.group !== 'social'

          return (
            <span className="mac-dock-slot" key={item.id}>
              {showDivider && <span className="mac-dock-divider" aria-hidden="true"></span>}
              {item.isCv ? (
                <button
                  type="button"
                  className={`mac-dock-item ${item.variant} ${isActive ? 'active' : ''}`}
                  title={item.label}
                  aria-label={item.label}
                  aria-expanded={showCv}
                  onClick={onOpenCv}
                >
                  <i className={item.icon}></i>
                  <span className="mac-dock-tooltip">{item.label}</span>
                  {isActive && <span className="mac-dock-active-dot" aria-hidden="true"></span>}
                </button>
              ) : (
                <a
                  href={item.href}
                  className={`mac-dock-item ${item.variant}`}
                  title={item.label}
                  aria-label={item.label}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <i className={item.icon}></i>
                  <span className="mac-dock-tooltip">{item.label}</span>
                </a>
              )}
            </span>
          )
        })}
      </nav>
    </>
  )
}

export default Footer
