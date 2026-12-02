import { useEffect, useState } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav__links mono">
        <a href="#menu">Shop</a>
        <a href="#menu">Menu</a>
        <a href="#story">Our story</a>
        <a href="#order">Locations</a>
      </nav>
      <a href="#top" className="nav__logo">
        brewns<sup>®</sup>
      </a>
      <a href="#order" className="nav__cta mono">
        Order online
      </a>
    </header>
  )
}

export default Navbar
