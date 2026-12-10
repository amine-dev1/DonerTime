import { useRef, useState, type KeyboardEvent } from 'react'
import { DISHES } from '../data/plats'
import { gsap, reducedMotion, useGSAP } from '../gsap'
import { AddButton } from './CartButtons'
import Pic from './Pic'

const categories = ['Döner', 'Shawarma', 'Assiettes', 'Extras', 'Signature'] as const

export default function Menu() {
  const [index, setIndex] = useState(0)
  const lists = useRef<HTMLDivElement>(null)
  const switched = useRef(false)

  useGSAP(
    () => {
      if (!switched.current || reducedMotion()) return
      gsap.from(lists.current!.children[index].querySelectorAll('li'), { x: -30, opacity: 0, stagger: 0.06, duration: 0.45, ease: 'power3.out' })
    },
    { dependencies: [index], revertOnUpdate: true },
  )

  function select(next: number) {
    switched.current = true
    setIndex(next)
  }

  function keyDown(e: KeyboardEvent<HTMLButtonElement>) {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % categories.length
    else if (e.key === 'ArrowLeft') next = (index + categories.length - 1) % categories.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = categories.length - 1
    else return
    e.preventDefault()
    select(next)
    document.getElementById('tab-' + next)?.focus()
  }

  return (
    <section aria-labelledby="menu-title" id="menu" tabIndex={-1} className="menu-section">
      <div className="shell menu-layout">
        <div>
          <h2 id="menu-title" className="reveal d section-title">Le menu</h2>
          <div className="menu-tabs" role="tablist" aria-label="Catégories de plats">
            {categories.map((category, i) => (
              <button key={category} id={'tab-' + i} role="tab" aria-selected={index === i} aria-controls={'plats-' + i}
                tabIndex={index === i ? 0 : -1} onClick={() => select(i)} onKeyDown={keyDown} className="btn btn-sm tab">{category === 'Signature' ? 'Signatures' : category}</button>
            ))}
          </div>
        </div>
        <div ref={lists} className="menu-lists">
          {categories.map((category, i) => (
            <div key={category} role="tabpanel" hidden={index !== i} id={'plats-' + i} aria-labelledby={'tab-' + i}>
              <ul>
                {DISHES.filter(d => d.category === category).map(d => (
                  <li key={d.slug} className="relative"><a href={'#plat-' + d.slug} data-cursor="Voir le plat" className="menu-item">
                    <Pic dish={d} thumb className="menu-thumb" />
                    <div><strong>{d.name}</strong><p>{d.ingredients.slice(0, 3).join(' · ')}</p></div>
                    <span className="d menu-price">{d.price} DH</span>
                  </a>
                  {/* beside the link: a button cannot be nested in a link */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2"><AddButton dish={d} round /></div></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
