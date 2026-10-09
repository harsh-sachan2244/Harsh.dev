import React, { useState } from 'react'
import './Home.css'
import profileAvif from '../../assets/harsh-profile.avif'
import profilePng from '../../assets/harsh-profile.png'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import Particles from '../Particles/Particles'
import ConnectModal from '../ConnectModal/ConnectModal'
import {
  FiSend,
  FiArrowRight,
} from 'react-icons/fi'

function Home() {
  const [isConnectOpen, setIsConnectOpen] = useState(false)

  return (
    <div id="home">
      <Particles />

      <div className="lefthome">
        <div className="homedetails">
          <div className="hero-status-pill">
            <span className="live-status-dot"></span>
            <span>Available for Opportunities</span>
          </div>

          <div className="hero-heading-group">
            <span className="hero-subgreeting">Hi, I'm</span>
            <h1 className="hero-name">HARSH SACHAN</h1>
          </div>

          <div className="hero-role-line">
            <span className="hero-role-text">
              <TypeAnimation
                sequence={[
                  'CSE-AI Student',
                  1800,
                  'Full Stack Developer',
                  1800,
                  'AI Enthusiast',
                  1800,
                  'Tech Explorer',
                  1800,
                ]}
                speed={50}
                cursor={true}
                repeat={Infinity}
              />
            </span>
          </div>

          <p className="hero-description">
            Passionate about building intelligent, scalable systems and modern web applications with clean, responsive user experiences.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="hero-connect-btn"
              onClick={() => setIsConnectOpen(true)}
            >
              <FiSend className="btn-icon" /> Let's Connect
            </button>

            <Link
              to="projects"
              spy={true}
              smooth={true}
              duration={450}
              offset={-75}
              className="hero-projects-btn"
            >
              View Projects <FiArrowRight className="btn-icon-right" />
            </Link>
          </div>
        </div>
      </div>

      <div className="righthome">
        <div className="hero-visual-wrapper">
          <div className="hero-img-box">
            <div className="hero-img-inner">
              <picture className="hero-picture">
                <source srcSet={profileAvif} type="image/avif" />
                <img
                  src={profilePng}
                  alt="Harsh Sachan"
                  className="man"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="448"
                  height="750"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>

      <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} />
    </div>
  )
}

export default Home
