import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

const TEXT =
  'Animation is not decoration. It is how interfaces explain themselves: where things came from, where they went, what just changed. These open-source libraries hand that superpower to anyone who can write code, and now to the AI agents writing it with us.'
const HIGHLIGHT = new Set(['decoration.', 'explain', 'superpower', 'agents'])

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [14, 0])
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)'])
  const hl = HIGHLIGHT.has(w)
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span
        className={hl ? 'font-serif italic text-acid' : ''}
        style={{ opacity, y, filter: blur, display: 'inline-block' }}
      >
        {w}
      </motion.span>
    </span>
  )
}

/** Each word sharpens into focus as you scroll, scrubbed to scroll position. */
export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')
  return (
    <section id="story" className="relative px-5 py-32 md:px-10 md:py-48" aria-labelledby="manifesto-label">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p id="manifesto-label" className="sticky top-28 font-mono text-xs uppercase tracking-[0.25em] text-mute">
            <span className="text-acid">(01)</span> Manifesto
          </p>
        </div>
        <div ref={ref} className="md:col-span-9">
          <p className="sr-only">{TEXT}</p>
          <p aria-hidden className="font-display text-[clamp(1.75rem,4.2vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {words.map((w, i) => {
              const start = i / words.length
              return <Word key={i} w={w} progress={scrollYProgress} range={[start, start + 1 / words.length + 0.04]} />
            })}
          </p>
        </div>
      </div>
    </section>
  )
}
