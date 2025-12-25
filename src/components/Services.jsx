import React from 'react';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <h2 id="services-title">Services</h2>
          <p className="muted">Designed for small teams that need practical AI outcomes.</p>
        </div>

        <div className="services-grid" role="list">
          <article className="service-card" role="listitem">
            <h3>AI Chatbots</h3>
            <p>Deploy helpful assistants for support, sales, onboarding, and internal knowledge.</p>
          </article>
          <article className="service-card" role="listitem">
            <h3>Process Automation</h3>
            <p>Automate repetitive tasks: data entry, triage, summarization, routing, and reporting.</p>
          </article>
          <article className="service-card" role="listitem">
            <h3>Custom AI & Workflow Solutions</h3>
            <p>Tailored pipelines and decision flows aligned to your operations and compliance needs.</p>
          </article>
          <article className="service-card" role="listitem">
            <h3>Integrations</h3>
            <p>Connect your stack (CRM, helpdesk, docs) to keep data flowing where it should.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
