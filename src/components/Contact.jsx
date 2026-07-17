import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data'

gsap.registerPlugin(ScrollTrigger)

function MagneticLink({ href, children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(pointer: coarse)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      xTo((e.clientX - (rect.left + rect.width / 2)) * 0.35)
      yTo((e.clientY - (rect.top + rect.height / 2)) * 0.35)
    }
    const onLeave = () => { xTo(0); yTo(0) }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <a ref={ref} href={href} className={`${className} hoverable`} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {children}
    </a>
  )
}

export default function Contact() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-title .line-inner',
        { yPercent: 110 },
        {
          yPercent: 0, stagger: 0.12, duration: 1.1, ease: 'power4.out',
          scrollTrigger: { trigger: '.contact-title', start: 'top 82%' },
        },
      )
      gsap.fromTo('.contact-cta, .contact-links, .footer',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-cta', start: 'top 92%' },
        },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="contact section" id="contact" ref={rootRef}>
      <div className="container">
        <p className="section-tag"><span className="tag-num">06</span> — Contact</p>
        <h2 className="contact-title">
          <span className="line"><span className="line-inner">Let&apos;s build the</span></span>
          <span className="line"><span className="line-inner"><em>autonomous</em> future.</span></span>
        </h2>
        <div className="contact-cta">
          <MagneticLink href={`mailto:${profile.email}`} className="contact-btn">
            <span className="contact-btn-text">{profile.email}</span>
            <span className="contact-btn-arrow">→</span>
          </MagneticLink>
        </div>
        <div className="contact-links">
          <MagneticLink href={profile.github} className="contact-link">GitHub</MagneticLink>
          <MagneticLink href={profile.linkedin} className="contact-link">LinkedIn</MagneticLink>
          <MagneticLink href={`tel:${profile.phone.replace(/[^\d]/g, '')}`} className="contact-link">{profile.phone}</MagneticLink>
        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} Bhrugu Bhatt</span>
          <span className="footer-mid">Ashburn, VA — U.S. Citizen</span>
          <span>Crafted with GSAP + React</span>
        </footer>
      </div>
    </section>
  )
}
