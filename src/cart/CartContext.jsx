import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart.js'

const STORAGE_KEY = 'brewns-cart'

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

/* The order list. Each line is one product with its chosen options; adding
   the same product with the same options again just raises its quantity.
   Saved in the browser so it survives a refresh. */
export function CartProvider({ children }) {
  const [items, setItems] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const add = (line) =>
      setItems((list) => {
        const found = list.find((x) => x.key === line.key)
        if (found) return list.map((x) => (x.key === line.key ? { ...x, qty: Math.min(20, x.qty + line.qty) } : x))
        return [...list, line]
      })
    const setQty = (key, qty) =>
      setItems((list) => (qty <= 0 ? list.filter((x) => x.key !== key) : list.map((x) => (x.key === key ? { ...x, qty } : x))))
    const remove = (key) => setItems((list) => list.filter((x) => x.key !== key))
    const clear = () => setItems([])
    const count = items.reduce((n, x) => n + x.qty, 0)
    const total = items.reduce((n, x) => n + x.each * x.qty, 0)
    return { items, add, setQty, remove, clear, count, total, open, setOpen }
  }, [items, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
