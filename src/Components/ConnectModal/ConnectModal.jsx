import React, { useState, useEffect } from 'react'
import './ConnectModal.css'
import { FiX, FiSend, FiMail, FiUser, FiMessageSquare, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

function ConnectModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [sentTimeIST, setSentTimeIST] = useState('')
  const [currentTimeIST, setCurrentTimeIST] = useState('')

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) return
    const updateClock = () => {
      const time = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
      setCurrentTimeIST(time)
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.email || !formData.message) return

    setStatus('sending')
    setErrorMsg('')

    const now = new Date()
    const istDate = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    const istTime = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
    const formattedIST = `${istDate}, ${istTime} IST`

    try {
      const response = await fetch('https://formsubmit.co/ajax/harsh.sachan05@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name || 'Portfolio Visitor',
          email: formData.email,
          message: formData.message,
          'Submitted At (IST)': formattedIST,
          _subject: `New Portfolio Message from ${formData.name || formData.email} [${istTime} IST]`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await response.json()
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success')
        setSentTimeIST(formattedIST)
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
        setErrorMsg(data.message || 'Failed to send message. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. You can also email me directly at harsh.sachan05@gmail.com.')
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setErrorMsg('')
    setSentTimeIST('')
  }

  return (
    <div className="connect-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="connect-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="connect-modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <FiX />
        </button>

        {status === 'success' ? (
          <div className="connect-success-view">
            <div className="success-icon-wrap">
              <FiCheckCircle className="success-icon" />
            </div>
            <h3>Message Sent!</h3>
            <p>
              Thank you for reaching out! Your message was sent at{' '}
              <strong>{sentTimeIST || 'IST'}</strong> and forwarded directly to{' '}
              <strong>harsh.sachan05@gmail.com</strong>. I'll get back to you as soon as possible.
            </p>
            <div className="success-actions">
              <button type="button" className="btn-send-another" onClick={resetForm}>
                Send Another
              </button>
              <button type="button" className="btn-close-modal" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="connect-modal-header">
              <div className="connect-pill-row">
                <span className="connect-pill">Get In Touch</span>
                {currentTimeIST && (
                  <span className="connect-ist-badge">
                    <span className="ist-live-dot"></span> IST: {currentTimeIST}
                  </span>
                )}
              </div>
              <h2>Let's Connect</h2>
              <p>
                Have a question, collaboration idea, or project in mind? Leave your email and
                message below.
              </p>
            </div>

            {status === 'error' && (
              <div className="connect-error-banner">
                <FiAlertCircle className="error-icon" />
                <span>
                  {errorMsg}{' '}
                  <a href="mailto:harsh.sachan05@gmail.com" className="error-mail-link">
                    Send via Email Client
                  </a>
                </span>
              </div>
            )}

            <form className="connect-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="connect-name">
                  <FiUser className="input-icon" /> Name
                </label>
                <input
                  id="connect-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name (Optional)"
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="connect-email">
                  <FiMail className="input-icon" /> Email Address <span className="required-star">*</span>
                </label>
                <input
                  id="connect-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="connect-message">
                  <FiMessageSquare className="input-icon" /> Message <span className="required-star">*</span>
                </label>
                <textarea
                  id="connect-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Harsh, I'd like to talk about..."
                  rows="4"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="connect-submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <span className="sending-spinner">Sending...</span>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default ConnectModal

