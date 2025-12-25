import React, { useEffect, useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 900) setOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock scroll when menu open (minor UX polish)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header aria-label="Site header">
      <div className="container nav" role="navigation" aria-label="Primary">
        <a href="#home" className="brand">
          <span className="brand-badge" aria-hidden="true">AI</span>
          <span>AYN Inc</span>
        </a>

        <nav aria-label="Main">
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(o => !o)}
          >
            <span aria-hidden="true">☰</span>
            <span className="visually-hidden">Toggle menu</span>
          </button>

          <div className="nav-links" aria-label="Desktop navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <a className="btn btn-secondary nav-cta" href="#contact" aria-label="Contact AYN Inc">
          Get in touch
        </a>
      </div>

      {open && (
        <div id="mobile-menu" className="container" role="menu">
          <div style={{ display: 'grid', gap: '8px', paddingBottom: '12px' }}>
            <a href="#services" role="menuitem" onClick={() => setOpen(false)}>Services</a>
            <a href="#about" role="menuitem" onClick={() => setOpen(false)}>About</a>
            <a href="#testimonials" role="menuitem" onClick={() => setOpen(false)}>Testimonials</a>
            <a href="#contact" role="menuitem" onClick={() => setOpen(false)}>Contact</a>
          </div>
        </div>
      )}
    </header>
  );
}
