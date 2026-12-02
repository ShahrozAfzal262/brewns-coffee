import { useEffect, useState } from 'react'
import { useCart } from '../cart/cart.js'

const LOGO = 'brewns'

/* Comes in after the hero headline, like the reference: the links fade in
   and the logo types itself out letter by letter. */
function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [letters, setLetters] = useState(0)
  const { count, setOpen } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!ready) return
    let n = 0
    let timer = setTimeout(function type() {
      n += 1
      setLetters(n)
      if (n < LOGO.length) timer = setTimeout(type, 90)
    }, 600)
    return () => clearTimeout(timer)
  }, [ready])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${ready ? 'is-ready' : ''}`}>
      <nav className="nav__links mono">
        <a href="#menu">Shop</a>
        <a href="#menu">Menu</a>
        <a href="#story">Our story</a>
        <a href="#order">Locations</a>
      </nav>
      <a href="#top" className="nav__logo" aria-label={LOGO}>
        {LOGO.slice(0, letters)}
        {letters === LOGO.length && <sup>®</sup>}
      </a>
      <button type="button" className="nav__cta mono" onClick={() => setOpen(true)}>
        {count > 0 ? `Your order (${count})` : 'Order online'}
      </button>
    </header>
  )
}

export default Navbar
