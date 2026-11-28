import { motion, useReducedMotion, type Variants } from 'motion/react'
import { useMemo, type ElementType } from 'react'

type Props = {
  text: string
  as?: ElementType
  className?: string
  by?: 'char' | 'word'
  delay?: number
  stagger?: number
  once?: boolean
  play?: boolean
  id?: string
}

/** Masked, staggered reveal of chars or words when scrolled into view (or when `play` flips true). */
export default function SplitReveal({ text, as: Tag = 'span', className = '', by = 'char', delay = 0, stagger, once = true, play, id }: Props) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const st = stagger ?? (by === 'char' ? 0.028 : 0.07)
  const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: st, delayChildren: delay } } }
  const child: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : {
        hidden: { y: '110%', rotate: 8, opacity: 0 },
        show: { y: '0%', rotate: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
      }
  const controlled = play !== undefined
  const MotionTag = useMemo(() => motion.create(Tag), [Tag])
  return (
    <MotionTag
      id={id}
      className={className}
      aria-label={text}
      variants={parent}
      initial="hidden"
      {...(controlled ? { animate: play ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once, amount: 0.4 } })}
    >
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {by === 'word' ? (
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span className="inline-block origin-bottom-left" variants={child}>{w}</motion.span>
            </span>
          ) : (
            [...w].map((c, ci) => (
              <span key={ci} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <motion.span className="inline-block origin-bottom-left" variants={child}>{c}</motion.span>
              </span>
            ))
          )}
          {wi < words.length - 1 && '\u00a0'}
        </span>
      ))}
    </MotionTag>
  )
}
