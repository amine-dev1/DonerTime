import { useEffect, useRef } from 'react'
import { finePointer, gsap, reducedMotion, ScrollTrigger, useGSAP } from '../gsap'

/** Adds mouse listeners and records how to remove them. */
function listen(cleanups: (() => void)[], el: Element | Window, type: string, fn: (e: MouseEvent) => void) {
  el.addEventListener(type, fn as EventListener)
  cleanups.push(() => el.removeEventListener(type, fn as EventListener))
}

/** Position of the pointer inside an element, from -0.5 to 0.5. */
function offset(e: MouseEvent, el: Element) {
  const r = el.getBoundingClientRect()
  return { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, r }
}

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)

/** Page-wide GSAP effects. `revealed` starts the hero entrance once the intro opens. */
export function useSiteAnimations(revealed: boolean) {
  const hero = useRef<gsap.core.Timeline>(null)

  useGSAP(() => {
    if (reducedMotion()) return
    const fine = finePointer()
    const cleanups: (() => void)[] = []

    hero.current = gsap
      .timeline({ paused: true })
      .from('.hero-line', { y: 90, rotate: 4, opacity: 0, transformOrigin: 'left bottom', duration: 1.1, stagger: 0.12, ease: 'power4.out' })
      .from('.hero-photo', { scale: 0.6, rotate: -25, opacity: 0, duration: 1.3, ease: 'back.out(1.5)' }, 0)
      .from('.hero-in', { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' }, 0.4)
      .from('#nav', { yPercent: -100, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }, 0.3)
      .add(() => {
        gsap.to('.hero-photo', { y: -14, duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      })

    if (fine) {
      // Hero photo follows the mouse a little
      listen(cleanups, document.getElementById('accueil')!, 'mousemove', (e) => {
        gsap.to('.hero-photo', { rotateY: (e.clientX / innerWidth - 0.5) * 25, rotateX: -(e.clientY / innerHeight - 0.5) * 25, duration: 0.8, transformPerspective: 800 })
      })

      // Magnetic buttons
      all('.magnet').forEach((el) => {
        listen(cleanups, el, 'mousemove', (e) => {
          const { x, y, r } = offset(e, el)
          gsap.to(el, { x: x * r.width * 0.3, y: y * r.height * 0.4, duration: 0.3 })
        })
        listen(cleanups, el, 'mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' }))
      })

      // 3D tilt on sauce cards
      all('.tilt').forEach((el) => {
        listen(cleanups, el, 'mousemove', (e) => {
          const { x, y } = offset(e, el)
          gsap.to(el, { rotateY: x * 20, rotateX: -y * 20, duration: 0.4 })
        })
        listen(cleanups, el, 'mouseleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,.5)' }))
      })
    }

    // The city strip speeds up with scroll velocity
    const marquee = gsap.to('#marquee', { xPercent: -50, duration: 30, repeat: -1, ease: 'none' })
    ScrollTrigger.create({
      onUpdate: (self) => {
        const speed = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 400)
        marquee.timeScale(speed)
        gsap.to(marquee, { timeScale: 1, duration: 1, overwrite: true, delay: 0.1 })
      },
    })

    // Hero parallax out
    const leaving = { trigger: '#accueil', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-feature', { scale: 0.85, opacity: 0.25, scrollTrigger: leaving })
    gsap.to('#accueil h1', { yPercent: -30, scrollTrigger: leaving })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (min-height: 600px) and (hover: hover) and (pointer: fine)', () => {
      // Pinned horizontal gallery
      const wrap = document.getElementById('hwrap')!
      const track = document.getElementById('htrack')!
      const section = document.getElementById('signatures')!
      const distance = () => Math.max(0, track.scrollWidth - wrap.clientWidth)
      wrap.scrollLeft = 0
      section.classList.add('pinned')
      let edge = ''
      gsap.set('#sigbar', { scaleX: 0 })
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          id: 'gallery', trigger: section, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: true, invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set('#sigbar', { scaleX: self.progress })
            const position = self.progress < 0.002 ? 'first' : self.progress > 0.998 ? 'last' : 'between'
            if (position === edge) return
            edge = position
            wrap.dispatchEvent(new Event('gallerychange'))
          },
        },
      })
      all('.hcard').forEach((card) => gsap.from(card, { scale: 0.94, opacity: 0.5, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'left 60%', scrub: true } }))
      return () => section.classList.remove('pinned')
    })
    mm.add('(min-width:768px)', () => {
      // Process line drawing
      gsap.from('#pline', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.process ol', start: 'top 80%', end: 'bottom 50%', scrub: true } })
    })
    mm.add('(max-width:767px)', () => {
      gsap.from('.hcard', { y: 60, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '#hwrap', start: 'top 85%' } })
    })

    // Manifesto words light up (created after the gallery: its pin pushes this section down)
    gsap.fromTo('.mw', { opacity: 0.12, y: 10 }, { opacity: 1, y: 0, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 45%', scrub: true } })

    // Titles: masked slide-up
    all('.reveal').forEach((el) => gsap.from(el, { y: 40, opacity: 0, skewY: 4, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))

    gsap.from('.step', { y: 60, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.process ol', start: 'top 85%' } })
    gsap.from('.sauce', { y: 100, opacity: 0, rotate: () => gsap.utils.random(-15, 15), stagger: 0.12, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.sauce-list', start: 'top 85%' } })
    gsap.to('.drop', { y: -8, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.2 })
    gsap.from('.faq details', { x: -40, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.faq', start: 'top 85%' } })
    gsap.from('.contact-list > div', { x: 60, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '#infos', start: 'top 75%' } })

    // Late layout changes above the gallery (fonts, window size) move its start.
    let frame = 0
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const observer = new ResizeObserver(refresh)
    observer.observe(document.getElementById('accueil')!)

    return () => {
      cleanups.forEach((off) => off())
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  })

  useEffect(() => {
    if (revealed) hero.current?.play()
  }, [revealed])
}
