import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react'
import { useFinePointer } from '../hooks/useMedia'

/** Dot + lagging ring. Elements with data-cursor="Label" grow the ring and show a label. */
export default function Cursor() {
  const fine = useFinePointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })
  const [label, setLabel] = useState<string | null>(null)
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, [role="button"], input, label')
      setHover(!!t)
      setLabel(t?.dataset.cursor ?? null)
    }
    const leave = () => setHidden(true)
    const d = () => setDown(true)
    const u = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', d)
    window.addEventListener('pointerup', u)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', d)
      window.removeEventListener('pointerup', u)
    }
  }, [fine, x, y])

  if (!fine) return null
  const size = label ? 96 : hover ? 56 : 34
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
      <motion.div
        className="absolute left-0 top-0 rounded-full mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%', width: 6, height: 6, background: '#fff' }}
        animate={{ opacity: hidden || label ? 0 : 1, scale: down ? 0.5 : 1 }}
      />
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          opacity: hidden ? 0 : 1,
          scale: down ? 0.85 : 1,
          backgroundColor: label ? 'rgba(198,255,61,1)' : 'rgba(198,255,61,0)',
          borderColor: label ? 'rgba(198,255,61,0)' : hover ? 'rgba(198,255,61,0.9)' : 'rgba(242,239,230,0.45)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <span className="absolute inset-0 rounded-full border" style={{ borderColor: 'inherit' }} />
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-mono text-[11px] font-medium uppercase tracking-widest text-ink"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
