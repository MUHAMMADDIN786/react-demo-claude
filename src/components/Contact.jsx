import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div className="success-msg">
            <span className="success-icon">✅</span>
            <h3>Message sent!</h3>
            <p>Thanks <strong>{form.name}</strong>, this is a demo so nothing was really sent — but state works!</p>
            <button className="btn btn-primary" onClick={() => { setForm({ name: '', email: '', message: '' }); setSubmitted(false) }}>
              Send another
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Demo form — practice controlled inputs and form state</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
        </form>
      </div>
    </section>
  )
}
