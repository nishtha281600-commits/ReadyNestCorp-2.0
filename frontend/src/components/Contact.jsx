import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Let's start a
            <br />
            <span>conversation.</span>
          </h2>

          <p>
            Have questions about our internship programs,
            projects, or learning opportunities?
            We'd love to hear from you.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span>01 / EMAIL</span>
              <strong>Contact details coming soon</strong>
            </div>

            <div className="contact-detail">
              <span>02 / SUPPORT</span>
              <strong>Internship & Student Assistance</strong>
            </div>

            <div className="contact-detail">
              <span>03 / RESPONSE</span>
              <strong>We'll get back to you</strong>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-header">
            <span>CONTACT FORM</span>
            <span>↗</span>
          </div>

          <h3>Send us a message</h3>

          {submitted && (
            <p className="contact-success" role="status">
              Form completed! Backend submission is not connected yet.
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your full name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="How can we help?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Write your message..."
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message ↗
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;