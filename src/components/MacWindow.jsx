import { useState } from 'react'

function MacWindow({ title, icon, className = '', bodyClassName = '', onClose, children }) {
  const [minimized, setMinimized] = useState(false)
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={`mac-window ${className} ${minimized ? 'mac-window-minimized' : ''} ${expanded ? 'mac-window-expanded' : ''}`}
    >
      <div className="mac-titlebar" onDoubleClick={() => setMinimized((prev) => !prev)}>
        <div className="mac-traffic-lights">
          <button
            type="button"
            className="mac-dot mac-close"
            onClick={() => (onClose ? onClose() : setMinimized(true))}
            aria-label={onClose ? `Close ${title}` : `Collapse ${title}`}
            title={onClose ? 'Close window' : 'Collapse window'}
          >
            <span className="mac-dot-glyph" aria-hidden="true">&times;</span>
          </button>
          <button
            type="button"
            className="mac-dot mac-min"
            onClick={() => setMinimized((prev) => !prev)}
            aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
            title={minimized ? 'Restore window' : 'Minimize window'}
          >
            <span className="mac-dot-glyph" aria-hidden="true">&minus;</span>
          </button>
          <button
            type="button"
            className="mac-dot mac-max"
            onClick={() => {
              setMinimized(false)
              setExpanded((prev) => !prev)
            }}
            aria-label={`Expand ${title}`}
            title={expanded ? 'Default size' : 'Focus window'}
          >
            <span className="mac-dot-glyph" aria-hidden="true">+</span>
          </button>
        </div>

        <div className="mac-window-title">
          {icon && <i className={`bi ${icon} me-1`}></i>}
          {title}
        </div>

        <div className="mac-titlebar-spacer">
          {minimized && (
            <button
              type="button"
              className="mac-restore-pill"
              onClick={() => setMinimized(false)}
            >
              Open
            </button>
          )}
        </div>
      </div>

      {!minimized && <div className={`mac-window-body ${bodyClassName}`}>{children}</div>}
    </div>
  )
}

export default MacWindow
