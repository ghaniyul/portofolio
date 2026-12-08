import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from '../components/SplitText.jsx'
import { projectFilters, projects } from '../data/content.js'
import { useExperience } from '../lib/experience.jsx'
import { BrandIcon, Icon } from '../ui/Icon.jsx'
import { RollButton } from '../ui/RollButton.jsx'
import { ProjectMedia } from './ProjectMedia.jsx'
import ProjectModal from './ProjectModal.jsx'
import './projects.css'

gsap.registerPlugin(Flip, ScrollTrigger, useGSAP)

const categoryLabel = Object.fromEntries(projectFilters.map(f => [f.id, f.label]))
const countFor = id => (id === 'all' ? projects.length : projects.filter(p => p.categories.includes(id)).length)
const VISIBLE_STACK = 3

function LinkIcon({ kind }) {
  if (kind === 'code') return <BrandIcon slug="siGithub" size={18} />
  if (kind === 'design') return <BrandIcon slug="siFigma" size={18} />
  return <Icon name="external" size={18} />
}

export default function Projects() {
  const { reduced } = useExperience()
  const rootRef = useRef(null)
  const gridRef = useRef(null)
  const flipState = useRef(null)
  const prevHeight = useRef(0)
  const running = useRef(null) // { flip, height } of the filter animation in flight
  const entrance = useRef([]) // first-view ScrollTriggers for the cards
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)

  const visible = projects.filter(p => filter === 'all' || p.categories.includes(filter))

  // Cards rise in on first view, in small batches as they reach the viewport.
  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(rootRef)
      gsap.from(q('.pfilter'), {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: q('.pfilters')[0], start: 'top 88%', once: true },
      })
      entrance.current = ScrollTrigger.batch(q('.pcard'), {
        start: 'top 88%',
        once: true,
        onEnter: batch =>
          gsap.from(batch, { y: 90, rotate: 1.5, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }),
      })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  const choose = id => {
    if (id === filter) return
    if (!reduced) {
      const cards = gridRef.current.querySelectorAll('.pcard')
      // Finish a filter animation still in flight, so no card keeps half a move.
      running.current?.flip.progress(1)
      running.current?.height.progress(1)
      running.current = null
      // The first-view entrance must not fire mid-Flip (it would record a
      // half-moved card as its end state), so settle it now for every card.
      entrance.current.forEach(t => t.kill())
      entrance.current = []
      gsap.killTweensOf(cards)
      gsap.set(cards, { clearProps: 'transform,opacity,visibility' })
      flipState.current = Flip.getState(cards)
      prevHeight.current = gridRef.current.offsetHeight
    }
    setFilter(id)
  }

  // Filter change: cards that stay glide to their new slot (GSAP Flip),
  // cards that leave shrink away, new ones pop in.
  useLayoutEffect(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    const grid = gridRef.current
    // Flip lifts cards out of flow while they move. Hold the grid at its old
    // height and ease it to the new one, so Contact never slides up under the cards.
    const nextHeight = grid.offsetHeight
    const height = gsap.fromTo(
      grid,
      { height: prevHeight.current },
      { height: nextHeight, duration: 0.8, ease: 'expo.inOut', clearProps: 'height' },
    )
    const flip = Flip.from(state, {
      duration: 0.8,
      ease: 'expo.inOut',
      absolute: true,
      scale: true,
      onEnter: els =>
        gsap.fromTo(
          els,
          { autoAlpha: 0, scale: 0.86, y: 40 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'expo.out', stagger: 0.06 },
        ),
      onLeave: els => gsap.to(els, { autoAlpha: 0, scale: 0.86, duration: 0.45, ease: 'power2.in' }),
      onComplete: () => {
        running.current = null
        ScrollTrigger.refresh()
      },
    })
    running.current = { flip, height }
  }, [filter])

  // Leaving the page mid-animation: stop cleanly.
  useEffect(
    () => () => {
      running.current?.flip.kill()
      running.current?.height.kill()
    },
    [],
  )

  const openProject = projects.find(p => p.id === openId) ?? null

  return (
    <section id="projects" className="projects section" ref={rootRef} aria-labelledby="projects-title">
      <div className="wrap">
        <header className="projects__head">
          <p className="eyebrow eyebrow--red">Selected works</p>
          <h2 id="projects-title" className="projects__title display-condensed" aria-label="Built projects">
            <SplitText
              text="Built"
              tag="span"
              splitType="chars"
              mask
              delay={40}
              duration={1}
              from={{ yPercent: 110 }}
              to={{ yPercent: 0 }}
              ease="expo.out"
              textAlign="left"
            />{' '}
            <span className="projects__title-accent">
              <SplitText
                text="Projects"
                tag="span"
                splitType="chars"
                mask
                delay={40}
                duration={1}
                from={{ yPercent: 110 }}
                to={{ yPercent: 0 }}
                ease="expo.out"
                textAlign="left"
                hoverEffect="wave"
              />
            </span>
          </h2>
          <p className="projects__lede">
            Course work, competition entries and side projects from 2026. Open a card to read what I built and how.
          </p>
        </header>

        <div className="pfilters" role="group" aria-label="Filter projects by type">
          {projectFilters.map(f => (
            <button
              type="button"
              key={f.id}
              className={`pfilter${filter === f.id ? ' is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => choose(f.id)}
            >
              {f.label}
              <span className="pfilter__count" aria-hidden="true">
                {countFor(f.id)}
              </span>
              <span className="sr-only">
                , {countFor(f.id)} {countFor(f.id) === 1 ? 'project' : 'projects'}
              </span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        <div className="projects__grid" ref={gridRef}>
          {projects.map(project => {
            const shown = filter === 'all' || project.categories.includes(filter)
            const extra = project.stack.length - VISIBLE_STACK
            return (
              <article
                className="pcard"
                key={project.id}
                data-flip-id={project.id}
                hidden={!shown}
                aria-labelledby={`pcard-${project.id}`}
              >
                <div className="pcard__media">
                  <ProjectMedia project={project} />
                </div>
                <div className="pcard__body">
                  <div className="pcard__meta">
                    <ul className="pcard__cats" aria-label="Type">
                      {project.categories.map(c => (
                        <li className={`ptag ptag--${c}`} key={c}>
                          {categoryLabel[c]}
                        </li>
                      ))}
                    </ul>
                    <span className="pcard__year">{project.date}</span>
                  </div>
                  <h3 className="pcard__title" id={`pcard-${project.id}`}>
                    {project.name}
                  </h3>
                  <p className="pcard__tagline">{project.tagline}</p>
                  <p className="pcard__desc">{project.summary}</p>
                  <ul className="pcard__stack" aria-label="Built with">
                    {project.stack.slice(0, VISIBLE_STACK).map(s => (
                      <li key={s}>{s}</li>
                    ))}
                    {extra > 0 ? (
                      <li className="pcard__more" title={project.stack.slice(VISIBLE_STACK).join(', ')}>
                        +{extra}
                        <span className="sr-only"> more: {project.stack.slice(VISIBLE_STACK).join(', ')}</span>
                      </li>
                    ) : null}
                  </ul>
                  <div className="pcard__actions">
                    <RollButton
                      as="button"
                      type="button"
                      size="sm"
                      icon="arrowRight"
                      magnet={false}
                      aria-haspopup="dialog"
                      onClick={() => setOpenId(project.id)}
                    >
                      Read case study
                      <span className="sr-only">: {project.name}</span>
                    </RollButton>
                    {project.links.map(link => (
                      <a
                        key={link.href}
                        className="pcard__link"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.name} ${link.label} (opens in a new tab)`}
                        title={link.label}
                      >
                        <LinkIcon kind={link.kind} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {visible.length === 0 ? (
          <div className="projects__empty">
            <p>No projects of this type yet.</p>
            <button type="button" className="text-link" onClick={() => choose('all')}>
              Show all projects
            </button>
          </div>
        ) : null}
      </div>

      <ProjectModal project={openProject} categoryLabel={categoryLabel} onClosed={() => setOpenId(null)} />
    </section>
  )
}
