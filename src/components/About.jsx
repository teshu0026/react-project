import React from 'react';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <h2 id="about-title">About AYN Inc</h2>
        </div>
        <p className="muted">
          Our mission is to help small businesses harness AI responsibly. We focus on clear outcomes,
          simple interfaces, and workflows your team can trust. Whether it's a chatbot or a custom
          automation, we build solutions that reduce friction and amplify your impact.
        </p>
      </div>
    </section>
  );
}
