import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Curtain from './components/Curtain.jsx'
import Scene from './components/Scene.jsx'
import About from './components/About.jsx'
import Focus from './components/Focus.jsx'
import Work from './components/Work.jsx'
import Modelling from './components/Modelling.jsx'
import Contact from './components/Contact.jsx'
import { usePageEffects } from './effects.js'

const getView = () => (location.hash === '#/lookbook' ? 'lookbook' : 'home')

// Intro har load/refresh par; sirf reduce-motion par nahi
const wantsIntro = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

// refresh par browser purani scroll position par na kood jaaye
history.scrollRestoration = 'manual'

export default function App() {
  const [intro, setIntro] = useState(wantsIntro)
  const endIntro = useCallback(() => setIntro(false), [])
  // hero ki animations intro khatam hone tak ruki rehti hain
  useLayoutEffect(() => { document.documentElement.classList.toggle('booting', intro) }, [intro])

  const [view, setView] = useState(getView)
  const first = useRef(true)

  useEffect(() => {
    const onHash = () => setView(getView())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  // View badalne par sahi jagah se shuru karo
  useLayoutEffect(() => {
    document.title = view === 'lookbook' ? 'Lookbook | Rashish' : 'Rashish | AI & Automation Engineer'
    const target = view === 'home' && document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else if (!first.current) scrollTo({ top: 0, behavior: 'instant' })
    first.current = false
  }, [view])

  const active = usePageEffects(view)

  return (
    <>
      {intro && <Intro onDone={endIntro} />}
      <Curtain />
      <div className="progress" aria-hidden="true" />
      <Header active={view === 'lookbook' ? 'lookbook' : active} />
      {view === 'lookbook' ? (
        <main key="lookbook" className="page"><Modelling /></main>
      ) : (
        <div key="home">
          <main>
            <Hero />
            <About />
            <Focus />
            <Scene />
            <Work />
          </main>
          <Contact />
        </div>
      )}
    </>
  )
}
