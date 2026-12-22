'use client'

import { useState } from 'react'

const empty = { name: '', email: '', company: '', message: '' }

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState(empty)

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/xlgonjal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Form service answered ${res.status}`)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact__grid">
        <div>
          <h2 className="display">Let&rsquo;s build something that lasts</h2>
          <div className="contact__facts">
            <p className="lead">I take on consulting and advisory work worldwide, from Hyderabad.</p>
            <p>
              <a className="textlink" href="mailto:ashok@ashokkunchala.com">ashok@ashokkunchala.com</a>
            </p>
            <p>
              <a
                className="textlink"
                href="https://linkedin.com/in/ashok-kumar-kunchala"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </a>
            </p>
          </div>
        </div>

        <div className="sheet" aria-live="polite">
          {status === 'sent' ? (
            <>
              <h3>Message sent</h3>
              <p style={{ marginTop: 16 }}>Thank you. I usually reply within 24 hours.</p>
            </>
          ) : (
            <form onSubmit={submit}>
              <div className="pair">
                <label>
                  Name
                  <input type="text" name="name" autoComplete="name" value={form.name} onChange={change} required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" value={form.email} onChange={change} required placeholder="you@company.com" />
                </label>
              </div>
              <label>
                Company <small>(optional)</small>
                <input type="text" name="company" autoComplete="organization" value={form.company} onChange={change} />
              </label>
              <label>
                What are you building?
                <textarea name="message" rows={4} value={form.message} onChange={change} required />
              </label>
              {status === 'error' && (
                <p className="error">
                  Your message wasn&rsquo;t sent. Try again, or email ashok@ashokkunchala.com.
                </p>
              )}
              <button type="submit" className="button" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
