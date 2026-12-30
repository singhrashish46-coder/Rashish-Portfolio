import { Fragment } from 'react'
import photo from '../hero.webp'
import face from '../face.webp'
import { focusAreas, profile } from '../data.js'
import { magnetic } from '../effects.js'
import { useGravity } from '../gravity.js'

const lines = ['Building', 'intelligent digital', 'experiences.']

export default function Hero() {
  const gravity = useGravity()
  return (
    <div className="hero" id="top">
      <div className="intro">
        <p className="role">{profile.role}</p>
        <h1 aria-label={lines.join(' ')}>
          {lines.map((line, l) => (
            <span key={line} aria-hidden="true">
              {line.split(' ').map((word, w) => (
                <Fragment key={word}>
                  {w > 0 && ' '}
                  <b>{[...word].map((c, i) => <i key={i} style={{ animationDelay: `${l * 130 + (w * 6 + i) * 28}ms` }}>{c}</i>)}</b>
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
        <p className="lead">I work across AI, deep learning, automation and full-stack development, turning ideas into useful digital experiences.</p>
        <a className="peek" href="#/lookbook">
          <img src={face} width="52" height="52" alt="" />
          <span><strong>I model too</strong>Open my lookbook</span>
          <b aria-hidden="true">→</b>
        </a>
        <div className="actions">
          <a className="btn" href="#work" {...magnetic}>Explore my work</a>
          <a className="btn ghost" href="#contact" {...magnetic}>Let’s connect</a>
        </div>
      </div>

      {/* tilt: effects.js .stage par --mx/--my deta hai (sirf mouse, reduced-motion par nahi) */}
      <div className="stage">
        <svg className="shapes" viewBox="0 0 583 590" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="blob" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#566a5e" />
              <stop offset="1" stopColor="#26342b" />
            </linearGradient>
          </defs>
          <path className="blob" fill="url(#blob)" d="M10 0C-18 130 12 270 128 390C250 515 430 540 583 465V0Z" />
          <path className="blob low" fill="#485d53" d="M330 590C390 515 480 455 583 432V590Z" />
        </svg>
        <figure className="portrait">
          <div className="float">
            <svg className="orbit" viewBox="0 0 300 120" aria-hidden="true"><ellipse cx="150" cy="60" rx="148" ry="56" /></svg>
            <span className="back" aria-hidden="true" />
            <svg className="sparks" viewBox="0 0 40 40" aria-hidden="true"><path d="M28 4l6 16M14 13l12 15M3 29l19 9" /></svg>
            {/* keel (nail) par latka frame: .hang jhoolta hai, .card mouse se tilt hota hai */}
            <div className="hang" ref={gravity.ref}>
              <div className="card">
                <img src={photo} width="1564" height="1172" alt="Rashish in a black T-shirt, sitting in a car" fetchPriority="high" />
              </div>
              <span className="nail" aria-hidden="true" />
            </div>
          </div>
        </figure>
        {gravity.ask && <button className="tilt-ask" onClick={gravity.enable}>Enable tilt</button>}
      </div>

      <ul className="strip" aria-label="Specialisations">
        {focusAreas.map(f => <li key={f.id}><a href="#focus">{f.title}</a></li>)}
      </ul>
    </div>
  )
}
