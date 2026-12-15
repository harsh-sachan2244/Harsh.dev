import React, { useState, useCallback } from 'react'
import Nav from './Components/Nav/Nav'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Achievements from './Components/Achievements/Achievements'
import Projects from './Components/Projects/Projects'
import Contact from './Components/Contact/Contact'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop'
import Particles from './Components/Particles/Particles'
import Preloader from './Components/Preloader/Preloader'

const shouldShowIntro = () =>
  typeof window === 'undefined' ||
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function App() {
  const [showPreloader, setShowPreloader] = useState(shouldShowIntro)
  const [isRevealed, setIsRevealed] = useState(() => !shouldShowIntro())

  const handleRevealStart = useCallback(() => {
    setIsRevealed(true)
  }, [])

  const handleComplete = useCallback(() => {
    setShowPreloader(false)
  }, [])

  return (
    <>
      <Particles />

      {showPreloader && (
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}

      <div className={`app-content-shell ${isRevealed ? 'is-revealed' : 'is-waiting'}`}>
        <Nav />
        <Home />
        <About />
        <Achievements />
        <Projects />
        <Contact />
        <ScrollToTop />
      </div>
    </>
  )
}

export default App
