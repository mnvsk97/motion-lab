import { useCallback, useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, LayoutGroup, useMotionValue, useSpring, useTransform, useReducedMotion, animate,
} from 'motion/react'
import { LIBS, type Lib } from '../data/libs'
import SplitReveal from './SplitReveal'
import Magnetic from './Magnetic'
import RollText from './RollText'

const FILTERS = ['All', 'UI', 'Video', 'Tween', '2D', '3D', 'Engine', 'Util'] as const
type Filter = (typeof FILTERS)[number]

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n))

function Card({ lib, index, onOpen }: { lib: Lib; index: number; onOpen: (l: Lib) => void }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 })
  const gx = useTransform(mx, [0, 1], [-14, 14])
  const gy = useTransform(my, [0, 1], [-14, 14])
  const big = index % 7 === 0

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, filter: 'blur(8px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.06, layout: { type: 'spring', stiffness: 260, damping: 30 } }}
      className={`${big ? 'sm:col-span-2' : ''} [perspective:1000px]`}
    >
      <motion.button
        ref={ref}
        type="button"
        layoutId={`card-${lib.id}`}
        onClick={() => onOpen(lib)}
        data-cursor="Open"
        aria-label={`${lib.name}: ${lib.tagline} Open details`}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== 'mouse' || !ref.current) return
          const r = ref.current.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          mx.set(px)
          my.set(py)
          ref.current.style.setProperty('--mx', `${px * 100}%`)
          ref.current.style.setProperty('--my', `${py * 100}%`)
        }}
        onPointerLeave={() => { mx.set(0.5); my.set(0.5) }}
        whileTap={{ scale: 0.97 }}
        style={{ rotateX: reduce ? 0 : rx, rotateY: reduce ? 0 : ry, transformStyle: 'preserve-3d', borderRadius: 28 }}
        className="group relative flex h-[300px] w-full flex-col justify-between overflow-hidden bg-ink-2 p-6 text-left ring-1 ring-bone/10 transition-shadow duration-500 hover:ring-bone/25 md:h-[340px]"
      >
        <span aria-hidden className="card-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-50"
          style={{ background: lib.accent }}
        />
        <motion.div layoutId={`meta-${lib.id}`} className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-mute" style={{ transform: 'translateZ(30px)' }}>
          <span>{String(index + 1).padStart(2, '0')} / {lib.kind}</span>
          <span className="flex items-center gap-1.5"><span style={{ color: lib.accent }}>★</span>{fmt(lib.stars)}</span>
        </motion.div>
        <motion.span
          aria-hidden
          layoutId={`glyph-${lib.id}`}
          className="relative self-center text-[110px] leading-none md:text-[130px]"
          style={{ x: reduce ? 0 : gx, y: reduce ? 0 : gy, color: lib.accent, translateZ: 60, textShadow: `0 0 60px ${lib.accent}55` }}
        >
          <span className="inline-block transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[180deg] group-hover:scale-110">{lib.glyph}</span>
        </motion.span>
        <div className="relative" style={{ transform: 'translateZ(40px)' }}>
          <motion.h3 layoutId={`name-${lib.id}`} className="font-display text-2xl font-bold tracking-tight md:text-3xl">{lib.name}</motion.h3>
          <p className="mt-1 text-sm text-bone/60">{lib.tagline}</p>
        </div>
      </motion.button>
    </motion.li>
  )
}

function StarCount({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const c = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-US') },
    })
    return () => c.stop()
  }, [to])
  return <span ref={ref}>0</span>
}

function Detail({ lib, onClose }: { lib: Lib; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      prev?.focus({ preventScroll: true })
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 md:p-8" role="dialog" aria-modal="true" aria-labelledby={`dlg-${lib.id}`}>
      <motion.div
        className="absolute inset-0 bg-ink/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        data-cursor="Close"
      />
      <motion.div
        layoutId={`card-${lib.id}`}
        style={{ borderRadius: 32 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-ink-2 ring-1 ring-bone/15 md:grid-cols-2"
        data-lenis-prevent
      >
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden md:min-h-[520px]" style={{ background: `radial-gradient(circle at 50% 55%, ${lib.accent}33, transparent 65%)` }}>
          <motion.span
            aria-hidden
            className="absolute h-[70%] max-h-[380px] aspect-square rounded-full opacity-60"
            style={{ background: `conic-gradient(from 0deg, transparent, ${lib.accent}, transparent 40%)`, maskImage: 'radial-gradient(circle, transparent 62%, #000 63%)', WebkitMaskImage: 'radial-gradient(circle, transparent 62%, #000 63%)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
          />
          <motion.span aria-hidden layoutId={`glyph-${lib.id}`} className="relative text-[150px] leading-none md:text-[220px]" style={{ color: lib.accent, textShadow: `0 0 80px ${lib.accent}88` }}>
            {lib.glyph}
          </motion.span>
        </div>
        <div className="flex flex-col gap-6 p-7 md:p-10">
          <motion.div layoutId={`meta-${lib.id}`} className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
            <span>{lib.kind} / {lib.lang}</span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="group flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-bone/20 transition-colors hover:bg-bone hover:text-ink"
            >
              <span className="text-lg transition-transform duration-500 group-hover:rotate-90" aria-hidden>✕</span>
            </button>
          </motion.div>
          <motion.h3 layoutId={`name-${lib.id}`} id={`dlg-${lib.id}`} className="font-display text-4xl font-black tracking-tight md:text-6xl">{lib.name}</motion.h3>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="flex flex-col gap-6"
          >
            <p className="font-serif text-2xl italic text-bone/90">{lib.tagline}</p>
            <p className="leading-relaxed text-bone/70">{lib.blurb}</p>
            <dl className="grid grid-cols-2 gap-4 border-t border-bone/10 pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">GitHub stars</dt>
                <dd className="mt-1 font-display text-2xl font-bold tabular-nums" style={{ color: lib.accent }}><StarCount to={lib.stars} /></dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Best for</dt>
                <dd className="mt-1 text-sm text-bone/80">{lib.bestFor}</dd>
              </div>
            </dl>
            <Magnetic className="self-start">
              <a
                href={`https://github.com/${lib.repo}`}
                target="_blank"
                rel="noreferrer"
                data-cursor="GitHub"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink"
                style={{ background: lib.accent }}
              >
                <span className="absolute inset-0 translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative"><RollText text={lib.repo} /></span>
                <span className="relative transition-transform duration-500 group-hover:rotate-45" aria-hidden>↗</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Gallery({ onModal }: { onModal: (open: boolean) => void }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Lib | null>(null)
  const list = filter === 'All' ? LIBS : LIBS.filter((l) => l.kind === filter)
  const close = useCallback(() => setOpen(null), [])
  useEffect(() => onModal(!!open), [open, onModal])

  return (
    <section id="libraries" className="relative px-3 py-32 md:px-8 md:py-44" aria-labelledby="libraries-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col gap-8 px-2 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute"><span className="text-acid">(02)</span> The collection</p>
            <SplitReveal as="h2" id="libraries-title" text="Eighteen ways to move" className="mt-5 block max-w-[12ch] font-display text-[clamp(2.75rem,7vw,7rem)] font-black leading-[0.92] tracking-[-0.05em]" />
          </div>
          <LayoutGroup id="filters">
            <div role="group" aria-label="Filter libraries by type" className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${filter === f ? 'text-ink' : 'text-bone/70 ring-1 ring-bone/15 hover:text-bone'}`}
                >
                  {filter === f && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-acid" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <LayoutGroup id="cards">
          <motion.ul layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
            <AnimatePresence mode="popLayout">
              {list.map((lib, i) => (
                <Card key={lib.id} lib={lib} index={i} onOpen={setOpen} />
              ))}
            </AnimatePresence>
          </motion.ul>
          <AnimatePresence>{open && <Detail key={open.id} lib={open} onClose={close} />}</AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  )
}
