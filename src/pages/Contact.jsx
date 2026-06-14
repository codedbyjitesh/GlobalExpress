import React from 'react';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-grid">

        {/* Left Side */}
        <div className="contact-info">
          <h1 className="contact-title">GET IN TOUCH</h1>

          <p className="contact-description">
            Have questions about a holiday package or custom flights booking?
            Contact our travel experts today and we will get back to you
            within 24 hours.
          </p>

          <div className="contact-details">
            <div>
              <div className="contact-label">Phone</div>
              <div className="contact-value">+1 (800) 555-0199</div>
            </div>

            <div>
              <div className="contact-label">Email</div>
              <div className="contact-value">
                support@globeexpress.com
              </div>
            </div>

            <div>
              <div className="contact-label">Office</div>
              <div className="contact-value">
                450 Alpine Summit Suite,
                <br />
                Zurich, Switzerland
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="contact-form-card">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input type="text" className="form-input" />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              rows="5"
              className="form-textarea"
            ></textarea>
          </div>

          <button className="send-btn">
            Send Message
          </button>
        </div>

      </div>
    </div>
  );
}