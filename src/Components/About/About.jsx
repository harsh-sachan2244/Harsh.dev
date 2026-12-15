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
  FaHtml5,
} from 'react-icons/fa6'
import {
  FiBriefcase,
} from 'react-icons/fi'
import { VscVscode } from 'react-icons/vsc'
import './About.css'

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
  { name: 'Figma', icon: SiFigma, color: '#fb7185' },
  { name: 'Git', icon: SiGit, color: '#f43f5e' },
  { name: 'GitHub', icon: SiGithub, color: '#fafaf9' },
  { name: 'VS Code', icon: VscVscode, color: '#3b82f6' },
  { name: 'HTML5', icon: FaHtml5, color: '#ea580c' },
  { name: 'LeetCode', icon: SiLeetcode, color: '#f59e0b' },
]

function About() {
  return (
    <section id="about">
      <div className="about-container">
        {/* Centered Section Header */}
        <div className="about-section-header">
          <span className="section-eyebrow">PROFILE &amp; BACKGROUND</span>
          <h2 className="about-main-title">About Me</h2>
        </div>

        <div className="about-editorial-split">
          <div className="about-narrative-col">
            <h3 className="about-focus-title">
              Scalable Systems &amp; AI Solutions
            </h3>

            <p className="about-bio">
              CSE (AI) student building resilient backend architectures, intuitive web interfaces, and algorithmic solutions.
            </p>

            <div className="about-metrics-strip">
              <div className="metric-item">
                <span className="metric-value">2023–27</span>
                <span className="metric-label">B.Tech AI</span>
              </div>
              <div className="metric-divider" aria-hidden="true"></div>
              <div className="metric-item">
                <span className="metric-value">Full Stack</span>
                <span className="metric-label">MERN &amp; AI</span>
              </div>
              <div className="metric-divider" aria-hidden="true"></div>
              <div className="metric-item">
                <span className="metric-value">16+</span>
                <span className="metric-label">Technologies</span>
              </div>
            </div>
          </div>

          {/* Concise Glowing Vertical Spine Timeline */}
          <div className="about-timeline">
            <div className="timeline-entry">
              <div className="timeline-node edu-node" aria-hidden="true">
                <FaGraduationCap />
              </div>

              <div className="timeline-content">
                <div className="timeline-meta-line">
                  <span className="timeline-category">EDUCATION</span>
                  <span className="meta-dot">•</span>
                  <span className="timeline-period">2023 — 2027</span>
                  <span className="timeline-live-status">
                    <span className="status-live-dot"></span> Current
                  </span>
                </div>

                <h3 className="timeline-heading">Galgotias College of Eng. &amp; Tech.</h3>
                <p className="timeline-sub">B.Tech — Computer Science &amp; Eng. (AI)</p>
                <p className="timeline-inline-tags">
                  AI <span className="slash-sep">/</span> DSA <span className="slash-sep">/</span> DBMS <span className="slash-sep">/</span> Networks
                </p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-node exp-node" aria-hidden="true">
                <FiBriefcase />
              </div>

              <div className="timeline-content">
                <div className="timeline-meta-line">
                  <span className="timeline-category exp-cat">EXPERIENCE</span>
                  <span className="meta-dot">•</span>
                  <span className="timeline-period">1 Month · Remote</span>
                </div>

                <h3 className="timeline-heading">Full Stack Development Intern</h3>
                <p className="timeline-sub">Kinetrexa Software Pvt. Ltd.</p>
                <p className="timeline-desc">
                  Built modular React &amp; Node.js components and integrated REST APIs for scalable web interfaces.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Running Skills Marquee */}
        <div className="skills-marquee-section">
          <div className="skills-marquee-header">
            <div className="skills-header-left">
              <span className="skills-dot-matrix"></span>
              <span className="skills-label-gradient">TECH STACK</span>
            </div>
            <span className="skills-count-text">16+ Skills</span>
          </div>

          <div className="skills-marquee-line skills-marquee-line-top"></div>

          <div className="skills-marquee-container">
            <div className="skills-marquee-track">
              {skillsList.map((skill, index) => (
                <div key={`skill-1-${index}`} className="skill-pill">
                  <span className="skill-pill-icon" style={{ color: skill.color }}>
                    <skill.icon />
                  </span>
                  <span className="skill-pill-name">{skill.name}</span>
                </div>
              ))}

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

          <div className="skills-marquee-line skills-marquee-line-bottom"></div>
        </div>
      </div>
    </section>
  )
}

export default About
