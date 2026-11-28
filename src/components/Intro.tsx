import { useEffect, useState } from 'react'
import { motion, animate, useMotionValue, useTransform, useReducedMotion } from 'motion/react'

const WORD = 'MOTION LAB'

/** Page-load sequence: counter 0→100, letters cascade in, then a curved curtain lifts. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'))
  const bar = useTransform(count, [0, 100], [0, 1])
  const [phase, setPhase] = useState<'count' | 'lift'>('count')

  useEffect(() => {
    const ctl = animate(count, 100, {
      duration: reduce ? 0.3 : 1.9,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setPhase('lift'),
    })
    return () => ctl.stop()
  }, [count, reduce])

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Motion Lab"
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-ink p-6 md:p-10"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={phase === 'lift' ? { clipPath: 'inset(0% 0% 100% 0%)' } : undefined}
      transition={{ duration: reduce ? 0.3 : 1.1, ease: [0.76, 0, 0.24, 1], delay: reduce ? 0 : 0.15 }}
      onAnimationComplete={() => phase === 'lift' && onDone()}
    >
      <div className="flex items-start justify-between font-mono text-xs uppercase tracking-[0.25em] text-mute">
        <span>Motion Lab / Vol. 01</span>
        <span className="hidden sm:block">18 libraries, 1 page</span>
      </div>

      <div className="flex justify-center">
        <h2 className="flex font-display text-[13vw] font-black leading-none tracking-tighter md:text-[11vw]" aria-hidden>
          {[...WORD].map((c, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: '100%' }}
                animate={phase === 'lift' ? { y: '-100%' } : { y: '0%' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: phase === 'lift' ? i * 0.025 : 0.2 + i * 0.06 }}
                style={{ color: c === 'L' || c === 'A' || c === 'B' ? 'var(--color-acid)' : undefined }}
              >
                {c === ' ' ? '\u00a0' : c}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      <div className="flex items-end justify-between">
        <div className="h-px flex-1 origin-left bg-bone/15">
          <motion.div className="h-px origin-left bg-acid" style={{ scaleX: bar }} />
        </div>
        <motion.span className="ml-6 font-display text-5xl font-light tabular-nums md:text-7xl">{rounded}</motion.span>
      </div>
    </motion.div>
  )
}
