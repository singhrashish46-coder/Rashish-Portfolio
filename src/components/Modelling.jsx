import { useRef, useState } from 'react'
import portrait from '../hero.webp'

// src/assets/modeling/ mein daali har photo apne aap yahan aati hai.
const files = import.meta.glob('../assets/modeling/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', { eager: true, import: 'default' })
const photos = Object.keys(files).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(k => files[k])

const label = i => `Look ${String(i + 1).padStart(2, '0')}`

export default function Modelling() {
  const dialog = useRef(null)
  const [at, setAt] = useState(0)
  const touch = useRef(0)
  const shown = photos.length ? photos : [portrait]
  const open = i => { setAt(i); dialog.current.showModal() }
  const step = d => setAt(i => (i + d + shown.length) % shown.length)

  return (
    <section id="lookbook" className="lookbook">
      <div className="wrap">
        <div className="head rv">
          <h1 className="title" aria-label="Lookbook">{[...'Lookbook'].map((c, i) => <i aria-hidden="true" key={i} style={{ animationDelay: `${i * 55}ms` }}>{c}</i>)}</h1>
          <p>My model portfolio. {photos.length ? 'Select a photo to see it full size.' : 'More photos coming soon.'}</p>
        </div>
        <ul className="gallery">
          {shown.map((src, i) => (
            <li className="rv" key={src} style={{ '--i': i % 3 }}>
              <button className={photos.length ? '' : 'me'} onClick={() => open(i)} aria-label={`Open photo ${i + 1}`}>
                <img src={src} alt={`Rashish, photo ${i + 1}`} loading="lazy" />
                <span aria-hidden="true">{label(i)}<b>View</b></span>
              </button>
            </li>
          ))}
          {!photos.length && [1, 2].map(i => (
            <li className="soon rv" key={i} aria-hidden="true" style={{ '--i': i }}>
              <p>Coming soon</p>
              <span>{label(i)}</span>
            </li>
          ))}
        </ul>
        <a className="btn light ghost back" href="#top">Back to home</a>
      </div>

      <dialog ref={dialog} className="viewer" aria-label="Photo viewer"
        onClick={e => e.target === dialog.current && dialog.current.close()}
        onTouchStart={e => { touch.current = e.touches[0].clientX }}
        onTouchEnd={e => { const d = e.changedTouches[0].clientX - touch.current; if (shown.length > 1 && Math.abs(d) > 50) step(d < 0 ? 1 : -1) }}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
        <img key={at} src={shown[at]} alt={`Rashish, photo ${at + 1}`} />
        <div>
          {shown.length > 1 && <><button onClick={() => step(-1)}>Previous</button><button onClick={() => step(1)}>Next</button></>}
          {shown.length > 1 && <span aria-live="polite">{at + 1} of {shown.length}</span>}
          <button onClick={() => dialog.current.close()}>Close</button>
        </div>
      </dialog>
    </section>
  )
}
