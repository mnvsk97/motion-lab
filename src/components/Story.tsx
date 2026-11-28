import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useReducedMotion, type MotionValue } from 'motion/react'

const ACTS = [
  { n: '01', title: 'Ease', kicker: 'Timing is a feeling', body: 'Cubic-béziers turn linear time into intention. A slow-out says “I’ve arrived”; a fast-in says “I mean it”. anime.js, Shifty and TweenJS live here.', color: '#c6ff3d' },
  { n: '02', title: 'Spring', kicker: 'Physics beats duration', body: 'Springs have no fixed length, only stiffness, damping and mass. Interrupt them mid-flight and they stay continuous. That is Motion’s secret sauce.', color: '#ff4f2b' },
  { n: '03', title: 'Generate', kicker: 'Let code choreograph', body: 'Noise fields, particles and shaders produce motion no keyframe could. three.js, Proton and Manim render worlds from math and scripts, and your agent can write them.', color: '#8b6bff' },
]

function ActText({ i, p }: { i: number; p: MotionValue<number> }) {
  const a = ACTS[i]
  const s = i / 3
  const e = (i + 1) / 3
  const opacity = useTransform(p, i === 0 ? [0, e - 0.06, e] : i === 2 ? [s, s + 0.06, 1] : [s, s + 0.06, e - 0.06, e], i === 0 ? [1, 1, 0] : i === 2 ? [0, 1, 1] : [0, 1, 1, 0])
  const y = useTransform(p, [s, s + 0.08, e - 0.08, e], [60, 0, 0, -60])
  const clip = useTransform(p, [s, s + 0.1], ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'])
  return (
    <motion.div className="absolute inset-0 flex flex-col justify-center" style={{ opacity }}>
      <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: a.color }}>Act {a.n} / {a.kicker}</p>
      <motion.h3
        className="mt-4 font-display text-[clamp(3rem,6vw,7rem)] font-black leading-[0.9] tracking-[-0.05em]"
        style={{ clipPath: i === 0 ? undefined : clip, y: i === 0 ? 0 : y }}
      >
        {a.title}
        <span style={{ color: a.color }}>.</span>
      </motion.h3>
      <motion.p className="mt-6 max-w-md text-lg leading-relaxed text-bone/70 md:text-xl" style={{ y }}>{a.body}</motion.p>
    </motion.div>
  )
}

function Dot({ i, p }: { i: number; p: MotionValue<number> }) {
  const ang = (i / 14) * Math.PI * 2
  const r = useTransform(p, [0, 0.55, 1], [0, 30, 170])
  const spin = useTransform(p, [0, 1], [0, Math.PI * 1.5])
  const x = useTransform([r, spin] as MotionValue<number>[], ([rr, sp]: number[]) => Math.cos(ang + sp) * rr)
  const y = useTransform([r, spin] as MotionValue<number>[], ([rr, sp]: number[]) => Math.sin(ang + sp) * rr)
  const scale = useTransform(p, [0.55, 0.75], [0, 1])
  return (
    <motion.span
      className="absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full"
      style={{ x, y, scale, background: i % 3 === 0 ? '#c6ff3d' : i % 3 === 1 ? '#ff4f2b' : '#8b6bff' }}
    />
  )
}

export default function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  // Act 1: ease curve draws; a ball rides it
  const draw = useTransform(p, [0.02, 0.3], [0, 1])
  const curveOpacity = useTransform(p, [0.28, 0.4], [1, 0.12])
  // Morphing hero shape through the acts
  const radius = useTransform(p, [0, 0.33, 0.5, 0.66, 1], ['18%', '18%', '50%', '50%', '38% 62% 55% 45% / 42% 38% 62% 58%'])
  const rotate = useTransform(p, [0, 0.33, 0.66, 1], [0, 45, 180, 360])
  const scale = useTransform(p, [0, 0.15, 0.4, 0.5, 0.6, 0.7, 1], [0.4, 0.75, 0.75, 1.15, 0.88, 1, 0.7])
  const bg = useTransform(p, [0, 0.33, 0.45, 0.66, 0.8], ['#c6ff3d', '#c6ff3d', '#ff4f2b', '#ff4f2b', '#8b6bff'])
  const bigNum = useTransform(p, [0, 1], ['10%', '-30%'])
  const numText = useTransform(p, (v): string => (v < 0.33 ? '01' : v < 0.66 ? '02' : '03'))
  const bar = useTransform(p, [0, 1], [0, 1])
  // ball rides the exact drawn length of the curve
  const curve = useRef<SVGPathElement>(null)
  const pt = (t: number) => {
    const el = curve.current
    if (!el) return { x: 20, y: 380 }
    return el.getPointAtLength(t * el.getTotalLength())
  }
  const ballX = useTransform(draw, (t) => pt(t).x)
  const ballY = useTransform(draw, (t) => pt(t).y)

  return (
    <section ref={ref} className="relative" style={{ height: reduce ? 'auto' : '400vh' }} aria-label="Three acts of motion">
      <div className={`${reduce ? '' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <motion.div
          aria-hidden
          className="text-stroke pointer-events-none absolute -right-[4vw] top-[8%] font-display text-[40vw] font-black leading-none opacity-[0.07] md:top-[-4%]"
          style={{ y: bigNum }}
        >
          <motion.span>{numText}</motion.span>
        </motion.div>

        {reduce ? (
          <div className="mx-auto grid max-w-[1400px] gap-20 px-5 py-24 md:px-10">
            {ACTS.map((a) => (
              <div key={a.n}>
                <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: a.color }}>Act {a.n} / {a.kicker}</p>
                <h3 className="mt-4 font-display text-6xl font-black tracking-tight">{a.title}.</h3>
                <p className="mt-4 max-w-md text-lg text-bone/70">{a.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative mx-auto grid h-full max-w-[1400px] grid-rows-[1fr_1fr] gap-4 px-5 md:grid-cols-2 md:grid-rows-1 md:px-10">
            <div className="relative order-2 md:order-1">
              {ACTS.map((_, i) => <ActText key={i} i={i} p={p} />)}
            </div>
            <div className="relative order-1 flex items-center justify-center md:order-2" aria-hidden>
              <div className="relative aspect-square w-[min(78vw,46vh)] md:w-[min(40vw,70vh)]">
                <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M40 0H0V40" fill="none" stroke="rgba(242,239,230,0.07)" />
                    </pattern>
                  </defs>
                  <rect width="400" height="400" fill="url(#grid)" />
                  <motion.g style={{ opacity: curveOpacity }}>
                    <line x1="20" y1="380" x2="380" y2="380" stroke="rgba(242,239,230,.25)" />
                    <line x1="20" y1="380" x2="20" y2="20" stroke="rgba(242,239,230,.25)" />
                    <motion.path
                      ref={curve}
                      d="M20 380 C 77.6 20, 128 20, 380 20"
                      fill="none"
                      stroke="#c6ff3d"
                      strokeWidth="3"
                      strokeLinecap="round"
                      style={{ pathLength: draw }}
                    />
                    <motion.circle r="9" fill="#f2efe6" style={{ cx: ballX, cy: ballY }} />
                  </motion.g>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="h-1/2 w-1/2 shadow-[0_0_120px_-10px_currentColor]"
                    style={{ borderRadius: radius, rotate, scale, backgroundColor: bg, color: bg }}
                  />
                  {Array.from({ length: 14 }, (_, i) => <Dot key={i} i={i} p={p} />)}
                </div>
              </div>
            </div>
            <div className="absolute bottom-8 left-5 right-5 flex items-center gap-4 md:left-10 md:right-10">
              {ACTS.map((a) => (
                <span key={a.n} className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{a.n}</span>
              ))}
              <div className="h-px flex-1 bg-bone/15">
                <motion.div className="h-px origin-left bg-bone" style={{ scaleX: bar }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
