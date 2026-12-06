import { useCallback, useEffect, useState } from 'react'
import AnimatedBackground from './components/AnimatedBackground.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Certificates from './components/Certificates.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Resume from './components/Resume.jsx'
import Footer from './components/Footer.jsx'
import MyRobot from './components/MyRobot.jsx'
import Spotlight from './components/Spotlight.jsx'

const SECTION_IDS = ['home', 'about', 'skills', 'certificates', 'projects', 'contact']

function getInitialTheme() {
  const saved = localStorage.getItem('portfolio-theme')
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeSection, setActiveSection] = useState('home')
  const [spotlightOpen, setSpotlightOpen] = useState(false)
  const [showCv, setShowCv] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#14161f' : '#e8eef8')
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const openCv = useCallback(() => {
    setShowCv(true)
  }, [])

  const toggleCv = useCallback(() => {
    setShowCv((prev) => !prev)
  }, [])

  const hideCv = useCallback(() => {
    setShowCv(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlightOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.35, 0.6] }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <AnimatedBackground />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onNavigateSection={hideCv}
      />
      <Hero onOpenCv={openCv} onNavigateSection={hideCv} />
      <About />
      <Skills />
      <Certificates />
      <Projects />
      <Contact />
      {showCv && <Resume onClose={hideCv} />}
      <Footer
        showCv={showCv}
        onOpenCv={toggleCv}
        onNavigateSection={hideCv}
      />
      <MyRobot
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onOpenCv={openCv}
        onNavigateSection={hideCv}
      />
      {spotlightOpen && (
        <Spotlight
          onClose={() => setSpotlightOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCv={openCv}
          onNavigateSection={hideCv}
        />
      )}
    </>
  )
}

export default App
