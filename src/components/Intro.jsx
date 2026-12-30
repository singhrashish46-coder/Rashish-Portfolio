import { useEffect, useState } from 'react'
import { focusAreas, profile } from '../data.js'
import face from '../face.webp'

const words = [...focusAreas.map(f => f.title), 'Model']
const STEP = 0.46
const NAME_AT = words.length * STEP

// Opening: ek ek karke chaar pehchaan, phir naam, phir parda upar.
export default function Intro({ onDone }) {
  const [ready, setReady] = useState(false)

  // font aane ke baad hi animation shuru, warna beech mein font badalta hai
  useEffect(() => {
    let live = true
    const go = () => live && setReady(true)
    const cap = setTimeout(go, 1200) // slow net par bhi atke nahi
    document.fonts.load('800 1em "Bricolage Grotesque Variable"').then(go, go)
    const onKey = e => e.key === 'Escape' && onDone()
    addEventListener('keydown', onKey)
    return () => { live = false; clearTimeout(cap); removeEventListener('keydown', onKey) }
  }, [onDone])

  // animationend na aaye (background tab waghera) to bhi intro band ho
  useEffect(() => {
    if (!ready) return
    const fallback = setTimeout(onDone, (NAME_AT + 2.6) * 1000)
    return () => clearTimeout(fallback)
  }, [ready, onDone])

  return (
    <div className={`intro-screen${ready ? ' ready' : ''}`} style={{ '--name': `${NAME_AT}s`, '--step': `${STEP}s` }}
      onClick={onDone} onAnimationEnd={e => e.target === e.currentTarget && onDone()}>
      {ready && (
        <div className="stagebox" aria-hidden="true">
          {words.map((w, i) => <p className="cut" style={{ '--d': `${i * STEP}s` }} key={w}>{w}</p>)}
          <img className="face" src={face} alt="" style={{ '--d': `${(words.length - 1) * STEP}s` }} />
          <div className="sign">
            <p className="name">
              {[...profile.name].map((c, i) => <span key={i}><i style={{ '--i': i }}>{c}</i></span>)}
            </p>
            <p className="who">{profile.role}</p>
          </div>
          <div className="load" />
        </div>
      )}
      <button onClick={onDone} aria-label="Skip intro">Intro</button>
    </div>
  )
}
