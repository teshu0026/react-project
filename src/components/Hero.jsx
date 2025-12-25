import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Hero">
      <div className="container hero-grid">
        <div>
          <h1>AI solutions that help small businesses move faster</h1>
          <p>
            AYN Inc builds intelligent chatbots, automates processes, and designs custom AI workflows
            so your team spends more time on what matters.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact" aria-label="Contact AYN Inc">Talk to us</a>
            <a className="btn btn-secondary" href="#services" aria-label="View Services">Explore services</a>
          </div>
        </div>
        <div aria-hidden="false">
          <img
            src="/src/assets/hero-illustration.svg"
            alt="Abstract AI network nodes connected representing automation and chatbots"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
