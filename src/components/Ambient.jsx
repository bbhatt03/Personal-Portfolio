import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Floating ambient orbs + film grain that live behind everything */
export default function Ambient() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.orb-gold', {
        yPercent: 60, xPercent: 25, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'max', scrub: 1.2 },
      })
      gsap.to('.orb-blue', {
        yPercent: -50, xPercent: -20, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'max', scrub: 1.6 },
      })
      gsap.to('.orb-gold-2', {
        yPercent: -80, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'max', scrub: 2 },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="ambient" ref={rootRef} aria-hidden="true">
      <div className="orb orb-gold" />
      <div className="orb orb-blue" />
      <div className="orb orb-gold-2" />
      <div className="grain" />
    </div>
  )
}
