import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <h2>About Our Campaign</h2>
      <p>
        The "Say No to Smoking" campaign is a community-driven initiative aimed at spreading awareness about the harmful effects of smoking and helping individuals lead a healthier, smoke-free life.
      </p>

      <section className="mission-section">
        <h3>Our Mission</h3>
        <p>
          Our mission is to educate people about the dangers of smoking, support those who want to quit, and build a healthier future free from tobacco.
        </p>
      </section>

      <section className="vision-section">
        <h3>Our Vision</h3>
        <p>
          We envision a world where individuals make informed choices, prioritize their health, and help others break free from nicotine addiction.
        </p>
      </section>

      <section className="team-section">
        <h3>Our Team</h3>
        <p>
          We're a group of passionate volunteers, medical professionals, and educators working together to make a real impact in the fight against tobacco addiction.
        </p>
      </section>
    </div>
  );
}

export default About;
