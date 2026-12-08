import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ScrollVelocity from '../components/ScrollVelocity.jsx'
import { createTrailReveal } from './heroReveal.js'
import { person } from '../data/content.js'
import { useAnchorNav, useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import './hero.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const BRUSH = 90 // brush radius in px; the burnt hole reaches about 55px from the cursor
const factIcons = ['pin', 'cap', 'code']

export default function Hero({ introDone }) {
  const go = useAnchorNav()
  const { ambientPaused, reduced } = useExperience()
  const rootRef = useRef(null)
  const portraitRef = useRef(null)
  const innerRef = useRef(null)
  const canvasRef = useRef(null)
  const realRef = useRef(null)
  const snakeRef = useRef(null)
  const reveal = useRef(null)
  const lastPoint = useRef(null)
  // `swapped` drives the button label (the state we are heading to);
  // swappedRef and the is-swapped class say which portrait is on screen now.
  const [swapped, setSwapped] = useState(!reduced)
  const swappedRef = useRef(!reduced)

  // First paint shows the snake (unless motion is reduced); the opening sweep
  // then turns it into the photo.
  useLayoutEffect(() => {
    innerRef.current.classList.toggle('is-swapped', swappedRef.current)
  }, [])

  // The trail always paints the other portrait: the snake over the photo,
  // or, once swapped, the real photo back through the snake.
  useEffect(() => {
    const inner = innerRef.current
    const engine = createTrailReveal({
      host: inner,
      canvas: canvasRef.current,
      getBase: () => (swappedRef.current ? snakeRef.current : realRef.current),
      getOther: () => (swappedRef.current ? realRef.current : snakeRef.current),
      onPainting: on => inner.classList.toggle('is-painting', on),
      reduced,
      radius: BRUSH,
    })
    reveal.current = engine
    return () => engine.destroy()
  }, [reduced])

  // Pointer position in the portrait's own (unscaled) coordinates: the scroll
  // hand-off scales the portrait, and the canvas is drawn before that transform.
  const localPoint = e => {
    const inner = innerRef.current
    const box = inner.getBoundingClientRect()
    const scale = box.width / inner.offsetWidth || 1
    return { x: (e.clientX - box.left) / scale, y: (e.clientY - box.top) / scale }
  }

  const onPointerEnter = e => {
    if (e.pointerType !== 'mouse') return
    const pt = localPoint(e)
    lastPoint.current = pt
    reveal.current?.start(pt.x, pt.y)
  }
  const onPointerMove = e => {
    const pt = localPoint(e)
    lastPoint.current = pt
    if (e.pointerType === 'mouse' || touchActive.current) reveal.current?.move(pt.x, pt.y)
  }
  const onPointerLeave = e => {
    if (e.pointerType === 'mouse') reveal.current?.end()
  }

  // Touch has no hover: a press paints where the finger is, a drag keeps painting,
  // and lifting lets the trail fade.
  const touchActive = useRef(false)
  const onPointerDown = e => {
    if (e.pointerType === 'mouse') return
    const pt = localPoint(e)
    lastPoint.current = pt
    touchActive.current = true
    reveal.current?.start(pt.x, pt.y)
  }
  const onPointerUp = e => {
    if (e.pointerType === 'mouse') return
    touchActive.current = false
    reveal.current?.end()
  }

  // Full swap: the shown portrait burns away in patches with glowing rims and the
  // other one appears through the holes (heroReveal.js). The <img> pair flips
  // only when the canvas is done.
  const runSweep = next => {
    const engine = reveal.current
    if (!engine || engine.busy) return
    setSwapped(next)
    engine.setEnabled(false)
    engine.sweep({
      from: next ? realRef.current : snakeRef.current,
      to: next ? snakeRef.current : realRef.current,
      onDone: () => {
        innerRef.current.classList.toggle('is-swapped', next)
        swappedRef.current = next
        engine.setEnabled(true)
      },
    })
  }
  const toggleSwap = () => runSweep(!swappedRef.current)

  // Entrance after the intro curtain, then a scrubbed hand-off to About.
  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef)
      if (!introDone) return
      rootRef.current.classList.add('is-ready')
      if (reduced) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(q('.hero__marquee'), { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 1.4 }, 0)
      tl.fromTo(q('.hero__portrait'), { autoAlpha: 0, yPercent: 12 }, { autoAlpha: 1, yPercent: 0, duration: 1.5 }, 0.05)
      tl.fromTo(q('.hero__title-line > span'), { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0.25)
      tl.fromTo(q('.hero__fact'), { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.07 }, 0.55)
      tl.fromTo(q('.hero__corner'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.75)
      // Opening transformation: the snake portrait turns into the photo.
      tl.call(() => swappedRef.current && runSweep(false), null, 1.15)

      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 } })
          .to(q('.hero__portrait-inner'), { yPercent: 14, scale: 0.94, ease: 'none' }, 0)
          .to(q('.hero__marquee-inner'), { yPercent: -60, ease: 'none' }, 0)
          .to(q('.hero__intro'), { y: -80, autoAlpha: 0, ease: 'none' }, 0)
      })
      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [introDone, reduced] },
  )

  return (
    <section id="home" className="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__marquee hero__reveal">
        <div className="hero__marquee-inner">
          <ScrollVelocity
            texts={[person.name.toUpperCase()]}
            velocity={42}
            numCopies={4}
            outlineAll
            ariaHidden
            paused={ambientPaused}
            damping={50}
            stiffness={400}
            gap={60}
            skewWithVelocity={4}
            parallaxClassName="hero__parallax"
            scrollerClassName="hero__scroller"
          />
        </div>
      </div>

      <div
        className="hero__portrait hero__reveal"
        ref={portraitRef}
        onPointerMove={onPointerMove}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="hero__portrait-inner" ref={innerRef}>
          <img
            ref={realRef}
            className="hero__img"
            src="/img/portrait/real.webp"
            width="1086"
            height="1448"
            alt="Ghaniyul Amri Caulava in a black suit, arms crossed"
            fetchPriority="high"
            decoding="async"
            data-hero-portrait
            draggable="false"
          />
          <img
            ref={snakeRef}
            className="hero__img hero__img--alt"
            src="/img/portrait/snake.webp"
            width="1086"
            height="1448"
            alt=""
            fetchPriority="high"
            decoding="async"
            draggable="false"
          />
          <canvas className="hero__trail" ref={canvasRef} aria-hidden="true" />
        </div>
      </div>

      <div className="hero__intro wrap">
        <h1 className="hero__title display-wide" id="hero-title">
          {person.name.split(' ').map((word, i, words) => (
            <span className="hero__title-line" key={word}>
              {/* trailing space keeps "Ghaniyul Amri Caulava" as three words for screen readers */}
              <span className="hero__reveal">{i < words.length - 1 ? `${word} ` : word}</span>
            </span>
          ))}
        </h1>
        <ul className="hero__facts">
          {person.heroFacts.map((fact, i) => (
            <li className="hero__fact hero__reveal" key={fact}>
              <Icon name={factIcons[i]} size={15} />
              {fact}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="hero__switch hero__corner hero__reveal"
        aria-pressed={swapped}
        onClick={toggleSwap}
      >
        <span className="hero__switch-icon" aria-hidden="true">
          <Icon name="swap" size={18} />
        </span>
        <span className="hero__switch-text">
          <span className="hero__switch-title">{swapped ? 'Show the photo' : 'Show the snake'}</span>
          <span className="hero__switch-sub">Switch portrait</span>
        </span>
      </button>

      <a className="hero__scroll hero__corner hero__reveal" href="#about" onClick={e => go(e, 'about')}>
        <span className="hero__scroll-line" aria-hidden="true" />
        Scroll down
      </a>
    </section>
  )
}
