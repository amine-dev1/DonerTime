import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { reducedMotion, ScrollTrigger } from '../gsap'
import { Arrow } from './Icons'
import { DISHES } from '../data/plats'
import { img } from '../site'

// The two flags of the logo tell where each recipe comes from.
const BERLIN = 'linear-gradient(90deg,#111 0 33%,#d00 0 67%,#ffce00 0)'
const DAMASCUS = 'linear-gradient(90deg,#007a3d 0 33%,#fff 0 67%,#111 0)'
const BOTH = 'linear-gradient(90deg,#111 0 16%,#d00 0 33%,#ffce00 0 50%,#007a3d 0 67%,#fff 0 84%,#111 0)'

const CARDS = [
  { slug: 'le-damascene', origin: 'Recette de Damas', flag: DAMASCUS, panel: 'bg-green-800', price: 'text-yellow-300', text: "Poulet mariné, pain saj fin, cornichons, toum à l'ail, toasté à la plancha." },
  { slug: 'le-berlinois', origin: 'Recette de Berlin', flag: BERLIN, panel: 'bg-red-700', price: 'text-yellow-300', text: 'Pain turc grillé, viande à la broche, chou rouge, tomate, oignon, sauce blanche aux herbes.' },
  { slug: 'le-mix-time', origin: 'Berlin + Damas', flag: BOTH, panel: 'bg-yellow-400 text-black', price: '', text: "L'assiette des deux mondes : döner, shawarma, frites, salade et trio de sauces." },
  { slug: 'le-vert', origin: 'Sans viande', flag: '#4ade80', panel: 'bg-stone-800', price: 'text-yellow-300', text: 'Falafels croustillants, houmous, crudités et tahini dans un pain chaud.' },
].map((card) => ({ ...card, dish: DISHES.find((d) => d.slug === card.slug)! }))

export default function Signatures() {

  const viewport = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ first: true, last: false })

  useEffect(() => {
    const el = viewport.current!
    let previous = { first: true, last: false }
    const update = () => {
      const pin = ScrollTrigger.getById('gallery')
      const progress = pin ? pin.progress : el.scrollLeft / Math.max(1, el.firstElementChild!.scrollWidth - el.clientWidth)
      const first = progress < .002
      const last = progress > .998
      if (first !== previous.first || last !== previous.last) {
        previous = { first, last }
        setEdges(previous)
      }
    }
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    el.addEventListener('gallerychange', update)
    ScrollTrigger.addEventListener('refresh', update)
    update()
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', update)
      el.removeEventListener('gallerychange', update)
      ScrollTrigger.removeEventListener('refresh', update)
    }
  }, [])

  function move(direction: number) {
    const el = viewport.current!
    const cards = el.querySelectorAll<HTMLElement>('li')
    const step = cards[1].offsetLeft - cards[0].offsetLeft
    const pin = ScrollTrigger.getById('gallery')
    const max = el.firstElementChild!.scrollWidth - el.clientWidth
    const x = pin ? pin.progress * max : el.scrollLeft
    const page = direction > 0 ? Math.floor((x + 2) / step) + 1 : Math.ceil((x - 2) / step) - 1
    const left = Math.max(0, Math.min(max, page * step))
    const behavior = reducedMotion() ? 'instant' : 'smooth'
    if (pin) window.scrollTo({ top: pin.start + left, behavior })
    else el.scrollTo({ left, behavior })
  }

  function showFocused(e: FocusEvent<HTMLUListElement>) {
    const pin = ScrollTrigger.getById('gallery')
    if (!pin || !e.target.matches(':focus-visible')) return
    const rect = e.target.getBoundingClientRect()
    if (rect.left >= 4 && rect.right <= document.documentElement.clientWidth - 4) return
    const cards = e.currentTarget.children
    const offset = e.target.closest('li')!.offsetLeft - (cards[0] as HTMLElement).offsetLeft
    window.scrollTo({ top: Math.min(pin.end, pin.start + offset), behavior: 'instant' })
  }

  return (
    <section aria-labelledby="signatures-title" id="signatures" tabIndex={-1} className="signatures">
      <div className="shell sig-heading">
        <h2 id="signatures-title" className="reveal d section-title">Les incontournables</h2>
        <div className="sigprogress" aria-hidden="true"><div id="sigbar" /></div>
        <div className="gallery-controls">
          <button aria-label="Signatures précédentes" aria-disabled={edges.first} onClick={() => { if (!edges.first) move(-1) }}><Arrow back /></button>
          <button aria-label="Signatures suivantes" aria-disabled={edges.last} onClick={() => { if (!edges.last) move(1) }}><Arrow /></button>
        </div>
      </div>
      <div id="hwrap" ref={viewport}>
        <ul id="htrack" onFocus={showFocused}>
          {CARDS.map(({ slug, origin, flag, panel, price, text, dish }) => (
            <li key={slug} className="hcard">
              <a href={`#plat-${slug}`} data-cursor="Voir le plat" data-spot className="sig flex h-full flex-col overflow-hidden rounded-3xl bg-black">
                <div className="sig-image relative overflow-hidden">
                  {/* not lazy: cards waiting off to the side would pop in while sliding */}
                  <img src={img(slug)} alt="" width="900" height="900" fetchPriority="low" decoding="async" className="sig-photo absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur">{origin}</span>
                </div>
                <div className="h-1.5 shrink-0" style={{ background: flag }} />
                <div className={`shrink-0 p-5 md:px-6 ${panel}`}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="d text-4xl md:text-5xl">{dish.name}</h3>
                    <p className={`d whitespace-nowrap text-4xl md:text-5xl ${price}`}>{dish.price} DH</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-5">
                    <p className="min-h-[2.75rem] text-sm leading-snug opacity-90 md:text-[15px]">{text}</p>
                    <span className="sig-arrow grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-xl text-black" aria-hidden="true">→</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
