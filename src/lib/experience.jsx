import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ExperienceContext = createContext(null)

const reducedQuery = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(reducedQuery).matches

// Height of the floating navbar plus breathing room, so anchors do not land under it.
export const NAV_OFFSET = -88

export function ExperienceProvider({ children }) {
  const lenisRef = useRef(null)
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const [ambientPaused, setAmbientPaused] = useState(prefersReducedMotion)

  useEffect(() => {
    const query = window.matchMedia(reducedQuery)
    const onChange = () => {
      setReduced(query.matches)
      if (query.matches) setAmbientPaused(true)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // The page decides where a visit starts (always the top, see Intro) once the
  // pinned sections are measured; the browser's own restore would land before
  // the pin spacers exist. Late layout changes (fonts, the project grid)
  // re-measure every ScrollTrigger once things settle.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let timer = 0
    let lastHeight = document.documentElement.scrollHeight
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight
      if (Math.abs(h - lastHeight) < 2) return
      lastHeight = h
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 250)
    })
    ro.observe(document.body)
    return () => {
      clearTimeout(timer)
      ro.disconnect()
    }
  }, [])

  // Lenis drives the page scroll and feeds ScrollTrigger, so pinned and scrubbed
  // timelines stay in step with the smoothed position.
  useEffect(() => {
    if (reduced) return undefined
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.4, anchors: false })
    lenisRef.current = lenis
    // The intro curtain covers the page: no scrolling under it (Intro restarts Lenis).
    if (document.documentElement.classList.contains('is-intro')) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = time => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    document.documentElement.classList.add('has-lenis')
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('has-lenis')
    }
  }, [reduced])

  const scrollTo = useCallback((target, options = {}) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    const lenis = lenisRef.current
    const offset = options.offset ?? NAV_OFFSET
    if (lenis) {
      lenis.scrollTo(el ?? target, { offset, duration: options.duration ?? 1.4, immediate: options.immediate })
      return
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' })
      return
    }
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'auto' })
  }, [])

  const lockScroll = useCallback(locked => {
    const lenis = lenisRef.current
    if (lenis) {
      if (locked) lenis.stop()
      else lenis.start()
    }
    document.documentElement.classList.toggle('is-scroll-locked', locked)
  }, [])

  const value = useMemo(
    () => ({ reduced, ambientPaused, setAmbientPaused, scrollTo, lockScroll, lenisRef }),
    [reduced, ambientPaused, scrollTo, lockScroll],
  )

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used inside ExperienceProvider')
  return ctx
}

// Anchor click handler: smooth scroll through Lenis and move focus to the section
// so keyboard and screen reader users land where sighted users land.
export function useAnchorNav() {
  const { scrollTo } = useExperience()
  return useCallback(
    (event, id) => {
      const el = document.getElementById(id)
      if (!el) return
      event?.preventDefault()
      scrollTo(id === 'home' ? 0 : el, { offset: id === 'home' ? 0 : NAV_OFFSET })
      el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    },
    [scrollTo],
  )
}
