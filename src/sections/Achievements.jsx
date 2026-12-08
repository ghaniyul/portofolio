import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from '../components/SplitText.jsx'
import TiltedCard from '../components/TiltedCard.jsx'
import { achievements } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import './achievements.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const pad = n => String(n).padStart(2, '0')

export default function Achievements() {
  const { scrollTo, lockScroll } = useExperience()
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const triggerRef = useRef(null)
  const activeRef = useRef(0)
  const prevRef = useRef(0)
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)
  const [viewing, setViewing] = useState(null)
  const dialogRef = useRef(null)
  const count = achievements.length

  // Desktop with motion allowed: pin the stage and let scroll progress pick the entry.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 960px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
        setPinned(true)
        const st = ScrollTrigger.create({
          trigger: stageRef.current,
          start: 'center center',
          end: () => `+=${(count - 1) * window.innerHeight * 0.75}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const next = Math.min(count - 1, Math.round(self.progress * (count - 1)))
            if (next !== activeRef.current) {
              activeRef.current = next
              setActive(next)
            }
          },
        })
        triggerRef.current = st
        return () => {
          triggerRef.current = null
          setPinned(false)
          activeRef.current = 0
          setActive(0)
        }
      })
      return () => mm.revert()
    },
    { scope: rootRef },
  )

  // Entry change while pinned: the new award comes in from the scroll direction.
  useGSAP(
    () => {
      if (!pinned) return
      const dir = active >= prevRef.current ? 1 : -1
      prevRef.current = active
      const entry = stageRef.current.querySelector(`[data-index="${active}"]`)
      if (!entry) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(
        entry.querySelector('.ach__media'),
        { autoAlpha: 0, yPercent: 18 * dir, rotate: 4 * dir },
        { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1 },
      )
      tl.fromTo(
        entry.querySelectorAll('.ach__line'),
        { autoAlpha: 0, y: 40 * dir },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06 },
        0.05,
      )
      tl.fromTo(stageRef.current.querySelector('.ach__count-now'), { yPercent: 100 * dir }, { yPercent: 0, duration: 0.7 }, 0)
    },
    { scope: stageRef, dependencies: [active, pinned] },
  )

  const jump = index => {
    const st = triggerRef.current
    if (!st) return
    const target = st.start + ((st.end - st.start) * index) / (count - 1) + (index === 0 ? 0 : 2)
    scrollTo(target, { offset: 0, duration: 1.1 })
  }

  // Certificate viewer: native dialog gives Esc and focus handling for free.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    if (viewing) {
      dialog.showModal()
      lockScroll(true)
      gsap.fromTo(dialog.querySelector('img'), { scale: 0.92, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.out' })
    }
    const onClose = () => {
      lockScroll(false)
      setViewing(null)
    }
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [viewing, lockScroll])

  return (
    <section
      id="achievements"
      className={`ach section${pinned ? ' is-pinned' : ''}`}
      ref={rootRef}
      aria-labelledby="ach-title"
    >
      <div className="wrap">
        <header className="ach__head">
          <h2 id="ach-title" className="ach__title-main display-condensed" aria-label="Achievements">
            <SplitText
              text="Achievements"
              tag="span"
              splitType="chars"
              mask
              delay={35}
              duration={1}
              from={{ yPercent: 110 }}
              to={{ yPercent: 0 }}
              ease="expo.out"
              textAlign="left"
              hoverEffect="wave"
            />
          </h2>
          <p className="ach__note eyebrow">
            Competitions · Hackathons · Awards
            <span>{pad(count)} entries</span>
          </p>
        </header>

        <div className="ach__stage" ref={stageRef}>
          <div className="ach__entries">
            {achievements.map((item, i) => (
              <article
                key={item.id}
                data-index={i}
                className={`ach__entry${!pinned || i === active ? ' is-active' : ''}`}
                aria-labelledby={`ach-${item.id}`}
                aria-hidden={pinned && i !== active ? true : undefined}
              >
                <div className="ach__media">
                  {item.certificate ? (
                    <div className="ach__frame brackets">
                      <TiltedCard
                        imageSrc={item.certificate.src}
                        altText={item.certificate.alt}
                        captionText={`View the ${item.title} certificate`}
                        showTooltip={false}
                        containerWidth="100%"
                        containerHeight="100%"
                        imageWidth="100%"
                        imageHeight="100%"
                        rotateAmplitude={9}
                        scaleOnHover={1.03}
                        radius={4}
                        glare={0.3}
                        shadow={0.35}
                        parallax={0.4}
                        gyroscope={false}
                        intro={false}
                        flipOnClick={false}
                        onClick={() => setViewing(item)}
                      />
                    </div>
                  ) : (
                    <div className="ach__frame ach__frame--empty brackets" aria-hidden="true" />
                  )}
                  <span className="ach__badge">{item.scope}</span>
                </div>

                <div className="ach__info">
                  <p className="eyebrow eyebrow--red ach__line">
                    {item.kind} · {item.scope}
                  </p>
                  <h3 className="ach__rank display-condensed ach__line" id={`ach-${item.id}`}>
                    {item.rank}
                    <span className="sr-only">, {item.title}</span>
                  </h3>
                  <p className="ach__name ach__line" aria-hidden="true">
                    {item.title}
                  </p>
                  <p className="ach__desc ach__line">{item.description}</p>
                  <dl className="ach__meta ach__line">
                    {item.meta.map(m => (
                      <div key={m.label}>
                        <dt className="eyebrow">{m.label}</dt>
                        <dd>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="ach__foot ach__line">
                    <ul className="ach__tags" aria-label="Tags">
                      {item.tags.map(tag => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {item.team ? <p className="ach__team">{item.team}</p> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {pinned ? (
            <nav className="ach__nav" aria-label="Achievements">
              <p className="ach__count" aria-live="polite">
                <span className="ach__count-mask">
                  <span className="ach__count-now">{pad(active + 1)}</span>
                </span>
                <span className="ach__count-total">/ {pad(count)}</span>
              </p>
              <span className="ach__bar" aria-hidden="true">
                <span style={{ transform: `scaleY(${(active + 1) / count})` }} />
              </span>
              <ol className="ach__dots">
                {achievements.map((item, i) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`ach__dot${i === active ? ' is-active' : ''}`}
                      aria-current={i === active ? 'true' : undefined}
                      onClick={() => jump(i)}
                    >
                      <span className="ach__dot-num">{pad(i + 1)}</span>
                      <span className="ach__dot-label">{item.rank}</span>
                      <span className="sr-only">, {item.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
        </div>
      </div>

      <dialog
        className="cert-dialog"
        ref={dialogRef}
        aria-label={viewing ? `${viewing.title} certificate` : 'Certificate'}
        onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {viewing ? (
          <>
            <img
              src={viewing.certificate.src}
              width={viewing.certificate.width}
              height={viewing.certificate.height}
              alt={viewing.certificate.alt}
            />
            <form method="dialog">
              <button className="cert-dialog__close" type="submit" autoFocus>
                <Icon name="close" size={20} />
                <span className="sr-only">Close certificate</span>
              </button>
            </form>
          </>
        ) : null}
      </dialog>
    </section>
  )
}
