import { useState, useEffect, useRef } from 'react'

const GREETINGS = [
  'Hello! Welcome to Phearun\'s macOS portfolio.',
  'Hi there! Click around the Dock below.',
  'Welcome! Feel free to reach out anytime.',
  'Hey! Try toggling Light & Dark mode up top.',
  'Beep boop! Ready to build something cool.',
]

function MyRobot({ className = '' }) {
  const [isWaving, setIsWaving] = useState(false)
  const [message, setMessage] = useState('')
  const waveTimeoutRef = useRef(null)
  const msgTimeoutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsWaving(true)
      clearTimeout(waveTimeoutRef.current)
      waveTimeoutRef.current = setTimeout(() => setIsWaving(false), 800)
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(waveTimeoutRef.current)
    }
  }, [])

  const handleRobotClick = () => {
    setIsWaving(true)
    clearTimeout(waveTimeoutRef.current)
    waveTimeoutRef.current = setTimeout(() => setIsWaving(false), 800)

    const randomMsg = GREETINGS[Math.floor(Math.random() * GREETINGS.length)]
    setMessage(randomMsg)

    clearTimeout(msgTimeoutRef.current)
    msgTimeoutRef.current = setTimeout(() => setMessage(''), 3200)
  }

  return (
    <div
      className={`floating-robot ${className}`}
      onClick={handleRobotClick}
      role="button"
      tabIndex={0}
      aria-label="Interact with macOS Robot Assistant"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleRobotClick()
        }
      }}
    >
      {message && (
        <div className="mac-robot-notification" role="status">
          <div className="mac-notif-header">
            <span className="mac-notif-app-icon">
              <i className="bi bi-stars"></i>
            </span>
            <span className="mac-notif-app-name">Assistant</span>
            <span className="mac-notif-time">now</span>
          </div>
          <div className="mac-notif-body">{message}</div>
        </div>
      )}

      <div className="mac-robot-dock-tile">
        <span className="mac-robot-glow" aria-hidden="true"></span>
        <img
          src="./robot_transparent.png"
          alt="macOS Robot Assistant"
          className={isWaving ? 'waving' : ''}
        />
        <span className="mac-robot-online" aria-hidden="true"></span>
      </div>
    </div>
  )
}

export default MyRobot
