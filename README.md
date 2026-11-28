# Motion Lab

A single-page, motion-first showcase of the open-source web animation libraries from
[@WasimShips' post](https://x.com/wasimships/status/2126356476700610837).

**Stack:** Vite + React 19 + TypeScript + Tailwind v4 · Motion (motion.dev) · three.js via @react-three/fiber (lazy-loaded) · Lenis smooth scroll · Fontsource (fonts bundled locally).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/ with relative base (./)
npm run preview
```

## Sections & signature effects

| Section | Effect |
| --- | --- |
| Intro | 000→100 counter, letter cascade, curtain clip-path lift |
| Hero | Custom GLSL domain-warped fbm background + noise-displaced iridescent blob reacting to cursor & scroll; kinetic headline (3D char flip-in, variable-weight hover), scroll parallax + blur-out |
| Marquee | Infinite rows whose speed, direction and skew follow scroll velocity |
| Manifesto | Per-word focus/blur reveal scrubbed to scroll |
| Three Acts | 400vh pinned scene: bézier curve draws with a riding ball, shape morphs square→circle→blob, orbiting particles, clip-path title swaps |
| Gallery | Filter chips with shared-layout pill + layout reflow, 3D tilt + sheen + parallax glyph cards, shared-layout expand into accessible dialog (Esc / focus restore) linking to GitHub |
| Timeline | Vertical scroll drives a horizontal track of eras with parallax glyphs |
| Counters | Spring-eased numbers when in view (star counts from the GitHub API, Nov 27 2026) |
| Playground | Hand-rolled canvas particle system: flow field / vortex / constellation, push, hold-to-attract, tap-to-burst, palettes |
| Footer | Magnetic CTAs, letter-spacing scrub, springy variable-weight wordmark |

Global: custom spring cursor with contextual labels, magnetic buttons, roll-hover text, animated grain, scroll progress bar, hide-on-scroll nav.
`prefers-reduced-motion` disables smooth scroll, pinning, parallax and auto-play; touch devices get native cursor.
