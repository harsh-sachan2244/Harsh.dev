import React from 'react'
import './Projects.css'
import { FiArrowUpRight, FiGithub, FiLayers, FiShield, FiCheckSquare, FiActivity } from 'react-icons/fi'
import { SiReact, SiFastapi, SiMongodb, SiVite, SiJavascript, SiNodedotjs, SiExpress } from 'react-icons/si'
import { FaCss3Alt, FaHtml5 } from 'react-icons/fa6'
import { TbBrain } from 'react-icons/tb'
import sentrivision from '../../assets/sentrivision.png'
import placemate from '../../assets/Placemate.png'
import walletwave from '../../assets/walletwave.png'
import game from '../../assets/game.png'

const techIcons = {
  React: <SiReact className="tech-icon" style={{ color: '#61dafb' }} />,
  FastAPI: <SiFastapi className="tech-icon" style={{ color: '#009688' }} />,
  MongoDB: <SiMongodb className="tech-icon" style={{ color: '#47a248' }} />,
  AI: <TbBrain className="tech-icon" style={{ color: '#2dd4bf' }} />,
  CSS3: <FaCss3Alt className="tech-icon" style={{ color: '#38bdf8' }} />,
  CSS: <FaCss3Alt className="tech-icon" style={{ color: '#38bdf8' }} />,
  Vite: <SiVite className="tech-icon" style={{ color: '#bd34fe' }} />,
  JS: <SiJavascript className="tech-icon" style={{ color: '#f7df1e' }} />,
  HTML: <FaHtml5 className="tech-icon" style={{ color: '#e34f26' }} />,
  'Node.js': <SiNodedotjs className="tech-icon" style={{ color: '#68a063' }} />,
  Express: <SiExpress className="tech-icon" style={{ color: '#e2e8f0' }} />,
  'Server Checks': <FiCheckSquare className="tech-icon" style={{ color: '#34d399' }} />,
  'Role Auth': <FiShield className="tech-icon" style={{ color: '#fbbf24' }} />,
  'Live Tracking': <FiActivity className="tech-icon" style={{ color: '#38bdf8' }} />,
}

const projectsList = [
  {
    id: 'sentrivision',
    tag: 'AI SURVEILLANCE',
    domain: 'sentrivision.com',
    title: 'SENTRIVISION',
    description:
      'Real-time computer vision surveillance platform for automated threat detection and anomaly alerts.',
    tech: ['React', 'FastAPI', 'MongoDB', 'AI'],
    image: sentrivision,
    liveUrl: 'https://www.sentrivision.com/',
  },
  {
    id: 'walletwave',
    tag: 'FULL STACK MERN',
    domain: 'walletwave.vercel.app',
    title: 'WalletWave',
    description:
      'Full-stack personal finance tracker to monitor income, expenses, and transaction analytics.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: walletwave,
    liveUrl: 'https://walletwave-lovat.vercel.app',
    githubUrl: 'https://github.com/harsh-sachan2244/WalletWave',
  },
  {
    id: 'placemate',
    tag: 'CAMPUS PLACEMENT PORTAL',
    domain: 'place-mate-one.vercel.app',
    title: 'PlaceMate',
    description:
      'Campus placement hub with server-verified CGPA/backlog eligibility rules, application tracking, and student/coordinator roles.',
    tech: ['Role Auth', 'Server Checks', 'Live Tracking'],
    image: placemate,
    liveUrl: 'https://place-mate-one.vercel.app/login',
  },
  {
    id: 'tictactoe',
    tag: 'WEB GAME',
    domain: 'tictoctoe0.netlify.app',
    title: 'TicTacToe',
    description:
      'Interactive browser game with instant win evaluation and responsive turn-tracking state.',
    tech: ['JS', 'HTML', 'CSS'],
    image: game,
    liveUrl: 'https://tictoctoe0.netlify.app/',
    githubUrl: 'https://github.com/harsh-sachan2244/Tic-Tac-Toe',
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="projects-container">
        <div className="projects-header">
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2>Projects Showcase</h2>
        </div>

        {/* Symmetrical 2x2 Unboxed Desktop Showcase Grid */}
        <div className="projects-showcase-grid">
          {projectsList.map((project) => (
            <article key={project.id} className="project-showcase-col">
              {/* Compact Floating Preview Frame */}
              <div className="showcase-frame">
                <div className="preview-chrome" aria-hidden="true">
                  <div className="chrome-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="chrome-url">{project.domain}</span>
                </div>
                <div className="preview-img-stage">
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                  ) : (
                    <div className="project-placeholder">
                      <FiLayers className="placeholder-icon" />
                      <span>Preview</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Open Typographic Body */}
              <div className="showcase-body">
                <span className="project-tag-line">{project.tag}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="inline-tech-list">
                  {project.tech.map((item, idx) => (
                    <span key={idx} className="inline-tech-item">
                      {techIcons[item] || null}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link editorial-link-primary"
                    >
                      <span>Live Demo</span>
                      <FiArrowUpRight className="link-arrow" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      <FiGithub className="link-gh-icon" />
                      <span>Source Code</span>
                      <FiArrowUpRight className="link-arrow" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
