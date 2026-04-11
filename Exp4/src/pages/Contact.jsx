import { useState, useRef, useEffect } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Refs for focus management
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageTextareaRef = useRef(null);
  const submitButtonRef = useRef(null);

  // Auto-focus name field on mount
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      if (!formData.name) {
        nameInputRef.current?.focus();
      } else if (!formData.email) {
        emailInputRef.current?.focus();
      } else {
        messageTextareaRef.current?.focus();
      }
      return;
    }

    setSubmitted(true);
    console.log("Form submitted:", formData);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setSubmitted(false);
    nameInputRef.current?.focus();
  };

  // Focus management with keyboard shortcuts
  const handleKeyDown = (e, nextRef) => {
    if (e.key === "Enter" && e.ctrlKey && nextRef) {
      e.preventDefault();
      nextRef.current?.focus();
    }
  };

  if (submitted) {
    return (
      <div className="contact-page">
        <div className="contact-container">
          <div className="success-message">
            <h2>✓ Message Sent!</h2>
            <p>Thank you for contacting us, {formData.name}. We'll get back to you soon!</p>
            <button onClick={handleReset} className="btn-secondary">
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Have a car question or want to share your build? We'd love to hear from you!</p>
        </div>

        <div className="contact-content">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                ref={nameInputRef}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, emailInputRef)}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                ref={emailInputRef}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, messageTextareaRef)}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="project">Share Your Build</option>
                <option value="technical">Technical Question</option>
                <option value="event">Event Coverage</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                ref={messageTextareaRef}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, submitButtonRef)}
                placeholder="Tell us about your car or question..."
                rows="5"
                required
              />
            </div>

            <button ref={submitButtonRef} type="submit" className="btn-primary">
              Send Message
            </button>

            <p className="form-hint">Press Ctrl+Enter to move to next field</p>
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <div className="info-list">
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <p>hello@autoblog.com</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Location</strong>
                  <p>Detroit, MI - Motor City!</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">🕐</span>
                <div>
                  <strong>Response Time</strong>
                  <p>Within 24-48 hours</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <h3>Follow Our Builds</h3>
              <div className="social-icons">
                {["YouTube", "Instagram", "Twitter", "Discord"].map((social) => (
                  <a key={social} href="#" className="social-link">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
