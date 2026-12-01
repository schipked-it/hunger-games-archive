import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
}

const SCORCH_MS = 2600

/**
 * Every click throws a few sparks and leaves a small scorch that cools and fades.
 * Purely decorative: pointer-events are off and nothing here is announced.
 */
export function SparkLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scorchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const scorchHost = scorchRef.current
    if (!canvas || !scorchHost || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sparks: Spark[] = []
    let raf = 0
    let running = false
    let last = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const frame = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.globalCompositeOperation = 'lighter'
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life += dt
        if (s.life >= s.max) {
          sparks.splice(i, 1)
          continue
        }
        s.vy += 520 * dt
        s.vx *= 0.985
        const px = s.x
        const py = s.y
        s.x += s.vx * dt
        s.y += s.vy * dt
        const t = s.life / s.max
        ctx.strokeStyle = `rgba(255,${Math.round(220 - t * 140)},${Math.round(120 - t * 100)},${1 - t})`
        ctx.lineWidth = s.size * (1 - t * 0.5)
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()
      }
      if (sparks.length) raf = requestAnimationFrame(frame)
      else {
        running = false
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    const burst = (x: number, y: number) => {
      const n = 10 + Math.floor(Math.random() * 6)
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4
        const speed = 120 + Math.random() * 260
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 0,
          max: 0.35 + Math.random() * 0.45,
          size: 1 + Math.random() * 1.6,
        })
      }
      if (!running) {
        running = true
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const scorch = (x: number, y: number) => {
      const el = document.createElement('span')
      el.className = 'scorch'
      const size = 26 + Math.random() * 18
      el.style.left = `${x}px`
      el.style.top = `${y}px`
      el.style.width = el.style.height = `${size}px`
      el.style.setProperty('--rot', `${Math.round(Math.random() * 360)}deg`)
      scorchHost.appendChild(el)
      window.setTimeout(() => el.remove(), SCORCH_MS)
      // Keep the page from collecting marks on rapid clicking.
      while (scorchHost.childElementCount > 12) scorchHost.firstElementChild?.remove()
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const target = e.target as HTMLElement | null
      // Typing into fields shouldn't set them on fire.
      if (target?.closest('input, textarea, select')) return
      burst(e.clientX, e.clientY)
      scorch(e.clientX, e.clientY)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <>
      <div ref={scorchRef} className="scorch-layer" aria-hidden="true" />
      <canvas ref={canvasRef} className="spark-layer" aria-hidden="true" />
      {/* Shared filter that roughens scorch marks and burnt edges. */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="char-edge" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
      </svg>
    </>
  )
}
