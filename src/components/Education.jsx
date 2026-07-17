import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { education } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Education() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.edu-card',
        { y: 80, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.edu-card', start: 'top 85%' },
        },
      )
      gsap.fromTo('.education .section-head > *', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.education .section-head', start: 'top 82%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="education section" id="education" ref={rootRef}>
      <div className="container">
        <div className="section-head">
          <p className="section-tag"><span className="tag-num">05</span> — Education</p>
          <h2 className="section-title">
            The <em>foundation</em>
          </h2>
        </div>
        <div className="edu-card hoverable">
          <div className="edu-main">
            <h3 className="edu-school">{education.school}</h3>
            <p className="edu-degree">{education.degree} <span className="edu-minor">— {education.minor}</span></p>
            <p className="edu-grad">{education.grad}</p>
            <div className="edu-honors">
              {education.honors.map((h) => (
                <span key={h} className="honor">✦ {h}</span>
              ))}
            </div>
          </div>
          <div className="edu-courses">
            <p className="edu-courses-label">Key coursework</p>
            <div className="skill-chips">
              {education.courses.map((c) => (
                <span key={c} className="chip chip-blue">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
