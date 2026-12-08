import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from '../components/SplitText.jsx'
import { skills } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import { BrandIcon } from '../ui/Icon.jsx'
import './skills.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Skills() {
  const { reduced } = useExperience()
  const rootRef = useRef(null)

  useGSAP(
    () => {
      if (reduced) return
      gsap.utils.toArray('.skill-card', rootRef.current).forEach((card, i) => {
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: card, start: 'top 82%', once: true },
        })
        // Cards rise with alternating tilt, then their chips drop in one by one.
        tl.from(card, { y: 90, rotate: i % 2 ? 2 : -2, autoAlpha: 0, duration: 1.1 })
          .from(card.querySelectorAll('.skill-card__head > *'), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.15)
          .from(
            card.querySelectorAll('.chip'),
            { y: 18, scale: 0.8, autoAlpha: 0, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.035 },
            0.35,
          )
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return (
    <section id="skills" className="skills section" ref={rootRef} aria-labelledby="skills-title">
      <div className="wrap">
        <header className="skills__head">
          <h2 id="skills-title" className="skills__title display-condensed" aria-label="Skills">
            <SplitText
              text="Skills"
              tag="span"
              splitType="chars"
              mask
              delay={45}
              duration={1}
              from={{ yPercent: 110 }}
              to={{ yPercent: 0 }}
              ease="expo.out"
              textAlign="left"
              hoverEffect="wave"
            />
          </h2>
          <p className="skills__note">
            <span className="eyebrow eyebrow--red">What I work with</span>
            <span className="eyebrow">{String(skills.length).padStart(2, '0')} areas · from my CV and projects</span>
          </p>
        </header>

        <div className="skills__grid">
          {skills.map((group, i) => (
            <article className={`skill-card skill-card--${i} brackets`} key={group.id} aria-labelledby={`skill-${group.id}`}>
              <div className="skill-card__head">
                <p className="eyebrow">
                  {String(i + 1).padStart(2, '0')} · {group.label}
                </p>
                <h3 className="skill-card__title" id={`skill-${group.id}`}>
                  {group.title}
                </h3>
                <p className="skill-card__text">{group.text}</p>
              </div>
              <ul className="skill-card__chips" aria-label={`${group.title} list`}>
                {group.items.map(([name, slug]) => (
                  <li className="chip" key={name}>
                    {slug ? (
                      <BrandIcon slug={slug} size={16} className="chip__icon" />
                    ) : (
                      <span className="chip__dot" aria-hidden="true" />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
