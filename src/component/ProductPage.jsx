import { useEnterProgress, useInView } from '../hooks/hooks.js'

const PRODUCTS = [
  { no: '01', name: 'Flat White', price: '$3.80', img: '/images/flat-white.jpg' },
  { no: '02', name: 'Cold Brew', price: '$4.20', img: '/images/cold-brew.jpg' },
  { no: '03', name: 'Iced Matcha', price: '$4.75', img: '/images/iced-matcha.jpg', fit: 'matcha' },
  { no: '04', name: 'Cinnamon Roll', price: '$3.50', img: '/images/cinnamon-roll.jpg' },
]

function Favorites() {
  const [ref, inView] = useInView(0.2)
  return (
    <section id="menu" ref={ref} className={`favorites ${inView ? 'in' : ''}`}>
      <div className="favorites__head">
        <h2 className="favorites__title">
          <span className="line"><span style={{ '--d': '0s' }}>Favorites</span></span>
          <span className="line"><span style={{ '--d': '0.08s' }}>Made</span></span>
          <span className="line"><span style={{ '--d': '0.16s' }}>Daily</span></span>
        </h2>
        <p className="favorites__text mono">
          Quality ingredients, carefully prepared. Simple, balanced and made to enjoy.
        </p>
        <a href="#order" className="favorites__all mono">
          View full menu →
        </a>
      </div>

      <div className="favorites__grid">
        {PRODUCTS.map((p, i) => (
          <article className="card" key={p.no} style={{ '--d': `${0.2 + i * 0.1}s` }}>
            <span className="card__no mono">{p.no}</span>
            <div className={`card__art ${p.fit ? `card__art--${p.fit}` : ''}`}>
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="card__meta mono">
              <span>{p.name}</span>
              <span>{p.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const TICKS = Array.from({ length: 60 }, (_, i) => i)
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1)

/* As the section comes up, the iced coffee rises from below and the clock
   face turns into place around it. It then holds while you scroll, and the
   whole light panel moves up to show the dark scene underneath. */
function DrinkClock() {
  const [ref, t] = useEnterProgress(1)
  const dial = `rotate(${(1 - t) * -120}deg) scale(${0.8 + t * 0.2})`
  const drink = `translateY(${(1 - t) * 60}vh)`

  return (
    <section ref={ref} className="clock">
      <div className="clock__stage">
        <svg className="clock__face" viewBox="0 0 600 600" aria-hidden="true" style={{ transform: dial, opacity: t }}>
          {TICKS.map((i) => {
            const major = i % 5 === 0
            const a = (i / 60) * Math.PI * 2
            const r1 = major ? 252 : 262
            const r2 = 276
            return (
              <line
                key={i}
                x1={300 + Math.sin(a) * r1}
                y1={300 - Math.cos(a) * r1}
                x2={300 + Math.sin(a) * r2}
                y2={300 - Math.cos(a) * r2}
                className={`clock__tick ${major ? 'is-major' : ''}`}
              />
            )
          })}
          {HOURS.map((h) => {
            const a = (h / 12) * Math.PI * 2
            return (
              <text
                key={h}
                x={300 + Math.sin(a) * 212}
                y={300 - Math.cos(a) * 212}
                className="clock__num"
              >
                {h}
              </text>
            )
          })}
        </svg>

        <div className="clock__drink" style={{ transform: drink }}>
          <img src="/images/cold-brew.jpg" alt="Iced cold brew" />
        </div>
      </div>
    </section>
  )
}

function ProductPage() {
  return (
    <>
      <Favorites />
      <DrinkClock />
    </>
  )
}

export default ProductPage
