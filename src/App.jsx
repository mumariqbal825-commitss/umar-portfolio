import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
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
