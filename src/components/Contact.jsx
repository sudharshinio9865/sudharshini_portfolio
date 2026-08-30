import { useState, useRef } from 'react';
import { FaGithub, FaLinkedinIn, FaPaperPlane, FaCopy, FaCheck, FaPhoneAlt } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { personalInfo } from '../data/data';
import { toast } from 'react-toastify';

const Contact = () => {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    toast.success('Phone number copied to clipboard!');
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setSending(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      toast.success(`Thank you, ${formData.name}! Your message has been prepared. You can also reach out directly at ${personalInfo.email}.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message. Please try emailing directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Get in Touch</span>
          <h2>
            Let's <span className="gradient-text">Connect & Collaborate</span>
          </h2>
          <p className="subtitle">
            Have an internship opportunity, AI project idea, research collaboration, or question? Feel free to reach out.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Info Side */}
          <div className="contact-info" data-aos="fade-right">
            <h3>Direct Contact Channels</h3>
            <p>
              I am actively seeking opportunities in Artificial Intelligence, Machine Learning, Data Analytics, and Full Stack Development.
            </p>

            <div className="contact-links">
              {/* Email Card with Copy button */}
              <div className="contact-link-item">
                <a
                  href={`mailto:${personalInfo.email}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}
                >
                  <div className="link-icon">
                    <HiOutlineMail />
                  </div>
                  <div className="link-text">
                    <h4>Email</h4>
                    <p>{personalInfo.email}</p>
                  </div>
                </a>
                <button
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy email"
                  aria-label="Copy email to clipboard"
                >
                  {copiedEmail ? <FaCheck style={{ color: '#10b981' }} /> : <FaCopy />}
                </button>
              </div>

              {/* Phone Card with Copy button */}
              {personalInfo.phone && (
                <div className="contact-link-item">
                  <a
                    href={`tel:${personalInfo.phone}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}
                  >
                    <div className="link-icon">
                      <FaPhoneAlt />
                    </div>
                    <div className="link-text">
                      <h4>Phone</h4>
                      <p>{personalInfo.phone}</p>
                    </div>
                  </a>
                  <button
                    className="copy-btn"
                    onClick={handleCopyPhone}
                    title="Copy phone"
                    aria-label="Copy phone number to clipboard"
                  >
                    {copiedPhone ? <FaCheck style={{ color: '#10b981' }} /> : <FaCopy />}
                  </button>
                </div>
              )}

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="link-icon">
                  <FaLinkedinIn />
                </div>
                <div className="link-text">
                  <h4>LinkedIn</h4>
                  <p>Connect with Sudharshini</p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="link-icon">
                  <FaGithub />
                </div>
                <div className="link-text">
                  <h4>GitHub</h4>
                  <p>Explore source code repositories</p>
                </div>
              </a>
            </div>

            <div className="contact-availability-card glass-card">
              <span className="status-dot"></span>
              <div>
                <strong>Current Status:</strong> {personalInfo.status}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            className="contact-form glow-card"
            onSubmit={handleSubmit}
            data-aos="fade-left"
          >
            <div className="form-group">
              <label htmlFor="contact-name">Your Name *</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="e.g. Alex Morgan"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address *</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="e.g. alex@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="e.g. AI Internship Opportunity / Collaboration"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Describe your opportunity, role, or message..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary contact-submit-btn"
              id="contact-submit-btn"
              disabled={sending}
            >
              {sending ? (
                'Sending Message...'
              ) : (
                <>
                  <FaPaperPlane /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
