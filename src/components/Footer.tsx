import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Magnetic from './Magnetic'
import RollText from './RollText'
import { scrollToTarget } from './SmoothScroll'

const BIG = 'MOTION LAB'

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-35%', '0%'])
  const spread = useTransform(scrollYProgress, [0.3, 1], ['-0.12em', '-0.04em'])

  return (
    <footer ref={ref} className="relative overflow-hidden px-5 pb-6 pt-32 md:px-10" aria-labelledby="footer-cta">
      <motion.div style={reduce ? undefined : { y }}>
        <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute"><span className="text-acid">(05)</span> Your move</p>
            <h2 id="footer-cta" className="mt-6 font-display text-[clamp(2.5rem,6vw,6rem)] font-black leading-[0.95] tracking-[-0.05em]">
              Pick a library.<br />
              <span className="font-serif font-normal italic tracking-normal text-acid">Ship something</span> that moves.
            </h2>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnetic strength={0.5}>
                <a
                  href="https://github.com/motiondivision/motion"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Start"
                  className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-acid text-center font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink md:h-44 md:w-44"
                >
                  <span className="absolute inset-0 scale-0 rounded-full bg-bone transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100" />
                  <span className="relative">Start with<br />Motion ↗</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.5}>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#top')}
                  className="group flex h-36 w-36 items-center justify-center rounded-full font-mono text-[11px] uppercase tracking-[0.18em] ring-1 ring-bone/25 transition-colors hover:bg-bone hover:text-ink md:h-44 md:w-44"
                >
                  <span className="flex flex-col items-center gap-2">
                    <span className="text-xl transition-transform duration-500 group-hover:-translate-y-1" aria-hidden>↑</span>
                    Back to top
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-5 md:pt-16">
            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Source</p>
              <ul className="space-y-2">
                <li><a className="group text-bone/80 hover:text-bone" href="https://x.com/wasimships/status/2126356476700610837" target="_blank" rel="noreferrer"><RollText text="Original post ↗" /></a></li>
                <li><a className="group text-bone/80 hover:text-bone" href="https://x.com/wasimships" target="_blank" rel="noreferrer"><RollText text="@WasimShips ↗" /></a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Built with</p>
              <ul className="space-y-2">
                {[['Motion', 'motiondivision/motion'], ['three.js', 'mrdoob/three.js'], ['R3F', 'pmndrs/react-three-fiber'], ['Lenis', 'darkroomengineering/lenis']].map(([n, r]) => (
                  <li key={r}><a className="group text-bone/80 hover:text-bone" href={`https://github.com/${r}`} target="_blank" rel="noreferrer"><RollText text={`${n} ↗`} /></a></li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-24 select-none" aria-hidden>
          <motion.p
            className="flex justify-between font-display text-[11vw] font-black leading-[0.8]"
            style={{ letterSpacing: reduce ? '-0.04em' : spread }}
          >
            {[...BIG].map((c, i) => (
              <motion.span
                key={i}
                className={`inline-block ${i >= 7 ? 'text-acid' : ''}`}
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={reduce ? undefined : { y: '-12%', fontVariationSettings: '"wght" 300', transition: { type: 'spring', stiffness: 300, damping: 10 } }}
                style={{ fontVariationSettings: '"wght" 900' }}
              >
                {c === ' ' ? '\u00a0' : c}
              </motion.span>
            ))}
          </motion.p>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-bone/10 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-mute sm:flex-row">
          <span>© 2026 Motion Lab · An homage, not affiliated with any project</span>
          <span>Star counts via GitHub, Nov 27 2026</span>
        </div>
      </motion.div>
    </footer>
  )
}
