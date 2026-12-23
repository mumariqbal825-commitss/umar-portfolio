import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import HeroSection from './components/landing-section'
import ContactMe from './components/contactMe'
import AboutSection from './components/about'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < Navbar />
      < HeroSection />
      <AboutSection />
      < ContactMe />
    </>
  )
}

export default App
