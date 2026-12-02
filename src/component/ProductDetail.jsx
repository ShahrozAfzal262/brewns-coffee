import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useCart } from '../cart/cart.js'

const money = (n) => `$${n.toFixed(2)}`

/* Opens over the page when a Favorites card is clicked: a big photo on the
   left, the details and order options on the right. Closes on ✕, Esc or a
   click outside. */
function ProductDetail({ product, onClose }) {
  const [closing, setClosing] = useState(false)
  const [size, setSize] = useState(0)
  const [milk, setMilk] = useState(0)
  const [extra, setExtra] = useState(false)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const closeRef = useRef(null)
  const cart = useCart()

  const close = () => setClosing(true)

  // finish the closing animation, then unmount
  useEffect(() => {
    if (!closing) return
    const t = setTimeout(onClose, 350)
    return () => clearTimeout(t)
  }, [closing, onClose])

  // Esc closes; the page behind doesn't scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setClosing(true)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(t)
  }, [added])

  const p = product
  const sizeExtra = p.sizes ? p.sizes[size].add : 0
  const milkExtra = p.milks ? p.milks[milk].add : 0
  const each = p.price + sizeExtra + milkExtra + (extra && p.extra ? p.extra.add : 0)
  const total = each * qty

  // put this product, with the chosen options, in the order list
  const addToOrder = () => {
    const opts = [
      p.sizes && p.sizes[size].label,
      p.milks && p.milks[milk].label + (p.milks[milk].label === 'No milk' ? '' : ' milk'),
      p.extra && extra && p.extra.label,
    ].filter(Boolean)
    cart.add({
      key: [p.no, size, milk, extra].join('-'),
      name: p.name,
      img: p.img,
      fit: p.fit,
      options: opts.join(' · '),
      each,
      qty,
    })
    setAdded(true)
  }
  const viewOrder = () => {
    cart.setOpen(true)
    setClosing(true)
  }

  // rendered on <body> so it sits above every section and the navbar
  return createPortal(
    <div
      className={`detail ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="detail__panel">
        <button ref={closeRef} type="button" className="detail__close mono" onClick={close} aria-label="Close">
          Close ✕
        </button>

        <div className={`detail__art ${p.fit ? `detail__art--${p.fit}` : ''}`}>
          {/* the frame holds the round fade; the photo can zoom inside it */}
          <div className="detail__frame">
            <img src={p.img} alt={p.name} />
          </div>
        </div>

        <div className="detail__info">
          <span className="detail__no mono">
            {p.no} / {p.kind}
          </span>
          <h3 className="detail__name">{p.name}</h3>
          <p className="detail__price">{money(p.price)}</p>
          <p className="detail__desc">{p.desc}</p>

          <dl className="detail__facts mono">
            {p.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          {p.sizes && (
            <fieldset className="detail__group">
              <legend className="mono">Size</legend>
              {p.sizes.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  className={`chip ${i === size ? 'is-on' : ''}`}
                  aria-pressed={i === size}
                  onClick={() => setSize(i)}
                >
                  {s.label}
                  {s.add > 0 && <small> +{money(s.add)}</small>}
                </button>
              ))}
            </fieldset>
          )}

          {p.milks && (
            <fieldset className="detail__group">
              <legend className="mono">Milk</legend>
              {p.milks.map((m, i) => (
                <button
                  key={m.label}
                  type="button"
                  className={`chip ${i === milk ? 'is-on' : ''}`}
                  aria-pressed={i === milk}
                  onClick={() => setMilk(i)}
                >
                  {m.label}
                  {m.add > 0 && <small> +{money(m.add)}</small>}
                </button>
              ))}
            </fieldset>
          )}

          {p.extra && (
            <fieldset className="detail__group">
              <legend className="mono">Extra</legend>
              <button
                type="button"
                className={`chip ${extra ? 'is-on' : ''}`}
                aria-pressed={extra}
                onClick={() => setExtra((v) => !v)}
              >
                {p.extra.label}
                {p.extra.add > 0 && <small> +{money(p.extra.add)}</small>}
              </button>
            </fieldset>
          )}

          <div className="detail__buy">
            <div className="qty" aria-label="Quantity">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One less">
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="One more">
                +
              </button>
            </div>
            <button type="button" className={`detail__add ${added ? 'is-added' : ''}`} onClick={addToOrder}>
              {added ? 'Added to order ✓' : `Add to order · ${money(total)}`}
            </button>
          </div>
          {cart.count > 0 && (
            <button type="button" className="detail__view mono" onClick={viewOrder}>
              View your order ({cart.count}) →
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ProductDetail
