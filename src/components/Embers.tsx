import { useEffect, useRef } from 'react'
import { reducedMotion } from '../gsap'

export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reducedMotion()) return
    const c = ref.current!
    const x = c.getContext('2d')!
    const R = devicePixelRatio || 1
    let w = 0
    let h = 0
    let frame = 0
    const resize = () => {
      w = c.width = c.offsetWidth * R
      h = c.height = c.offsetHeight * R
    }
    resize()
    addEventListener('resize', resize)

    const spawn = () => ({
      x: Math.random() * w,
      y: h + 10,
      r: (Math.random() * 2 + 0.6) * R,
      v: (Math.random() * 0.8 + 0.3) * R,
      a: Math.random() * 0.8 + 0.2,
      d: Math.random() * 6.3,
      g: (90 + Math.random() * 90) | 0,
    })
    const embers = Array.from({ length: 70 }, () => ({ ...spawn(), y: Math.random() * h }))

    const draw = () => {
      x.clearRect(0, 0, w, h)
      embers.forEach((p, i) => {
        p.y -= p.v
        p.d += 0.02
        p.x += Math.sin(p.d) * 0.4 * R
        p.a -= 0.0015
        if (p.y < -10 || p.a <= 0) embers[i] = spawn()
        x.beginPath()
        x.arc(p.x, p.y, p.r, 0, 7)
        x.fillStyle = `rgba(245,${p.g},30,${Math.max(p.a, 0)})`
        x.fill()
      })
      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />
}
