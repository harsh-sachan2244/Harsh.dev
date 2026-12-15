import React, { useState, useEffect } from 'react'
import './Achievements.css'
import aws from '../../assets/AWS.png'
import dbms from '../../assets/DBMS.png'
import softskills from '../../assets/Softskills.png'
import ibm from '../../assets/IBM.png'
import { FaTrophy, FaAws } from 'react-icons/fa6'
import {
  FiAward,
  FiCheckCircle,
  FiDatabase,
  FiUsers,
  FiX,
  FiArrowUpRight,
} from 'react-icons/fi'
import { TbBrain } from 'react-icons/tb'

function Achievements() {
  const [activeCert, setActiveCert] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null)
    }
    if (activeCert) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCert])

  const certificates = [
    {
      id: 'aws',
      title: 'AWS Academy Graduate — Generative AI Foundations',
      issuer: 'Amazon Web Services',
      issuerTag: 'AWS Academy',
      accentClass: 'accent-aws',
      icon: <FaAws className="cert-brand-icon icon-aws" />,
      img: aws,
    },
    {
      id: 'dbms',
      title: 'Database Management Systems (DBMS)',
      issuer: 'Infosys Springboard',
      issuerTag: 'Infosys Springboard',
      accentClass: 'accent-infosys',
      icon: <FiDatabase className="cert-brand-icon icon-infosys" />,
      img: dbms,
    },
    {
      id: 'ibm',
      title: 'AI Powered Placement Assistant Certification',
      issuer: 'IBM SkillsBuild & Edunet',
      issuerTag: 'IBM SkillsBuild',
      accentClass: 'accent-ibm',
      icon: <TbBrain className="cert-brand-icon icon-ibm" />,
      img: ibm,
    },
    {
      id: 'softskills',
      title: 'Soft Skills & Professional Development',
      issuer: 'Communication & Leadership Cell',
      issuerTag: 'Soft Skills',
      accentClass: 'accent-softskills',
      icon: <FiUsers className="cert-brand-icon icon-softskills" />,
      img: softskills,
    },
  ]

  return (
    <section id="achievements">
      <div className="achievements-container">
        <div className="achievements-header">
          <span className="section-eyebrow">MILESTONES &amp; CREDENTIALS</span>
          <h2>Achievements &amp; Certifications</h2>
        </div>

        {/* Compact Open Grant Spotlight */}
        <div className="grant-spotlight">
          <div className="grant-stat-col">
            <span className="grant-eyebrow">
              <FaTrophy className="trophy-icon" /> SEED GRANT
            </span>
            <div className="grant-figure">₹25,000</div>
          </div>

          <div className="grant-info-col">
            <h3 className="grant-title">Seed Fund Granted — AI-Based Project</h3>
            <p className="grant-desc">
              Institutional R&amp;D grant awarded by the College Innovation Initiative to architect and deploy an AI solution.
            </p>
            <p className="grant-inline-tags">
              AI Project <span className="gold-sep">/</span> Seed Funding <span className="gold-sep">/</span> R&amp;D
            </p>
          </div>
        </div>

        {/* Compact Certifications Ledger (Zero Serial Numbers) */}
        <div className="cert-ledger-wrapper">
          <div className="cert-section-header">
            <div className="cert-title-row">
              <FiAward className="cert-header-icon" />
              <h3>Verified Certifications</h3>
            </div>
            <span className="cert-header-hint">Click any row to inspect</span>
          </div>

          <div className="cert-ledger">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="cert-ledger-row"
                onClick={() => setActiveCert(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveCert(cert)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${cert.title} certificate`}
              >
                <div className={`ledger-icon-mark ${cert.accentClass}`} aria-hidden="true">
                  {cert.icon}
                </div>

                <div className="ledger-main">
                  <h4 className="ledger-title">{cert.title}</h4>
                  <div className="ledger-meta-row">
                    <span className={`cert-issuer-inline ${cert.accentClass}`}>
                      {cert.issuer}
                    </span>
                    <span className="meta-dot">•</span>
                    <span className="cert-verified-inline">
                      <FiCheckCircle className="check-icon" /> Verified
                    </span>
                  </div>
                </div>

                <div className="ledger-action">
                  <span className="ledger-view-link">
                    <span>View</span>
                    <FiArrowUpRight className="ledger-arrow-icon" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* High-Resolution Certificate Modal Lightbox */}
      {activeCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="cert-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-top">
              <div className="cert-modal-info">
                <span className="cert-modal-issuer-tag">{activeCert.issuerTag}</span>
                <h3 className="cert-modal-title">{activeCert.title}</h3>
                <p className="cert-modal-issuer">{activeCert.issuer}</p>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <FiX />
              </button>
            </div>

            <div className="cert-modal-img-wrap">
              <img src={activeCert.img} alt={activeCert.title} loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Achievements
