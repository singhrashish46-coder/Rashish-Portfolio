import { useEffect, useState } from 'react'
import { href, nav, profile } from '../data.js'

export default function Header({ active }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    const wide = matchMedia('(min-width: 800px)')
    const onWide = () => wide.matches && setOpen(false)
    addEventListener('keydown', onKey)
    const onOutside = e => !e.target.closest('.bar') && setOpen(false)
    const onHash = () => setOpen(false)
    addEventListener('pointerdown', onOutside)
    addEventListener('hashchange', onHash)
    wide.addEventListener('change', onWide)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onOutside)
      removeEventListener('hashchange', onHash)
      wide.removeEventListener('change', onWide)
    }
  }, [])

  const link = ([id, label]) => (
    <a key={id} href={href(id)} onClick={() => setOpen(false)}
      className={id === 'contact' ? 'cta' : ''} aria-current={active === id ? 'true' : undefined}>
      {id === 'contact' ? 'Contact me' : label}
    </a>
  )

  return (
    <header className="bar">
      <a className="brand" href="#top" onClick={() => setOpen(false)}>{profile.name}</a>
      <button className="menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" aria-label="Main" className={open ? 'open' : ''}>
        <div className="links">{nav.filter(([id]) => id !== 'contact').map(link)}</div>
        {nav.filter(([id]) => id === 'contact').map(link)}
      </nav>
    </header>
  )
}
