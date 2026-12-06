import { useEffect, useMemo, useState } from 'react'
import MacWindow from './MacWindow.jsx'
import { CERTIFICATES } from '../data/certificates.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'aws', label: 'AWS Academy' },
  { id: 'programming', label: 'Programming' },
  { id: 'university', label: 'University' },
]

function Certificates() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [previewCert, setPreviewCert] = useState(null)

  const filteredCertificates = useMemo(() => {
    if (activeFilter === 'all') return CERTIFICATES
    return CERTIFICATES.filter((c) => c.group === activeFilter)
  }, [activeFilter])

  useEffect(() => {
    if (!previewCert) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEsc = (e) => {
      if (e.key === 'Escape') setPreviewCert(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleEsc)
    }
  }, [previewCert])

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <MacWindow title="Certificates — Quick Look" icon="bi-patch-check">
          {CERTIFICATES.length === 0 ? (
            <div className="mac-inset-panel projects-empty-state">
              <div className="project-icon-badge mx-auto mb-3">
                <i className="bi bi-patch-check"></i>
              </div>
              <h3 className="project-name">Certificates Coming Soon</h3>
              <p className="project-desc mx-auto mb-0" style={{ maxWidth: '480px' }}>
                Verified course completions, university credentials, and technical certifications
                will be added here soon.
              </p>
            </div>
          ) : (
            <>
              <div className="cert-toolbar">
                <div className="mac-segmented" role="tablist" aria-label="Filter certificates">
                  {FILTERS.map((f) => {
                    const count =
                      f.id === 'all'
                        ? CERTIFICATES.length
                        : CERTIFICATES.filter((c) => c.group === f.id).length
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={activeFilter === f.id}
                        className={`mac-segmented-btn ${activeFilter === f.id ? 'active' : ''}`}
                        onClick={() => setActiveFilter(f.id)}
                      >
                        {f.label} <span className="mac-segmented-count">{count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="row g-3 g-md-4" key={activeFilter}>
                {filteredCertificates.map((cert, idx) => (
                  <div
                    className="col-12 col-md-6 cert-col-animate"
                    style={{ '--stagger': `${idx * 45}ms` }}
                    key={cert.id || cert.title}
                  >
                    <div className="cert-card">
                      <div className="cert-card-top">
                        <span className="cert-icon-badge">
                          <i className="bi bi-award"></i>
                        </span>
                        <span className="cert-date-pill">{cert.date}</span>
                      </div>

                      <h3 className="cert-title">{cert.title}</h3>
                      <div className="cert-issuer">{cert.issuer}</div>
                      {cert.category && <span className="cert-category-tag">{cert.category}</span>}

                      <div className="cert-actions">
                        {(cert.image || cert.pdf) && (
                          <button
                            type="button"
                            className="btn-outline-dev cert-action-btn"
                            onClick={() => setPreviewCert(cert)}
                          >
                            <i className="bi bi-eye"></i> Quick Look
                          </button>
                        )}
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-dev cert-action-btn"
                          >
                            <i className="bi bi-patch-check"></i> Verify Badge
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </MacWindow>
      </div>

      {previewCert && (
        <div
          className="mac-cv-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${previewCert.title}`}
          onClick={() => setPreviewCert(null)}
        >
          <div className="mac-cert-preview-dialog" onClick={(e) => e.stopPropagation()}>
            <MacWindow
              title={`${previewCert.title} — Quick Look`}
              icon="bi-patch-check"
              onClose={() => setPreviewCert(null)}
            >
              <div className="cert-preview-frame">
                {previewCert.pdf ? (
                  <iframe
                    src={previewCert.pdf}
                    title={previewCert.title}
                    className="cert-preview-pdf"
                  />
                ) : (
                  <img src={previewCert.image} alt={previewCert.title} className="cert-preview-img" />
                )}
              </div>
              <div className="d-flex justify-content-end gap-2 mt-3 flex-wrap">
                {previewCert.pdf && (
                  <a
                    href={previewCert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dev cert-action-btn"
                  >
                    <i className="bi bi-file-earmark-pdf"></i> Open PDF
                  </a>
                )}
                {previewCert.verifyUrl && (
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-dev cert-action-btn"
                  >
                    <i className="bi bi-patch-check"></i> Verify on Credly
                  </a>
                )}
              </div>
            </MacWindow>
          </div>
        </div>
      )}
    </section>
  )
}

export default Certificates
