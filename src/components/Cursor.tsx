import { useEffect, useRef } from 'react'
import { gsap } from '../gsap'

/**
 * A yellow ring that trails the mouse, around the normal pointer.
 * `data-cursor="…"` on a link shows that text beside the pointer.
 * `data-spot` on an element gives it a glow that follows the mouse.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      const el = root.current!
      const moveX = gsap.quickTo(el, 'x', { duration: 0.2, ease: 'power3.out' })
      const moveY = gsap.quickTo(el, 'y', { duration: 0.2, ease: 'power3.out' })

      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') { hide(); return }
        // when it reappears, jump there instead of flying across the screen
        const hidden = !('on' in el.dataset)
        moveX(e.clientX, hidden ? e.clientX : undefined)
        moveY(e.clientY, hidden ? e.clientY : undefined)
        el.dataset.on = ''

        const spot = (e.target as Element).closest<HTMLElement>('[data-spot]')
        if (!spot) return
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
        spot.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      // delegated, so it also works on content rendered later (menu tabs, dish page)
      const over = (e: PointerEvent) => {
        const target = (e.target as Element).closest<HTMLElement>('a,button,summary')
        const text = target?.dataset.cursor
        el.dataset.state = text ? 'label' : target ? 'link' : ''
        if (text) label.current!.textContent = text
      }
      const hide = () => delete el.dataset.on
      const down = () => (el.dataset.down = '')
      const up = () => delete el.dataset.down

      const page = document.documentElement
      addEventListener('pointermove', move)
      addEventListener('pointerover', over)
      addEventListener('pointerdown', down)
      addEventListener('pointerup', up)
      addEventListener('blur', hide)
      page.addEventListener('mouseleave', hide)
      return () => {
        hide()
        moveX.tween.kill()
        moveY.tween.kill()
        removeEventListener('pointermove', move)
        removeEventListener('pointerover', over)
        removeEventListener('pointerdown', down)
        removeEventListener('pointerup', up)
        removeEventListener('blur', hide)
        page.removeEventListener('mouseleave', hide)
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <span className="cursor-ring" />
      <span ref={label} className="cursor-label" />
    </div>
  )
}
