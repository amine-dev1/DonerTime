import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react'
import Cart from './components/Cart'
import { CartBar } from './components/CartButtons'
import Cursor from './components/Cursor'
import DishPage from './components/DishPage'
import Faq from './components/Faq'
import Hero from './components/Hero'
import Infos from './components/Infos'
import Intro from './components/Intro'
import Manifesto from './components/Manifesto'
import Marquees from './components/Marquees'
import Menu from './components/Menu'
import Nav from './components/Nav'
import Process from './components/Process'
import Sauces from './components/Sauces'
import Signatures from './components/Signatures'
import { DISHES } from './data/plats'
import { reducedMotion, ScrollTrigger } from './gsap'
import { useSiteAnimations } from './hooks/useSiteAnimations'

function subscribe(change: () => void) {
  window.addEventListener('hashchange', change)
  window.addEventListener('popstate', change)
  return () => {
    window.removeEventListener('hashchange', change)
    window.removeEventListener('popstate', change)
  }
}

function goToSection(section: HTMLElement, instant = false) {
  const pin = ScrollTrigger.getById('gallery')
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  const top = section.id === 'signatures' && pin ? pin.start : scrollY + section.getBoundingClientRect().top - margin
  const crossesPin = pin && Math.min(scrollY, top) <= pin.end && Math.max(scrollY, top) >= pin.start
  section.focus({ preventScroll: true })
  window.scrollTo({ top, behavior: instant || crossesPin || reducedMotion() ? 'instant' : 'smooth' })
}

export default function App() {
  // The intro is skipped on deep links and for visitors who prefer reduced motion.
  const [showIntro, setShowIntro] = useState(() => !location.hash && !reducedMotion())
  const [revealed, setRevealed] = useState(() => !showIntro)
  useSiteAnimations(revealed)

  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const dish = DISHES.find(d => hash === '#plat-' + d.slug)
  const origin = useRef<{ link: HTMLAnchorElement; y: number } | null>(null)
  const sectionId = history.state?.dishOrigin
  const returnLabel = sectionId === 'signatures' ? 'Retour aux signatures' : sectionId === 'accueil' ? 'Retour à l’accueil' : 'Retour au menu'
  const wasOpen = useRef(false)
  const exiting = useRef(false)

  useEffect(() => {
    if (dish) {
      if (!history.state?.dishDepth) origin.current = null
      wasOpen.current = true
      exiting.current = false
      document.title = dish.name + ' · Döner Time'
    } else if (wasOpen.current) {
      wasOpen.current = false
      document.title = 'Döner Time · Casablanca'
      const source = origin.current
      if (source?.link.isConnected) {
        window.scrollTo({ top: source.y, behavior: 'instant' })
        source.link.focus({ preventScroll: true })
        const rect = source.link.getBoundingClientRect()
        if (rect.bottom < 76 || rect.top >= innerHeight || rect.right <= 0 || rect.left >= innerWidth) {
          source.link.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
        }
      } else {
        goToSection(document.getElementById(location.hash.slice(1)) || document.getElementById('menu')!, true)
      }
      exiting.current = false
    }
  }, [dish])

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    const id = link.hash.slice(1)
    if (DISHES.some(d => id === 'plat-' + d.slug)) {
      event.preventDefault()
      if (!dish) {
        origin.current = { link, y: scrollY }
      }
      // A direct arrival needs a local destination when closing a chain of dishes.
      if (dish && !history.state?.dishDepth) {
        history.replaceState(null, '', '#menu')
        history.pushState({ dishDepth: 1 }, '', '#plat-' + dish.slug)
      }
      const dishOrigin = dish ? history.state?.dishOrigin : link.closest('section')?.id
      history.pushState({ dishDepth: (history.state?.dishDepth ?? 0) + 1, dishOrigin }, '', link.hash)
      window.dispatchEvent(new Event('hashchange'))
      return
    }
    const section = document.getElementById(id)
    if (section) {
      event.preventDefault()
      goToSection(section)
    }
  }

  function closeDish() {
    if (exiting.current) return
    exiting.current = true
    if (history.state?.dishDepth > 0) history.go(-history.state.dishDepth)
    else {
      history.replaceState(null, '', '#menu')
      window.dispatchEvent(new Event('hashchange'))
    }
  }

  /** From the empty cart: straight to the menu, even when a dish is open. */
  function goToMenu(event: MouseEvent) {
    if (!dish) return // a normal in-page link, handled by `navigate`
    event.preventDefault()
    origin.current = null
    history.replaceState(null, '', '#menu')
    window.dispatchEvent(new Event('hashchange'))
  }

  return (
    <div onClick={navigate}>
      {!dish && <Cursor />}
      {showIntro && <Intro onReveal={() => setRevealed(true)} onDone={() => setShowIntro(false)} />}
      <a href="#menu" className="skip-link btn btn-secondary">Aller au menu</a>
      <Nav />
      <main>
        <Hero />
        <Marquees />
        <Signatures />
        <Menu />
        <Sauces />
        <Manifesto />
        <Process />
        <Faq />
      </main>
      <Infos />
      {dish && <DishPage dish={dish} onClose={closeDish} returnLabel={returnLabel} />}
      <CartBar />
      <Cart onMenu={goToMenu} />
    </div>
  )
}
