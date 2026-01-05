import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import Skills from './Components/Skills'
import Project from './Components/Project'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Hero />
      <Skills />
      <Project/>
      <Contact />
      <Footer />
      
      
    </>
  )
}

export default App
