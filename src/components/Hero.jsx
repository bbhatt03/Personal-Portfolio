import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data'

gsap.registerPlugin(ScrollTrigger)

/* ---- Gold particle constellation canvas ---- */
function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w, h, dpr, raf
    let particles = []
    const mouse = { x: -9999, y: -9999 }

    const GOLD = [212, 175, 55]
    const BLUE = [79, 124, 255]

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      init()
    }

    const init = () => {
      const count = Math.min(Math.floor((w * h) / 11000), 160)
      particles = Array.from({ length: count }, () => {
        const isBlue = Math.random() < 0.18
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.6 + 0.4,
          c: isBlue ? BLUE : GOLD,
          tw: Math.random() * Math.PI * 2,
          tws: 0.008 + Math.random() * 0.02,
        }
      })
    }

    const step = () => {
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.tw += p.tws

        // gentle mouse attraction-repulsion field
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.hypot(dx, dy)
        if (dist < 160 && dist > 0.01) {
          const force = (160 - dist) / 160
          p.x -= (dx / dist) * force * 1.6
          p.y -= (dy / dist) * force * 1.6
        }

        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20

        const alpha = 0.35 + Math.sin(p.tw) * 0.3
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${alpha})`
        ctx.fill()
      }

      // constellation lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < 110 * 110) {
            const o = (1 - Math.sqrt(d2) / 110) * 0.14
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(212,175,55,${o})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(step)
    }

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    resize()
    step()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouse)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [canvasRef])
}

export default function Hero({ ready }) {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const roleRef = useRef(null)

  useParticles(canvasRef)

  // entrance animation once preloader is done
  useEffect(() => {
    if (!ready) return
    const q = gsap.utils.selector(heroRef)
    const tl = gsap.timeline({ delay: 0.15 })

    tl.fromTo(q('.hero-name .char'),
      { yPercent: 110, rotateX: -40 },
      { yPercent: 0, rotateX: 0, stagger: 0.04, duration: 1.2, ease: 'power4.out' },
    )
      .fromTo(q('.hero-eyebrow, .hero-sub, .hero-meta, .scroll-hint'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out' },
        '-=0.7',
      )
      .fromTo(q('.hero-rule'),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'power3.inOut' },
        '-=0.9',
      )
    return () => tl.kill()
  }, [ready])

  // rotating role ticker
  useEffect(() => {
    if (!ready) return
    let i = 0
    const el = roleRef.current
    const interval = setInterval(() => {
      i = (i + 1) % profile.roles.length
      gsap.to(el, {
        y: -14, opacity: 0, duration: 0.35, ease: 'power2.in',
        onComplete: () => {
          el.textContent = profile.roles[i]
          gsap.fromTo(el, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
        },
      })
    }, 2600)
    return () => clearInterval(interval)
  }, [ready])

  // scroll parallax out
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-content', {
        yPercent: -18,
        opacity: 0.05,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to(canvasRef.current, {
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const renderName = (word) => (
    <span className="hero-word">
      {word.split('').map((c, i) => (
        <span key={i} className="char-mask">
          <span className="char">{c}</span>
        </span>
      ))}
    </span>
  )

  return (
    <header className="hero" id="top" ref={heroRef}>
      <canvas className="hero-canvas" ref={canvasRef} />
      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="eyebrow-dot" /> Ashburn, VA — open to 2026 opportunities
        </p>
        <h1 className="hero-name" aria-label={profile.name}>
          {renderName('BHRUGU')}
          {renderName('BHATT')}
        </h1>
        <div className="hero-rule" />
        <div className="hero-sub">
          <span className="hero-sub-label">Engineering</span>
          <span className="hero-role" ref={roleRef}>{profile.roles[0]}</span>
        </div>
        <div className="hero-meta">
          <span>CS @ University of Maryland</span>
          <span className="meta-sep">·</span>
          <span>SWE Intern @ Lockheed Martin</span>
          <span className="meta-sep">·</span>
          <span>Patent-filed ML researcher</span>
        </div>
      </div>
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-hint-line" />
      </div>
    </header>
  )
}
