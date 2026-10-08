import React, { useState, useEffect } from 'react'
import './ScrollToTop.css'
import { FiArrowUp } from 'react-icons/fi'
import { animateScroll as scroll } from 'react-scroll'

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let ticking = false
    const toggleVisibility = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsVisible(window.scrollY > 300)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    scroll.scrollToTop({
      duration: 450,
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

