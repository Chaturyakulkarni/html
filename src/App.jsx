import { useState } from 'react'
import './App.css'
import Navbar from './assets/navbar/navbar'
import Hero from './assets/hero/Hero'
import About from './assets/about/About'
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
