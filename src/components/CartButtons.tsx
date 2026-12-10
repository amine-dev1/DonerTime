import { useEffect, useRef, useState } from 'react'
import { add, count, openCart, total, useCart } from '../cart'
import type { Dish } from '../data/plats'
import { gsap, reducedMotion } from '../gsap'
import { Bag, Check, Plus } from './CartIcons'
import { Arrow } from './Icons'

/** Round button with the number of items; the badge pops when something is added. */
export function CartButton() {
  const n = count(useCart())
  const badge = useRef<HTMLSpanElement>(null)
  const previous = useRef(n)

  useEffect(() => {
    if (n > previous.current && !reducedMotion()) gsap.fromTo(badge.current, { scale: 1.5 }, { scale: 1, duration: 0.3, ease: 'power3.out', overwrite: true })
    previous.current = n
  }, [n])

  return (
    <button onClick={openCart} aria-haspopup="dialog" aria-label={`Panier, ${n} article${n > 1 ? 's' : ''}`} className="btn btn-sm btn-secondary btn-round relative">
      <Bag />
      {n > 0 && (
        <span ref={badge} aria-hidden="true" className="absolute -right-1 -top-1 min-w-5 rounded-full bg-yellow-300 px-1 text-center text-xs font-bold leading-5 text-black">
          {n}
        </span>
      )}
    </button>
  )
}

/** Adds one dish. `round` is the small "+" of a menu row; otherwise the large button of the dish page. For a moment it reads "Ajouté". */
export function AddButton({ dish, round }: { dish: Dish; round?: boolean }) {
  const qty = useCart()[dish.slug] ?? 0
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const onClick = () => {
    add(dish.slug)
    setDone(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setDone(false), 1400)
  }

  return (
    <>
      {round ? (
        <button onClick={onClick} aria-label={`Ajouter ${dish.name} au panier`} className="btn btn-sm btn-primary btn-round">
          {done ? <Check /> : <Plus />}
        </button>
      ) : (
        <button onClick={onClick} className="btn btn-primary btn-lg w-full sm:w-auto sm:min-w-[17rem]">
          {done ? <Check /> : <Plus />}
          {done ? 'Ajouté' : 'Ajouter au panier'}
        </button>
      )}
      {/* next to its button, not in one page-wide region: content behind an aria-modal dialog (DishPage) may not be read out */}
      <span role="status" className="sr-only">{done && `${dish.name} ajouté au panier, ${qty} au total`}</span>
    </>
  )
}

/** Fixed at the bottom of phones once the cart holds something; not over the hero nor the footer, whose price and buttons it would cover. */
export function CartBar() {
  const cart = useCart()
  const n = count(cart)
  const [hidden, setHidden] = useState(true)
  useEffect(() => {
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setHidden(visible.size > 0)
    })
    observer.observe(document.getElementById('accueil')!)
    observer.observe(document.getElementById('infos')!)
    return () => observer.disconnect()
  }, [])

  if (!n || hidden) return null
  return (
    <button onClick={openCart} aria-haspopup="dialog" className="cart-bar btn btn-primary btn-lg md:hidden fixed bottom-4 inset-x-4 z-30 px-4">
      {`Voir le panier · ${n} · ${total(cart)} DH`}
      <Arrow />
    </button>
  )
}
