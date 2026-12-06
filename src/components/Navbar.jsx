import { useEffect, useState, useRef } from 'react'

const NAV_LINKS = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'certificates', href: '#certificates', label: 'Certificates' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'contact', href: '#contact', label: 'Contact' },
]

function formatMacClock() {
  return new Date().toLocaleTimeString([], {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function Navbar({ theme, onToggleTheme, activeSection, onOpenSpotlight, onNavigateSection }) {
  const [isOpen, setIsOpen] = useState(false)
  const [clock, setClock] = useState(formatMacClock)
  const navRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => setClock(formatMacClock()), 30000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isOpen])

  return (
    <header ref={navRef} className="mac-menubar fixed-top">
      <div className="mac-menubar-inner">
        <div className="mac-menubar-left">
          <a className="mac-brand" href="#home" onClick={onNavigateSection}>
            <i className="bi bi-command mac-brand-icon"></i>
            <span>Phearun Po</span>
          </a>

          <nav className="mac-menu-links d-none d-lg-flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                className={`mac-menu-item ${activeSection === link.id ? 'active' : ''}`}
                href={link.href}
                key={link.href}
                onClick={onNavigateSection}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mac-menubar-right">
          <button
            type="button"
            className="mac-control-btn mac-spotlight-trigger"
            onClick={onOpenSpotlight}
            aria-label="Open Spotlight Search (Ctrl+K or Command+K)"
            title="Spotlight Search (⌘K / Ctrl+K)"
          >
            <i className="bi bi-search"></i>
          </button>

          <button
            type="button"
            className="mac-control-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
          >
            <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}></i>
          </button>

          <span className="mac-clock d-none d-sm-inline">{clock}</span>

          <button
            className="mac-control-btn d-lg-none"
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mac-mobile-sheet d-lg-none">
          {NAV_LINKS.map((link) => (
            <a
              className={`mac-mobile-link ${activeSection === link.id ? 'active' : ''}`}
              href={link.href}
              key={link.href}
              onClick={() => {
                setIsOpen(false)
                onNavigateSection?.()
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar
