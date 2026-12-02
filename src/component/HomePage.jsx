import { useEffect, useRef, useState } from 'react'
import { BrewnsBag, BrewnsCup } from './Products.jsx'

const WORDS = ['moment', 'mood', 'morning']
const LABELS = ['Slow Roast', 'House Latte']

/* Types a word, waits, deletes it, then types the next one. */
function useTypewriter(words, start) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    let len = 0
    let deleting = false
    let timer
    const step = () => {
      const word = words[i]
      if (!deleting) {
        len += 1
        setText(word.slice(0, len))
        if (len === word.length) {
          deleting = true
          timer = setTimeout(step, 1800)
          return
        }
        timer = setTimeout(step, 110)
      } else {
        len -= 1
        setText(word.slice(0, len))
        if (len === 0) {
          deleting = false
          i = (i + 1) % words.length
          timer = setTimeout(step, 300)
          return
        }
        timer = setTimeout(step, 55)
      }
    }
    timer = setTimeout(step, 700)
    return () => clearTimeout(timer)
  }, [words, start])
  return text
}

function HomePage({ ready }) {
  const heroRef = useRef(null)
  const word = useTypewriter(WORDS, ready)

  // The label on the bag switches between roasts, like in the reference.
  const [labelIndex, setLabelIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setLabelIndex((i) => (i + 1) % LABELS.length), 2600)
    return () => clearInterval(t)
  }, [])

  // While the hero scrolls out, the cup rocks left and right on its base.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = heroRef.current
      if (!el) return
      const s = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight))
      const angle = -7 + Math.sin(s * Math.PI * 2) * 16
      el.style.setProperty('--cup-rot', `${angle.toFixed(2)}deg`)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // The cup follows the cursor: it slides a little left/right and turns a
  // little on its own axis (the logo moves round the cup). The value eases
  // towards the cursor so the motion stays smooth.
  const [cupTurn, setCupTurn] = useState(0)
  const turnTarget = useRef(0)
  useEffect(() => {
    let frame
    let current = 0
    const loop = () => {
      current += (turnTarget.current - current) * 0.08
      if (Math.abs(turnTarget.current - current) > 0.05) setCupTurn(current)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])

  // Products drift slightly against the cursor.
  const onMove = (e) => {
    const el = heroRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const mx = (e.clientX - r.left) / r.width - 0.5
    el.style.setProperty('--mx', mx.toFixed(3))
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    turnTarget.current = mx * 130
  }
  const onLeave = () => {
    turnTarget.current = 0
  }

  return (
    <section id="top" ref={heroRef} className={`hero ${ready ? 'is-ready' : ''}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="hero__glow" />

      <div className="hero__copy">
        <span className="hero__tag mono reveal-up" style={{ '--d': '0.1s' }}>
          Specialty coffee house
        </span>
        <h1 className="hero__title">
          <span className="line"><span style={{ '--d': '0.2s' }}>Coffee</span></span>
          <span className="line"><span style={{ '--d': '0.3s' }}>For your</span></span>
        </h1>
        <div className="hero__script" aria-label={WORDS[0]}>
          {word}
          <i className="hero__caret" />
        </div>
        <p className="hero__text reveal-up" style={{ '--d': '0.55s' }}>
          Carefully sourced beans and thoughtfully brewed to bring out the best in every cup.
        </p>
        <a href="#menu" className="hero__link reveal-up" style={{ '--d': '0.65s' }}>
          Explore menu ↗
        </a>
      </div>

      <div className="hero__visual">
        <div className="hero__bag">
          <BrewnsBag label={LABELS[labelIndex]} />
        </div>
        <div className="hero__cup">
          <BrewnsCup turn={cupTurn} />
        </div>
      </div>

      <div className="hero__info mono reveal-up" style={{ '--d': '0.75s' }}>
        <div>
          <span>Open daily</span>
          <span>07:00 – 21:00</span>
        </div>
        <div>
          <span>130 Coffee Street</span>
          <span>Lahore, PK</span>
        </div>
        <div>
          <a href="#top">Instagram</a>
          <a href="#top">TikTok</a>
        </div>
      </div>
    </section>
  )
}

export default HomePage
