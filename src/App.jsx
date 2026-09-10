import React from 'react'
import Nav from './Components/Nav/Nav'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Achievements from './Components/Achievements/Achievements'
import Projects from './Components/Projects/Projects'
import Contact from './Components/Contact/Contact'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop'

function App() {
  return (
    <>
      <Nav />
      <Home />
      <About />
      <Achievements />
      <Projects />
      <Contact />
      <ScrollToTop />
    </>
  )
}

export default App
