import { useEffect, useRef, useState } from 'react'
import portrait from '../hero.webp'

// entrance ek hi baar: lookbook se wapas aane par dobara nahi chalti
let played = false

export default function Scene() {
  const ref = useRef(null)
  const [state, setState] = useState(played ? 'seen' : '')

  useEffect(() => {
    const el = ref.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0, visible = false

    // section screen par aaye tab entrance; bahar ho to loop animations ruki rehti hain
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      el.classList.toggle('live', visible)
      if (e.intersectionRatio >= 0.3 && !played) { played = true; setState('on') }
      if (visible) onScroll()
    }, { threshold: [0, 0.3] })

    // scroll parallax: --s neeche se aate waqt -1, beech mein 0, upar jaate waqt 1
    const paint = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const s = (innerHeight / 2 - (r.top + r.height / 2)) / ((innerHeight + r.height) / 2)
      el.style.setProperty('--s', Math.max(-1, Math.min(1, s)).toFixed(3))
    }
    const onScroll = () => { if (visible && !calm) frame ||= requestAnimationFrame(paint) }

    // mouse tilt, sirf mouse wale device par
    const move = e => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - r.x) / r.width - 0.5).toFixed(3))
      el.style.setProperty('--my', ((e.clientY - r.y) / r.height - 0.5).toFixed(3))
    }
    const leave = () => { el.style.removeProperty('--mx'); el.style.removeProperty('--my') }
    const tilt = !calm && matchMedia('(pointer: fine)').matches

    watch.observe(el)
    addEventListener('scroll', onScroll, { passive: true })
    if (tilt) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave) }
    return () => {
      watch.disconnect(); cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <section className={`scene ${state}`} ref={ref} aria-labelledby="scene-title">
      <div className="scene-bg" aria-hidden="true">
        <span className="shape one" />
        <span className="shape two" />
        <span className="ambient" />
      </div>

      <div className="scene-grid">
        <figure className="scene-photo">
          <span className="ring" aria-hidden="true" />
          <span className="ring small" aria-hidden="true" />
          <div className="scene-enter">
            <div className="scene-float">
              <div className="scene-tilt">
                <img src={portrait} width="1564" height="1172" alt="Rashish in a black T-shirt, sitting in a car" loading="lazy" />
                <span className="pulse" aria-hidden="true" />
              </div>
            </div>
          </div>
        </figure>

        <div className="scene-copy">
          <h2 id="scene-title" aria-label="Model">
            {[...'Model'].map((c, i) => <i key={i} aria-hidden="true" style={{ '--i': i }}>{c}</i>)}
          </h2>
          <p><span>The other side of my work, in front of the camera.</span></p>
          <div className="scene-cta">
            <a className="btn light" href="#/lookbook">Open the lookbook<b aria-hidden="true">→</b></a>
          </div>
        </div>
      </div>
    </section>
  )
}
