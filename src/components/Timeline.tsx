import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useReducedMotion, type MotionValue } from 'motion/react'

const ERAS = [
  { y: '1987', t: 'The GIF', d: 'Eight bits of looping joy. The first time the web blinked back.', c: '#ffd84d', s: '▤' },
  { y: '1996', t: 'Flash', d: 'Timelines, tweens and intros you could skip. Motion design goes mainstream.', c: '#ff4f2b', s: 'ϟ' },
  { y: '2009', t: 'CSS Transitions', d: 'The browser learns to interpolate. Hover states get a soul.', c: '#3dd6ff', s: '⇢' },
  { y: '2010', t: 'WebGL + three.js', d: 'The GPU arrives in the tab. Shaders become a design tool.', c: '#f5f5f0', s: '△' },
  { y: '2015', t: 'After Effects → Lottie', d: 'Designers export, developers play. Handoff becomes a JSON file.', c: '#00e0a4', s: '◎' },
  { y: '2018', t: 'Springs & Layout', d: 'Framer Motion makes physics declarative. Layout morphs for free.', c: '#c6ff3d', s: '◐' },
  { y: '2026', t: 'Agents that animate', d: 'Describe the motion; an agent writes the Remotion, Manim or shader code.', c: '#8b6bff', s: '✳' },
]

function Panel({ e, i, p }: { e: (typeof ERAS)[number]; i: number; p: MotionValue<number> }) {
  const center = (i + 0.5) / ERAS.length
  const glyphX = useTransform(p, [center - 0.3, center + 0.3], ['60%', '-60%'])
  const rot = useTransform(p, [center - 0.3, center + 0.3], [-25, 25])
  return (
    <article className="relative flex h-[62svh] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[32px] bg-ink-2 p-7 ring-1 ring-bone/10 sm:w-[60vw] md:w-[40vw] md:p-10">
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -top-6 right-2 text-[30vh] leading-none opacity-20"
        style={{ x: glyphX, rotate: rot, color: e.c }}
      >
        {e.s}
      </motion.span>
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Era {String(i + 1).padStart(2, '0')}</span>
      <div className="relative">
        <p className="font-display text-[clamp(4rem,10vw,9rem)] font-black leading-none tracking-[-0.06em]" style={{ color: e.c }}>{e.y}</p>
        <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">{e.t}</h3>
        <p className="mt-3 max-w-sm text-bone/65">{e.d}</p>
      </div>
    </article>
  )
}

/** Vertical scroll drives a horizontal track of eras. */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 })
  const x = useTransform(p, (v) => {
    const el = track.current
    if (!el) return 0
    const max = el.scrollWidth - window.innerWidth
    return -v * Math.max(0, max)
  })
  const titleX = useTransform(p, [0, 1], ['0%', '-40%'])

  if (reduce) {
    return (
      <section id="timeline" className="px-5 py-32 md:px-10" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="mb-12 font-display text-5xl font-black tracking-tight">A short history of moving pixels</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {ERAS.map((e) => (
            <article key={e.y} className="rounded-3xl bg-ink-2 p-8 ring-1 ring-bone/10">
              <p className="font-display text-6xl font-black" style={{ color: e.c }}>{e.y}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{e.t}</h3>
              <p className="mt-2 text-bone/65">{e.d}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="timeline" ref={ref} className="relative" style={{ height: `${ERAS.length * 70 + 60}vh` }} aria-labelledby="timeline-title">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <motion.h2
          id="timeline-title"
          className="mb-8 whitespace-nowrap px-5 font-display text-[clamp(2.5rem,8vw,8rem)] font-black leading-none tracking-[-0.05em] md:px-10"
          style={{ x: titleX }}
        >
          <span className="text-acid">(03)</span> A short history of <span className="font-serif font-normal italic tracking-normal">moving pixels</span> →
        </motion.h2>
        <motion.div ref={track} className="flex w-max gap-4 px-5 md:gap-6 md:px-10" style={{ x }}>
          {ERAS.map((e, i) => <Panel key={e.y} e={e} i={i} p={p} />)}
        </motion.div>
      </div>
    </section>
  )
}
