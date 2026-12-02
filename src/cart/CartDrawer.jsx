import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { money, useCart } from './cart.js'

/* Pickup times: every 10 minutes from 10 minutes from now, for the next
   ~2 hours, within opening hours (07:00–21:00). */
function pickupTimes() {
  const now = new Date()
  const start = new Date(now.getTime() + 10 * 60000)
  start.setMinutes(Math.ceil(start.getMinutes() / 10) * 10, 0, 0)
  const out = []
  for (let i = 0; i < 12; i++) {
    const t = new Date(start.getTime() + i * 10 * 60000)
    const h = t.getHours()
    if (h >= 7 && h < 21) out.push(t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  }
  return out
}

/* The order list, sliding in from the right:
   list → your details (name + pickup time) → order placed. */
function CartDrawer() {
  const { items, setQty, remove, clear, count, total, open, setOpen } = useCart()
  const [step, setStep] = useState('list') // list | details | done
  const [closing, setClosing] = useState(false)
  const [name, setName] = useState('')
  const [time, setTime] = useState('')
  const [placed, setPlaced] = useState(null)
  const panelRef = useRef(null)
  const times = useMemo(() => (open ? pickupTimes() : []), [open])

  const close = () => setClosing(true)

  useEffect(() => {
    if (!closing) return
    const t = setTimeout(() => {
      setOpen(false)
      setClosing(false)
      if (step === 'done') setStep('list')
    }, 300)
    return () => clearTimeout(t)
  }, [closing, setOpen, step])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setClosing(true)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  const placeOrder = (e) => {
    e.preventDefault()
    setPlaced({
      no: String(Math.floor(1000 + Math.random() * 9000)),
      name: name.trim(),
      time: time || times[0] || 'as soon as possible',
      items,
      total,
    })
    clear()
    setStep('done')
  }

  return createPortal(
    <div
      className={`cart ${closing ? 'is-closing' : ''}`}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <aside ref={panelRef} tabIndex={-1} className="cart__panel" role="dialog" aria-modal="true" aria-label="Your order">
        <header className="cart__head">
          <h3>
            {step === 'done' ? 'Order placed' : step === 'details' ? 'Your details' : 'Your order'}
            {step === 'list' && count > 0 && <span className="mono"> ({count})</span>}
          </h3>
          <button type="button" className="cart__close mono" onClick={close}>
            Close ✕
          </button>
        </header>

        {step === 'list' && items.length === 0 && (
          <div className="cart__empty">
            <p>Your order is empty.</p>
            <a href="#menu" className="mono" onClick={close}>
              Browse the menu →
            </a>
          </div>
        )}

        {step === 'list' && items.length > 0 && (
          <>
            <ul className="cart__list">
              {items.map((x) => (
                <li key={x.key} className="cart-line">
                  <div className={`cart-line__img ${x.fit ? `cart-line__img--${x.fit}` : ''}`}>
                    <img src={x.img} alt="" />
                  </div>
                  <div className="cart-line__info">
                    <div className="cart-line__top">
                      <strong>{x.name}</strong>
                      <span className="mono">{money(x.each * x.qty)}</span>
                    </div>
                    {x.options && <p className="cart-line__opts mono">{x.options}</p>}
                    <div className="cart-line__bottom">
                      <div className="qty qty--small">
                        <button type="button" onClick={() => setQty(x.key, x.qty - 1)} aria-label={`One less ${x.name}`}>
                          −
                        </button>
                        <span>{x.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(x.key, Math.min(20, x.qty + 1))}
                          aria-label={`One more ${x.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button type="button" className="cart-line__remove mono" onClick={() => remove(x.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="cart__foot">
              <div className="cart__total">
                <span className="mono">Total</span>
                <strong>{money(total)}</strong>
              </div>
              <button type="button" className="cart__cta" onClick={() => setStep('details')}>
                Place order
              </button>
            </footer>
          </>
        )}

        {step === 'details' && (
          <form className="cart__form" onSubmit={placeOrder}>
            <label>
              <span className="mono">Name for the cup</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Sara" autoFocus />
            </label>
            <label>
              <span className="mono">Pickup time</span>
              <select value={time} onChange={(e) => setTime(e.target.value)}>
                {times.length === 0 && <option value="">We are closed now: first thing tomorrow</option>}
                {times.map((t, i) => (
                  <option key={t} value={t}>
                    {t}
                    {i === 0 ? ' (soonest)' : ''}
                  </option>
                ))}
              </select>
            </label>
            <p className="cart__where mono">Pickup at 130 Coffee Street, Lahore</p>
            <footer className="cart__foot">
              <div className="cart__total">
                <span className="mono">
                  {count} item{count === 1 ? '' : 's'}
                </span>
                <strong>{money(total)}</strong>
              </div>
              <div className="cart__row">
                <button type="button" className="cart__back mono" onClick={() => setStep('list')}>
                  ← Back
                </button>
                <button type="submit" className="cart__cta">
                  Confirm order
                </button>
              </div>
            </footer>
          </form>
        )}

        {step === 'done' && placed && (
          <div className="cart__done">
            <span className="mono">Order #{placed.no}</span>
            <p className="cart__thanks">
              Thanks, {placed.name}. Your order will be ready at <strong>{placed.time}</strong>.
            </p>
            <ul className="cart__summary mono">
              {placed.items.map((x) => (
                <li key={x.key}>
                  <span>
                    {x.qty} × {x.name}
                  </span>
                  <span>{money(x.each * x.qty)}</span>
                </li>
              ))}
              <li className="cart__summary-total">
                <span>Total, pay at pickup</span>
                <span>{money(placed.total)}</span>
              </li>
            </ul>
            <button type="button" className="cart__cta" onClick={close}>
              Done
            </button>
          </div>
        )}
      </aside>
    </div>,
    document.body,
  )
}

export default CartDrawer
