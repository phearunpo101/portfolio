import { useEffect, useMemo, useRef, useState } from 'react'

function Spotlight({ onClose, theme, onToggleTheme, onOpenCv, onNavigateSection }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(
    () => [
      {
        id: 'home',
        label: 'Go to Home',
        subtitle: 'portfolio.app',
        icon: 'bi-house-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#home'
        },
      },
      {
        id: 'about',
        label: 'Go to About Me',
        subtitle: 'System Information',
        icon: 'bi-person-vcard-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#about'
        },
      },
      {
        id: 'skills',
        label: 'Go to Technical Skills',
        subtitle: 'Developer Stack',
        icon: 'bi-cpu-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#skills'
        },
      },
      {
        id: 'certificates',
        label: 'Go to Certificates',
        subtitle: 'Quick Look',
        icon: 'bi-patch-check-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#certificates'
        },
      },
      {
        id: 'projects',
        label: 'Go to Projects',
        subtitle: 'Finder',
        icon: 'bi-folder-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#projects'
        },
      },
      {
        id: 'contact',
        label: 'Go to Contact',
        subtitle: 'Mail',
        icon: 'bi-envelope-fill',
        action: () => {
          onNavigateSection?.()
          window.location.hash = '#contact'
        },
      },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Appearance`,
        subtitle: 'System Settings',
        icon: theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill',
        action: onToggleTheme,
      },
      {
        id: 'cv',
        label: 'Open Resume (CV)',
        subtitle: 'Po_Phearun_Resume.pdf — Preview',
        icon: 'bi-file-earmark-text-fill',
        action: () => {
          onOpenCv?.()
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        subtitle: 'github.com/phearunpo101',
        icon: 'fab fa-github',
        action: () => {
          window.open('https://github.com/phearunpo101', '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'email',
        label: 'Email Phearun Po',
        subtitle: 'phearunpo101@gmail.com',
        icon: 'bi-send-fill',
        action: () => {
          window.location.href = 'mailto:phearunpo101@gmail.com'
        },
      },
    ],
    [theme, onToggleTheme, onOpenCv, onNavigateSection]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => clearTimeout(timer)
  }, [])

  const runCommand = (cmd) => {
    if (!cmd) return
    onClose()
    cmd.action()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      )
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runCommand(filtered[selectedIndex])
    }
  }

  return (
    <div
      className="mac-spotlight-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search"
    >
      <div
        className="mac-spotlight-modal"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="mac-spotlight-input-row">
          <i className="bi bi-search mac-spotlight-search-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="mac-spotlight-input"
            placeholder="Spotlight Search — jump to section, theme, CV, GitHub..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
          />
          <kbd className="mac-kbd">ESC</kbd>
        </div>

        <div className="mac-spotlight-results">
          {filtered.length === 0 ? (
            <div className="mac-spotlight-empty">No matching commands found.</div>
          ) : (
            filtered.map((cmd, idx) => (
              <button
                type="button"
                key={cmd.id}
                className={`mac-spotlight-item ${idx === selectedIndex ? 'active' : ''}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => runCommand(cmd)}
              >
                <span className="mac-spotlight-item-icon">
                  <i className={cmd.icon}></i>
                </span>
                <span className="mac-spotlight-item-text">
                  <span className="mac-spotlight-item-label">{cmd.label}</span>
                  <span className="mac-spotlight-item-sub">{cmd.subtitle}</span>
                </span>
                <i className="bi bi-arrow-return-left mac-spotlight-enter"></i>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Spotlight
