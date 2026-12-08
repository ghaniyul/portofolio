import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from '../components/SplitText.jsx'
import { services } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import './services.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Services() {
  const { reduced } = useExperience()
  const rootRef = useRef(null)

  useGSAP(
    () => {
      if (reduced) return
      gsap.utils.toArray('.service', rootRef.current).forEach(row => {
        gsap
          .timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: { trigger: row, start: 'top 88%', once: true },
          })
          // The rule draws first, then the row's content rises out from under it.
          .from(row.querySelector('.service__rule'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' })
          .from(row.querySelectorAll('.service__reveal'), { yPercent: 60, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.3)
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  return (
    <section id="services" className="services section" ref={rootRef} aria-labelledby="services-title">
      <div className="wrap">
        <header className="services__head">
          <p className="eyebrow eyebrow--red">Services</p>
          <h2 id="services-title" className="services__title display-wide" aria-label="What I can do">
            <SplitText
              text="What I can do"
              tag="span"
              splitType="words"
              mask
              delay={90}
              duration={1.1}
              from={{ yPercent: 110 }}
              to={{ yPercent: 0 }}
              ease="expo.out"
              textAlign="left"
            />
          </h2>
          <p className="services__lede">
            Six kinds of work I have already done, each with the projects or roles where I did it.
          </p>
        </header>

        <ol className="services__list">
          {services.map((item, i) => (
            <li className="service" key={item.title}>
              <span className="service__rule" aria-hidden="true" />
              <span className="service__fill" aria-hidden="true" />
              <span className="service__num service__reveal">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service__title service__reveal">{item.title}</h3>
              <div className="service__body service__reveal">
                <p>{item.text}</p>
                <p className="service__proof">
                  <span className="sr-only">Proof: </span>
                  {item.proof.map(p => (
                    <span key={p}>{p}</span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
