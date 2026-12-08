import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useExperience } from '../lib/experience.jsx'
import { Icon } from '../ui/Icon.jsx'
import { RollButton } from '../ui/RollButton.jsx'
import { Shot } from '../ui/Shot.jsx'

// Case study viewer. A native <dialog> gives the focus trap, Esc and focus
// return; GSAP only handles the wipe in and out.
export default function ProjectModal({ project, categoryLabel, onClosed }) {
  const { reduced, lockScroll } = useExperience()
  const dialogRef = useRef(null)
  const closing = useRef(false)
  // Keep the last project on screen while the dialog animates out.
  const [shown, setShown] = useState(project)
  if (project && project !== shown) setShown(project)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!project || !dialog || dialog.open) return
    closing.current = false
    dialog.showModal()
    dialog.scrollTop = 0
    lockScroll(true)
    if (reduced) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(dialog, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' })
    tl.fromTo(
      dialog.querySelectorAll('.pmodal__in'),
      { y: 50, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06 },
      0.4,
    )
  }, [project, reduced, lockScroll])

  const close = () => {
    const dialog = dialogRef.current
    if (!dialog?.open || closing.current) return
    closing.current = true
    if (reduced) {
      dialog.close()
      return
    }
    gsap.to(dialog, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.55,
      ease: 'expo.in',
      onComplete: () => dialog.close(),
    })
  }

  useEffect(() => {
    const dialog = dialogRef.current
    const onCancel = e => {
      e.preventDefault()
      close()
    }
    const onClose = () => {
      gsap.set(dialog, { clearProps: 'clipPath' })
      lockScroll(false)
      onClosed()
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', onClose)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', onClose)
    }
  })

  const p = shown
  return (
    <dialog
      className="pmodal"
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="pmodal-title"
      onClick={e => e.target === e.currentTarget && close()}
    >
      {p ? (
        <div className="pmodal__panel">
          <header className="pmodal__head pmodal__in">
            <div>
              <p className="eyebrow eyebrow--red">
                Case study · {p.categories.map(c => categoryLabel[c]).join(' / ')} · {p.date}
              </p>
              <h2 className="pmodal__title display-condensed" id="pmodal-title">
                {p.name}
              </h2>
              <p className="pmodal__tagline">{p.tagline}</p>
            </div>
            <button type="button" className="pmodal__close" onClick={close} autoFocus>
              <Icon name="close" size={20} />
              <span className="sr-only">Close case study</span>
            </button>
          </header>

          <div className={`pmodal__gallery pmodal__gallery--${p.media.type} pmodal__in`}>
            {p.media.type === 'cover' ? (
              <div className="pm pm--cover pmodal__cover" aria-hidden="true">
                <span className="pm-cover__name">{p.name}</span>
                <span className="pm-cover__lines">
                  {p.media.lines.map(line => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </div>
            ) : (
              p.media.shots.map(shot => (
                <figure className="pmodal__shot" key={shot.src}>
                  <Shot {...shot} />
                  {shot.caption ? <figcaption className="eyebrow">{shot.caption}</figcaption> : null}
                </figure>
              ))
            )}
          </div>

          <div className="pmodal__grid">
            <div className="pmodal__main">
              <section className="pmodal__in" aria-labelledby="pmodal-overview">
                <h3 className="eyebrow" id="pmodal-overview">
                  Overview
                </h3>
                <p className="pmodal__text">{p.overview}</p>
              </section>
              <section className="pmodal__in" aria-labelledby="pmodal-did">
                <h3 className="eyebrow" id="pmodal-did">
                  What I did
                </h3>
                <ol className="pmodal__list">
                  {p.contributions.map(c => (
                    <li key={c.slice(0, 30)}>{c}</li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="pmodal__side pmodal__in">
              <dl className="pmodal__facts">
                <div>
                  <dt className="eyebrow">Team</dt>
                  <dd>{p.team}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Date</dt>
                  <dd>{p.date}</dd>
                </div>
              </dl>
              <h3 className="eyebrow">Built with</h3>
              <ul className="pmodal__stack">
                {p.stack.map(s => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="pmodal__links">
                {p.links.length ? (
                  p.links.map(link => (
                    <RollButton
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      size="sm"
                      icon="external"
                      magnet={false}
                    >
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </RollButton>
                  ))
                ) : (
                  <p className="pmodal__nolink">No public link for this project.</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
