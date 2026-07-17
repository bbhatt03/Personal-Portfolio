import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.skill-group').forEach((group) => {
        gsap.fromTo(group,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 86%' },
          },
        )
        gsap.fromTo(group.querySelectorAll('.chip'),
          { y: 18, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.025, duration: 0.5, ease: 'power2.out',
            scrollTrigger: { trigger: group, start: 'top 84%' },
          },
        )
      })
      gsap.fromTo('.skills .section-head > *', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.skills .section-head', start: 'top 82%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="skills section" id="skills" ref={rootRef}>
      <div className="container">
        <div className="section-head">
          <p className="section-tag"><span className="tag-num">04</span> — Arsenal</p>
          <h2 className="section-title">
            Tools of the <em>craft</em>
          </h2>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-group hoverable" key={s.group}>
              <h3 className="skill-group-title">{s.group}</h3>
              <div className="skill-chips">
                {s.items.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
