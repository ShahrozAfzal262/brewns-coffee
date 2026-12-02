import { useEffect, useState } from 'react'
import { BrewnsBag } from './Products.jsx'

/* Same order as the reference:
   count 000 → 100 while the cup fills
   → the counter goes and the cup drains to half
   → the bag drops onto the cup
   → the hero starts (bag + cup grow out of this spot) while this screen
     fades away on top of it. */
function Preloader({ onReveal, onDone }) {
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState('count') // count | drain | drop | fade

  useEffect(() => {
    const duration = 2000
    const start = performance.now()
    let frame
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const value = Math.round((1 - Math.pow(1 - t, 3)) * 100)
      setCount(value)
      // move on as soon as 100 shows, not when the easing tail ends
      if (value < 100) frame = requestAnimationFrame(tick)
      else setTimeout(() => setPhase('drain'), 120)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const next = { drain: ['drop', 170], drop: ['fade', 120] }[phase]
    if (next) {
      const t = setTimeout(() => setPhase(next[0]), next[1])
      return () => clearTimeout(t)
    }
    if (phase === 'fade') {
      onReveal()
      const t = setTimeout(onDone, 500)
      return () => clearTimeout(t)
    }
  }, [phase, onReveal, onDone])

  const fill = phase === 'count' ? count : 45

  return (
    <div className={`preloader is-${phase}`} aria-label="Loading">
      <div className="preloader__count">{String(count).padStart(3, '0')}</div>
      <div className="preloader__drop">
        <div className="preloader__cup">
          <div className="preloader__inner">
            <div className="preloader__fill" style={{ height: `${fill}%` }} />
          </div>
        </div>
        <div className="preloader__bag">
          <BrewnsBag />
        </div>
      </div>
      <div className="preloader__logo">brewns</div>
    </div>
  )
}

export default Preloader
