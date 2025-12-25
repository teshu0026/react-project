import React from 'react';

export default function Footer() {
  return (
    <footer aria-label="Site footer">
      <div className="container footer-grid">
        <div>
          <strong>AYN Inc</strong>
          <p className="muted" style={{ marginTop: 6 }}>
            AI chatbots, automation, and custom workflow solutions for small businesses.
          </p>
        </div>
        <div>
          <p>Company</p>
          <p><a href="#about" aria-label="About AYN Inc">About</a></p>
          <p><a href="#services" aria-label="AYN Inc services">Services</a></p>
        </div>
        <div>
          <p>Get in touch</p>
          <p><a href="#contact" aria-label="Contact AYN Inc">Contact</a></p>
        </div>
      </div>
      <div className="container" style={{ marginTop: 12 }}>
        <small>© {new Date().getFullYear()} AYN Inc. All rights reserved.</small>
      </div>
    </footer>
  );
}
