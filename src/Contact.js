import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! Whether you have a question, feedback, or want to get involved in the campaign — reach out!</p>

      <div className="contact-container">
        <form className="contact-form">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Your Name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Your Email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Your Message..." required></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong>gteja3241@gmail.com</p>
          <p><strong>Phone:</strong> +91-8897140769</p>
          <p><strong>Location:</strong> Narasaropeta, Andhra pradesh, India</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
