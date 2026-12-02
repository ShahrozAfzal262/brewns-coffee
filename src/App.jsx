import { useCallback, useState } from 'react'
import './App.css'
import Preloader from './component/Preloader.jsx'
import Navbar from './component/Navbar.jsx'
import HomePage from './component/HomePage.jsx'
import ProductPage from './component/ProductPage.jsx'
import CityPage from './component/CityPage.jsx'

function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  return (
    <>
      {loading && <Preloader onDone={done} />}
      <Navbar />
      <main>
        <HomePage ready={!loading} />
        <ProductPage />
        <CityPage />
      </main>
    </>
  )
}

export default App
