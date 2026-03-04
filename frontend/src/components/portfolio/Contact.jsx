import React, { useState } from "react";
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, Copy, ExternalLink } from "lucide-react";
import { personalInfo } from "../../data/mock";

const ContactCard = ({ icon: Icon, label, value, href, color }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="contact-card">
      <div className="contact-card-icon" style={{ color, background: `${color}18` }}>
        <Icon size={22} />
      </div>
      <div className="contact-card-info">
        <span className="contact-card-label">{label}</span>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="contact-card-value"
        >
          {value}
          {href.startsWith("http") && <ExternalLink size={12} className="ml-1 inline opacity-60" />}
        </a>
      </div>
      {!href.startsWith("http") && (
        <button className="contact-copy-btn" onClick={handleCopy} title="Copy to clipboard">
          {copied ? <CheckCircle2 size={16} style={{ color: "#00e5c0" }} /> : <Copy size={16} />}
        </button>
      )}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    // Simulate sending (frontend-only mock)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="section-subtitle">
            Open to exciting full-stack opportunities. Let's build something great together.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left - Info */}
          <div className="contact-info-col">
            <div className="contact-intro reveal">
              <h3 className="contact-intro-title">Let's work together</h3>
              <p className="contact-intro-text">
                I'm actively looking for new opportunities in full-stack development. Whether you have a project in mind, 
                a role that could be a great fit, or just want to connect — my inbox is always open.
              </p>
            </div>

            <div className="contact-cards-list">
              <div className="reveal">
                <ContactCard
                  icon={Mail}
                  label="Email"
                  value={personalInfo.email}
                  href={`mailto:${personalInfo.email}`}
                  color="#00e5c0"
                />
              </div>
              <div className="reveal">
                <ContactCard
                  icon={Linkedin}
                  label="LinkedIn"
                  value="linkedin.com/in/vinothkumarr8987"
                  href={personalInfo.linkedin}
                  color="#0a66c2"
                />
              </div>
              <div className="reveal">
                <ContactCard
                  icon={Github}
                  label="GitHub"
                  value="github.com/vinothkummarr"
                  href={personalInfo.github}
                  color="#f1f5f9"
                />
              </div>
              <div className="reveal">
                <ContactCard
                  icon={MapPin}
                  label="Location"
                  value={personalInfo.location}
                  href="#"
                  color="#ff9f43"
                />
              </div>
            </div>

            <div className="contact-availability reveal">
              <div className="avail-dot" />
              <span>Available for full-time roles &amp; freelance projects</span>
            </div>
          </div>

          {/* Right - Form */}
          <div className="contact-form-col reveal">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="contact-form-title">Send a Message</h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@company.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Job opportunity / Project collaboration"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className="form-submit-btn" disabled={loading}>
                {loading ? (
                  <span className="form-loading">
                    <span className="form-loading-dot" />
                    <span className="form-loading-dot" />
                    <span className="form-loading-dot" />
                    Sending...
                  </span>
                ) : submitted ? (
                  <>
                    <CheckCircle2 size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>

              {submitted && (
                <p className="form-success-msg">
                  Thanks for reaching out! I'll get back to you within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
