import { useEffect, useState, useRef } from 'react'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function getInitialTheme() {
  const saved = localStorage.getItem('portfolio-theme')
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function formatMacClock() {
  return new Date().toLocaleTimeString([], {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const [clock, setClock] = useState(formatMacClock)
  const navRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#14161f' : '#e8eef8')
    }
  }, [theme])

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

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <header ref={navRef} className="mac-menubar fixed-top">
      <div className="mac-menubar-inner">
        <div className="mac-menubar-left">
          <a className="mac-brand" href="#home">
            <i className="bi bi-command mac-brand-icon"></i>
            <span>Phearun Po</span>
          </a>

          <nav className="mac-menu-links d-none d-lg-flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a className="mac-menu-item" href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mac-menubar-right">
          <span className="mac-status-pill d-none d-md-inline-flex" title="Available for Internships">
            <span className="status-dot"></span>
            Available
          </span>

          <button
            type="button"
            className="mac-control-btn"
            onClick={toggleTheme}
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
              className="mac-mobile-link"
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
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
