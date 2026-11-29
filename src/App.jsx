import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    < Navbar />
    <h1>Hi Friends!</h1>
    <p>I am Umar</p>
    </>
  )
}

export default App
