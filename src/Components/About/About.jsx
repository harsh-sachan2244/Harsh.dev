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
} from 'react-icons/si'
import {
  FaJava,
  FaGraduationCap,
  FaBookBookmark,
  FaCalendarDays,
  FaHtml5,
} from 'react-icons/fa6'
import { FiCode, FiCpu, FiLayout, FiBriefcase, FiGlobe, FiCalendar } from 'react-icons/fi'
import { VscVscode } from 'react-icons/vsc'
import './About.css'
import Particles from '../Particles/Particles'

function About() {
  return (
    <div id="about">
      <Particles />

      <div className="leftabout">
        <div className="about-header">
          <h2>About Me</h2>
          <p className="about-text">
            I'm a Computer Science & Engineering (AI) student passionate about
            architecting intelligent systems and crafting high-performance web experiences.
            I thrive at the intersection of robust backend logic, sleek user interfaces,
            and data-driven problem solving.
          </p>
        </div>

        <div className="education-grid">
          <div className="edu-card edu-card-institution">
            <div className="edu-icon-wrap">
              <FaGraduationCap className="edu-icon" />
            </div>
            <div className="edu-content">
              <span className="edu-label">Institution</span>
              <h5 className="edu-value">Galgotias College of Engineering and Technology</h5>
              <span className="edu-subtext">Greater Noida, UP</span>
            </div>
          </div>

          <div className="edu-card edu-card-degree">
            <div className="edu-card-top">
              <div className="edu-icon-wrap">
                <FaBookBookmark className="edu-icon" />
              </div>
              <span className="edu-label">Degree</span>
            </div>
            <div className="edu-content">
              <h5 className="edu-value">B.Tech - CSE (AI)</h5>
              <span className="edu-tag">AI Specialization</span>
            </div>
          </div>

          <div className="edu-card edu-card-timeline">
            <div className="edu-card-top">
              <div className="edu-icon-wrap">
                <FaCalendarDays className="edu-icon" />
              </div>
              <span className="edu-label">Timeline</span>
            </div>
            <div className="edu-content">
              <h5 className="edu-value">2023 - 2027</h5>
              <span className="edu-status">
                <span className="edu-dot"></span> In Progress
              </span>
            </div>
          </div>
        </div>

        <div className="experience-section">
          <div className="experience-header">
            <h3>Experience</h3>
          </div>

          <div className="experience-card">
            <div className="exp-left">
              <div className="exp-icon-wrap">
                <FiBriefcase className="exp-icon" />
              </div>
              <div className="exp-details">
                <div className="exp-role-row">
                  <h4 className="exp-role">Full Stack Development Intern</h4>
                  <span className="exp-tag">Internship</span>
                </div>
                <h5 className="exp-company">Kinetrexa Software Private Limited</h5>
              </div>
            </div>

            <div className="exp-meta">
              <span className="exp-meta-badge">
                <FiGlobe className="exp-meta-icon" /> Remote
              </span>
              <span className="exp-meta-badge">
                <FiCalendar className="exp-meta-icon" /> 1 Month
              </span>
            </div>
          </div>
        </div>

        <div className="expertise-section">
          <div className="expertise-header">
            <h3>My Expertise</h3>
          </div>

          <div className="expertise-lanes">
            <div className="expertise-lane">
              <span className="lane-icon-dot">
                <FiCode className="lane-icon" />
              </span>
              <div className="lane-details">
                <h4>Full Stack Development</h4>
                <div className="lane-symbols">
                  <SiReact
                    className="tech-symbol"
                    title="React"
                    aria-label="React"
                    style={{ color: '#61dafb' }}
                  />
                  <SiNodedotjs
                    className="tech-symbol"
                    title="Node.js"
                    aria-label="Node.js"
                    style={{ color: '#68a063' }}
                  />
                  <SiJavascript
                    className="tech-symbol"
                    title="JavaScript"
                    aria-label="JavaScript"
                    style={{ color: '#f7df1e' }}
                  />
                  <SiMongodb
                    className="tech-symbol"
                    title="MongoDB"
                    aria-label="MongoDB"
                    style={{ color: '#47a248' }}
                  />
                </div>
              </div>
            </div>

            <div className="expertise-lane">
              <span className="lane-icon-dot">
                <FiCpu className="lane-icon" />
              </span>
              <div className="lane-details">
                <h4>Problem Solving & DSA</h4>
                <div className="lane-symbols">
                  <FaJava
                    className="tech-symbol"
                    title="Java"
                    aria-label="Java"
                    style={{ color: '#f89820' }}
                  />
                  <SiPython
                    className="tech-symbol"
                    title="Python"
                    aria-label="Python"
                    style={{ color: '#4584b6' }}
                  />
                  <SiLeetcode
                    className="tech-symbol"
                    title="LeetCode"
                    aria-label="LeetCode"
                    style={{ color: '#ffa116' }}
                  />
                </div>
              </div>
            </div>

            <div className="expertise-lane">
              <span className="lane-icon-dot">
                <FiLayout className="lane-icon" />
              </span>
              <div className="lane-details">
                <h4>UI/UX & Design</h4>
                <div className="lane-symbols">
                  <SiFigma
                    className="tech-symbol"
                    title="Figma"
                    aria-label="Figma"
                    style={{ color: '#a259ff' }}
                  />
                  <SiTailwindcss
                    className="tech-symbol"
                    title="Tailwind CSS"
                    aria-label="Tailwind CSS"
                    style={{ color: '#38bdf8' }}
                  />
                  <FaHtml5
                    className="tech-symbol"
                    title="HTML5"
                    aria-label="HTML5"
                    style={{ color: '#e34f26' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rightabout" aria-label="Technical skills">
        <div className="skills-stage">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="skills-core">
            <span>MY</span>
            <strong>SKILLS</strong>
          </div>

          <div className="skill-tile skill-react"><SiReact /><span>React</span></div>
          <div className="skill-tile skill-js"><SiJavascript /><span>JavaScript</span></div>
          <div className="skill-tile skill-tailwind"><SiTailwindcss /><span>Tailwind</span></div>
          <div className="skill-tile skill-figma"><SiFigma /><span>Figma</span></div>
          <div className="skill-tile skill-node"><SiNodedotjs /><span>Node.js</span></div>
          <div className="skill-tile skill-mysql"><SiMysql /><span>MySQL</span></div>
          <div className="skill-tile skill-python"><SiPython /><span>Python</span></div>
          <div className="skill-tile skill-java"><FaJava /><span>Java</span></div>
          <div className="skill-tile skill-vscode"><VscVscode /><span>VS Code</span></div>
          <div className="skill-tile skill-github"><SiGithub /><span>GitHub</span></div>
        </div>
      </div>
    </div>
  )
}

export default About
