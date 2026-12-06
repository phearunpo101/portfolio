const copyrightYear = new Date().getFullYear()

const DOCK_ITEMS = [
  { href: '#home', label: 'Home', icon: 'bi-house-fill' },
  { href: '#about', label: 'About', icon: 'bi-person-fill' },
  { href: '#skills', label: 'Skills', icon: 'bi-cpu-fill' },
  { href: '#projects', label: 'Projects', icon: 'bi-folder-fill' },
  { href: '#contact', label: 'Mail', icon: 'bi-envelope-fill' },
  {
    href: 'https://github.com/phearunpo101',
    label: 'GitHub',
    icon: 'fab fa-github',
    external: true,
  },
  {
    href: './my_cv.html',
    label: 'Resume',
    icon: 'bi-file-earmark-text-fill',
    external: true,
  },
]

function Footer() {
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
        {DOCK_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="mac-dock-item"
            title={item.label}
            aria-label={item.label}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <i className={item.icon}></i>
            <span className="mac-dock-tooltip">{item.label}</span>
          </a>
        ))}
      </nav>
    </>
  )
}

export default Footer
