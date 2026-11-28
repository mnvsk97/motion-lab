import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from 'motion/react'
import Magnetic from './Magnetic'
import RollText from './RollText'
import { scrollToTarget } from './SmoothScroll'

const HeroScene = lazy(() => import('./HeroScene'))

function webglOK() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/** A headline line whose glyphs swell in weight under the pointer (variable font). */
function KineticLine({ text, play, delay, outline, className = '' }: { text: string; play: boolean; delay: number; outline?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className={`flex overflow-hidden pb-[0.06em] ${className}`} aria-hidden>
      {[...text].map((c, i) => (
        <motion.span
          key={i}
          className={`inline-block select-none ${outline ? 'text-stroke' : ''}`}
          initial={{ y: '115%', rotateX: -80, opacity: 0 }}
          animate={play ? { y: '0%', rotateX: 0, opacity: 1 } : undefined}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.045 }}
          whileHover={reduce ? undefined : { fontVariationSettings: '"wght" 200', y: '-6%', transition: { type: 'spring', stiffness: 400, damping: 14 } }}
          style={{ fontVariationSettings: '"wght" 900', transformOrigin: '50% 100%', transformPerspective: 600 }}
        >
          {c === ' ' ? '\u00a0' : c}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const [inView, setInView] = useState(true)
  const [gl] = useState(webglOK)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const x1 = useTransform(p, [0, 1], ['0%', '-18%'])
  const x2 = useTransform(p, [0, 1], ['0%', '22%'])
  const x3 = useTransform(p, [0, 1], ['0%', '-10%'])
  const fade = useTransform(p, [0, 0.7], [1, 0])
  const blur = useTransform(p, [0, 0.7], ['blur(0px)', 'blur(12px)'])
  const sceneY = useTransform(p, [0, 1], ['0%', '25%'])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-labelledby="hero-title">
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : sceneY }} aria-hidden>
        {gl ? (
          <Suspense fallback={<div className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,#3a1e7a,transparent_60%)]" />}>
            <HeroScene active={inView} reduced={reduce} />
          </Suspense>
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,#5b38f2_0%,#ff4f2b33_35%,transparent_65%)]" />
        )}
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-5 pb-24 md:px-10 md:pb-28"
        style={reduce ? undefined : { opacity: fade, filter: blur }}
      >
        <motion.p
          className="mb-6 max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-bone/70 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.9, duration: 1 }}
        >
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-acid align-middle" />
          An interactive field guide to the open-source animation stack
        </motion.p>

        <h1 id="hero-title" className="font-display text-[19vw] leading-[0.82] tracking-[-0.06em] md:text-[13.5vw]">
          <span className="sr-only">Make it move. Motion Lab, a showcase of open-source web animation libraries.</span>
          <motion.span className="block" style={reduce ? undefined : { x: x1 }}>
            <KineticLine text="MAKE" play={ready} delay={0.05} className="pointer-events-auto" />
          </motion.span>
          <motion.span className="flex items-end gap-[3vw]" style={reduce ? undefined : { x: x2 }}>
            <KineticLine text="IT" play={ready} delay={0.2} className="pointer-events-auto text-ember" />
            <motion.span
              aria-hidden
              className="mb-[2.2vw] hidden max-w-[20ch] font-serif text-[clamp(1rem,1.7vw,1.6rem)] italic leading-tight tracking-normal text-bone/80 md:block"
              initial={{ opacity: 0, x: -20 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 1.1, duration: 1 }}
            >
              eighteen libraries that turn code into choreography.
            </motion.span>
          </motion.span>
          <motion.span className="block text-acid" style={reduce ? undefined : { x: x3 }}>
            <KineticLine text="MOVE." play={ready} delay={0.35} className="pointer-events-auto" />
          </motion.span>
        </h1>

        <motion.div
          className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Magnetic>
            <a
              href="#libraries"
              onClick={(e) => { e.preventDefault(); scrollToTarget('#libraries') }}
              data-cursor="Explore"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-acid px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink"
            >
              <span className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
              <span className="relative"><RollText text="Explore the libraries" /></span>
              <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden" aria-hidden>
                <span className="transition-transform duration-500 group-hover:translate-y-5">↓</span>
                <span className="absolute -translate-y-5 transition-transform duration-500 group-hover:translate-y-0">↓</span>
              </span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#playground"
              onClick={(e) => { e.preventDefault(); scrollToTarget('#playground') }}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-bone ring-1 ring-bone/25 transition-colors hover:ring-bone"
            >
              <RollText text="Play with particles" />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 md:flex md:right-10"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-bone/20">
          <motion.span
            className="absolute left-0 top-0 h-6 w-px bg-acid"
            animate={reduce ? undefined : { y: [-24, 64] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
      </motion.div>
    </section>
  )
}
