import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, stats } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // word-by-word illumination scrub
      gsap.fromTo('.about-statement .word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-statement',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        },
      )

      // stat counters
      gsap.utils.toArray('.stat').forEach((el) => {
        const numEl = el.querySelector('.stat-value')
        const target = Number(numEl.dataset.value)
        const counter = { v: 0 }
        gsap.fromTo(el, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
        gsap.to(counter, {
          v: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => { numEl.textContent = Math.round(counter.v) },
        })
      })

      gsap.fromTo('.about .section-tag', { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 80%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const words = profile.statement.split(' ')

  return (
    <section className="about section" id="about" ref={rootRef}>
      <div className="container">
        <p className="section-tag"><span className="tag-num">01</span> — About</p>
        <h2 className="about-statement">
          {words.map((w, i) => (
            <span key={i} className="word">{w}</span>
          ))}
        </h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat-num">
                <span className="stat-value" data-value={s.value}>0</span>
                <span className="stat-suffix">{s.suffix}</span>
              </div>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
