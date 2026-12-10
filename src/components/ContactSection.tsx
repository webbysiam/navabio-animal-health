import { useState, type FormEvent } from 'react'
import { COMPANY_INFO } from '../data/company'
import { MapPinIcon, PhoneIcon } from './Icons'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [inquiryType, setInquiryType] = useState('Product Information')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}

    if (!name.trim()) nextErrors.name = 'Full name is required.'
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!message.trim()) nextErrors.message = 'Please enter your message.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setPhone('')
    setInquiryType('Product Information')
    setMessage('')
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section className="contact-band" id="contact-section">
      <div className="container">
        <div className="contact-band-head">
          <h2>Get in Touch</h2>
          <p>
            Reach our Dhaka advisory desk for product literature, farm technical support, or
            regional distribution inquiries.
          </p>
        </div>

        <div className="contact-split">
          <div className="white-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.15rem' }}>Send us a Message</h3>

            {submitted ? (
              <div
                style={{
                  background: 'var(--brand-green-soft)',
                  border: '1px solid var(--brand-green)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                }}
                role="status"
              >
                <h4 style={{ color: 'var(--brand-green)', marginBottom: '0.4rem' }}>
                  Message Received
                </h4>
                <p style={{ fontSize: '0.93rem', marginBottom: '1rem' }}>
                  Thank you, <strong>{name}</strong>. Your <strong>{inquiryType}</strong> request
                  has been recorded for our advisory team.
                </p>
                <button type="button" className="btn-pill-cta" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="c-name">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      className="input"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'c-name-err' : undefined}
                    />
                    {errors.name && (
                      <span id="c-name-err" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      className="input"
                      placeholder="you@farm.example"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'c-email-err' : undefined}
                    />
                    {errors.email && (
                      <span id="c-email-err" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="c-phone">Phone</label>
                    <input
                      id="c-phone"
                      type="tel"
                      className="input"
                      placeholder="+880 1XXX-XXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-type">Inquiry Type</label>
                    <select
                      id="c-type"
                      className="select"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Product Information">Product Information</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Veterinary Consultation">Veterinary Consultation</option>
                      <option value="Partnership Inquiry">Partnership Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="c-message">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    className="textarea"
                    placeholder="Tell us about your poultry, cattle, or aquaculture requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'c-msg-err' : undefined}
                  />
                  {errors.message && (
                    <span id="c-msg-err" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn-pill-cta" style={{ width: '100%' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="office-stack">
            <div className="white-card">
              <div className="office-item">
                <div className="icon-square">
                  <MapPinIcon />
                </div>
                <div>
                  <h3>Head Office</h3>
                  <p>{COMPANY_INFO.address}</p>
                  <p>{COMPANY_INFO.phone}</p>
                  <p>{COMPANY_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="white-card">
              <div className="office-item">
                <div className="icon-square">
                  <PhoneIcon />
                </div>
                <div>
                  <h3>Vet Support Center</h3>
                  <p>{COMPANY_INFO.vetCenterAddress}</p>
                  <p>Advisory Line: {COMPANY_INFO.vetPhone}</p>
                  <p>{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="map-card">
              <div
                style={{
                  background: 'linear-gradient(135deg, #e6f4ec 0%, #d1fae5 100%)',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink-900)' }}>
                    Banani, Dhaka 1213
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-600)' }}>
                    Central Advisory &amp; Distribution Desk
                  </div>
                </div>
                <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
                  Dhaka Hub
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
