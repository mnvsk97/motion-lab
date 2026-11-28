import { useCallback, useState } from 'react'
import SmoothScroll from './components/SmoothScroll'
import Cursor from './components/Cursor'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Hero from './components/Hero'
import VelocityMarquee from './components/VelocityMarquee'
import Manifesto from './components/Manifesto'
import Story from './components/Story'
import Gallery from './components/Gallery'
import Timeline from './components/Timeline'
import Playground from './components/Playground'
import Counters from './components/Counters'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const [modal, setModal] = useState(false)
  const onModal = useCallback((o: boolean) => setModal(o), [])
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SmoothScroll locked={!ready || modal} />
      {!ready && <Intro onDone={() => setReady(true)} />}
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <VelocityMarquee />
        <Manifesto />
        <Story />
        <Gallery onModal={onModal} />
        <Timeline />
        <Counters />
        <Playground />
      </main>
      <Footer />
    </>
  )
}
