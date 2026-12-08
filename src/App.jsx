import { useState } from 'react'
import { ExperienceProvider } from './lib/experience.jsx'
import Intro from './sections/Intro.jsx'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Achievements from './sections/Achievements.jsx'
import Skills from './sections/Skills.jsx'
import Services from './sections/Services.jsx'
import Projects from './sections/Projects.jsx'
import Contact from './sections/Contact.jsx'
import { Footer, ScrollProgress, ToTop } from './sections/Chrome.jsx'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  return (
    <ExperienceProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Intro onDone={() => setIntroDone(true)} />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero introDone={introDone} />
        <About />
        <Achievements />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </ExperienceProvider>
  )
}
