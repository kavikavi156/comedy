import { useState, useEffect } from 'react'
import CinematicReveal from './components/CinematicReveal'
import Hero from './components/Hero'
import Shows from './components/Shows'
import Comedians from './components/Comedians'
import About from './components/About'
import CTA from './components/CTA'
import Footer from './components/Footer'
import TicketModal from './components/TicketModal'
import Navbar from './components/Navbar'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  return (
    <div className="relative overflow-x-hidden">
      {showIntro ? (
        <CinematicReveal onComplete={() => setShowIntro(false)} />
      ) : (
        <>
          <Navbar onTicketClick={() => setIsModalOpen(true)} />
          <Hero onTicketClick={() => setIsModalOpen(true)} />
          <Shows />
          <Comedians />
          <About />
          <CTA onTicketClick={() => setIsModalOpen(true)} />
          <Footer />
        </>
      )}
      <TicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default App
