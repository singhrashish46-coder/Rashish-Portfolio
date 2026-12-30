import { href, links, nav, profile } from '../data.js'

const title = ['Have', 'an', 'idea?', 'Let’s', 'build', 'something', 'meaningful.']

export default function Contact() {
  // data.js mein links daalte hi yahan unki rows apne aap aa jaati hain
  const rows = links.length > 0
    ? links.map(([name, url]) => ({ name, url }))
    : [
        { name: 'See what I work on', note: 'AI, deep learning and full-stack', url: '#focus' },
        { name: 'Open lookbook', note: 'My model portfolio', url: '#/lookbook' },
      ]

  return (
    <footer>
      <section id="contact" className="contact">
        <div className="wrap">
          <div className="close">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2 className="rv" aria-label={title.join(' ')}>
                {title.map((word, i) => (
                  <span key={word} aria-hidden="true">
                    <span className={`mask-item${word === 'meaningful.' ? ' accent' : ''}`}><i style={{ '--d': `${i * 80}ms` }}>{word}</i></span>{' '}
                  </span>
                ))}
              </h2>
            </div>
            <div className="panel rv">
              {links.length === 0 && <p>Email and social links will be listed here soon. Until then, have a look around.</p>}
              <ul>
                {rows.map(r => (
                  <li key={r.name}>
                    <a href={r.url}>
                      <span><strong>{r.name}</strong>{r.note && <small>{r.note}</small>}</span>
                      <b aria-hidden="true">→</b>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="signature seq" aria-hidden="true">
            {[...profile.name.toUpperCase()].map((c, i) => <span key={i} style={{ '--i': i }}><i>{c}</i></span>)}
          </p>

          <div className="foot">
            <p>© {profile.year} {profile.name}</p>
            <nav aria-label="Footer">
              {nav.filter(([id]) => id !== 'contact').map(([id, label]) => <a key={id} href={href(id)}>{label}</a>)}
              <a className="up" href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </nav>
          </div>
        </div>
      </section>
    </footer>
  )
}
