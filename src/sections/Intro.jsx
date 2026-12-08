import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { person } from '../data/content.js'
import { prefersReducedMotion, useExperience } from '../lib/experience.jsx'
import './intro.css'

const waitForPortrait = () =>
  new Promise(resolve => {
    const img = document.querySelector('[data-hero-portrait]')
    if (!img || img.complete) return resolve()
    img.addEventListener('load', resolve, { once: true })
    img.addEventListener('error', resolve, { once: true })
  })

// Curtain shown until fonts and the hero portrait are ready, so the first thing a
// visitor sees is the finished hero, not text reflowing and an empty photo box.
export default function Intro({ onDone }) {
  const { scrollTo, lenisRef } = useExperience()
  const rootRef = useRef(null)
  // Every visit starts at the top of the hero, even if the URL carries a hash
  // or the browser remembers an old position. Decided while the curtain still
  // covers the page, after the pinned sections are measured.
  const landRef = useRef(null)
  landRef.current = () => {
    lenisRef.current?.start()
    ScrollTrigger.refresh()
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
    scrollTo(0, { immediate: true, offset: 0 })
  }
  const [gone, setGone] = useState(false)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    if (prefersReducedMotion()) {
      const land = () => requestAnimationFrame(() => landRef.current())
      if (document.readyState === 'complete') land()
      else window.addEventListener('load', land, { once: true })
      setGone(true)
      doneRef.current?.()
      return undefined
    }
    const root = rootRef.current
    const chars = root.querySelectorAll('.intro__char')
    const bar = root.querySelector('.intro__bar')
    document.documentElement.classList.add('is-intro')

    const enter = gsap.timeline()
    enter.fromTo(chars, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.025 })
    enter.fromTo(bar, { scaleX: 0 }, { scaleX: 0.7, duration: 1.2, ease: 'power2.out' }, 0.1)

    const timeout = new Promise(resolve => setTimeout(resolve, 3500))
    const minimum = new Promise(resolve => setTimeout(resolve, 1100))
    // Window load too: the browser's own jump to a URL hash happens at load and
    // would override the return to the top if it came later.
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise(resolve => window.addEventListener('load', resolve, { once: true }))
    const ready = Promise.all([document.fonts?.ready ?? Promise.resolve(), waitForPortrait(), loaded])

    let exit
    let cancelled = false
    Promise.race([Promise.all([ready, minimum]), timeout]).then(() => {
      if (cancelled) return
      landRef.current()
      exit = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove('is-intro')
          setGone(true)
        },
      })
      exit.to(bar, { scaleX: 1, duration: 0.35, ease: 'power2.inOut' })
      exit.to(chars, { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.015 }, '+=0.05')
      exit.to(root, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.2')
      exit.call(() => doneRef.current?.(), null, '-=0.55')
    })

    return () => {
      cancelled = true
      enter.kill()
      exit?.kill()
      document.documentElement.classList.remove('is-intro')
    }
  }, [])

  if (gone) return null

  return (
    <div className="intro" ref={rootRef} aria-hidden="true">
      <p className="intro__name display-wide">
        {person.name.split(' ').map((word, w) => (
          <span className="intro__word" key={w}>
            {[...word].map((c, i) => (
              <span className="intro__mask" key={i}>
                <span className="intro__char">{c}</span>
              </span>
            ))}
          </span>
        ))}
      </p>
      <span className="intro__track">
        <span className="intro__bar" />
      </span>
      <span className="intro__note eyebrow">Portfolio</span>
    </div>
  )
}
