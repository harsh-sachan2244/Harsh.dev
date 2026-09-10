import React, { useState } from 'react'
import './Contact.css'
import Particles from '../Particles/Particles'
import ConnectModal from '../ConnectModal/ConnectModal'
import { FiMail, FiSend, FiGithub, FiLinkedin, FiMessageSquare, FiMapPin } from 'react-icons/fi'

function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="contact">
      <Particles />
      <div className="contact-content">
        <span className="contact-subtitle">GET IN TOUCH</span>
        <h2>Contact Me</h2>
        <p className="contact-intro">
          Whether you have a question, want to collaborate on an AI or web project, or just want to say hi, feel free to drop a message!
        </p>

        <div className="contact-cards-container">
          <a
            href="mailto:harsh.sachan05@gmail.com"
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
            title="Direct Email: harsh.sachan05@gmail.com"
            aria-label="Direct Email"
          >
            <div className="contact-icon-box">
              <FiMail />
            </div>
            <div className="contact-info">
              <h4>Direct Email</h4>
              <p>harsh.sachan05@gmail.com</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/harsh-sachan08"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            title="LinkedIn: harsh-sachan08"
            aria-label="LinkedIn Profile"
          >
            <div className="contact-icon-box">
              <FiLinkedin />
            </div>
            <div className="contact-info">
              <h4>LinkedIn</h4>
              <p>harsh-sachan08</p>
            </div>
          </a>

          <a
            href="https://github.com/harsh-sachan2244"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            title="GitHub: harsh-sachan2244"
            aria-label="GitHub Profile"
          >
            <div className="contact-icon-box">
              <FiGithub />
            </div>
            <div className="contact-info">
              <h4>GitHub</h4>
              <p>harsh-sachan2244</p>
            </div>
          </a>
        </div>

        <button
          type="button"
          className="contact-open-modal-btn"
          onClick={() => setIsModalOpen(true)}
        >
          <FiMessageSquare /> Send Me a Message <FiSend className="btn-send-icon" />
        </button>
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

      <ConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  )
}

export default Contact
