import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from '../components/SplitText.jsx'
import { person } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import { RollButton } from '../ui/RollButton.jsx'
import './contact.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const channels = [
  { id: 'email', label: 'Email', value: person.email, href: `mailto:${person.email}`, icon: 'mail', external: false },
  { id: 'github', label: 'GitHub', value: person.github.label, href: person.github.href, icon: 'github', external: true },
  { id: 'linkedin', label: 'LinkedIn', value: person.linkedin.label, href: person.linkedin.href, icon: 'linkedin', external: true },
]

export default function Contact() {
  const { reduced } = useExperience()
  const rootRef = useRef(null)
  const [copied, setCopied] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(rootRef)
      gsap.from(q('.contact__reveal'), {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: q('.contact__intro')[0], start: 'top 85%', once: true },
      })
      gsap.from(q('.channel'), {
        y: 60,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: q('.contact__channels')[0], start: 'top 88%', once: true },
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied('done')
    } catch {
      setCopied('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied('idle'), 2400)
  }

  return (
    <section id="contact" className="contact section" ref={rootRef} aria-labelledby="contact-title">
      <div className="wrap">
        <p className="eyebrow eyebrow--red">Get in touch</p>
        <h2 id="contact-title" className="contact__title display-wide" aria-label="Let's work together">
          <SplitText
            text="Let's work together"
            tag="span"
            splitType="chars"
            mask
            delay={28}
            duration={1.1}
            from={{ yPercent: 110 }}
            to={{ yPercent: 0 }}
            ease="expo.out"
            textAlign="left"
            hoverEffect="wave"
          />
        </h2>

        <div className="contact__intro">
          <div>
            <p className="contact__sub contact__reveal">Have a project, a role or a competition team in mind?</p>
            <p className="contact__text contact__reveal">
              Send me a short note about what you are building and where I would fit in. Email is the fastest way
              to reach me; GitHub and LinkedIn show the rest of my work.
            </p>
          </div>
          <div className="contact__actions contact__reveal">
            <RollButton href={`mailto:${person.email}`} size="lg" icon="mail">
              Send me an email
            </RollButton>
            <RollButton href={person.resume} download variant="ghost" size="lg" icon="download">
              Download CV
              <span className="sr-only"> (PDF)</span>
            </RollButton>
          </div>
        </div>

        <ul className="contact__channels">
          {channels.map((c, i) => (
            <li className="channel" key={c.id}>
              <a
                className="channel__link"
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                <span className="channel__fill" aria-hidden="true" />
                <span className="channel__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="channel__icon" aria-hidden="true">
                  <Icon name={c.icon} size={22} />
                </span>
                <span className="channel__label">{c.label}</span>
                <span className="channel__value">{c.value}</span>
                <span className="channel__arrow" aria-hidden="true">
                  <Icon name="arrowRight" size={22} />
                </span>
                {c.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
              {c.id === 'email' ? (
                <button type="button" className="channel__copy" onClick={copyEmail}>
                  {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Copy failed, select it instead' : 'Copy address'}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="sr-only" aria-live="polite">
          {copied === 'done' ? 'Email address copied' : copied === 'failed' ? 'Could not copy the email address' : ''}
        </p>
      </div>
    </section>
  )
}
