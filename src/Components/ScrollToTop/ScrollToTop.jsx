import React, { useState, useEffect } from 'react'
import './ScrollToTop.css'
import { FiArrowUp } from 'react-icons/fi'
import { animateScroll as scroll } from 'react-scroll'

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    scroll.scrollToTop({
      duration: 600,
      smooth: 'easeInOutQuad',
    })
  }

  return (
    <button
      type="button"
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Go to top"
    >
      <FiArrowUp className="scroll-icon" />
    </button>
  )
}

export default ScrollToTop

