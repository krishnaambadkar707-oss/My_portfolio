import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import FeaturedProjects from './components/FeaturedProjects'
import Hackathon from './components/Hackathon'
import Journey from './components/Journey'
import Experience from './components/Experience'
import WhatIBuild from './components/WhatIBuild'
import Approach from './components/Approach'
import Strengths from './components/Strengths'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen bg-ink text-paper selection:bg-cyan selection:text-ink">
        {/* Portfolio Background Image */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img
            src="/portfolio-bg.png"
            alt="Portfolio Background"
            className="h-full w-full object-cover object-top opacity-65 filter brightness-100 contrast-105"
          />
          {/* Royal Amethyst & Electric Cyan ambient atmospheric overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/75" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,6,28,0.20)_20%,rgba(11,6,28,0.75)_100%)]" />
          <div className="absolute -top-32 right-0 h-[650px] w-[650px] rounded-full bg-amethyst/20 blur-[140px]" />
          <div className="absolute top-[40%] -left-32 h-[550px] w-[550px] rounded-full bg-cyan/10 blur-[130px]" />
          <div className="absolute bottom-10 right-10 h-[550px] w-[550px] rounded-full bg-amethyst/20 blur-[140px]" />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <FeaturedProjects />
            <Experience />
            <TechStack />
            <Hackathon />
            <Journey />
            <WhatIBuild />
            <Approach />
            <Strengths />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  )
}
