import { useEffect, useRef, useState } from 'react'

// Device tedha karo to frame asli gravity ki taraf latke. Sensor na ho (aam laptop) to kuch nahi hota.
export function useGravity() {
  const ref = useRef(null)
  const sensor = typeof window !== 'undefined' ? window.DeviceOrientationEvent : undefined
  // iPhone/iPad par pehle tap se permission leni padti hai
  const [ask, setAsk] = useState(() => typeof sensor?.requestPermission === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, last
    const paint = () => {
      frame = 0
      const rad = Math.PI / 180
      const b = last.beta * rad, g = last.gamma * rad
      const a = (screen.orientation?.angle ?? window.orientation ?? 0) * rad
      // gravity ka screen wala hissa (device ke x, y axis se)
      const x = Math.cos(b) * Math.sin(g), y = -Math.sin(b)
      const right = x * Math.cos(a) - y * Math.sin(a)
      const down = -(x * Math.sin(a) + y * Math.cos(a))
      // device lagbhag seedha leta ho to angle bharosemand nahi, isliye dheere dheere zero
      const strength = Math.min(1, Math.hypot(right, down) * 2)
      const roll = Math.atan2(right, down) / rad
      // ulta pakadne par frame palti na maare
      const angle = Math.abs(roll) > 120 ? 0 : Math.max(-30, Math.min(30, -roll)) * strength
      ref.current?.style.setProperty('--g', `${angle.toFixed(1)}deg`)
    }
    const onTilt = e => {
      if (e.beta == null || e.gamma == null) return
      last = e
      frame ||= requestAnimationFrame(paint)
    }
    addEventListener('deviceorientation', onTilt)
    return () => { removeEventListener('deviceorientation', onTilt); cancelAnimationFrame(frame) }
  }, [])

  const enable = () => sensor.requestPermission().then(() => setAsk(false), () => setAsk(false))
  return { ref, ask, enable }
}
