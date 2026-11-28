export type Lib = {
  id: string
  name: string
  repo: string
  kind: '2D' | '3D' | 'UI' | 'Video' | 'Tween' | 'Engine' | 'Util'
  lang: string
  stars: number
  tagline: string
  blurb: string
  bestFor: string
  accent: string
  glyph: string
}

// Star counts pulled from the GitHub API on Nov 27, 2026.
export const LIBS: Lib[] = [
  { id: 'motion', name: 'Motion', repo: 'motiondivision/motion', kind: 'UI', lang: 'TypeScript', stars: 35673, tagline: 'Springs, gestures & layout magic.', blurb: 'Formerly Framer Motion. Declarative springs, gestures, scroll-linked values and shared-layout transitions for React, JS and Vue. It powers every interaction on this page.', bestFor: 'Product UI, page transitions, micro-interactions', accent: '#c6ff3d', glyph: '◐' },
  { id: 'remotion', name: 'Remotion Skills', repo: 'remotion-dev/skills', kind: 'Video', lang: 'TypeScript', stars: 8183, tagline: 'Make real videos with React.', blurb: 'Agent skills for Remotion: describe a video, let your coding agent compose it frame-by-frame in React, then render MP4s programmatically.', bestFor: 'Agent-made video, data-driven clips, social reels', accent: '#ff4f2b', glyph: '▶' },
  { id: 'motion-canvas', name: 'Motion Canvas', repo: 'motion-canvas/motion-canvas', kind: 'Video', lang: 'TypeScript', stars: 20419, tagline: 'Explainers, written as code.', blurb: 'Generator-based TypeScript animations with a live editor and audio sync. Built for informative vector animations synchronized to a voice-over.', bestFor: 'Technical explainers, YouTube-style breakdowns', accent: '#8b6bff', glyph: '⟁' },
  { id: 'anime', name: 'anime.js', repo: 'juliangarnier/anime', kind: 'Tween', lang: 'JavaScript', stars: 75165, tagline: 'The lightweight do-everything engine.', blurb: 'Animates CSS, SVG, DOM attributes and JS objects with timelines, staggering and a tiny API. A modern classic.', bestFor: 'SVG line drawing, staggered grids, timelines', accent: '#ff3d8b', glyph: '✳' },
  { id: 'manim', name: 'Manim', repo: 'ManimCommunity/manim', kind: 'Video', lang: 'Python', stars: 43005, tagline: 'Math, beautifully in motion.', blurb: 'The community edition of the engine behind 3Blue1Brown. Write Python scenes, render precise mathematical animation.', bestFor: 'Math & science education, equations, proofs', accent: '#3dd6ff', glyph: '∑' },
  { id: 'three', name: 'three.js', repo: 'mrdoob/three.js', kind: '3D', lang: 'JavaScript', stars: 119580, tagline: 'The web’s 3D lingua franca.', blurb: 'WebGL & WebGPU rendering for everyone. Scenes, materials, shaders, post-processing. The hero shader above runs on it.', bestFor: 'Immersive heroes, product viewers, shaders', accent: '#f5f5f0', glyph: '△' },
  { id: 'lottie', name: 'lottie-web', repo: 'airbnb/lottie-web', kind: 'Util', lang: 'JavaScript', stars: 32622, tagline: 'After Effects, shipped as JSON.', blurb: 'Plays Bodymovin-exported After Effects animations natively on the web: crisp, scalable and scriptable.', bestFor: 'Designer-made icons, onboarding, loaders', accent: '#00e0a4', glyph: '◎' },
  { id: 'konva', name: 'Konva', repo: 'konvajs/konva', kind: '2D', lang: 'TypeScript', stars: 15037, tagline: 'Interactive 2D canvas, scene-graph style.', blurb: 'A canvas framework with layers, shapes, drag & drop, filters and tweening, with first-class React bindings.', bestFor: 'Editors, diagrams, whiteboards, games', accent: '#ffb02e', glyph: '▢' },
  { id: 'babylon', name: 'Babylon.js', repo: 'BabylonJS/Babylon.js', kind: 'Engine', lang: 'TypeScript', stars: 26486, tagline: 'A full 3D engine in the browser.', blurb: 'Physics, PBR, WebXR, node-material editor and a powerful inspector. Microsoft-backed and production-proven.', bestFor: 'Web games, configurators, XR', accent: '#bb464b', glyph: '⬡' },
  { id: 'proton', name: 'Proton', repo: 'drawcall/Proton', kind: '2D', lang: 'JavaScript', stars: 2551, tagline: 'Particles with personality.', blurb: 'A lightweight particle engine with emitters, behaviours and multiple renderers: fire, smoke, sparks and swarms.', bestFor: 'Celebrations, ambient FX, generative art', accent: '#ff7a1a', glyph: '✺' },
  { id: 'two', name: 'two.js', repo: 'jonobr1/two.js', kind: '2D', lang: 'JavaScript', stars: 8791, tagline: 'One drawing API, three renderers.', blurb: 'A renderer-agnostic 2D drawing API: SVG, Canvas or WebGL with the same scene code. Lovely for motion graphics.', bestFor: 'Vector motion graphics, generative posters', accent: '#7cf0ff', glyph: '◇' },
  { id: 'godot', name: 'Godot', repo: 'godotengine/godot', kind: 'Engine', lang: 'C++', stars: 120978, tagline: 'The open game engine.', blurb: 'A feature-packed, MIT-licensed 2D/3D engine with its own scripting language and web export.', bestFor: 'Games, interactive installations', accent: '#478cbf', glyph: '◈' },
  { id: 'blender', name: 'Blender', repo: 'blender/blender', kind: '3D', lang: 'C++', stars: 22637, tagline: 'The whole 3D pipeline, free.', blurb: 'Modeling, rigging, simulation, rendering and compositing, fully scriptable with Python, so agents can drive it too.', bestFor: 'Cinematic renders, assets for the web', accent: '#ea7600', glyph: '◉' },
  { id: 'lume', name: 'Lume', repo: 'lume/lume', kind: '3D', lang: 'TypeScript', stars: 1596, tagline: '3D as HTML elements.', blurb: 'Custom elements for 3D graphics: write <lume-box> in HTML and get WebGL, with CSS3D mixing in.', bestFor: 'Declarative 3D in plain HTML', accent: '#d48bff', glyph: '⬢' },
  { id: 'shifty', name: 'Shifty', repo: 'jeremyckahn/shifty', kind: 'Tween', lang: 'TypeScript', stars: 1622, tagline: 'A tiny, blazing tween core.', blurb: 'A fast, dependency-free tweening engine with Promise support. The low-level heart of many animation tools.', bestFor: 'Building your own animation tools', accent: '#9dff8a', glyph: '≈' },
  { id: 'tweenjs', name: 'TweenJS', repo: 'CreateJS/TweenJS', kind: 'Tween', lang: 'JavaScript', stars: 3595, tagline: 'Chainable tweens, old-school solid.', blurb: 'Part of the CreateJS suite: simple chained tweens for properties of any object.', bestFor: 'Canvas ads, legacy interactive content', accent: '#ffd84d', glyph: '⇢' },
  { id: 'ola', name: 'Ola', repo: 'franciscop/ola', kind: 'Util', lang: 'JavaScript', stars: 1900, tagline: 'Smooth numbers, nothing else.', blurb: 'A tiny library that smoothly interpolates numbers over time. Perfect for counters and live values.', bestFor: 'Counters, dashboards, live metrics', accent: '#ff9ecb', glyph: '∿' },
  { id: 'gifenc', name: 'gifenc', repo: 'mattdesl/gifenc', kind: 'Util', lang: 'JavaScript', stars: 398, tagline: 'GIFs, encoded fast.', blurb: 'A fast, lightweight GIF encoder with palette quantization, ideal for exporting generative loops.', bestFor: 'Exporting canvas loops & sketches', accent: '#b8ff6b', glyph: '▤' },
]

export const TOTAL_STARS = LIBS.reduce((a, l) => a + l.stars, 0)
