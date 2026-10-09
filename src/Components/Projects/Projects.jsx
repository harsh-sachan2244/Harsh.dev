import React from 'react'
import './Projects.css'
import { FiExternalLink, FiGithub, FiLayers } from 'react-icons/fi'
import { SiReact, SiFastapi, SiMongodb, SiVite, SiJavascript } from 'react-icons/si'
import { FaCss3Alt, FaHtml5 } from 'react-icons/fa6'
import { TbBrain } from 'react-icons/tb'
import Particles from '../Particles/Particles'
import sentrivision from '../../assets/sentrivision.png'
import walletwave from '../../assets/walletwave.png'
import game from '../../assets/game.png'

const techIcons = {
  React: <SiReact className="tech-icon" style={{ color: '#61dafb' }} />,
  FastAPI: <SiFastapi className="tech-icon" style={{ color: '#009688' }} />,
  MongoDB: <SiMongodb className="tech-icon" style={{ color: '#47a248' }} />,
  AI: <TbBrain className="tech-icon" style={{ color: '#c084fc' }} />,
  CSS3: <FaCss3Alt className="tech-icon" style={{ color: '#38bdf8' }} />,
  CSS: <FaCss3Alt className="tech-icon" style={{ color: '#38bdf8' }} />,
  Vite: <SiVite className="tech-icon" style={{ color: '#bd34fe' }} />,
  JS: <SiJavascript className="tech-icon" style={{ color: '#f7df1e' }} />,
  HTML: <FaHtml5 className="tech-icon" style={{ color: '#e34f26' }} />,
}

const featuredProject = {
  id: '01',
  badge: 'PROJECT PREVIEW',
  title: 'SENTRIVISION',
  subtitle: 'AI Surveillance System',
  description:
    'An intelligent real-time surveillance and threat detection platform powered by computer vision and deep learning for automated security monitoring and anomaly alerts.',
  tech: ['React', 'FastAPI', 'MongoDB', 'AI'],
  image: sentrivision,
  liveUrl: 'https://www.sentrivision.com/',
  
}

const secondaryProjects = [
  {
  id: '03',
  badge: 'PROJECT 02',
  title: 'WalletWave',
  subtitle: 'Personal Finance & Expense Tracker',
  description:
    'A full-stack MERN expense tracker that helps users manage income and expenses, view financial summaries, and securely track their transactions.',
  tech: ['React', 'Node.js', 'Express', 'MongoDB'],
  image: walletwave,
  liveUrl: 'https://walletwave-lovat.vercel.app',
  githubUrl: 'https://github.com/harsh-sachan2244/WalletWave',
},
  {
    id: '03',
    badge: 'PROJECT 03',
    title: 'TicTacToe',
    subtitle: 'Classic Interactive Game',
    description:
      'Interactive web-based Tic-Tac-Toe game featuring real-time win condition evaluation, turn tracking, and a sleek modern interface.',
    tech: ['JS', 'HTML', 'CSS'],
    image: game,
    liveUrl: 'https://tictoctoe0.netlify.app/',
    githubUrl: 'https://github.com/harsh-sachan2244/Tic-Tac-Toe',
  },
]

function Projects() {
  return (
    <section id="projects">
      <Particles />
      <div className="projects-header">
        <h2>My Projects</h2>
        <p className="projects-subtitle">Things I've Built &amp; Worked On</p>
      </div>

      <div className="projects-container">
        {/* Featured Project - Project 01 */}
        <div className="featured-project-card">
          <div className="featured-preview-col">
            <span className="project-badge">{featuredProject.badge}</span>
            <div className="project-image-container">
              {featuredProject.image ? (
                <img src={featuredProject.image} alt={featuredProject.title} loading="lazy" decoding="async" />
              ) : (
                <div className="project-placeholder">
                  <FiLayers className="placeholder-icon" />
                  <span>Image Preview</span>
                </div>
              )}
            </div>
          </div>

          <div className="featured-info-col">
            <span className="project-number">PROJECT {featuredProject.id}</span>
            <h3 className="project-title">{featuredProject.title}</h3>
            <h4 className="project-subtitle">{featuredProject.subtitle}</h4>
            <p className="project-desc">{featuredProject.description}</p>

            <div className="project-tech-tags">
              {featuredProject.tech.map((item, idx) => (
                <span key={idx} className="tech-tag">
                  {techIcons[item] || null}
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="project-actions">
              {featuredProject.liveUrl && (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn btn-primary"
                >
                  <FiExternalLink /> Live
                </a>
              )}
              {featuredProject.githubUrl && (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn btn-secondary"
                >
                  <FiGithub /> GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Secondary Projects Grid - Projects 02 & 03 */}
        <div className="projects-grid">
          {secondaryProjects.map((project) => (
            <div key={project.id} className="secondary-project-card">
              <div className="card-top-bar">
                <span className="project-badge">{project.badge}</span>
              </div>

              <div className="project-image-container secondary-img">
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                ) : (
                  <div className="project-placeholder">
                    <FiLayers className="placeholder-icon" />
                    <span>Image Preview</span>
                  </div>
                )}
              </div>

              <div className="secondary-info">
                <h3 className="project-title">{project.title}</h3>
                <h4 className="project-subtitle">{project.subtitle}</h4>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech-tags">
                  {project.tech.map((item, idx) => (
                    <span key={idx} className="tech-tag">
                      {techIcons[item] || null}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn btn-secondary"
                    >
                      <FiGithub /> GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn btn-primary"
                    >
                      <FiExternalLink /> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
