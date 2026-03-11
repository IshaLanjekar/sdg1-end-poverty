import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problems from './components/Problems'
import Impact from './components/Impact'
import Solutions from './components/Solutions'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import JoinModal from './components/JoinModal'

function App() {
  const [joinOpen, setJoinOpen] = useState(false)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen bg-surface text-white">
      <CustomCursor />
      <Navbar scrollTo={scrollTo} />
      <JoinModal isOpen={joinOpen} onClose={() => setJoinOpen(false)} />
      <main>
        <section id="home"><Hero scrollTo={scrollTo} onJoin={() => setJoinOpen(true)} /></section>
        <section id="problems"><Problems /></section>
        <section id="impact"><Impact /></section>
        <section id="solutions"><Solutions /></section>
        <section id="action"><CallToAction onJoin={() => setJoinOpen(true)} /></section>
      </main>
      <Footer />
    </div>
  )
}

export default App
