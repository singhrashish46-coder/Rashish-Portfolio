import { Fragment } from 'react'
import { profile } from '../data.js'

const notes = [
  ['What I enjoy building', 'Digital experiences that are useful: ideas taken from a rough thought to something people can open and use.'],
  ['Technical interests', 'AI systems, back-end and front-end development, deep learning, mathematics and physics.'],
  ['Current focus', `Building with AI and automation while preparing for ${profile.exam}.`],
]

// Scroll ke saath shabd ek ek karke focus mein aate hain; accent wala hissa sage rang mein
function Reading({ text, accent, className }) {
  const words = text.split(' ')
  const from = text.slice(0, text.indexOf(accent)).split(' ').length - 1
  const to = from + accent.split(' ').length
  return (
    <p className={`reading ${className}`} data-progress="read" style={{ '--n': words.length }}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className={i >= from && i < to ? 'accent' : undefined} style={{ '--i': i }}>{w}</span>{' '}
        </Fragment>
      ))}
    </p>
  )
}

export default function About() {
  const first = `${profile.ageInWords},`
  const second = 'and of course, building.'

  return (
    <section id="about" className="about">
      <div className="wrap">
        <h2 className="statement rv" aria-label={`${first} ${second}`}>
          <span className="line" aria-hidden="true">
            {[...first].map((c, i) => <span className="mask-item" key={i}><i style={{ '--d': `${i * 45}ms` }}>{c}</i></span>)}
          </span>
          <span className="line second" aria-hidden="true">
            {second.split(' ').map((word, i) => (
              <span className="mask-item" key={word}><i style={{ '--d': `${500 + i * 110}ms` }}>{word}</i></span>
            ))}
          </span>
        </h2>

        <Reading className="huge" accent={profile.role} text={`I’m ${profile.name}, a ${profile.age}-year-old ${profile.role}.`} />
        <Reading className="large" accent="AI engineering and AI automation." text="I’ve been working in full-stack development, and I have experience in AI engineering and AI automation." />

        <ul className="stack">
          {notes.map(([term, text], i) => (
            <li key={term} style={{ '--k': i }}>
              <h3>{term}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
