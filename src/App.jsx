import { useState } from 'react'
import './App.css'
import Navbar from './assets/Navbar/Navbar'
import Hero from './assets/Hero/Hero'
import About from './assets/About/About'
import Skills from './assets/Skills/Skills'
import Projects from './Projects/Projects'
import Contact from './assets/Contact/Contact'
import Footer from './assets/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>   
       <Navbar />
       <Hero />
       <About />
       <Skills />
       <Projects />
       <Contact />
       <Footer />
    </>
  )
}

export default App
