import React, { useState, useEffect } from 'react';

const initialState = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) {
      const t = setTimeout(() => setSubmitted(false), 6000);
      return () => clearTimeout(t);
    }
  }, [submitted]);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  }

  function onSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
      setForm(initialState);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <h2 id="contact-title">Contact</h2>
          <p className="muted">Tell us what you want to achieve. We’ll respond within 1–2 business days.</p>
        </div>

        {submitted && (
          <div className="success" role="status" aria-live="polite">
            Thanks! Your message has been received. We’ll get back to you shortly.
          </div>
        )}

        <form className="form" onSubmit={onSubmit} noValidate>
          <div>
            <label htmlFor="name" className="label">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              placeholder="Your name"
              required
            />
            {errors.name && <div id="name-error" className="error">{errors.name}</div>}
          </div>

          <div>
            <label htmlFor="email" className="label">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              placeholder="you@company.com"
              required
            />
            {errors.email && <div id="email-error" className="error">{errors.email}</div>}
          </div>

          <div>
            <label htmlFor="message" className="label">Message</label>
            <textarea
              id="message"
              name="message"
              className="textarea"
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              placeholder="What problem can we help you solve?"
              required
            />
            {errors.message && <div id="message-error" className="error">{errors.message}</div>}
          </div>

          <div>
            <button type="submit" className="btn btn-primary" aria-label="Submit contact form">
              Send message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
