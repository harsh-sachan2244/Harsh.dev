import React, { useState } from 'react'
import './Home.css'
import man from "../../assets/Image Background Removed.png"
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import Particles from '../Particles/Particles'
import ConnectModal from '../ConnectModal/ConnectModal'
import {
  FiSend,
  FiArrowRight,
  FiAward,
  FiCode,
} from 'react-icons/fi'
import { TbBrain } from 'react-icons/tb'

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
            <span className="hero-subgreeting">Hello, I'm</span>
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
              duration={600}
              className="hero-projects-btn"
            >
              View Projects <FiArrowRight className="btn-icon-right" />
            </Link>
          </div>
        </div>
      </div>

      <div className="righthome">
        <div className="hero-visual-wrapper">
          {/* Floating badge 1: AI */}
          <div className="hero-float-chip chip-ai">
            <div className="chip-icon-box">
              <TbBrain />
            </div>
            <div className="chip-text">
              <span className="chip-subtitle">Specialization</span>
              <span className="chip-title">CSE (AI)</span>
            </div>
          </div>

          {/* Floating badge 2: Seed Fund */}
          <div className="hero-float-chip chip-grant">
            <div className="chip-icon-box">
              <FiAward />
            </div>
            <div className="chip-text">
              <span className="chip-subtitle">Milestone</span>
              <span className="chip-title">₹25K Seed Grant</span>
            </div>
          </div>

          {/* Floating badge 3: Full Stack */}
          <div className="hero-float-chip chip-dev">
            <div className="chip-icon-box">
              <FiCode />
            </div>
            <div className="chip-text">
              <span className="chip-subtitle">Focus</span>
              <span className="chip-title">Full Stack Web</span>
            </div>
          </div>

          <div className="hero-img-box">
            <div className="hero-img-inner">
              <img src={man} alt="Harsh Sachan" className="man" />
            </div>
          </div>
        </div>
      </div>

      <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} />
    </div>
  )
}

export default Home
