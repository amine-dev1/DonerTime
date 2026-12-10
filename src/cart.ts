import { useSyncExternalStore } from 'react'
// Explicit .ts extensions: node runs test/cart.test.ts straight on these files.
import { DISHES } from './data/plats.ts'
import { whatsapp } from './site.ts'

/** slug -> quantity, 1 to 99. Prices are never stored: they always come from DISHES. */
export type Cart = Readonly<Record<string, number>>

const KEY = 'doner-time-cart'
const MAX = 99
const dishes = new Map(DISHES.map((d) => [d.slug, d]))

/** What localStorage holds, minus anything corrupt or stale (unknown dish, quantity that is not a whole 1 to 99). */
export function parseCart(raw: string | null): Cart {
  let data: unknown
  try {
    data = JSON.parse(raw ?? '')
  } catch {
    return {}
  }
  const cart: Record<string, number> = {}
  if (typeof data === 'object' && data) {
    for (const [slug, qty] of Object.entries(data)) {
      if (dishes.has(slug) && Number.isInteger(qty) && qty >= 1 && qty <= MAX) cart[slug] = qty
    }
  }
  return cart
}

function load(): Cart {
  try {
    return parseCart(localStorage.getItem(KEY))
  } catch {
    return {} // storage blocked
  }
}

let cart = load()
const listeners = new Set<() => void>()

function emit(next: Cart) {
  cart = next
  listeners.forEach((listener) => listener())
}

function save(next: Cart) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // storage blocked or full: the cart then lasts until the page closes
  }
  emit(next)
}

// `key` is null when another tab calls localStorage.clear()
const onStorage = (e: StorageEvent) => {
  if (e.key === KEY || e.key === null) emit(load())
}

export function subscribe(listener: () => void) {
  if (!listeners.size) addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) removeEventListener('storage', onStorage)
  }
}

export const getCart = () => cart
export const useCart = () => useSyncExternalStore(subscribe, getCart)

function setQty(slug: string, qty: number) {
  if (!dishes.has(slug)) return
  const next = { ...cart } // same key order, so lines do not jump around
  if (qty > 0) next[slug] = Math.min(qty, MAX)
  else delete next[slug]
  save(next)
}

export const add = (slug: string) => setQty(slug, (cart[slug] ?? 0) + 1)
export const decrement = (slug: string) => setQty(slug, (cart[slug] ?? 0) - 1)
export const remove = (slug: string) => setQty(slug, 0)
export const clear = () => save({})

export const lines = (c: Cart) => Object.entries(c).map(([slug, qty]) => ({ dish: dishes.get(slug)!, qty }))
export const count = (c: Cart) => Object.values(c).reduce((n, qty) => n + qty, 0)
export const total = (c: Cart) => lines(c).reduce((sum, { dish, qty }) => sum + dish.price * qty, 0)

/** Opens the panel of components/Cart.tsx. */
export const openCart = () => document.querySelector<HTMLDialogElement>('#panier')?.showModal()

/** WhatsApp link with the whole order written out. */
export function orderUrl(c: Cart) {
  const rows = lines(c).map(({ dish, qty }) => `• ${qty} × ${dish.name} — ${dish.price * qty} DH`)
  return whatsapp(['Bonjour Döner Time, je voudrais commander :', ...rows, `Total : ${total(c)} DH`].join('\n'))
}
