import { useRef } from 'react'
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion,
} from 'motion/react'

const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Infinite marquee whose speed, direction and skew respond to scroll velocity. */
function Row({ items, base, accent }: { items: string[]; base: number; accent?: boolean }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: false })
  const skew = useTransform(smooth, [-2500, 0, 2500], [12, 0, -12])
  const dir = useRef(1)
  const pct = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * base * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    x.set(x.get() + move)
  })
  const content = (
    <>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-[3vw] pr-[3vw]">
          <span className={i % 2 ? 'text-bone/25' : accent ? 'text-acid' : ''}>{t}</span>
          <span className={`inline-block h-[0.35em] w-[0.35em] rounded-full ${i % 3 === 0 ? 'bg-ember' : i % 3 === 1 ? 'bg-violet' : 'bg-acid'}`} />
        </span>
      ))}
    </>
  )
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex font-display text-[11vw] font-black leading-none tracking-tighter md:text-[7vw]" style={{ x: pct, skewX: reduce ? 0 : skew }}>
        {content}
        {content}
      </motion.div>
    </div>
  )
}

export default function VelocityMarquee() {
  const a = ['Motion', 'three.js', 'anime.js', 'Remotion', 'Manim', 'Lottie']
  const b = ['Konva', 'Babylon.js', 'Proton', 'two.js', 'Godot', 'Blender']
  return (
    <section aria-label="Featured libraries marquee" className="relative -rotate-2 space-y-2 border-y border-bone/10 bg-ink-2 py-8 md:py-12">
      <Row items={a} base={-3} accent />
      <Row items={b} base={3} />
    </section>
  )
}
