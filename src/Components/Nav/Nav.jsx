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
    <nav className="nav-bar">
      {/* Brand Logo on the left */}
      <Link
        to="home"
        smooth={true}
        duration={450}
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

      {/* Nav Menu Items on the right */}
      <ul className="desktopmenu">
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={450} offset={-75}>
          <li>Home</li>
        </Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={450} offset={-75}>
          <li>About</li>
        </Link>
        <Link to="achievements" activeClass="active" spy={true} smooth={true} duration={450} offset={-75}>
          <li>Achievements</li>
        </Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={450} offset={-75}>
          <li>Projects</li>
        </Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={450} offset={-75}>
          <li>Contact</li>
        </Link>
      </ul>

      {/* Mobile Hamburger toggle button */}
      <div
        className={`hamburger ${isOpen ? 'activeham' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      {/* Mobile Dropdown Menu */}
      <ul className={`mobilemenu ${isOpen ? 'activemobile' : ''}`}>
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={450} offset={-75} onClick={closeMenu}>
          <li>Home</li>
        </Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={450} offset={-75} onClick={closeMenu}>
          <li>About</li>
        </Link>
        <Link to="achievements" activeClass="active" spy={true} smooth={true} duration={450} offset={-75} onClick={closeMenu}>
          <li>Achievements</li>
        </Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={450} offset={-75} onClick={closeMenu}>
          <li>Projects</li>
        </Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={450} offset={-75} onClick={closeMenu}>
          <li>Contact</li>
        </Link>
      </ul>
    </nav>
  )
}

export default Nav
