import React, { useState } from 'react'
import './Home.css'
import profileAvif from '../../assets/harsh-profile.avif'
import profilePng from '../../assets/harsh-profile.png'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import ConnectModal from '../ConnectModal/ConnectModal'
import {
  FiSend,
  FiArrowUpRight,
} from 'react-icons/fi'

function Home() {
  const [isConnectOpen, setIsConnectOpen] = useState(false)
  const [spinTick, setSpinTick] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)

  const triggerRevolveOnce = () => {
    if (isSpinning) return
    setIsSpinning(true)
    setSpinTick((prev) => prev + 1)
  }

  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          {/* Open Live Status Indicator */}
          <div className="hero-status-line">
            <span className="live-status-dot"></span>
            <span>Available for Opportunities</span>
          </div>

          <div className="hero-heading-group">
            <span className="hero-subgreeting">Hello, I&apos;m</span>
            <h1 className="hero-name">HARSH SACHAN</h1>
          </div>

          <div className="hero-role-line">
            <span className="hero-role-prefix">//</span>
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
            Building intelligent software systems and modern full-stack web applications.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="hero-connect-btn"
              onClick={() => setIsConnectOpen(true)}
            >
              <FiSend className="btn-icon" />
              <span>Let&apos;s Connect</span>
            </button>

            <Link
              to="projects"
              spy={true}
              smooth={true}
              duration={450}
              offset={-75}
              className="hero-projects-link"
            >
              <span>Explore Projects</span>
              <FiArrowUpRight className="btn-icon-right" />
            </Link>
          </div>
        </div>
      </div>

      <div className="righthome">
        <div className="hero-visual-wrapper">
          <div
            className="hero-img-box"
            onMouseEnter={triggerRevolveOnce}
            onClick={triggerRevolveOnce}
          >
            {spinTick > 0 && (
              <>
                <span
                  key={`beam-${spinTick}`}
                  className="hero-revolve-beam"
                  onAnimationEnd={() => setIsSpinning(false)}
                  aria-hidden="true"
                />
                <span
                  key={`glow-${spinTick}`}
                  className="hero-revolve-glow"
                  aria-hidden="true"
                />
              </>
            )}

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
