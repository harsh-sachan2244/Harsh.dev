import React, { useState } from 'react'
import './Nav.css'
import { Link } from 'react-scroll'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <nav>
      <Link
        to="home"
        smooth={true}
        duration={600}
        className="nav-logo-link"
        aria-label="Harsh Sachan - Home"
        title="Harsh Sachan"
      >
        <div className="nav-custom-logo">
          <span className="logo-bracket logo-bracket-left">&lt;</span>
          <span className="logo-text">HS</span>
          <span className="logo-slash">/</span>
          <span className="logo-bracket logo-bracket-right">&gt;</span>
        </div>
      </Link>
      <ul className="desktopmenu">
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={600} offset={-70}> <li>Home</li></Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={600} offset={-70}> <li>About</li></Link>
        <Link to="achievements" activeClass="active" spy={true} smooth={true} duration={600} offset={-70}> <li>Achievements</li></Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={600} offset={-70}> <li>Projects</li></Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={600} offset={-70}> <li>Contact</li></Link>
      </ul>

      <div
        className={`hamburger ${isOpen ? 'activeham' : ''}`}
        onClick={toggleMenu}
      >
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      <ul className={`mobilemenu ${isOpen ? 'activemobile' : ''}`}>
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={600} offset={-70} onClick={closeMenu}> <li>Home</li></Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={600} offset={-70} onClick={closeMenu}> <li>About</li></Link>
        <Link to="achievements" activeClass="active" spy={true} smooth={true} duration={600} offset={-70} onClick={closeMenu}> <li>Achievements</li></Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={600} offset={-70} onClick={closeMenu}> <li>Projects</li></Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={600} offset={-70} onClick={closeMenu}> <li>Contact</li></Link>
      </ul>
    </nav>
  )
}

export default Nav
