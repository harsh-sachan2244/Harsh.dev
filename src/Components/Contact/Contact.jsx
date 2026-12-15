import React, { useState } from 'react'
import './Contact.css'
import ConnectModal from '../ConnectModal/ConnectModal'
import {
  FiMail,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiMapPin,
} from 'react-icons/fi'

function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="contact">
      <div className="contact-container">
        {/* Centered Section Header */}
        <div className="contact-header">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2>Let&apos;s Work Together</h2>
        </div>

        <div className="contact-split">
          {/* Left Column: Brief Intro & Modal CTA */}
          <div className="contact-lead-col">
            <p className="contact-intro">
              Open to internships, AI collaborations, and full-stack software engineering opportunities. Feel free to drop a direct message.
            </p>

            <button
              type="button"
              className="contact-open-modal-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <span>Send Me a Message</span>
              <FiSend className="btn-send-icon" />
            </button>
          </div>

          {/* Right Column: Open Hairline Channel Directory */}
          <div className="contact-directory">
            <a
              href="mailto:harsh.sachan05@gmail.com"
              className="directory-row"
              target="_blank"
              rel="noopener noreferrer"
              title="Direct Email: harsh.sachan05@gmail.com"
              aria-label="Direct Email"
            >
              <div className="directory-left">
                <FiMail className="directory-icon" />
                <div className="directory-meta">
                  <span className="directory-label">Direct Email</span>
                  <span className="directory-value">harsh.sachan05@gmail.com</span>
                </div>
              </div>
              <FiArrowUpRight className="directory-arrow" />
            </a>

            <a
              href="https://www.linkedin.com/in/harsh-sachan08"
              target="_blank"
              rel="noopener noreferrer"
              className="directory-row"
              title="LinkedIn: harsh-sachan08"
              aria-label="LinkedIn Profile"
            >
              <div className="directory-left">
                <FiLinkedin className="directory-icon" />
                <div className="directory-meta">
                  <span className="directory-label">LinkedIn</span>
                  <span className="directory-value">/in/harsh-sachan08</span>
                </div>
              </div>
              <FiArrowUpRight className="directory-arrow" />
            </a>

            <a
              href="https://github.com/harsh-sachan2244"
              target="_blank"
              rel="noopener noreferrer"
              className="directory-row"
              title="GitHub: harsh-sachan2244"
              aria-label="GitHub Profile"
            >
              <div className="directory-left">
                <FiGithub className="directory-icon" />
                <div className="directory-meta">
                  <span className="directory-label">GitHub</span>
                  <span className="directory-value">@harsh-sachan2244</span>
                </div>
              </div>
              <FiArrowUpRight className="directory-arrow" />
            </a>
          </div>
        </div>

        <footer className="portfolio-footer">
          <div className="footer-left">
            <span className="footer-name">Harsh Sachan</span>
          </div>
          <div className="footer-middle">
            <FiMapPin className="footer-pin" /> Greater Noida, UP, India
          </div>
          <div className="footer-right">
            <span className="footer-copy">&copy; 2026</span>
          </div>
        </footer>
      </div>

      <ConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  )
}

export default Contact
