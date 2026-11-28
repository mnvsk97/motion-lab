import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { LIBS, TOTAL_STARS } from '../data/libs'

const STATS = [
  { v: LIBS.length, suffix: '', label: 'Libraries in the lab', dec: 0 },
  { v: TOTAL_STARS / 1000, suffix: 'k', label: 'Combined GitHub stars', dec: 0 },
  { v: 4.6, suffix: 'k', label: 'Bookmarks on the original post', dec: 1 },
  { v: 60, suffix: 'fps', label: 'The only frame rate that counts', dec: 0 },
]

function Num({ v, dec, suffix }: { v: number; dec: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    if (reduce) { el.textContent = v.toFixed(dec); return }
    const c = animate(0, v, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => { el.textContent = x.toFixed(dec) } })
    return () => c.stop()
  }, [inView, v, dec, reduce])
  return (
    <span className="tabular-nums">
      <span ref={ref}>{(0).toFixed(dec)}</span>
      <span className="text-acid">{suffix}</span>
    </span>
  )
}

export default function Counters() {
  return (
    <section aria-label="Lab statistics" className="border-y border-bone/10 px-5 py-24 md:px-10 md:py-32">
      <dl className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="relative flex flex-col-reverse gap-3 border-l border-bone/15 pl-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{s.label}</dt>
            <dd className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-none tracking-[-0.05em]">
              <Num v={s.v} dec={s.dec} suffix={s.suffix} />
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  )
}
