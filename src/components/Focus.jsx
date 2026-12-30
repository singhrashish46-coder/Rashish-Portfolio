import { focusAreas } from '../data.js'

const icons = {
  ai: <path d="M8 14h14v14H8zM42 36h14v14H42zM22 21h20a7 7 0 0 1 7 7v8m-5-5 5 5 5-5M15 28v15h27" />,
  dl: <><path d="M14 16 32 24M14 16l18 24M14 48l18-24M14 48l18-8M32 24l18 8M32 40l18-8" />{[[14,16],[14,48],[32,24],[32,40],[50,32]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />)}</>,
  fs: <path d="m32 10 24 11-24 11L8 21zM8 33l24 11 24-11M8 44l24 11 24-11" />,
}

export default function Focus() {
  return (
    <section id="focus" className="focus">
      <div className="wrap">
        <div className="head rv">
          <h2>What I work on</h2>
          <p>Where most of my time goes.</p>
        </div>
        <ul className="rows">
          {focusAreas.map(f => (
            <li className="rv" key={f.id}>
              <div className="side">
                <h3>{f.title}</h3>
                <ul className="tools" aria-label={`${f.title} tools`}>
                  {f.tools.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}<span aria-hidden="true">↗</span></a></li>)}
                </ul>
              </div>
              <div className="about-area">
                <p>{f.text}</p>
                <ul className="topics">{f.tags.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
              <svg viewBox="0 0 64 64" aria-hidden="true">{icons[f.id]}</svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
