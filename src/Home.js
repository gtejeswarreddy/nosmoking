import React from 'react';
import './Home.css';

function Home() {
  return (
    <main>
      <section className="hero">
        <h2>Say No to Smoking</h2>
        <p>Every puff brings you closer to health problems. Make today your quit day!</p>
      </section>

      <section className="content">
        <h3>Why Quit Smoking?</h3>
        <ul>
          <li>Reduces risk of cancer and heart diseases</li>
          <li>Improves lung capacity and energy levels</li>
          <li>Protects loved ones from secondhand smoke</li>
          <li>Saves money and improves quality of life</li>
        </ul>
      </section>

      <section className="tips">
        <h3>Health Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">Drink lots of water</div>
          <div className="tip-card">Stay active and walk daily</div>
          <div className="tip-card">Avoid triggers like stress</div>
          <div className="tip-card">Seek support from family or helplines</div>
        </div>
      </section>

      <section className="video-section">
        <h3>Watch This Awareness Video</h3>
        <div className="video-container">
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/gugjMmXQrDo"
            title="No Smoking Awareness Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <section className="join-section">
        <h3>Be Part of the Change</h3>
        <p>If you're ready to quit smoking or want to help others, join our campaign today!</p>
        <button className="join-btn">Join the Movement</button>
      </section>

      <footer className="footer">
        <p>&copy; 2025 No Smoking Awareness | Wellness for Life</p>
      </footer>
    </main>
  );
}

export default Home;
