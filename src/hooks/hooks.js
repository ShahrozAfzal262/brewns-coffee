import { useEffect, useRef, useState } from 'react'

/* Adds `in` once the element scrolls into view (used for reveal animations). */
export function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

/* Vertical motion blur while scrolling (like the reference). The amount
   follows scroll speed and fades back to 0 when scrolling stops. It drives
   the <feGaussianBlur id="vblur-std"> in App.jsx and adds `is-scrolling` to
   <html> while there is any blur, so the filter is only applied then. */
export function useScrollBlur() {
  useEffect(() => {
    const std = document.getElementById('vblur-std')
    const root = document.documentElement
    let lastY = window.scrollY
    let lastT = performance.now()
    let amount = 0
    let frame
    const loop = (now) => {
      const y = window.scrollY
      const dt = Math.max(1, now - lastT)
      const speed = Math.abs(y - lastY) / dt // px per ms
      lastY = y
      lastT = now
      const target = Math.min(9, speed * 2.2)
      amount += (target - amount) * (target > amount ? 0.5 : 0.15)
      if (amount < 0.15) amount = 0
      if (std) std.setAttribute('stdDeviation', `0 ${amount.toFixed(2)}`)
      root.classList.toggle('is-scrolling', amount > 0)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('is-scrolling')
    }
  }, [])
}

/* 0 → 1 while an element enters: 0 when its top touches the bottom of the
   screen, 1 once its top has moved `span` screen-heights further up. */
export function useEnterProgress(span = 1.3) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const vh = window.innerHeight
      const p = (vh - el.getBoundingClientRect().top) / (vh * span)
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [span])
  return [ref, progress]
}

/* 0 → 1 progress of a tall section scrolling through the viewport. */
export function useScrollProgress() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? -rect.top / total : 0
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return [ref, progress]
}
