import { useState, useEffect, useRef, useCallback } from 'react'
import MacRobotSvg from './MacRobotSvg.jsx'

const DEV_JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs!',
  'A SQL query walks into a bar, walks up to two tables and asks: "Can I join you?"',
  'There are 10 types of people: those who understand binary, and those who don\'t.',
  'git commit -m "fixed bug" ... 5 minutes later: git commit -m "actually fixed bug".',
]

const SECTION_HINTS = {
  home: { label: 'Take a Quick Tour', query: '/tour' },
  about: { label: 'Education & RUPP', query: 'Tell me about Phearun\'s education' },
  skills: { label: 'Favorite Stack?', query: 'What is Phearun\'s tech stack?' },
  certificates: { label: 'AWS & Certificates', query: 'What certificates does Phearun have?' },
  projects: { label: 'Follow on GitHub', query: 'What about projects?' },
  contact: { label: 'Copy Email Address', query: '/email' },
}

const TOUR_STOPS = [
  {
    id: 'about',
    text: '1/5 — About Me: Phearun is an IT Engineering student at RUPP with strong foundations in C, C++, web development, and AI.',
  },
  {
    id: 'skills',
    text: '2/5 — Technical Skills: C, C++, JavaScript (ES6+), Python, Java, React, Vite, Bootstrap 5, AWS Cloud & AI, REST APIs, and Git/GitHub.',
  },
  {
    id: 'certificates',
    text: '3/5 — Certificates: 7 verified credentials including 4 AWS Academy badges (Cloud Security, GenAI, ML, NLP), 2 ETEC certs, and RUPP Foundation Year.',
  },
  {
    id: 'projects',
    text: '4/5 — Projects: New software & web projects are currently in progress — check github.com/phearunpo101 for upcoming releases.',
  },
  {
    id: 'contact',
    text: '5/5 — Contact: Ready to connect? Email phearunpo101@gmail.com, message @opnuraehplaereht on Telegram, or send a note here!',
  },
]

const QUICK_CHIPS = [
  { label: 'Who is Phearun?', query: 'Who is Phearun?' },
  { label: 'Tech stack?', query: 'What is Phearun\'s tech stack?' },
  { label: 'Certificates?', query: 'What certificates does Phearun have?' },
  { label: 'Open CV', query: '/cv' },
  { label: 'Quick Tour', query: '/tour' },
  { label: '/help', query: '/help' },
]

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Hi! I\'m Phearun\'s Assistant. Ask me anything, tap a chip, or type /help for commands.',
  },
]

function MyRobot({
  className = '',
  activeSection = 'home',
  theme = 'light',
  onToggleTheme,
  onOpenSpotlight,
  onOpenCv,
  onNavigateSection,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isWaving, setIsWaving] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [isSleeping, setIsSleeping] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouring, setIsTouring] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)

  // Cursor 3D tilt + real eye-tracking offset
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })

  // Draggable position (null = default bottom-right CSS anchor)
  const [pos, setPos] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const wrapperRef = useRef(null)
  const threadRef = useRef(null)
  const inputRef = useRef(null)
  const waveTimeoutRef = useRef(null)
  const thinkTimeoutRef = useRef(null)
  const sleepTimeoutRef = useRef(null)
  const tourTimersRef = useRef([])
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 })

  const resetSleepTimer = useCallback(() => {
    setIsSleeping(false)
    clearTimeout(sleepTimeoutRef.current)
    sleepTimeoutRef.current = setTimeout(() => {
      setIsSleeping(true)
    }, 35000)
  }, [])

  const triggerWave = useCallback(() => {
    setIsWaving(true)
    clearTimeout(waveTimeoutRef.current)
    waveTimeoutRef.current = setTimeout(() => setIsWaving(false), 800)
  }, [])

  const stopTour = useCallback(() => {
    tourTimersRef.current.forEach((t) => clearTimeout(t))
    tourTimersRef.current = []
    setIsTouring(false)
  }, [])

  // Start initial sleep timer & cleanup all timers on unmount
  useEffect(() => {
    sleepTimeoutRef.current = setTimeout(() => {
      setIsSleeping(true)
    }, 35000)
    return () => {
      clearTimeout(waveTimeoutRef.current)
      clearTimeout(thinkTimeoutRef.current)
      clearTimeout(sleepTimeoutRef.current)
      tourTimersRef.current.forEach((t) => clearTimeout(t))
    }
  }, [])

  // Wave & wake on scroll
  useEffect(() => {
    const handleScroll = () => {
      resetSleepTimer()
      triggerWave()
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [resetSleepTimer, triggerWave])

  // Subtle cursor-tracking 3D tilt (desktop pointers only)
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const handleMouseMove = (e) => {
      if (!wrapperRef.current || dragRef.current.active) return
      const rect = wrapperRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / 260
      const dy = (e.clientY - cy) / 260
      const clampedX = Math.max(-1, Math.min(1, dx))
      const clampedY = Math.max(-1, Math.min(1, dy))
      setTilt({ rx: -clampedY * 12, ry: clampedX * 12 })
      setEyeOffset({ x: clampedX * 4.2, y: clampedY * 3.2 })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Keep dragged robot inside viewport on window resize
  useEffect(() => {
    const handleResize = () => {
      setPos((prev) => {
        if (!prev) return null
        const size = window.innerWidth <= 767 ? 60 : 82
        return {
          x: Math.max(12, Math.min(window.innerWidth - size - 12, prev.x)),
          y: Math.max(52, Math.min(window.innerHeight - size - 16, prev.y)),
        }
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!isOpen) return
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen])

  // Auto-scroll chat thread to bottom
  useEffect(() => {
    if (isOpen && threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight
    }
  }, [messages, isThinking, isOpen])

  // Pointer drag handlers with snap-to-edge on release
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    resetSleepTimer()
    const rect = wrapperRef.current.getBoundingClientRect()
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
    }

    const onPointerMove = (moveEvent) => {
      if (!dragRef.current.active) return
      const dx = moveEvent.clientX - dragRef.current.startX
      const dy = moveEvent.clientY - dragRef.current.startY
      if (Math.hypot(dx, dy) > 6) {
        dragRef.current.moved = true
        setIsDragging(true)
      }
      if (dragRef.current.moved) {
        const size = rect.width
        const nextX = Math.max(10, Math.min(window.innerWidth - size - 10, dragRef.current.origX + dx))
        const nextY = Math.max(48, Math.min(window.innerHeight - size - 14, dragRef.current.origY + dy))
        setPos({ x: nextX, y: nextY })
      }
    }

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      const wasMoved = dragRef.current.moved
      dragRef.current.active = false
      setIsDragging(false)

      if (wasMoved) {
        // Snap gently to nearest horizontal screen edge
        setPos((prev) => {
          if (!prev) return null
          const size = rect.width
          const snapLeft = prev.x + size / 2 < window.innerWidth / 2
          return {
            x: snapLeft ? 18 : window.innerWidth - size - 18,
            y: prev.y,
          }
        })
      } else {
        triggerWave()
        setIsOpen((prev) => {
          const next = !prev
          if (next) setTimeout(() => inputRef.current?.focus(), 60)
          return next
        })
      }
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
  }

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('phearunpo101@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = 'mailto:phearunpo101@gmail.com'
    }
  }, [])

  const startTour = useCallback(() => {
    stopTour()
    onNavigateSection?.()
    setIsTouring(true)
    setIsOpen(true)

    TOUR_STOPS.forEach((stop, index) => {
      const timer = setTimeout(() => {
        const el = document.getElementById(stop.id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        triggerWave()
        setMessages((prev) => [
          ...prev,
          { id: `tour-${stop.id}-${Date.now()}`, sender: 'bot', text: stop.text },
        ])
        if (index === TOUR_STOPS.length - 1) {
          setIsTouring(false)
        }
      }, index * 2600)
      tourTimersRef.current.push(timer)
    })
  }, [onNavigateSection, stopTour, triggerWave])

  const buildReply = useCallback(
    (rawText) => {
      const text = rawText.trim()
      const lower = text.toLowerCase()

      // Slash commands
      if (lower === '/help') {
        return {
          text: 'Available commands: /tour (guided tour), /theme (switch Light/Dark), /cv (open resume), /email (copy email), /spotlight (⌘K), /top, /joke, /clear.',
        }
      }
      if (lower === '/theme') {
        onToggleTheme?.()
        return {
          text: `Switched appearance to ${theme === 'dark' ? 'Light' : 'Dark'} mode!`,
        }
      }
      if (lower === '/cv' || lower === '/resume') {
        onOpenCv?.()
        return {
          text: 'Opened Phearun\'s Resume (CV) in Preview!',
          action: { label: 'Open Resume (CV)', isCv: true },
        }
      }
      if (lower === '/email') {
        handleCopyEmail()
        return {
          text: 'Copied phearunpo101@gmail.com to your clipboard!',
          action: { label: 'Go to Contact', href: '#contact' },
          copyEmail: true,
        }
      }
      if (lower === '/spotlight') {
        setIsOpen(false)
        onOpenSpotlight?.()
        return { text: 'Opened Spotlight Search!' }
      }
      if (lower === '/top') {
        onNavigateSection?.()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return { text: 'Scrolled back to the top!' }
      }
      if (lower === '/joke') {
        const joke = DEV_JOKES[Math.floor(Math.random() * DEV_JOKES.length)]
        return { text: joke }
      }
      if (lower === '/tour') {
        startTour()
        return null
      }
      if (lower === '/clear') {
        setMessages(INITIAL_MESSAGES)
        return null
      }

      // Smart keyword matching
      if (/(who|about|bio|rupp|university|education|degree|study|cambodia|phnom penh)/.test(lower)) {
        return {
          text: 'Phearun Po is an IT Engineering student at the Royal University of Phnom Penh (RUPP), Faculty of Engineering, based in Phnom Penh, Cambodia.',
          action: { label: 'Read About Me', href: '#about' },
        }
      }
      if (/(skill|stack|tech|language|python|react|javascript|js|c\+\+|java|vite|bootstrap|git)/.test(lower)) {
        return {
          text: 'Core languages: C, C++, JavaScript (ES6+), Python, and Java. Web & tools: React, Vite, HTML5, CSS3, Bootstrap 5, REST APIs, DSA, and Git/GitHub.',
          action: { label: 'View Skills', href: '#skills' },
        }
      }
      if (/(intern|hire|job|work|available|opportunity|recruit)/.test(lower)) {
        return {
          text: 'Yes! Phearun is actively open to Software Engineering and Web Development internships. You can view his CV or reach out directly via email or Telegram.',
          action: { label: 'Open Resume (CV)', isCv: true },
          copyEmail: true,
        }
      }
      if (/(contact|email|mail|telegram|linkedin|reach|message)/.test(lower)) {
        return {
          text: 'Reach Phearun at phearunpo101@gmail.com, Telegram @opnuraehplaereht, or through the Mail window on this page.',
          action: { label: 'Go to Contact', href: '#contact' },
          copyEmail: true,
        }
      }
      if (/(cv|resume|pdf)/.test(lower)) {
        return {
          text: 'You can open Phearun\'s resume right here in Preview.',
          action: { label: 'Open Resume (CV)', isCv: true },
        }
      }
      if (/(cert|aws|badge|credly|etec|cloud|security|nlp|ml|genai|ai)/.test(lower)) {
        return {
          text: 'Phearun holds 7 certificates, including 4 AWS Academy badges (Cloud Security Foundations, Generative AI Foundations, Machine Learning Foundations, and ML for NLP) with Credly verification, plus ETEC Center and RUPP credentials.',
          action: { label: 'View Certificates', href: '#certificates' },
        }
      }
      if (/(project|github|repo|portfolio|code)/.test(lower)) {
        return {
          text: 'New software and web engineering projects are currently in progress. Follow github.com/phearunpo101 for upcoming releases!',
          action: { label: 'Visit GitHub', href: 'https://github.com/phearunpo101', external: true },
        }
      }
      if (/(dark|light|theme|mode|appearance)/.test(lower)) {
        onToggleTheme?.()
        return {
          text: `Toggled appearance to ${theme === 'dark' ? 'Light' : 'Dark'} mode!`,
        }
      }
      if (/(tour|guide|walkthrough)/.test(lower)) {
        startTour()
        return null
      }
      if (/(joke|funny|laugh)/.test(lower)) {
        const joke = DEV_JOKES[Math.floor(Math.random() * DEV_JOKES.length)]
        return { text: joke }
      }
      if (/(hello|hi|hey|yo|greet)/.test(lower)) {
        return {
          text: 'Hey there! Ask me about Phearun\'s skills, education, CV, or type /tour for a quick guided walkthrough.',
        }
      }
      if (/(thank|thx|awesome|cool|nice)/.test(lower)) {
        return { text: 'You\'re welcome! Let me know if you\'d like to copy Phearun\'s email or open his CV.' }
      }

      return {
        text: 'I can tell you about Phearun\'s background, tech stack, certificates, internships, CV, or contact info — or try /help to see all commands!',
      }
    },
    [handleCopyEmail, onNavigateSection, onOpenCv, onOpenSpotlight, onToggleTheme, startTour, theme]
  )

  const sendMessage = useCallback(
    (rawText) => {
      const trimmed = rawText.trim()
      if (!trimmed) return
      resetSleepTimer()
      triggerWave()

      const stamp = Date.now()
      if (trimmed.toLowerCase() !== '/clear') {
        setMessages((prev) => [...prev, { id: `u-${stamp}`, sender: 'user', text: trimmed }])
      }

      if (trimmed.toLowerCase() === '/tour' || trimmed.toLowerCase() === '/clear') {
        buildReply(trimmed)
        return
      }

      setIsThinking(true)
      clearTimeout(thinkTimeoutRef.current)
      thinkTimeoutRef.current = setTimeout(() => {
        const reply = buildReply(trimmed)
        setIsThinking(false)
        if (reply) {
          setMessages((prev) => [...prev, { id: `b-${Date.now()}`, sender: 'bot', ...reply }])
        }
      }, 420)
    },
    [buildReply, resetSleepTimer, triggerWave]
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const text = input
    setInput('')
    sendMessage(text)
  }

  if (isHidden) {
    return (
      <button
        type="button"
        className="mac-robot-wake-pill"
        onClick={() => {
          setIsHidden(false)
          resetSleepTimer()
          triggerWave()
        }}
        title="Show Assistant"
      >
        <i className="bi bi-stars"></i> Assistant
      </button>
    )
  }

  const isOnLeftSide = pos ? pos.x + 41 < window.innerWidth / 2 : false
  const sectionHint = SECTION_HINTS[activeSection] || SECTION_HINTS.home

  const containerStyle = pos
    ? { left: `${pos.x}px`, top: `${pos.y}px`, right: 'auto', bottom: 'auto' }
    : undefined

  const tileTransform =
    !isDragging && !isSleeping && (tilt.rx !== 0 || tilt.ry !== 0)
      ? { transform: `perspective(600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
      : undefined

  return (
    <div
      ref={wrapperRef}
      className={`floating-robot ${isDragging ? 'dragging' : ''} ${isSleeping ? 'sleeping' : ''} ${className}`}
      style={containerStyle}
    >
      {isOpen && (
        <div
          className={`mac-chat-popover ${isOnLeftSide ? 'align-left' : 'align-right'}`}
          role="dialog"
          aria-label="Assistant Chat"
        >
          <div className="mac-chat-header">
            <div className="mac-chat-header-left">
              <span className="mac-notif-app-icon">
                <i className="bi bi-stars"></i>
              </span>
              <div>
                <div className="mac-chat-title">Assistant</div>
                <div className="mac-chat-subtitle">
                  {isThinking ? 'Thinking...' : isTouring ? 'Guided Tour' : 'Drag me anywhere'}
                </div>
              </div>
            </div>

            <div className="mac-chat-utility-bar">
              <button
                type="button"
                className="mac-chat-util-btn"
                onClick={handleCopyEmail}
                title={copied ? 'Email copied!' : 'Copy email'}
                aria-label="Copy email address"
              >
                <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`}></i>
              </button>
              <button
                type="button"
                className="mac-chat-util-btn"
                onClick={onToggleTheme}
                title="Toggle Light / Dark mode"
                aria-label="Toggle Light or Dark mode"
              >
                <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}></i>
              </button>
              <button
                type="button"
                className="mac-chat-util-btn"
                onClick={() => {
                  setIsOpen(false)
                  onOpenSpotlight?.()
                }}
                title="Open Spotlight (⌘K)"
                aria-label="Open Spotlight search"
              >
                <i className="bi bi-search"></i>
              </button>
              <button
                type="button"
                className="mac-chat-util-btn"
                onClick={() => {
                  stopTour()
                  setIsOpen(false)
                  setIsHidden(true)
                }}
                title="Hide Assistant"
                aria-label="Hide Assistant"
              >
                <i className="bi bi-eye-slash"></i>
              </button>
              <button
                type="button"
                className="mac-chat-util-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close assistant chat"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          </div>

          <div className="mac-chat-context-bar">
            <span className="mac-chat-context-label">
              <i className="bi bi-compass"></i> Viewing: <strong>{activeSection}</strong>
            </span>
            {isTouring ? (
              <button type="button" className="mac-chat-context-btn stop" onClick={stopTour}>
                Stop Tour
              </button>
            ) : (
              <button
                type="button"
                className="mac-chat-context-btn"
                onClick={() => sendMessage(sectionHint.query)}
              >
                {sectionHint.label}
              </button>
            )}
          </div>

          <div ref={threadRef} className="mac-chat-thread">
            {messages.map((msg) => (
              <div key={msg.id} className={`mac-chat-row ${msg.sender}`}>
                <div className={`mac-chat-bubble ${msg.sender}`}>
                  <div>{msg.text}</div>
                  {(msg.action || msg.copyEmail) && (
                    <div className="mac-chat-inline-actions">
                      {msg.action &&
                        (msg.action.isCv ? (
                          <button
                            type="button"
                            className="mac-chat-action-pill"
                            onClick={() => {
                              setIsOpen(false)
                              onOpenCv?.()
                            }}
                          >
                            {msg.action.label} <i className="bi bi-arrow-up-right"></i>
                          </button>
                        ) : (
                          <a
                            href={msg.action.href}
                            className="mac-chat-action-pill"
                            onClick={() => {
                              if (!msg.action.external) {
                                setIsOpen(false)
                                onNavigateSection?.()
                              }
                            }}
                            {...(msg.action.external
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : {})}
                          >
                            {msg.action.label} <i className="bi bi-arrow-up-right"></i>
                          </a>
                        ))}
                      {msg.copyEmail && (
                        <button
                          type="button"
                          className="mac-chat-action-pill"
                          onClick={handleCopyEmail}
                        >
                          <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`}></i>{' '}
                          {copied ? 'Copied!' : 'Copy Email'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="mac-chat-row bot">
                <div className="mac-chat-bubble bot mac-typing-bubble" aria-label="Assistant is typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </div>

          <div className="mac-chat-suggestions" aria-label="Quick questions">
            {QUICK_CHIPS.map((item) => (
              <button
                key={item.label}
                type="button"
                className="mac-chat-chip"
                onClick={() => sendMessage(item.query)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <form className="mac-chat-input-bar" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="mac-chat-input"
              placeholder="Ask anything or type /help..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="mac-chat-send-btn"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <i className="bi bi-arrow-up"></i>
            </button>
          </form>
        </div>
      )}

      <div
        className={`mac-robot-dock-tile ${isOpen ? 'active' : ''} ${isThinking ? 'thinking' : ''}`}
        style={tileTransform}
        onPointerDown={handlePointerDown}
        onMouseEnter={() => {
          setIsHovered(true)
          resetSleepTimer()
        }}
        onMouseLeave={() => setIsHovered(false)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label="Assistant — Click to chat or drag to move"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            resetSleepTimer()
            triggerWave()
            setIsOpen((prev) => !prev)
          }
        }}
      >
        <span className="mac-robot-glow" aria-hidden="true"></span>
        {isSleeping && (
          <span className="mac-robot-zzz" aria-hidden="true">
            zZz
          </span>
        )}
        <MacRobotSvg
          eyeX={isSleeping ? 0 : eyeOffset.x}
          eyeY={isSleeping ? 0 : eyeOffset.y}
          isWaving={isWaving}
          isThinking={isThinking}
          isSleeping={isSleeping}
          isHappy={isHovered || isOpen}
        />
        <span className="mac-robot-online" aria-hidden="true"></span>
      </div>
    </div>
  )
}

export default MyRobot
