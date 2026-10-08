import React from 'react'
import {
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiFigma,
  SiMongodb,
  SiLeetcode,
  SiGit,
  SiExpress,
  SiCplusplus,
} from 'react-icons/si'
import {
  FaJava,
  FaGraduationCap,
  FaCalendarDays,
  FaHtml5,
} from 'react-icons/fa6'
import {
  FiBriefcase,
  FiGlobe,
  FiCalendar,
} from 'react-icons/fi'
import { VscVscode } from 'react-icons/vsc'
import './About.css'
import Particles from '../Particles/Particles'

const skillsList = [
  { name: 'React', icon: SiReact, color: '#61dafb' },
  { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#68a063' },
  { name: 'Python', icon: SiPython, color: '#38bdf8' },
  { name: 'Java', icon: FaJava, color: '#f97316' },
  { name: 'C++', icon: SiCplusplus, color: '#818cf8' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'MongoDB', icon: SiMongodb, color: '#22c55e' },
  { name: 'MySQL', icon: SiMysql, color: '#0284c7' },
  { name: 'Express.js', icon: SiExpress, color: '#e2e8f0' },
  { name: 'Figma', icon: SiFigma, color: '#a855f7' },
  { name: 'Git', icon: SiGit, color: '#f43f5e' },
  { name: 'GitHub', icon: SiGithub, color: '#f1f5f9' },
  { name: 'VS Code', icon: VscVscode, color: '#3b82f6' },
  { name: 'HTML5', icon: FaHtml5, color: '#ea580c' },
  { name: 'LeetCode', icon: SiLeetcode, color: '#f59e0b' },
]

function About() {
  return (
    <div id="about">
      <Particles />

      <div className="about-container">
        {/* Top Header Section */}
        <div className="about-header-section">
          <div className="about-badge">
            <span className="badge-pulse-dot"></span>
            <span>// PROFILE & BACKGROUND</span>
          </div>

          <h2 className="about-main-title">
            Architecting Scalable Systems & AI Solutions
          </h2>

          <p className="about-bio">
            I'm a Computer Science & Engineering (AI) student passionate about developing intelligent,
            resilient software systems and high-performance digital products. I thrive at the nexus
            of robust backend architectures, sleek user interfaces, and algorithmic problem-solving.
          </p>
        </div>

        {/* Main Two-Column Bento Cards */}
        <div className="about-bento-grid">
          {/* Card 1: Academic Background */}
          <div className="about-card edu-bento-card">
            <div className="card-header-row">
              <div className="card-icon-box edu-icon-gradient">
                <FaGraduationCap />
              </div>
              <div className="card-meta">
                <span className="card-tag">ACADEMIC FOUNDATION</span>
                <h3 className="card-title">Galgotias College of Eng. & Tech.</h3>
              </div>
            </div>

            <div className="card-body">
              <div className="edu-highlight-box">
                <div className="edu-degree-row">
                  <span className="degree-name">B.Tech — Computer Science & Eng. (AI)</span>
                  <span className="degree-specialization">AI Specialization</span>
                </div>

                <div className="edu-timeline-row">
                  <span className="edu-years">
                    <FaCalendarDays className="inline-icon" /> 2023 — 2027
                  </span>
                  <span className="edu-status-pill">
                    <span className="status-live-dot"></span> Current Student
                  </span>
                </div>
              </div>

              <div className="card-chips-group">
                <span className="bento-chip">Artificial Intelligence</span>
                <span className="bento-chip">Data Structures & Algorithms</span>
                <span className="bento-chip">DBMS & SQL</span>
                <span className="bento-chip">Computer Networks</span>
              </div>
            </div>
          </div>

          {/* Card 2: Professional Experience */}
          <div className="about-card exp-bento-card">
            <div className="card-header-row">
              <div className="card-icon-box exp-icon-gradient">
                <FiBriefcase />
              </div>
              <div className="card-meta">
                <span className="card-tag">WORK EXPERIENCE</span>
                <h3 className="card-title">Full Stack Development Intern</h3>
              </div>
            </div>

            <div className="card-body">
              <div className="exp-company-box">
                <div className="exp-company-header">
                  <h4 className="company-name">Kinetrexa Software Private Limited</h4>
                  <span className="exp-type-tag">Internship</span>
                </div>

                <div className="exp-meta-row">
                  <span className="exp-location">
                    <FiGlobe className="inline-icon" /> Remote
                  </span>
                  <span className="exp-duration">
                    <FiCalendar className="inline-icon" /> 1 Month Term
                  </span>
                </div>
              </div>

              <p className="exp-description">
                Engineered modular full-stack web components, integrated asynchronous REST APIs, and
                collaborated on clean, responsive frontend architecture with performance and scalability in mind.
              </p>

              <div className="card-chips-group">
                <span className="bento-chip">React.js</span>
                <span className="bento-chip">Node.js</span>
                <span className="bento-chip">REST APIs</span>
                <span className="bento-chip">UI Architecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Running Skills Ribbon (Marquee with Two Boundary Lines) */}
        <div className="skills-marquee-section">
          <div className="skills-marquee-header">
            <div className="skills-header-left">
              <span className="skills-dot-matrix"></span>
              <span className="skills-label-gradient">CORE TECHNOLOGIES & TOOLS</span>
            </div>
            <span className="skills-count-badge">16+ Skills</span>
          </div>

          {/* Top Boundary Line */}
          <div className="skills-marquee-line skills-marquee-line-top"></div>

          {/* Running Marquee Ribbon */}
          <div className="skills-marquee-container">
            <div className="skills-marquee-track">
              {/* Set 1 */}
              {skillsList.map((skill, index) => (
                <div key={`skill-1-${index}`} className="skill-pill">
                  <span className="skill-pill-icon" style={{ color: skill.color }}>
                    <skill.icon />
                  </span>
                  <span className="skill-pill-name">{skill.name}</span>
                </div>
              ))}

              {/* Set 2 (Duplicate for infinite seamless loop) */}
              {skillsList.map((skill, index) => (
                <div key={`skill-2-${index}`} className="skill-pill" aria-hidden="true">
                  <span className="skill-pill-icon" style={{ color: skill.color }}>
                    <skill.icon />
                  </span>
                  <span className="skill-pill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Boundary Line */}
          <div className="skills-marquee-line skills-marquee-line-bottom"></div>
        </div>
      </div>
    </div>
  )
}

export default About
