import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // gold line draws down with scroll
      gsap.fromTo('.xp-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '.xp-list',
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: 0.5,
          },
        },
      )

      gsap.utils.toArray('.xp-item').forEach((item) => {
        gsap.fromTo(item.querySelector('.xp-card'),
          { y: 90, opacity: 0, rotateX: 8 },
          {
            y: 0, opacity: 1, rotateX: 0,
            duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 82%' },
          },
        )
        gsap.fromTo(item.querySelector('.xp-node'),
          { scale: 0 },
          {
            scale: 1, duration: 0.5, ease: 'back.out(2.5)',
            scrollTrigger: { trigger: item, start: 'top 82%' },
          },
        )
      })

      gsap.fromTo('.experience .section-head > *', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.experience .section-head', start: 'top 82%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="experience section" id="experience" ref={rootRef}>
      <div className="container">
        <div className="section-head">
          <p className="section-tag"><span className="tag-num">02</span> — Experience</p>
          <h2 className="section-title">
            Where I&apos;ve <em>engineered</em>
          </h2>
        </div>

        <div className="xp-list">
          <div className="xp-line"><div className="xp-line-fill" /></div>
          {experience.map((xp) => (
            <article className="xp-item" key={xp.company}>
              <div className="xp-node" />
              <div className="xp-card hoverable">
                <div className="xp-top">
                  <div>
                    <h3 className="xp-company">{xp.company}</h3>
                    <p className="xp-sub">{xp.sub}</p>
                  </div>
                  <div className="xp-when">
                    <span className="xp-period">{xp.period}</span>
                    <span className="xp-loc">{xp.location}</span>
                  </div>
                </div>
                <p className="xp-role">{xp.role}</p>
                <ul className="xp-points">
                  {xp.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
                <div className="xp-tags">
                  {xp.tags.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
