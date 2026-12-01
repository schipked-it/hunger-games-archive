import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

interface Ember {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
  hue: number
  sway: number
}

/** Pre-rendered glow sprite, so each ember is one cheap drawImage. */
function makeSprite(): HTMLCanvasElement {
  const s = document.createElement('canvas')
  s.width = s.height = 64
  const g = s.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,240,200,1)')
  grad.addColorStop(0.18, 'rgba(255,190,90,0.95)')
  grad.addColorStop(0.45, 'rgba(255,100,40,0.35)')
  grad.addColorStop(1, 'rgba(255,60,20,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return s
}

/**
 * Embers drifting up from the bottom edge, like the air above a fire.
 * Pauses when off screen or when the tab is hidden; renders nothing with reduced motion.
 */
export function EmberField({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sprite = makeSprite()
    const embers: Ember[] = []
    let w = 0
    let h = 0
    let raf = 0
    let running = false
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const target = () => Math.round(Math.min(90, (w / 14) * density))

    const spawn = (anywhere = false): Ember => {
      const max = 4 + Math.random() * 6
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        vx: (Math.random() - 0.5) * 10,
        vy: -(18 + Math.random() * 42),
        life: anywhere ? Math.random() * max : 0,
        max,
        size: 3 + Math.random() * 7,
        hue: Math.random(),
        sway: Math.random() * Math.PI * 2,
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      while (embers.length < target()) embers.push(spawn(embers.length === 0))

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i]
        e.life += dt
        e.sway += dt * (1.2 + e.hue)
        e.x += (e.vx + Math.sin(e.sway) * 12) * dt
        e.y += e.vy * dt
        const t = e.life / e.max
        if (t >= 1 || e.y < -20) {
          embers[i] = spawn()
          continue
        }
        // Fade in quickly, cool slowly, flicker throughout.
        const flicker = 0.75 + Math.sin(now / 90 + e.sway * 7) * 0.25
        const alpha = Math.min(1, t * 6) * (1 - t) * flicker
        const size = e.size * (1 - t * 0.6)
        ctx.globalAlpha = alpha * 0.9
        ctx.drawImage(sprite, e.x - size, e.y - size, size * 2, size * 2)
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(canvas)

    const onVis = () => (document.hidden || !visible ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [density])

  return <canvas ref={ref} className="ember-field" aria-hidden="true" />
}
