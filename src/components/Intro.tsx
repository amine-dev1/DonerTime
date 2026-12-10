import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../gsap'
import { img } from '../site'

interface Props {
  /** the curtain starts opening: the hero can animate in */
  onReveal: () => void
  /** the intro is over and can be removed */
  onDone: () => void
}

export default function Intro({ onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      document.documentElement.style.overflow = 'hidden'
      const progress = { v: 0 }
      gsap
        .timeline({ onComplete: onDone })
        .from('#ilogo', { scale: 0, rotate: -200, duration: 1.1, ease: 'back.out(1.4)' })
        .from('#iglow', { scale: 0, opacity: 0, duration: 1 }, '<')
        .from('#iword span', { yPercent: 120, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'back.out(2)' }, '-=.5')
        .from('#isub', { opacity: 0, letterSpacing: '1em', duration: 0.8 }, '-=.3')
        .to(progress, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { count.current!.textContent = `${Math.round(progress.v)}%` } }, '<')
        .to('#ilogo', { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1 })
        .to('#icontent', { scale: 0.8, opacity: 0, duration: 0.4, ease: 'power2.in' })
        .to('#skip', { opacity: 0, duration: 0.2 }, '<')
        .to('.ipanel:first-child', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' })
        .to('.ipanel:nth-child(2)', { yPercent: 100, duration: 0.8, ease: 'power4.inOut' }, '<')
        .add(onReveal, '-=.6')

      return () => {
        document.documentElement.style.overflow = ''
        ScrollTrigger.refresh()
      }
    },
    { scope: root },
  )

  const skip = () => {
    onReveal()
    onDone()
  }

  return (
    <div ref={root} className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden">
      <div className="ipanel absolute inset-x-0 top-0 h-1/2 bg-black" />
      <div className="ipanel absolute inset-x-0 bottom-0 h-1/2 bg-black" />
      <div id="icontent" className="relative flex flex-col items-center">
        <div className="relative">
          <div id="iglow" className="absolute inset-0 rounded-full bg-red-600 blur-3xl opacity-60" />
          <img id="ilogo" src={img('logo')} alt="" className="relative w-48 md:w-64" />
        </div>
        <p id="iword" className="d mt-6 text-6xl md:text-8xl">
          {[...'DÖNER TIME'].map((c, i) => (
            <span key={i} className="inline-block">{c === ' ' ? ' ' : c}</span>
          ))}
        </p>
        <p id="isub" className="mt-2 text-xs tracking-[.4em] text-stone-400">GERMAN DÖNER • SYRIAN SHAWARMA</p>
        <p ref={count} className="d mt-6 text-2xl text-red-500">0%</p>
      </div>
      <button id="skip" onClick={skip} className="link absolute bottom-6 right-6 text-sm text-stone-300">Passer l’intro</button>
    </div>
  )
}
