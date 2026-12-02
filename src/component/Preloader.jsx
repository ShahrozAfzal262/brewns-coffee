import { useEffect, useState } from 'react'
import { BrewnsBag } from './Products.jsx'

function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [dropped, setDropped] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const duration = 2000
    const start = performance.now()
    let frame
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) frame = requestAnimationFrame(tick)
      else setTimeout(() => setDropped(true), 250)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  // At 100 the coffee bag drops onto the cup, then the screen slides away.
  useEffect(() => {
    if (!dropped) return
    const t = setTimeout(() => setLeaving(true), 900)
    return () => clearTimeout(t)
  }, [dropped])

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(onDone, 900)
    return () => clearTimeout(t)
  }, [leaving, onDone])

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-label="Loading">
      <div className="preloader__count">{String(count).padStart(3, '0')}</div>
      <div className={`preloader__drop ${dropped ? 'is-dropped' : ''}`}>
        <div className="preloader__cup">
          <div className="preloader__inner">
            <div className="preloader__fill" style={{ height: dropped ? '30%' : `${count}%` }} />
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
