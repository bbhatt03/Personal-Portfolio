import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../data'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
]

export default function Nav({ ready }) {
  const navRef = useRef(null)

  useEffect(() => {
    if (!ready) return
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 },
    )

    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y > 200 && y > lastY + 4) {
        gsap.to(navRef.current, { yPercent: -120, duration: 0.4, ease: 'power2.out' })
      } else if (y < lastY - 4) {
        gsap.to(navRef.current, { yPercent: 0, duration: 0.4, ease: 'power2.out' })
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ready])

  return (
    <nav className="nav" ref={navRef} style={{ opacity: 0 }}>
      <a href="#top" className="nav-logo hoverable">
        <span className="nav-logo-mark">B</span>
        <span className="nav-logo-text">BHATT</span>
      </a>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="nav-link hoverable">
            {l.label}
          </a>
        ))}
      </div>
      <a href={`mailto:${profile.email}`} className="nav-cta hoverable">
        <span>Get in touch</span>
      </a>
    </nav>
  )
}
