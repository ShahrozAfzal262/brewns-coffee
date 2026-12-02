import { useCallback, useState } from 'react'
import './App.css'
import Preloader from './component/Preloader.jsx'
import Navbar from './component/Navbar.jsx'
import HomePage from './component/HomePage.jsx'
import ProductPage from './component/ProductPage.jsx'
import CityPage from './component/CityPage.jsx'
import { useScrollBlur } from './hooks/hooks.js'
import { CartProvider } from './cart/CartContext.jsx'
import CartDrawer from './cart/CartDrawer.jsx'

function App() {
  // ready: the hero starts its entrance (while the preloader fades out on top)
  // loading: the preloader is still mounted
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const reveal = useCallback(() => setReady(true), [])
  const done = useCallback(() => setLoading(false), [])
  useScrollBlur()

  return (
    <CartProvider>
      {/* vertical motion-blur filter, strength set while scrolling */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="vblur" x="0" y="-10%" width="100%" height="120%">
          <feGaussianBlur id="vblur-std" stdDeviation="0 0" />
        </filter>
      </svg>
      {loading && <Preloader onReveal={reveal} onDone={done} />}
      <Navbar ready={ready} />
      <main>
        <HomePage ready={ready} />
        <ProductPage />
        <CityPage />
      </main>
      <CartDrawer />
    </CartProvider>
  )
}

export default App
