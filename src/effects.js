import { useEffect, useState } from 'react'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function usePageEffects(view) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const sections = [...document.querySelectorAll('section[id]')]
    let frame = 0
    const tracked = [...document.querySelectorAll('[data-progress]')]
    const update = () => {
      frame = 0
      // 0 jab element neeche se aata hai, 1 jab screen ke beech tak pahunchta hai
      if (!calm()) tracked.forEach(el => {
        // 'own': element poora screen par aate hi 1, taaki page ke end par bhi poora dikhe
        const mode = el.dataset.progress
        const top = el.getBoundingClientRect().top
        // 'read': padhne ki speed se, neeche se screen ke beech tak
        const p = mode === 'read'
          ? (innerHeight * 0.88 - top) / (el.offsetHeight + innerHeight * 0.3)
          : (innerHeight - top) / (mode === 'own' ? el.offsetHeight : innerHeight * 0.6)
        el.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(3))
      })
      const max = document.documentElement.scrollHeight - innerHeight
      document.querySelector('.progress')?.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(4) : 0)
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const visible = sections.filter(s => !s.closest('[hidden]'))
      const current = atEnd ? visible.at(-1) : visible.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.4).at(-1)
      setActive(current?.id ?? '')
      if (!calm()) document.querySelector('.stage')?.style.setProperty('--shift', `${Math.min(scrollY, 700) * 0.06}px`)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)

    // cursor ki position (-0.5 se 0.5) CSS ko --mx/--my mein
    const zones = '.stage,.rows>li,.stack>li,.empty,.contact'
    let pending = 0, last
    const move = ev => { last = ev; pending ||= requestAnimationFrame(paint) }
    const paint = () => {
      pending = 0
      const ev = last
      const el = ev.target.closest?.(zones)
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((ev.clientX - r.x) / r.width - 0.5).toFixed(3))
      el.style.setProperty('--my', ((ev.clientY - r.y) / r.height - 0.5).toFixed(3))
    }
    const out = ev => {
      const el = ev.target.closest?.(zones)
      if (el && !el.contains(ev.relatedTarget)) { el.style.removeProperty('--mx'); el.style.removeProperty('--my') }
    }
    if (!calm() && matchMedia('(pointer: fine)').matches) {
      document.addEventListener('pointermove', move)
      document.addEventListener('pointerout', out)
    }

    let reveal
    if (!calm()) {
      document.documentElement.classList.add('js')
      reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('see'); reveal.unobserve(e.target) }
      }), { threshold: 0.12 })
      document.querySelectorAll('.rv, .seq').forEach(el => reveal.observe(el))
    }
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); reveal?.disconnect(); cancelAnimationFrame(pending); document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out) }
  }, [view])
  return active
}

export const magnetic = {
  onMouseMove: e => {
    if (!matchMedia('(pointer: fine)').matches || calm()) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.1}px ${(e.clientY - r.y - r.height / 2) * 0.2}px`
  },
  onMouseLeave: e => { e.currentTarget.style.translate = '' },
}
