import { useEffect } from 'react'
import MacWindow from './MacWindow.jsx'
import { CERTIFICATES } from '../data/certificates.js'

const CV_SKILLS = [
  {
    title: 'Programming Languages',
    icon: 'bi-terminal',
    items: ['C', 'C++', 'JavaScript (ES6+)', 'Python', 'Java'],
  },
  {
    title: 'Web & Frontend',
    icon: 'bi-layers',
    items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap 5', 'Vite'],
  },
  {
    title: 'Developer Tools',
    icon: 'bi-wrench-adjustable',
    items: ['Git & GitHub', 'RESTful APIs', 'VS Code', 'Linux / Shell CLI'],
  },
  {
    title: 'Core Concepts',
    icon: 'bi-diagram-3',
    items: ['Data Structures & Algorithms', 'OOP Design', 'Responsive Web Design', 'Computer Networking'],
  },
]

const CV_EDUCATION = [
  {
    role: 'Bachelor of Engineering in Information Technology',
    date: 'Jan 2025 – Present',
    org: 'Royal University of Phnom Penh (RUPP) · Faculty of Engineering',
    note: 'Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (C++ / Java), Web Technologies, Database Systems, Computer Networking, Software Engineering Principles.',
  },
  {
    role: 'Diploma in English',
    date: 'Expected 2026',
    org: 'Paññāsāstra University of Cambodia · Institute of Foreign Languages (PUC-IFL)',
  },
  {
    role: 'High School Diploma',
    date: '2022 – 2024',
    org: 'Angandet High School · Preykabas, Takev, Cambodia',
  },
]

function Resume({ onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="mac-cv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Po Phearun Resume Preview"
      onClick={onClose}
    >
      <div className="mac-cv-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <MacWindow
          title="Po_Phearun_Resume.pdf — Preview"
          icon="bi-file-earmark-text"
          className="mac-cv-modal-window"
          bodyClassName="mac-cv-modal-body"
          onClose={onClose}
        >
          <div className="cv-inline-toolbar">
            <span className="bento-eyebrow mb-0">
              <i className="bi bi-file-earmark-person"></i> Curriculum Vitae
            </span>
            <div className="d-flex gap-2 flex-wrap">
              <a
                href="./my_cv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-dev cv-toolbar-btn"
              >
                <i className="bi bi-printer"></i> Print / Save PDF
              </a>
              <button
                type="button"
                className="btn-outline-dev cv-toolbar-btn"
                onClick={onClose}
              >
                <i className="bi bi-x-lg"></i> Close CV
              </button>
            </div>
          </div>

          <div className="mac-inset-panel cv-inline-sheet">
            <div className="cv-inline-header">
              <div>
                <h2 className="cv-inline-name">Po Phearun</h2>
                <div className="cv-inline-headline">
                  IT Engineering Student &bull; Software &amp; Web Developer
                </div>
                <div className="cv-inline-contacts">
                  <span><i className="bi bi-geo-alt"></i> Phnom Penh, Cambodia</span>
                  <a href="mailto:phearunpo101@gmail.com">
                    <i className="bi bi-envelope"></i> phearunpo101@gmail.com
                  </a>
                  <a href="tel:+855969480891">
                    <i className="bi bi-telephone"></i> +855 96 948 0891
                  </a>
                  <a href="https://t.me/opnuraehplaereht" target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-telegram"></i> @opnuraehplaereht
                  </a>
                  <a href="https://github.com/phearunpo101" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github"></i> github.com/phearunpo101
                  </a>
                </div>
              </div>
              <img src="./avatar_transparent.png" alt="Po Phearun" className="cv-inline-avatar" />
            </div>

            <div className="cv-inline-block">
              <h3 className="cv-inline-heading">
                <i className="bi bi-person"></i> Professional Summary
              </h3>
              <p className="cv-inline-text mb-0">
                IT Engineering student at the Royal University of Phnom Penh (RUPP) focused on
                software engineering, web development, and cloud/AI fundamentals. Built strong
                foundations in C, C++, algorithms, and OOP, and now craft fast, responsive web
                applications with JavaScript, React, and Python. Backed by four AWS Academy
                certifications in AI, Machine Learning, and Cloud Security, and actively seeking a
                Software Engineering or Web Development internship.
              </p>
            </div>

            <div className="cv-inline-block">
              <h3 className="cv-inline-heading">
                <i className="bi bi-code-slash"></i> Technical Skills
              </h3>
              <div className="row g-3">
                {CV_SKILLS.map((group) => (
                  <div className="col-12 col-md-6" key={group.title}>
                    <div className="cv-inline-skill-card">
                      <div className="cv-inline-skill-title">
                        <i className={`bi ${group.icon}`}></i> {group.title}
                      </div>
                      <div className="tech-grid">
                        {group.items.map((item) => (
                          <span className="tech-chip" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-inline-block">
              <h3 className="cv-inline-heading">
                <i className="bi bi-folder2-open"></i> Projects
              </h3>
              <div className="cv-inline-empty-projects">
                <span>Currently building new software &amp; web engineering projects. Updates coming soon.</span>
                <a href="https://github.com/phearunpo101" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i> github.com/phearunpo101
                </a>
              </div>
            </div>

            <div className="cv-inline-block">
              <h3 className="cv-inline-heading">
                <i className="bi bi-mortarboard"></i> Education
              </h3>
              <div className="d-flex flex-column gap-3">
                {CV_EDUCATION.map((edu) => (
                  <div className="cv-inline-edu-item" key={edu.role}>
                    <div className="cv-inline-edu-top">
                      <span className="cv-inline-edu-role">{edu.role}</span>
                      <span className="cv-inline-edu-date">{edu.date}</span>
                    </div>
                    <div className="cv-inline-edu-org">{edu.org}</div>
                    {edu.note && <p className="cv-inline-text mt-1 mb-0">{edu.note}</p>}
                  </div>
                ))}
              </div>
            </div>

            {CERTIFICATES.length > 0 && (
              <div className="cv-inline-block">
                <h3 className="cv-inline-heading">
                  <i className="bi bi-patch-check"></i> Certifications
                </h3>
                <div className="d-flex flex-column gap-2">
                  {CERTIFICATES.map((cert) => (
                    <div className="cv-inline-edu-item" key={cert.id || cert.title}>
                      <div className="cv-inline-edu-top">
                        <span className="cv-inline-edu-role">{cert.title}</span>
                        <span className="cv-inline-edu-date">{cert.date}</span>
                      </div>
                      <div className="cv-inline-edu-org">{cert.issuer}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="cv-inline-block mb-0">
              <h3 className="cv-inline-heading">
                <i className="bi bi-globe2"></i> Languages &amp; Communication
              </h3>
              <div className="d-flex flex-wrap gap-2">
                <div className="cv-inline-lang-pill">
                  <strong>Khmer:</strong> Native proficiency
                </div>
                <div className="cv-inline-lang-pill">
                  <strong>English:</strong> Professional / Working proficiency (PUC-IFL)
                </div>
              </div>
            </div>
          </div>
        </MacWindow>
      </div>
    </div>
  )
}

export default Resume
