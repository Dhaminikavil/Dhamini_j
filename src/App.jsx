import React from 'react'
import NavBar from './components/NavBar'
import Home from './components/Home'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <>
   <div>
        <NavBar />
        <Home />
        <About />
        <Experience />
        <Contact />
        <Footer />
      </div>
      <Toaster />
    </>
  )
}
