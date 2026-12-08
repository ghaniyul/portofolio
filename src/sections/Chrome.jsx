import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { person } from '../data/content.js'
import { useAnchorNav } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Thin red line along the top edge: how far down the page you are.
export function ScrollProgress() {
  const ref = useRef(null)
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      refreshPriority: -2,
      onUpdate: self => gsap.set(ref.current, { scaleX: self.progress }),
    })
    return () => st.kill()
  }, [])
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />
}

// Back to top, shown once the hero has scrolled away.
export function ToTop() {
  const go = useAnchorNav()
  const [visible, setVisible] = useState(false)
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: () => window.innerHeight,
      end: 'max',
      refreshPriority: -2,
      onToggle: self => setVisible(self.isActive),
    })
    return () => st.kill()
  }, [])
  return (
    <a
      className={`to-top${visible ? ' is-visible' : ''}`}
      href="#home"
      onClick={e => go(e, 'home')}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
    >
      <Icon name="arrowUp" size={20} />
      <span className="sr-only">Back to top</span>
    </a>
  )
}

export function Footer() {
  const go = useAnchorNav()
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>
          © 2026 {person.name}
        </p>
        <p className="eyebrow">Bandung · Built with React, GSAP and Lenis</p>
        <a className="text-link" href="#home" onClick={e => go(e, 'home')}>
          Back to top
        </a>
      </div>
    </footer>
  )
}
