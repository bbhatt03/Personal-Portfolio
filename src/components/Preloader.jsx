import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }) {
  const rootRef = useRef(null)
  const countRef = useRef(null)
  const barRef = useRef(null)
  const nameRef = useRef(null)

  useEffect(() => {
    const counter = { v: 0 }
    const tl = gsap.timeline()

    tl.to(nameRef.current.querySelectorAll('.pl-char'), {
      y: 0,
      opacity: 1,
      stagger: 0.035,
      duration: 0.8,
      ease: 'power4.out',
    })
      .to(counter, {
        v: 100,
        duration: 2.0,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
          if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`
        },
      }, '-=0.4')
      .to(rootRef.current.querySelectorAll('.pl-fade'), {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: 'power3.in',
      })
      .to(rootRef.current, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: onDone,
      })

    return () => tl.kill()
  }, [onDone])

  const name = 'BHRUGU BHATT'

  return (
    <div className="preloader" ref={rootRef}>
      <div className="preloader-inner">
        <h1 className="preloader-name pl-fade" ref={nameRef} aria-label={name}>
          {name.split('').map((c, i) => (
            <span key={i} className="pl-char" aria-hidden="true">
              {c === ' ' ? ' ' : c}
            </span>
          ))}
        </h1>
        <div className="preloader-bottom pl-fade">
          <div className="preloader-bar-track">
            <div className="preloader-bar" ref={barRef} />
          </div>
          <span className="preloader-count" ref={countRef}>000</span>
        </div>
      </div>
    </div>
  )
}
