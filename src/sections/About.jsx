import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import TextType from '../components/TextType.jsx'
import Stack from '../components/Stack.jsx'
import Waves from '../components/Waves.jsx'
import { about, education, person } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import './about.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function About() {
  const { ambientPaused, reduced } = useExperience()
  const rootRef = useRef(null)

  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(rootRef)
      const enter = (targets, vars, trigger) =>
        gsap.from(targets, {
          ...vars,
          ease: 'expo.out',
          duration: 1.1,
          scrollTrigger: { trigger: trigger ?? targets, start: 'top 85%', once: true },
        })

      enter(q('.about__profile'), { y: 40, autoAlpha: 0 })
      enter(q('.about__stat'), { y: 24, autoAlpha: 0, stagger: 0.08 }, q('.about__stats'))
      enter(q('.about__bio p'), { y: 30, autoAlpha: 0, stagger: 0.12 }, q('.about__bio'))
      enter(q('.about__now-item'), { y: 24, autoAlpha: 0, stagger: 0.1 }, q('.about__now'))
      // The timeline line draws down, then each school slides in beside it.
      gsap
        .timeline({ scrollTrigger: { trigger: q('.edu')[0], start: 'top 80%', once: true } })
        .from(q('.edu__line'), { scaleY: 0, duration: 1.2, ease: 'expo.inOut' })
        .from(q('.edu__item'), { x: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.15 }, 0.25)
        .from(q('.edu__dot'), { scale: 0, duration: 0.6, ease: 'back.out(3)', stagger: 0.15 }, 0.4)
      enter(q('.about__traits'), { y: 60, rotate: 6, autoAlpha: 0 })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return (
    <section id="about" className="about section" ref={rootRef} aria-labelledby="about-title">
      <div className="about__waves" aria-hidden="true">
        <Waves
          lineColor="#d6d5ce"
          accentColor="#d4121e"
          lightMode
          spacing={14}
          amplitude={26}
          speed={0.5}
          lineWidth={1}
          rotation={-8}
          mouseRadius={160}
          mouseStrength={0.8}
          clickRipple={false}
          fade={0.35}
          paused={ambientPaused}
        />
      </div>

      <div className="wrap about__grid">
        <div className="about__main">
          <h2 className="eyebrow" id="about-title">
            About me
          </h2>
          {ambientPaused ? (
            <p className="about__headline">{about.headlines.slice(0, 2).join(' ')}</p>
          ) : (
            <TextType
              as="p"
              className="about__headline"
              text={about.headlines}
              typingSpeed={55}
              deletingSpeed={28}
              pauseDuration={2200}
              cursorStyle="bar"
              loop
              startOnVisible
            />
          )}

          <div className="about__profile">
            <img
              className="about__avatar"
              src="/img/portrait/avatar.webp"
              width="320"
              height="320"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="about__name">{person.name}</p>
              <dl className="about__stats">
                {about.stats.map(stat => (
                  <div className="about__stat" key={stat.label}>
                    <dt className="eyebrow">{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="about__bio">
            {about.bio.map(p => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p>
              Want the full picture?{' '}
              <a className="text-link" href={person.resume} download>
                Download my CV
              </a>
              <span className="sr-only"> (PDF)</span>.
            </p>
          </div>

          <div className="about__now">
            <p className="eyebrow">Currently</p>
            <ul className="about__now-list">
              {about.currently.map(item => (
                <li className="about__now-item" key={item.title}>
                  <span className="about__now-icon" aria-hidden="true">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="about__side" aria-labelledby="edu-title">
          <div className="edu">
            <h3 className="eyebrow" id="edu-title">
              Education
            </h3>
            <div className="edu__track">
            <span className="edu__line" aria-hidden="true" />
            <ol className="edu__list">
              {education.map(item => (
                <li className={`edu__item${item.current ? ' is-current' : ''}`} key={item.school}>
                  <span className="edu__dot" aria-hidden="true" />
                  <p className="edu__period">{item.period}</p>
                  <p className="edu__school">{item.school}</p>
                  <p className="edu__degree">{item.degree}</p>
                  <p className="edu__place">
                    <Icon name="pin" size={13} />
                    {item.place}
                  </p>
                </li>
              ))}
            </ol>
            </div>
          </div>

          <div className="about__traits">
            <p className="eyebrow about__traits-label">Traits · drag or press Enter</p>
            <div className="about__stack">
              <Stack
                layout="pile"
                spread={0.6}
                depth={0.4}
                radius={14}
                visible={5}
                shadow
                tilt={24}
                sendToBackOnClick
                ariaLabel="Traits, a stack of cards. Press Enter for the next one."
                cards={about.traits.map((trait, i) => (
                  <div className="trait-card" key={trait}>
                    <span className="eyebrow">Trait {String(i + 1).padStart(2, '0')}</span>
                    <span className="trait-card__word">{trait}</span>
                  </div>
                ))}
              />
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
