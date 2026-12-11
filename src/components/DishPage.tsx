import { Fragment, useLayoutEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import { DISHES, type Dish } from '../data/plats'
import { gsap, reducedMotion, useGSAP } from '../gsap'
import { img, whatsapp } from '../site'
import { AddButton, CartButton } from './CartButtons'
import Cursor from './Cursor'
import { Arrow, Chat } from './Icons'
import Pic from './Pic'

interface Props {
  dish: Dish
  returnLabel: string
  onClose: () => void
}

function tilt(e: MouseEvent<HTMLElement>) {
  if (reducedMotion()) return
  const r = e.currentTarget.getBoundingClientRect()
  gsap.to(e.currentTarget, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 16, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 16, transformPerspective: 700, duration: 0.4 })
}

function untilt(e: MouseEvent<HTMLElement>) {
  gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1,.5)' })
}

const SPICE = ['Pas piquant', 'Légèrement piquant', 'Piquant', 'Très piquant']

/** Full-screen page of one dish, opened by the URL hash `#plat-<slug>`. */
export default function DishPage({ dish, returnLabel, onClose }: Props) {
  const box = useRef<HTMLDialogElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const leaving = useRef(false)
  useLayoutEffect(() => {
    const dialog = box.current!
    dialog.showModal()
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.documentElement.style.overflow = previous
    }
  }, [])

  useLayoutEffect(() => {
    box.current!.scrollTop = 0
    back.current?.focus({ preventScroll: true })
  }, [dish.slug])

  useGSAP(
    () => {
      const el = box.current!
      const switching = wasOpen.current
      wasOpen.current = true
      if (reducedMotion()) return

      const q = gsap.utils.selector(el)
      const tl = gsap.timeline()
      if (!switching) tl.fromTo(el, { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)', duration: 0.7, ease: 'power3.inOut', clearProps: 'clipPath' })
      tl.from(q('.pe'), { scale: 0.85, rotate: -12, opacity: 0, duration: 0.7, ease: 'power3.out' }, switching ? 0 : '-=.35')
        .from(q('.pi'), { y: 50, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, '<.1')
        .from(q('.ch'), { yPercent: 100, rotate: 12, opacity: 0, stagger: 0.03, duration: 0.5, ease: 'back.out(2)' }, '<.1')
        .from(q('.pp'), { textContent: 0, duration: 1, snap: { textContent: 1 }, ease: 'power2.out' }, '<')
        .from(q('.pb'), { y: 30, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'power2.out' }, '<.2')
        .from(q('.pl'), { x: -30, opacity: 0, stagger: 0.06, duration: 0.4 }, '<.1')
        .from(q('.pa'), { y: 40, opacity: 0, stagger: 0.1, duration: 0.5 }, '<.2')
        .to(q('.pe'), { y: -10, rotate: 2, duration: 2, yoyo: true, repeat: -1, ease: 'sine.inOut' }, 1.6)
    },
    { dependencies: [dish.slug], revertOnUpdate: true },
  )

  function leave() {
    if (leaving.current) return
    leaving.current = true
    if (reducedMotion()) onClose()
    else gsap.fromTo(box.current, { clipPath: 'circle(150% at 50% 100%)' }, { clipPath: 'circle(0% at 50% 100%)', duration: 0.45, ease: 'power3.inOut', onComplete: onClose })
  }

  function keepFocus(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== 'Tab') return
    const links = e.currentTarget.querySelectorAll<HTMLElement>('button, a[href]')
    const first = links[0]
    const last = links[links.length - 1]
    if (e.shiftKey && e.target === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && e.target === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const index = DISHES.indexOf(dish)
  const prev = DISHES[(index - 1 + DISHES.length) % DISHES.length]
  const next = DISHES[(index + 1) % DISHES.length]
  const photo = (d: Dish) => d.image ?? d.slug
  // same category first, then the signatures; never the same photo twice
  const others = DISHES.filter((d) => photo(d) !== photo(dish))
  const also = [...others.filter((d) => d.category === dish.category), ...others.filter((d) => d.category === 'Signature' && dish.category !== 'Signature')].slice(0, 3)
  const order = whatsapp(`Bonjour Döner Time, je voudrais commander : 1 × ${dish.name} (${dish.price} DH)`)
  const facts = [
    ['Piquant', SPICE[dish.spice]],
    ['Sauce conseillée', dish.sauce],
    ['Énergie', dish.kcal],
    ['Préparation', dish.time],
  ].filter(([, value]) => value !== '—')
  const allergens = dish.ingredients.includes('Sauce au choix') ? [...dish.allergens, 'Selon la sauce'] : dish.allergens

  return (
    <dialog ref={box} className="dish-page" aria-labelledby="dish-name" onKeyDown={keepFocus} onCancel={e => { e.preventDefault(); leave() }}
      // some browsers close it on a repeated Escape without asking
      onClose={() => { if (!box.current?.open) onClose() }}>
      <Cursor />
      <div key={dish.slug}>
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-black/80 backdrop-blur border-b border-white/10">
          <button ref={back} onClick={leave} className="btn btn-secondary btn-sm"><Arrow back />{returnLabel}</button>
          <div className="flex items-center gap-4">
            <CartButton />
            <img src={img('logo')} alt="" className="h-9 w-9" />
          </div>
        </div>
        <div className="relative flex items-center overflow-hidden md:min-h-[calc(100svh-4.5rem)]">
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-4 px-4 py-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-10">
            <div className="relative mx-auto aspect-square w-full max-w-[min(14rem,29svh)] md:max-w-[min(36rem,calc(100svh-10rem))]">
              {/* the dish colour glows behind the photo: 'lighten' lets it show through the photo's black background */}
              <div className={`absolute inset-0 rounded-full bg-gradient-to-br opacity-60 [mask-image:radial-gradient(closest-side,#000,transparent)] scale-125 ${dish.gradient}`} />
              <Pic dish={dish} eager className="pe relative h-full w-full mix-blend-lighten [mask-image:radial-gradient(circle,#000_62%,transparent_72%)]" />
            </div>
            <div className="text-center md:text-left">
              <p className="pi text-sm font-bold text-yellow-300">{dish.category}{dish.vegetarian && ' • Végétarien'}</p>
              <h1 id="dish-name" className="d mt-2 text-5xl md:text-8xl">
                {/* letters animate one by one, lines only break between words */}
                {dish.name.split(' ').map((word, w) => (
                  <Fragment key={w}>
                    <span className="inline-block whitespace-nowrap">
                      {[...word].map((c, i) => (
                        <span key={i} className="ch inline-block">{c}</span>
                      ))}
                    </span>{' '}
                  </Fragment>
                ))}
              </h1>
              <div className="dish-details">
                <p className="pi mx-auto mt-3 max-w-md md:mt-6 leading-relaxed text-stone-300 md:mx-0 md:text-lg">{dish.description}</p>
                <div className="pi mt-5 flex flex-wrap md:mt-9 items-center justify-center gap-3 sm:gap-6 md:justify-start">
                  <p className="d text-5xl text-yellow-300"><span className="pp">{dish.price}</span> DH</p>
                  <AddButton dish={dish} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="dish-band">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:gap-16 md:py-16">
            <div>
              <h2 className="pb d text-4xl md:text-5xl">{dish.slug === 'boisson' ? 'Au choix' : "Ce qu'il y a dedans"}</h2>
              <ul className="dish-rows mt-5">
                {dish.ingredients.map((ingredient) => (
                  <li key={ingredient} className="pl d text-2xl md:text-3xl">{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="pb d text-4xl md:text-5xl">En bref</h2>
              <dl className="dish-rows mt-5">
                {facts.map(([label, value]) => (
                  <div key={label} className="pb">
                    <dt>{label}</dt>
                    <dd className="font-bold">{value}</dd>
                  </div>
                ))}
                <div className="pb">
                  <dt>Allergènes</dt>
                  <dd className="flex flex-wrap justify-end gap-2 font-bold">
                    {allergens.map((a) => <span key={a} className="rounded-full bg-yellow-400 px-3 py-1 text-sm text-black">{a}</span>)}
                  </dd>
                </div>
              </dl>
              <a href={order} data-cursor="Ouvrir WhatsApp" className="btn btn-order btn-lg mt-6 w-full"><Chat />Commander sur WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="d text-4xl md:text-5xl">Vous aimerez aussi</h2>
          <div className="grid sm:grid-cols-3 gap-4 mt-5">
            {also.map((d) => (
              <a key={d.slug} href={`#plat-${d.slug}`} data-cursor="Voir le plat" data-spot onMouseMove={tilt} onMouseLeave={untilt} className="pa related-card max-sm:flex max-sm:items-center max-sm:gap-4">
                <Pic dish={d} className="w-28 shrink-0 sm:w-full aspect-[4/3] rounded-xl" />
                <div>
                  <p className="d text-3xl sm:mt-3">{d.name}</p>
                  <p className="text-yellow-300 font-bold">{d.price} DH</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-10"><div className="border-t border-white/10 pt-8 flex justify-between gap-4 text-sm">
          <a href={`#plat-${prev.slug}`} className="link"><Arrow back />{prev.name}</a>
          <a href={`#plat-${next.slug}`} className="link text-right">{next.name}<Arrow /></a>
        </div></div>
      </div>
    </dialog>
  )
}
