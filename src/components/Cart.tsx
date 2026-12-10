import { useRef, type MouseEvent } from 'react'
import { add, clear, decrement, lines, orderUrl, remove, total, useCart } from '../cart'
import { Close, Minus, Plus } from './CartIcons'
import { Chat } from './Icons'
import Pic from './Pic'

/** Cart panel: a native modal <dialog> (focus trap, Escape, inert page). Drawer on desktop, bottom sheet on phones. */
export default function Cart({ onMenu }: { onMenu: (e: MouseEvent) => void }) {
  const cart = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  const rows = lines(cart)
  const close = () => dialog.current?.close()

  // The button just pressed may vanish with its line: keep the keyboard inside the panel.
  const refocus = () => requestAnimationFrame(() => dialog.current?.querySelector<HTMLElement>('.cart-line button, .cart-empty a')?.focus())

  return (
    <dialog
      id="panier"
      ref={dialog}
      className="cart"
      aria-labelledby="panier-titre"
      onClick={(e) => {
        if (e.target === e.currentTarget) close() // only the backdrop: the content fills the dialog
      }}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 px-4 pb-3 pt-4 md:px-6">
          <h2 id="panier-titre" className="d text-4xl">Votre panier</h2>
          <button onClick={close} aria-label="Fermer le panier" className="btn btn-sm btn-secondary btn-round"><Close /></button>
        </div>
        {rows.length ? (
          <>
            <ul className="min-h-0 flex-1 divide-y divide-white/10 overflow-y-auto overscroll-contain border-t border-white/10 px-4 md:px-6">
              {rows.map(({ dish, qty }) => (
                <li key={dish.slug} className="cart-line grid grid-cols-[3.5rem_1fr_auto] gap-x-3 gap-y-1 py-3">
                  <Pic dish={dish} thumb className="row-span-2 h-14 w-14 rounded-xl" />
                  <div className="min-w-0">
                    <p className="break-words font-bold leading-tight">{dish.name}</p>
                    <p className="text-sm text-stone-400">{dish.price} DH</p>
                  </div>
                  <p className="d whitespace-nowrap text-2xl text-yellow-300">{dish.price * qty} DH</p>
                  <div className="col-span-2 flex items-center justify-between">
                    <div className="flex items-center">
                      <button
                        onClick={() => {
                          decrement(dish.slug)
                          if (qty === 1) refocus()
                        }}
                        aria-label={`Une de moins : ${dish.name}`}
                        className="btn btn-sm btn-secondary btn-round"
                      >
                        <Minus />
                      </button>
                      <span className="d w-10 text-center text-2xl" aria-live="polite">{qty}</span>
                      <button onClick={() => add(dish.slug)} aria-label={`Une de plus : ${dish.name}`} className="btn btn-sm btn-secondary btn-round"><Plus /></button>
                    </div>
                    <button
                      onClick={() => {
                        remove(dish.slug)
                        refocus()
                      }}
                      aria-label={`Retirer ${dish.name} du panier`}
                      className="link text-sm text-stone-300"
                    >
                      Retirer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="shrink-0 border-t border-white/10 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-6 md:pb-6">
              <p className="flex items-baseline justify-between">
                <span className="text-stone-300">Total</span>
                <span className="d text-4xl text-yellow-300">{total(cart)} DH</span>
              </p>
              <a href={orderUrl(cart)} className="btn btn-order btn-lg mt-3 w-full"><Chat />Commander sur WhatsApp</a>
              <p className="mt-1 text-center">
                <button
                  onClick={() => {
                    clear()
                    refocus()
                  }}
                  className="link text-sm text-stone-300"
                >
                  Vider le panier
                </button>
              </p>
            </div>
          </>
        ) : (
          <div className="cart-empty flex flex-1 flex-col items-center justify-center border-t border-white/10 px-4 py-10 text-center md:px-6">
            <p className="text-lg font-bold">Votre panier est vide.</p>
            <p className="mt-1 text-stone-300">Choisissez un plat dans le menu : il apparaîtra ici.</p>
            <a href="#menu" onClick={(e) => {
                close()
                onMenu(e)
              }} className="btn btn-primary btn-lg mt-6">Voir le menu</a>
          </div>
        )}
      </div>
    </dialog>
  )
}
