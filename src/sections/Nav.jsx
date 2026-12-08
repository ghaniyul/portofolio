import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { nav, person } from '../data/content.js'
import { useAnchorNav, useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import './nav.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// One page, four stops. Every link scrolls (Lenis) to its section; nothing opens
// a new page or tab. The marker slides to the hovered link, then back to the active one.
export default function Nav() {
  const go = useAnchorNav()
  const { ambientPaused, setAmbientPaused, reduced } = useExperience()
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState(null)
  const barRef = useRef(null)
  const listRef = useRef(null)
  const markerRef = useRef(null)

  // Which stop is on screen. refreshPriority -1 lets the Achievements pin
  // measure first, so sections below it get the right positions.
  useGSAP(() => {
    const triggers = nav.flatMap(item =>
      item.sections
        .map(id => document.getElementById(id))
        .filter(Boolean)
        .map(el =>
          ScrollTrigger.create({
            trigger: el,
            start: 'top 45%',
            end: 'bottom 45%',
            refreshPriority: -1,
            onToggle: self => self.isActive && setActive(item.id),
          }),
        ),
    )
    // Hide while reading downward, come back on the first upward scroll. The
    // extra 64px clears the bar's top gap and its shadow, so no edge peeks in.
    const bar = barRef.current
    const show = on =>
      gsap.to(bar, { yPercent: on ? 0 : -100, y: on ? 0 : -64, duration: 0.45, ease: 'power3.out', overwrite: true })
    const hide = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (bar.contains(document.activeElement)) return
        show(!(self.direction === 1 && self.scroll() > 160))
      },
    })
    // Tabbing into the bar always brings it back on screen.
    const onFocus = () => show(true)
    bar.addEventListener('focusin', onFocus)
    return () => {
      triggers.forEach(t => t.kill())
      hide.kill()
      bar.removeEventListener('focusin', onFocus)
    }
  }, [])

  useLayoutEffect(() => {
    const list = listRef.current
    const marker = markerRef.current
    const target = list?.querySelector(`[data-id="${hovered ?? active}"]`)
    if (!target || !marker) return undefined
    const place = instant =>
      gsap.to(marker, {
        x: target.offsetLeft,
        width: target.offsetWidth,
        autoAlpha: 1,
        duration: reduced || instant ? 0 : 0.5,
        ease: 'power3.out',
        overwrite: true,
      })
    place(false)
    const onResize = () => place(true)
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active, hovered, reduced])

  return (
    <>
      <header className="nav" ref={barRef}>
        <nav className="nav__bar" aria-label="Main">
          <a className="nav__brand" href="#home" onClick={e => go(e, 'home')}>
            <span className="nav__mark" aria-hidden="true">
              {person.initials}
            </span>
            <span className="nav__name">{person.shortName}</span>
            <span className="sr-only">, back to top</span>
          </a>

          <div className="nav__links-wrap" onMouseLeave={() => setHovered(null)}>
            <span className="nav__marker" ref={markerRef} aria-hidden="true" />
            <ul className="nav__links" ref={listRef}>
              {nav.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-id={item.id}
                    className={`nav__link${active === item.id ? ' is-active' : ''}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    onMouseEnter={() => setHovered(item.id)}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                    onClick={e => go(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Pause for the looping motion: marquee, waves, typing. */}
          <button
            type="button"
            className="nav__icon-btn"
            aria-pressed={ambientPaused}
            onClick={() => setAmbientPaused(p => !p)}
            title={ambientPaused ? 'Play animations' : 'Pause animations'}
          >
            <Icon name={ambientPaused ? 'play' : 'pause'} size={16} />
            <span className="sr-only">{ambientPaused ? 'Play animations' : 'Pause animations'}</span>
          </button>
        </nav>
      </header>
    </>
  )
}
