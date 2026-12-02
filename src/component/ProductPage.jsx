import { useState } from 'react'
import { useEnterProgress, useInView } from '../hooks/hooks.js'
import ProductDetail from './ProductDetail.jsx'

const MILKS = [
  { label: 'Whole', add: 0 },
  { label: 'Oat', add: 0.5 },
  { label: 'Almond', add: 0.5 },
]

const PRODUCTS = [
  {
    no: '01',
    name: 'Flat White',
    kind: 'Hot coffee',
    price: 3.8,
    img: '/images/flat-white.jpg',
    desc: 'A double ristretto with a thin layer of silky steamed milk. Smaller and stronger than a latte, with the coffee in front.',
    facts: [
      ['Coffee', 'Slow Roast, Ethiopia Guji'],
      ['Tastes like', 'Caramel, cacao, almond'],
      ['Caffeine', 'Double shot'],
    ],
    sizes: [
      { label: '8 oz', add: 0 },
      { label: '12 oz', add: 0.6 },
    ],
    milks: MILKS,
  },
  {
    no: '02',
    name: 'Cold Brew',
    kind: 'Iced coffee',
    price: 4.2,
    img: '/images/cold-brew.jpg',
    desc: 'Steeped for 18 hours in cold water and served over ice. Low in acid, naturally sweet, and very easy to drink.',
    facts: [
      ['Coffee', 'Colombia Huila'],
      ['Tastes like', 'Dark chocolate, cherry'],
      ['Steep', '18 hours'],
    ],
    sizes: [
      { label: 'Regular', add: 0 },
      { label: 'Large', add: 0.8 },
    ],
    milks: [{ label: 'No milk', add: 0 }, ...MILKS.slice(1)],
  },
  {
    no: '03',
    name: 'Iced Matcha',
    kind: 'Iced tea latte',
    price: 4.75,
    img: '/images/iced-matcha.jpg',
    fit: 'matcha',
    desc: 'Ceremonial-grade matcha whisked to order and poured over cold milk and ice. Grassy, creamy and gently sweet.',
    facts: [
      ['Matcha', 'Uji, Japan'],
      ['Tastes like', 'Fresh grass, vanilla'],
      ['Caffeine', 'Medium'],
    ],
    sizes: [
      { label: 'Regular', add: 0 },
      { label: 'Large', add: 0.8 },
    ],
    milks: [MILKS[1], MILKS[0], MILKS[2]].map((m, i) => ({ ...m, add: i === 0 ? 0 : m.add })),
  },
  {
    no: '04',
    name: 'Cinnamon Roll',
    kind: 'Bakery',
    price: 3.5,
    img: '/images/cinnamon-roll.jpg',
    desc: 'Baked here every morning at six. Soft brioche dough, brown sugar and cinnamon, finished with a vanilla glaze.',
    facts: [
      ['Baked', 'Daily, 06:00'],
      ['Goes with', 'Flat White'],
      ['Contains', 'Wheat, milk, egg'],
    ],
    extra: { label: 'Warm it up', add: 0 },
  },
]

const price = (n) => '$' + n.toFixed(2)

function Favorites() {
  const [ref, inView] = useInView(0.2)
  const [open, setOpen] = useState(null)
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
          <button
            type="button"
            className="card"
            key={p.no}
            style={{ '--d': `${0.2 + i * 0.1}s` }}
            onClick={() => setOpen(p)}
            aria-label={`${p.name}, ${price(p.price)}. Open details`}
          >
            <span className="card__no mono">{p.no}</span>
            <span className="card__open mono" aria-hidden="true">
              View +
            </span>
            <div className={`card__art ${p.fit ? `card__art--${p.fit}` : ''}`}>
              <img src={p.img} alt="" loading="lazy" />
            </div>
            <div className="card__meta mono">
              <span>{p.name}</span>
              <span>{price(p.price)}</span>
            </div>
          </button>
        ))}
      </div>

      {open && <ProductDetail product={open} onClose={() => setOpen(null)} />}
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
