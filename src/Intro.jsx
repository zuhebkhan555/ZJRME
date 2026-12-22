import { useEffect, useState } from 'react'

// 3D logo reveal on first load: plays once per visit, opens by itself, any click/key/scroll skips it.
export default function Intro({ reduce }) {
  const [phase, setPhase] = useState(() => {
    if (reduce) return 'gone'
    try { if (sessionStorage.getItem('mi_intro3d') === '1') return 'gone' } catch (e) {}
    return 'in'
  })

  useEffect(() => {
    if (phase === 'gone') return
    document.documentElement.style.overflow = 'hidden'
    const open = () => setPhase((p) => (p === 'in' ? 'out' : p))
    const t1 = setTimeout(open, 2600)
    const skip = () => open()
    addEventListener('pointerdown', skip); addEventListener('keydown', skip); addEventListener('wheel', skip, { passive: true }); addEventListener('touchmove', skip, { passive: true })
    return () => { clearTimeout(t1); removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); removeEventListener('wheel', skip); removeEventListener('touchmove', skip) }
  }, [phase])

  useEffect(() => {
    if (phase !== 'out') return
    try { sessionStorage.setItem('mi_intro3d', '1') } catch (e) {}
    const t = setTimeout(() => { setPhase('gone'); document.documentElement.style.overflow = '' }, 1100)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'gone') return null
  const sparks = Array.from({ length: 36 }, (_, i) => i)
  return (
    <div className={'intro3d ' + phase} aria-hidden="true">
      <div className="i3-stage">
        <div className="i3-ring">{sparks.map((i) => <i key={i} style={{ '--a': `${i * 10}deg`, '--d': `${(i % 6) * 0.12}s` }} />)}</div>
        <div className="i3-logo">
          <img src="logo-hd.png" alt="" />
          <span className="i3-sweep" />
        </div>
        <p className="i3-tag">Grand events. Priceless memories.</p>
      </div>
    </div>
  )
}
