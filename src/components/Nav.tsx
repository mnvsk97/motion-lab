import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import RollText from './RollText'
import Magnetic from './Magnetic'
import { scrollToTarget } from './SmoothScroll'

const LINKS = [
  ['Story', '#story'],
  ['Libraries', '#libraries'],
  ['Timeline', '#timeline'],
  ['Playground', '#playground'],
] as const

export default function Nav({ ready }: { ready: boolean }) {
  const { scrollY, scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 300)
    setScrolled(v > 40)
  })
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    scrollToTarget(href)
  }
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[100]"
      initial={{ y: -100 }}
      animate={{ y: ready && !hidden ? 0 : -100 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav
        aria-label="Primary"
        className={`mx-3 mt-3 flex items-center justify-between rounded-full px-4 py-2.5 transition-colors duration-500 md:mx-6 md:px-6 ${scrolled ? 'bg-ink/70 backdrop-blur-xl ring-1 ring-bone/10' : ''}`}
      >
        <a href="#top" onClick={(e) => go(e, '#top')} className="group flex items-center gap-2.5" aria-label="Motion Lab, back to top">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute h-4 w-4 -translate-x-1 rounded-full bg-acid transition-transform duration-500 group-hover:translate-x-1" />
            <span className="absolute h-4 w-4 translate-x-1 rounded-full border-2 border-ember transition-transform duration-500 group-hover:-translate-x-1" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            <RollText text="MOTION LAB" />
          </span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} onClick={(e) => go(e, h)} className="group font-mono text-xs uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-bone">
                <RollText text={l} />
              </a>
            </li>
          ))}
        </ul>
        <Magnetic>
          <a
            href="https://x.com/wasimships/status/2126356476700610837"
            target="_blank"
            rel="noreferrer"
            data-cursor="Open"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-bone px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-acid transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
            <span className="relative"><RollText text="The post" /></span>
            <span className="relative transition-transform duration-500 group-hover:rotate-45" aria-hidden>↗</span>
          </a>
        </Magnetic>
      </nav>
      <motion.div aria-hidden className="absolute left-0 top-0 h-[2px] w-full origin-left bg-acid" style={{ scaleX: scrollYProgress }} />
    </motion.header>
  )
}
