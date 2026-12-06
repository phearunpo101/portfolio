import { useState } from 'react'

const INITIAL = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    // IMPORTANT: Replace 'YOUR_FORM_ID' with the ID you get from Formspree.io
    const formspreeUrl = 'https://formspree.io/f/xeaejnwb'

    try {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (response.ok) {
        setStatus('success')
        setForm(INITIAL)
        setTimeout(() => setStatus(''), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(''), 5000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="mac-window">
          <div className="mac-titlebar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="mac-dot mac-close"></span>
              <span className="mac-dot mac-min"></span>
              <span className="mac-dot mac-max"></span>
            </div>
            <div className="mac-window-title">
              <i className="bi bi-envelope me-1"></i> Contact — Mail
            </div>
            <div className="mac-titlebar-spacer"></div>
          </div>

          <div className="mac-window-body">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <div className="mac-inset-panel h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="bento-eyebrow">
                      <i className="bi bi-chat-dots"></i> Direct Channels
                    </div>
                    <h3 className="contact-heading">Let&apos;s Connect</h3>
                    <p className="contact-lead">
                      I am currently open to software development internship opportunities and
                      projects. Feel free to reach out directly via email or Telegram.
                    </p>

                    <a href="mailto:phearunpo101@gmail.com" className="contact-link-item">
                      <div className="contact-icon-box">
                        <i className="bi bi-envelope"></i>
                      </div>
                      <div>
                        <div className="mono-text contact-meta-label">EMAIL</div>
                        <div className="contact-meta-value">phearunpo101@gmail.com</div>
                      </div>
                    </a>

                    <a
                      href="https://t.me/opnuraehplaereht"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-item"
                    >
                      <div className="contact-icon-box">
                        <i className="bi bi-telegram"></i>
                      </div>
                      <div>
                        <div className="mono-text contact-meta-label">TELEGRAM</div>
                        <div className="contact-meta-value">@opnuraehplaereht</div>
                      </div>
                    </a>

                    <div className="contact-link-item" style={{ cursor: 'default' }}>
                      <div className="contact-icon-box">
                        <i className="bi bi-geo-alt"></i>
                      </div>
                      <div>
                        <div className="mono-text contact-meta-label">LOCATION</div>
                        <div className="contact-meta-value">Phnom Penh, Cambodia</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <div className="mono-text mb-2 contact-meta-label">SOCIAL LINKS</div>
                    <div className="d-flex gap-2 flex-wrap">
                      <a
                        href="https://github.com/phearunpo101"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-dev"
                      >
                        <i className="fab fa-github"></i> GitHub
                      </a>
                      <a
                        href="https://www.linkedin.com/in/phearun-po-69a8323bb/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-dev"
                      >
                        <i className="fab fa-linkedin"></i> LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="mac-inset-panel h-100">
                  <div className="bento-eyebrow">
                    <i className="bi bi-send"></i> New Message
                  </div>
                  <h3 className="contact-heading mb-4">Send a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="name" className="mono-text form-label-dev">
                          YOUR NAME
                        </label>
                        <input
                          type="text"
                          id="name"
                          className="form-control-dev"
                          placeholder="Name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="email" className="mono-text form-label-dev">
                          YOUR EMAIL
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="form-control-dev"
                          placeholder="name@example.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <label htmlFor="subject" className="mono-text form-label-dev">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="form-control-dev"
                      placeholder="Internship / Collaboration / Question"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />

                    <label htmlFor="message" className="mono-text form-label-dev">
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      className="form-control-dev"
                      rows="4"
                      placeholder="Hi Phearun, ..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    ></textarea>

                    <button
                      type="submit"
                      className="btn-primary-dev w-100 justify-content-center mt-2"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        'Sending...'
                      ) : (
                        <>
                          <i className="bi bi-send"></i> Send Message
                        </>
                      )}
                    </button>
                    {status === 'success' && (
                      <div className="form-feedback form-feedback-success mt-3">
                        <i className="bi bi-check-circle"></i> Message sent successfully!
                      </div>
                    )}
                    {status === 'error' && (
                      <div className="form-feedback form-feedback-error mt-3">
                        <i className="bi bi-exclamation-circle"></i> Failed to send. Please check
                        your form ID.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
