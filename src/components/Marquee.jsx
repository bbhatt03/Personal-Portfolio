import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { marqueeItems } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    let xPos = 0
    let speed = 0.6
    let targetSpeed = 0.6
    let raf

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        targetSpeed = 0.6 + Math.min(Math.abs(self.getVelocity()) / 400, 6)
      },
    })

    const loop = () => {
      speed += (targetSpeed - speed) * 0.05
      targetSpeed += (0.6 - targetSpeed) * 0.02
      xPos -= speed
      const half = track.scrollWidth / 2
      if (-xPos >= half) xPos += half
      track.style.transform = `translate3d(${xPos}px,0,0)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      st.kill()
    }
  }, [])

  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
