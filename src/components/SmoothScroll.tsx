import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'

declare global {
  interface Window { __lenis?: Lenis }
}

export function scrollToTarget(target: string | number) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null
  if (window.__lenis) {
    window.__lenis.scrollTo(el ?? (target as number), { duration: 1.6 })
  } else if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
  }
  if (el) {
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

export default function SmoothScroll({ locked }: { locked: boolean }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true })
    window.__lenis = lenis
    let id = 0
    const raf = (t: number) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [reduce])

  useEffect(() => {
    const l = window.__lenis
    if (locked) {
      l?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      l?.start()
      document.documentElement.style.overflow = ''
    }
  }, [locked])
  return null
}
