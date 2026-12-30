import { focusAreas, projects } from '../data.js'

function Project({ p, n }) {
  return (
    <article className="case rv">
      {p.image && <div className="shot"><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /></div>}
      <div className="info">
        <p className="meta">{String(n).padStart(2, '0')}{p.category && `, ${p.category}`}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tech?.length > 0 && <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>}
        <div className="actions">
          {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
          {p.github && <a className="btn ghost" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="wrap">
        <div className="head rv">
          <h2>Selected projects</h2>
          <p>Things I’ve built, with links to try them.</p>
        </div>
        {projects.length > 0
          ? <div className="cases">{projects.map((p, i) => <Project key={p.title} p={p} n={i + 1} />)}</div>
          : (
            <div className="empty rv">
              <div>
              <h3>Projects are being written up.</h3>
              <p>I’m still writing these up. For now, here is what I work on.</p>
              <a className="btn light" href="#focus">See what I work on</a>
              </div>
              <ul>{focusAreas.map(f => <li key={f.id}><a href="#focus">{f.title}</a></li>)}</ul>
            </div>
          )}
      </div>
    </section>
  )
}
