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

// Scroll-linked 3D: every block on the page turns into place as it rises into view, each with its own style
// of motion (flip, swing, spin, fold, tilt), and turns back out when scrolling up. Uses the individual
// rotate/translate/scale properties so it layers on top of the existing framer-motion reveals.
const FX = [
  { o: '50% 100%', f: (k, m) => ({ r: `1 0 0 ${72 * k * m}deg`, t: `0 ${90 * k}px`, s: 1 - 0.1 * k }) },          // flip up
  { o: '0% 50%', f: (k, m) => ({ r: `0 1 0 ${-62 * k * m}deg`, t: `${-70 * k * m}px ${40 * k}px`, s: 1 }) },       // swing from left
  { o: '100% 50%', f: (k, m) => ({ r: `0 1 0 ${62 * k * m}deg`, t: `${70 * k * m}px ${40 * k}px`, s: 1 }) },       // swing from right
  { o: '50% 50%', f: (k, m) => ({ r: `0 0 1 ${-14 * k * m}deg`, t: `0 ${70 * k}px`, s: 1 - 0.38 * k }) },          // spin and zoom
  { o: '50% 0%', f: (k, m) => ({ r: `1 0 0 ${-64 * k * m}deg`, t: `0 ${70 * k}px`, s: 1 }) },                    // fold down
  { o: '50% 50%', f: (k, m) => ({ r: `1 1 0 ${48 * k * m}deg`, t: `0 ${80 * k}px`, s: 1 - 0.2 * k }) },            // diagonal tumble
]
const GRIDS = '.rb-in,.svc,.stx-in,.why,.ths,.v-feats,.v-sides,.gal,.sf-grid,.pil,.prm,.ind,.who,.nda,.promise,footer .wrap > div:nth-child(2)'
const BLOCKS = 'main section .panel, .v-app, .booth-pic, form.panel, main section h2, main section .head, main section .lead:not(#hero .lead)'

export function useScroll3D(reduce) {
  useEffect(() => {
    if (reduce) return
    let items = [], raf = 0, alive = true
    const collect = () => {
      const seen = new Set(), list = []
      const add = (el, i) => { if (!el || seen.has(el) || el.closest('#hero')) return; seen.add(el); list.push({ el, fx: FX[i % FX.length] }) }
      document.querySelectorAll(GRIDS).forEach((g, gi) => { g.classList.add('p3d'); [...g.children].forEach((c, i) => add(c, gi + i)) })
      document.querySelectorAll(BLOCKS).forEach((b, i) => { if (b.parentElement) b.parentElement.classList.add('p3d'); add(b, i * 2 + 1) })
      list.forEach(({ el, fx }) => { el.style.transformOrigin = fx.o; el.classList.add('s3d') })
      items = list
    }
    const frame = () => {
      raf = 0
      if (!alive) return
      const vh = innerHeight, m = innerWidth < 760 ? 0.6 : 1
      for (const it of items) {
        const r = it.el.getBoundingClientRect()
        if (r.bottom < -50 || r.top > vh + 50) continue
        let p = (vh - r.top) / (vh * 0.42)
        p = p < 0 ? 0 : p > 1 ? 1 : p
        const k = Math.pow(1 - p, 2)
        const v = it.fx.f(k, m)
        it.el.style.rotate = k < 0.001 ? '' : v.r
        it.el.style.translate = k < 0.001 ? '' : v.t
        it.el.style.scale = k < 0.001 ? '' : String(v.s)
      }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const t = setTimeout(() => { collect(); kick() }, 400)
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    return () => { alive = false; clearTimeout(t); cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick) }
  }, [reduce])
}
