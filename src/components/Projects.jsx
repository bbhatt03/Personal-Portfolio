import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data'

gsap.registerPlugin(ScrollTrigger)

function TiltCard({ project }) {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    const glow = glowRef.current
    if (window.matchMedia('(pointer: coarse)').matches) return

    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      ry((px - 0.5) * 10)
      rx((0.5 - py) * 10)
      glow.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(212,175,55,0.14), transparent 55%)`
    }
    const onLeave = () => {
      rx(0); ry(0)
      glow.style.background = 'transparent'
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <article className="project-card hoverable" ref={cardRef}>
      <div className="project-glow" ref={glowRef} />
      <div className="project-sheen" />
      <div className="project-head">
        <span className="project-index">{project.index}</span>
        <span className="project-period">{project.period}</span>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-desc">{project.description}</p>
      <p className="project-highlight">{project.highlight}</p>
      <div className="project-tags">
        {project.tags.map((t) => (
          <span key={t} className="chip chip-blue">{t}</span>
        ))}
      </div>
    </article>
  )
}

export default function Projects() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.fromTo(card,
          { y: 120, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: i * 0.08,
            scrollTrigger: { trigger: card, start: 'top 85%' },
          },
        )
      })
      gsap.fromTo('.projects .section-head > *', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.projects .section-head', start: 'top 82%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="projects section" id="projects" ref={rootRef}>
      <div className="container">
        <div className="section-head">
          <p className="section-tag"><span className="tag-num">03</span> — Projects</p>
          <h2 className="section-title">
            Selected <em>work</em>
          </h2>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <TiltCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
