import React, { useEffect, useState } from 'react';

const ITEMS = [
  {
    quote: 'AYN automated our onboarding and cut response time in half.',
    by: 'Operations Lead, Retail'
  },
  {
    quote: 'Their chatbot deflected 40% of repetitive support tickets.',
    by: 'Support Manager, SaaS'
  },
  {
    quote: 'We finally have a workflow that matches how we work.',
    by: 'Founder, Consulting'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % ITEMS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head">
          <h2 id="testimonials-title">Testimonials</h2>
          <p className="muted">What our customers say.</p>
        </div>

        <div className="testimonials-grid" aria-live="polite">
          {ITEMS.map((t, i) => (
            <figure
              key={t.by}
              className="testimonial"
              style={{
                opacity: i === index ? 1 : 0.75,
                borderColor: i === index ? '#cfe0ff' : '#e6edf6'
              }}
            >
              <blockquote className="quote">“{t.quote}”</blockquote>
              <figcaption className="byline">— {t.by}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
