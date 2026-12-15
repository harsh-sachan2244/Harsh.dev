import React from 'react'
import {
  SiReact,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiMongodb,
  SiCplusplus,
  SiGit,
  SiTailwindcss,
  SiMysql,
  SiFastapi,
  SiGithub,
  SiExpress,
} from 'react-icons/si'
import { FaJava, FaHtml5 } from 'react-icons/fa6'
import { TbBrain } from 'react-icons/tb'
import { FiTerminal } from 'react-icons/fi'
import './Particles.css'

const floatingIcons = [
  { Icon: SiReact, className: 'tech-sym sym-1' },
  { Icon: SiPython, className: 'tech-sym sym-2' },
  { Icon: SiJavascript, className: 'tech-sym sym-3' },
  { Icon: SiNodedotjs, className: 'tech-sym sym-4' },
  { Icon: TbBrain, className: 'tech-sym sym-5' },
  { Icon: SiMongodb, className: 'tech-sym sym-6 tech-hide-sm' },
  { Icon: SiCplusplus, className: 'tech-sym sym-7' },
  { Icon: FaJava, className: 'tech-sym sym-8 tech-hide-sm' },
  { Icon: SiGit, className: 'tech-sym sym-9' },
  { Icon: SiTailwindcss, className: 'tech-sym sym-10 tech-hide-sm' },
  { Icon: FiTerminal, className: 'tech-sym sym-11' },
  { Icon: SiMysql, className: 'tech-sym sym-12 tech-hide-sm' },
  { Icon: SiFastapi, className: 'tech-sym sym-13' },
  { Icon: SiGithub, className: 'tech-sym sym-14 tech-hide-sm' },
  { Icon: FaHtml5, className: 'tech-sym sym-15' },
  { Icon: SiExpress, className: 'tech-sym sym-16 tech-hide-sm' },
]

function Particles() {
  return (
    <div className="tech-bg-canvas" aria-hidden="true">
      <div className="ambient-spotlight"></div>

      {/* Subtle Floating Technology Symbols Layer */}
      <div className="floating-tech-layer">
        {floatingIcons.map(({ Icon, className }, index) => (
          <span key={index} className={className}>
            <Icon />
          </span>
        ))}
      </div>

      <div className="glow-orb orb1"></div>
      <div className="glow-orb orb2"></div>
      <div className="glow-orb orb3"></div>
    </div>
  )
}

export default Particles
