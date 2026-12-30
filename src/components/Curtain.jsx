import { useEffect, useState } from 'react'
import { nav, profile } from '../data.js'

// Intro jaisa parda: har internal link par section ka naam, peeche jump
export default function Curtain() {
  const [scene, setScene] = useState(null)
  useEffect(() => {
    let jump, done
    const onClick = e => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      e.preventDefault()
      const to = a.getAttribute('href')
      const id = to === '#/lookbook' ? 'lookbook' : to.slice(1)
      const word = nav.find(n => n[0] === id)?.[1] ?? profile.name
      clearTimeout(jump); clearTimeout(done)
      setScene({ word, key: Date.now() })
      jump = setTimeout(() => {
        history.pushState(null, '', to)
        dispatchEvent(new HashChangeEvent('hashchange'))
        requestAnimationFrame(() => {
          const el = document.getElementById(id)
          if (!el) return
          el.scrollIntoView({ behavior: 'instant' })
          el.tabIndex = -1
          el.focus({ preventScroll: true })
        })
      }, 380)
      done = setTimeout(() => setScene(null), 950)
    }
    document.addEventListener('click', onClick, true)
    return () => { document.removeEventListener('click', onClick, true); clearTimeout(jump); clearTimeout(done) }
  }, [])
  return scene && <div className="curtain" key={scene.key} aria-hidden="true"><p>{scene.word}</p></div>
}
