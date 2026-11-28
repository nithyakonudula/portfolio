import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { Mail, Send } from 'lucide-react'

const initialForm = { name: '', email: '', message: '' }

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setStatus('')
      return
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    setStatus('Opening your email app...')
    window.location.href = `mailto:nithyakonudula08@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect and Build Something Great!"
          description="I'm always interested in learning, collaborating and exploring opportunities in technology and software development."
        />
        <div className="contact-grid">
          <div className="contact-details">
            <a href="mailto:nithyakonudula08@gmail.com" className="contact-link">
              <span><Mail size={20} /></span>
              <div><small>Email</small><strong>nithyakonudula08@gmail.com</strong></div>
            </a>
            <a href="https://github.com/nithyakonudula" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span aria-hidden="true">GH</span>
              <div><small>GitHub</small><strong>github.com/nithyakonudula</strong></div>
            </a>
            <a href="https://www.linkedin.com/in/konudula-nithya-528230363/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span aria-hidden="true">in</span>
              <div><small>LinkedIn</small><strong>View my profile</strong></div>
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={updateField} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
              {errors.name && <small className="field-error" id="name-error">{errors.name}</small>}
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
              {errors.email && <small className="field-error" id="email-error">{errors.email}</small>}
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={updateField} placeholder="Tell me what you'd like to discuss..." aria-invalid={Boolean(errors.message)} aria-describedby="message-error" />
              {errors.message && <small className="field-error" id="message-error">{errors.message}</small>}
            </div>
            <button type="submit" className="button button-primary form-submit">Send via Email <Send size={16} /></button>
            <p className="form-note" role="status">{status || 'This form opens your email app. It is not connected to a backend.'}</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
