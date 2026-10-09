import React, { useState, useEffect } from 'react'
import './Achievements.css'
import aws from '../../assets/AWS.png'
import dbms from '../../assets/DBMS.png'
import softskills from '../../assets/Softskills.png'
import ibm from '../../assets/IBM.png'
import Particles from '../Particles/Particles'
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
      title: 'AWS Academy Graduate - Generative AI Foundations',
      issuer: 'Amazon Web Services Training & Certification',
      issuerTag: 'AWS Academy',
      badgeClass: 'badge-aws',
      icon: <FaAws className="cert-brand-icon icon-aws" />,
      img: aws,
      skills: ['Generative AI', 'Cloud Foundation', 'Prompt Engg'],
    },
    {
      id: 'dbms',
      title: 'Database Management Systems (DBMS)',
      issuer: 'Infosys Springboard Learning Platform',
      issuerTag: 'Infosys Springboard',
      badgeClass: 'badge-infosys',
      icon: <FiDatabase className="cert-brand-icon icon-infosys" />,
      img: dbms,
      skills: ['SQL', 'Relational DB', 'Data Modeling'],
    },
    {
      id: 'ibm',
      title: 'AI Powered Placement Assistant Certification',
      issuer: 'IBM SkillsBuild & Edunet Initiative',
      issuerTag: 'IBM SkillsBuild',
      badgeClass: 'badge-ibm',
      icon: <TbBrain className="cert-brand-icon icon-ibm" />,
      img: ibm,
      skills: ['AI Assistant', 'Machine Learning', 'Problem Solving'],
    },
    {
      id: 'softskills',
      title: 'Soft Skills & Professional Development',
      issuer: 'Corporate Readiness & Communication Cell',
      issuerTag: 'Soft Skills',
      badgeClass: 'badge-softskills',
      icon: <FiUsers className="cert-brand-icon icon-softskills" />,
      img: softskills,
      skills: ['Leadership', 'Communication', 'Teamwork'],
    },
  ]

  return (
    <section id="achievements">
      <Particles />

      <div className="achievements-header">
        <h2>My Achievements</h2>
        <p className="achievements-subtitle">Milestones, Grants &amp; Recognized Certifications</p>
      </div>

      <div className="achievements-container">
        {/* Featured Milestone Card: Seed Fund Grant */}
        <div className="grant-card">
          <div className="grant-badge-row">
            <span className="grant-badge">
              <FaTrophy className="trophy-icon" /> Major Milestone
            </span>
            <span className="grant-amount-pill">₹25,000 INR Granted</span>
          </div>

          <div className="grant-body">
            <div className="grant-icon-wrapper">
              <FaTrophy className="grant-main-icon" />
            </div>

            <div className="grant-details">
              <h3 className="grant-title">Seed Fund Granted for AI-Based Project</h3>
              <h4 className="grant-issuer">Awarded by College Innovation &amp; Research Initiative</h4>
              <p className="grant-desc">
                Received institutional seed funding of ₹25,000 INR to architect, develop, and
                deploy an innovative artificial intelligence technology project solving real-world challenges.
              </p>

              <div className="grant-tags">
                <span className="grant-tag">AI Project</span>
                <span className="grant-tag">Institutional Grant</span>
                <span className="grant-tag">Seed Funding</span>
                <span className="grant-tag">R&amp;D</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Sub-section */}
        <div className="cert-section-header">
          <div className="cert-title-row">
            <FiAward className="cert-header-icon" />
            <h3>Certifications &amp; Credentials</h3>
          </div>
          <p className="cert-header-desc">
            Click on View to inspect verified credential and coursework
          </p>
        </div>

        {/* Sleek Typographic Ledger (Option 2 - Linear/Vercel Style, Zero Clunky Divs) */}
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
              {/* Left Column: Metadata & Details */}
              <div className="ledger-left">
                <div className="ledger-meta-row">
                  <span className={`cert-issuer-badge ${cert.badgeClass}`}>
                    {cert.icon}
                    <span>{cert.issuerTag}</span>
                  </span>
                  <span className="cert-verified-pill">
                    <FiCheckCircle className="check-icon" /> Verified
                  </span>
                </div>

                <h4 className="ledger-title">{cert.title}</h4>
                <p className="ledger-issuer">{cert.issuer}</p>

                <div className="ledger-skills">
                  {cert.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="ledger-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Sleek Action Trigger */}
              <div className="ledger-right">
                <span className="ledger-view-badge">
                  <span>View</span>
                  <FiArrowUpRight className="ledger-arrow-icon" />
                </span>
              </div>
            </div>
          ))}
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

