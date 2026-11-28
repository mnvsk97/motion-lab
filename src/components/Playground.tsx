import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import SplitReveal from './SplitReveal'

const MODES = [
  { id: 'flow', label: 'Flow field', hint: 'Particles surf a shifting noise field.' },
  { id: 'vortex', label: 'Vortex', hint: 'A gravitational whirlpool follows your pointer.' },
  { id: 'web', label: 'Constellation', hint: 'Nearby particles link into a living mesh.' },
] as const
type Mode = (typeof MODES)[number]['id']

const PALETTES = [
  { name: 'Acid', c: ['#c6ff3d', '#e8ff9a', '#7cf0ff'] },
  { name: 'Ember', c: ['#ff4f2b', '#ffb02e', '#ff3d8b'] },
  { name: 'Ultra', c: ['#8b6bff', '#3dd6ff', '#f2efe6'] },
]

type P = { x: number; y: number; vx: number; vy: number; c: number; s: number; life: number }

export default function Playground() {
  const reduce = useReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<Mode>('flow')
  const [pal, setPal] = useState(0)
  const [running, setRunning] = useState(!reduce)
  const state = useRef({ mode, pal, running, visible: false })
  state.current.mode = mode
  state.current.pal = pal
  state.current.running = running

  useEffect(() => {
    const cv = canvas.current!
    const host = wrap.current!
    const ctx = cv.getContext('2d')!
    let w = 0, h = 0, dpr = 1
    let parts: P[] = []
    const ptr = { x: -9999, y: -9999, down: false, active: false }
    let raf = 0
    let t = 0

    const spawn = (x = Math.random() * w, y = Math.random() * h, burst = 0): P => {
      const a = Math.random() * Math.PI * 2
      const sp = burst ? 2 + Math.random() * burst : 0.2
      return { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: (Math.random() * 3) | 0, s: 0.6 + Math.random() * 1.8, life: 1 }
    }
    const resize = () => {
      const r = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = `${w}px`
      cv.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(1400, (w * h) / 900))
      parts = Array.from({ length: n }, () => spawn())
      ctx.fillStyle = '#0b0b0e'
      ctx.fillRect(0, 0, w, h)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([e]) => { state.current.visible = e.isIntersecting })
    io.observe(host)

    const pos = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
    }
    const move = (e: PointerEvent) => { pos(e); ptr.active = true }
    const down = (e: PointerEvent) => {
      pos(e)
      ptr.down = true
      ptr.active = true
      // burst: recycle some particles into an explosion
      for (let i = 0; i < 140; i++) {
        const k = (Math.random() * parts.length) | 0
        parts[k] = spawn(ptr.x, ptr.y, 9)
      }
      if (!state.current.running) frame(true)
    }
    const up = () => { ptr.down = false }
    const leave = () => { ptr.active = false; ptr.down = false; ptr.x = ptr.y = -9999 }
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    cv.addEventListener('pointerleave', leave)

    const frame = (once = false) => {
      const { mode: m, pal: pi, running: run, visible } = state.current
      if (!once && (!visible || !run)) {
        raf = requestAnimationFrame(() => frame())
        return
      }
      t += 0.006
      const colors = PALETTES[pi].c
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = m === 'web' ? 'rgba(11,11,14,0.35)' : 'rgba(11,11,14,0.09)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      const cx = ptr.active ? ptr.x : w / 2 + Math.cos(t * 2) * w * 0.2
      const cy = ptr.active ? ptr.y : h / 2 + Math.sin(t * 3) * h * 0.2
      for (const p of parts) {
        if (m === 'flow') {
          const a = (Math.sin(p.x * 0.0035 + t * 2) + Math.cos(p.y * 0.004 - t * 1.6) + Math.sin((p.x + p.y) * 0.0018 + t)) * Math.PI
          p.vx += Math.cos(a) * 0.09
          p.vy += Math.sin(a) * 0.09
        } else if (m === 'vortex') {
          const dx = cx - p.x, dy = cy - p.y
          const d = Math.sqrt(dx * dx + dy * dy) + 30
          const f = 60 / d
          p.vx += (dx / d) * f * 0.25 + (-dy / d) * f * 0.6
          p.vy += (dy / d) * f * 0.25 + (dx / d) * f * 0.6
        } else {
          p.vx += (Math.random() - 0.5) * 0.06
          p.vy += (Math.random() - 0.5) * 0.06
        }
        // pointer: repel (or attract while held)
        if (ptr.active && m !== 'vortex') {
          const dx = p.x - ptr.x, dy = p.y - ptr.y
          const d2 = dx * dx + dy * dy
          if (d2 < 22000) {
            const d = Math.sqrt(d2) + 0.01
            const f = (1 - d / 148) * (ptr.down ? -1.2 : 1.6)
            p.vx += (dx / d) * f
            p.vy += (dy / d) * f
          }
        }
        const damp = m === 'web' ? 0.96 : 0.93
        p.vx *= damp
        p.vy *= damp
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        else if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        else if (p.y > h + 10) p.y = -10
        const sp = Math.min(1, Math.hypot(p.vx, p.vy) / 4)
        ctx.fillStyle = colors[p.c]
        ctx.globalAlpha = 0.35 + sp * 0.65
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.s * (1 + sp), 0, Math.PI * 2)
        ctx.fill()
      }
      if (m === 'web') {
        ctx.lineWidth = 0.6
        const step = parts.length > 700 ? 2 : 1
        const sub = parts.filter((_, i) => i % step === 0).slice(0, 450)
        for (let i = 0; i < sub.length; i++) {
          const a = sub[i]
          for (let j = i + 1; j < sub.length; j++) {
            const b = sub[j]
            const dx = a.x - b.x, dy = a.y - b.y
            const d2 = dx * dx + dy * dy
            if (d2 < 4200) {
              ctx.globalAlpha = (1 - d2 / 4200) * 0.5
              ctx.strokeStyle = colors[a.c]
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
      }
      ctx.globalAlpha = 1
      if (!once) raf = requestAnimationFrame(() => frame())
    }
    // warm-up so the canvas has texture even before it plays
    for (let i = 0; i < 40; i++) frame(true)
    raf = requestAnimationFrame(() => frame())

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      cv.removeEventListener('pointerleave', leave)
    }
  }, [])

  const hint = MODES.find((m) => m.id === mode)!.hint
  return (
    <section id="playground" className="relative px-3 py-32 md:px-8 md:py-44" aria-labelledby="pg-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-col gap-6 px-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute"><span className="text-acid">(04)</span> Playground</p>
            <SplitReveal as="h2" id="pg-title" text="Touch the math" className="mt-5 block font-display text-[clamp(2.75rem,7vw,7rem)] font-black leading-[0.92] tracking-[-0.05em]" />
          </div>
          <p className="max-w-sm text-bone/60">
            A hand-rolled particle system in the spirit of <span className="text-bone">Proton</span>. Move to push, <span className="text-bone">hold to attract</span>, tap to burst.
          </p>
        </div>

        <div ref={wrap} className="relative h-[70svh] min-h-[420px] overflow-hidden rounded-[32px] ring-1 ring-bone/10" data-cursor="Play">
          <canvas
            ref={canvas}
            className="absolute inset-0 touch-none"
            role="img"
            aria-label={`Interactive particle simulation, ${MODES.find((m) => m.id === mode)!.label} mode`}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between md:p-6">
            <div className="pointer-events-auto flex flex-wrap gap-2 rounded-full bg-ink/60 p-1.5 backdrop-blur-xl ring-1 ring-bone/10" role="radiogroup" aria-label="Simulation mode">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${mode === m.id ? 'text-ink' : 'text-bone/70 hover:text-bone'}`}
                >
                  {mode === m.id && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  <span className="relative">{m.label}</span>
                </button>
              ))}
            </div>
            <div className="pointer-events-auto flex items-center gap-2 self-start rounded-full bg-ink/60 p-1.5 backdrop-blur-xl ring-1 ring-bone/10 md:self-auto">
              {PALETTES.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPal(i)}
                  aria-label={`${p.name} palette`}
                  aria-pressed={pal === i}
                  className="group relative h-9 w-9 rounded-full"
                >
                  <span className={`absolute inset-1 rounded-full transition-transform duration-300 group-hover:scale-110 ${pal === i ? 'ring-2 ring-bone ring-offset-2 ring-offset-ink' : ''}`} style={{ background: `conic-gradient(${p.c.join(',')},${p.c[0]})` }} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="ml-1 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone ring-1 ring-bone/20 transition-colors hover:bg-bone hover:text-ink"
                aria-pressed={!running}
              >
                {running ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
          <motion.p key={hint} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="pointer-events-none absolute left-5 top-5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/60 md:left-7 md:top-7" aria-live="polite">
            {hint}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
