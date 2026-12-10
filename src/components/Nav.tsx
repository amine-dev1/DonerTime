import { useEffect, useRef, useState } from 'react'
import { img, whatsapp } from '../site'
import { CartButton } from './CartButtons'

const LINKS = [
  ['signatures', 'Signatures'], ['menu', 'Menu'], ['sauces', 'Sauces'], ['infos', 'Infos'],
]

export default function Nav() {
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = LINKS.map(([id]) => document.getElementById(id)!)
    let frame = 0
    function update() {
      frame = 0
      const line = header.current!.offsetHeight + 32
      const section = sections.find(el => {
        const rect = el.getBoundingClientRect()
        return rect.top <= line && rect.bottom > line
      })
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'infos' : section?.id ?? '')
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    const dismiss = (e: PointerEvent | FocusEvent) => {
      if (!header.current?.contains(e.target as Node)) setExpanded(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setExpanded(false); toggle.current?.focus() }
    }
    const desktop = matchMedia('(min-width:768px)')
    const resize = () => { if (desktop.matches) setExpanded(false) }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    desktop.addEventListener('change', resize)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
      desktop.removeEventListener('change', resize)
    }
  }, [expanded])

  return (
    <header id="nav" ref={header}>
      <nav className="shell nav-row" aria-label="Navigation principale">
        <a href="#accueil" aria-label="Döner Time, accueil" className="brand" onClick={() => setExpanded(false)}>
          <img src={img('logo')} alt="" width="38" height="38" /><span className="d">Döner Time</span>
        </a>
        <button ref={toggle} aria-controls="rubriques" aria-expanded={expanded} className="rubriques btn btn-secondary btn-sm" onClick={() => setExpanded(!expanded)}>
          Rubriques <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <div id="rubriques" className="nav-links" data-open={expanded || undefined}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={'#' + id} className="link" aria-current={active === id ? 'location' : undefined} onClick={() => setExpanded(false)}>{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={whatsapp('Bonjour Döner Time, je voudrais commander : ')} aria-label="Commander sur WhatsApp" data-cursor="Ouvrir WhatsApp" className="btn btn-order btn-sm"><span><span className="hidden md:inline">Commander sur </span>WhatsApp</span></a>
          <CartButton />
        </div>
      </nav>
    </header>
  )
}
