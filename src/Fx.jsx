import { useEffect, useRef, useState } from 'react'

// Gold scroll progress bar at the top of the page.
export function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div className="sprog" aria-hidden="true"><i ref={ref} /></div>
}

// Counts a figure up from zero when it scrolls into view. Keeps any text around the number ("300+", "5–15", "~20").
export function CountUp({ value }) {
  const m = String(value).match(/^(\D*)(\d[\d,]*)(.*)$/)
  const ref = useRef(null)
  const [shown, setShown] = useState(m ? m[1] + '0' + m[3] : value)
  useEffect(() => {
    if (!m) return
    const target = parseInt(m[2].replace(/,/g, ''), 10)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(value); return }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), dur = 1600
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3)
        setShown(m[1] + Math.round(target * ease).toLocaleString('en-IN') + m[3])
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    ref.current && io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <span ref={ref} className="cu">{shown}</span>
}

// Buttons drift toward the pointer; the hero logo tilts in 3D with it.
export function usePointerFx(reduce) {
  useEffect(() => {
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let mag = null
    const move = (e) => {
      const b = e.target.closest && e.target.closest('.btn')
      if (mag && mag !== b) { mag.style.translate = ''; mag = null }
      if (b) {
        const r = b.getBoundingClientRect()
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`
        mag = b
      }
      const logo = document.querySelector('#hero .logo-3d')
      if (logo) {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
        logo.style.setProperty('--ry', `${x * 18}deg`)
        logo.style.setProperty('--rx', `${-y * 14}deg`)
      }
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [reduce])
}
