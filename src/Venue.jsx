import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.2, 0.7, 0.2, 1]
const W = 600, H = 380
const STAGE = { x: 180, y: 16, w: 240, h: 54 }

const FEATURES = [
  ['To-scale diagrams in minutes', 'Floor plans drawn to each venue\'s approved layout: every chair, table, stage, booth and aisle.', '<rect x="5" y="5" width="28" height="28" rx="5" fill="none" stroke="#d9b25c" stroke-width="2.5"/><path d="M5 15h10v18M22 5v10h11" fill="none" stroke="#11a3a3" stroke-width="2.5"/>'],
  ['Real-time collaboration', 'You, our team, the venue and your vendors work on one shared plan, with comments, files and approvals in one place.', '<circle cx="12" cy="13" r="5" fill="#d9b25c"/><circle cx="26" cy="13" r="5" fill="#11a3a3"/><path d="M3 32c2-7 16-7 18 0M17 32c2-7 16-7 18 0" fill="none" stroke="#d9b25c" stroke-width="2.5"/>'],
  ['3D walkthroughs for stakeholders', 'Take sponsors, VIPs and decision-makers on a realistic tour of the event space before it is built.', '<path d="M19 4l14 8v14l-14 8-14-8V12z" fill="none" stroke="#d9b25c" stroke-width="2.5"/><path d="M5 12l14 8 14-8M19 20v14" fill="none" stroke="#11a3a3" stroke-width="2.5"/>'],
  ['Visual seating charts', 'Guest names, VIP tables, press and protocol seating arranged visually, and easy to change.', '<circle cx="19" cy="19" r="7" fill="#0f8f8f"/><g fill="#d9b25c"><circle cx="19" cy="6" r="3"/><circle cx="32" cy="19" r="3"/><circle cx="19" cy="32" r="3"/><circle cx="6" cy="19" r="3"/></g>'],
  ['Meal and guest management', 'Dietary preferences, meal counts and special requests tracked for every guest.', '<circle cx="19" cy="20" r="11" fill="none" stroke="#d9b25c" stroke-width="2.5"/><path d="M5 6v10M33 6v26M33 6c-4 2-4 10 0 12" fill="none" stroke="#11a3a3" stroke-width="2.5"/>'],
  ['Smooth check-in', 'QR passes, badges and a welcome desk that gets guests in quickly and warmly.', '<rect x="6" y="6" width="11" height="11" fill="none" stroke="#d9b25c" stroke-width="2.5"/><rect x="21" y="6" width="11" height="11" fill="none" stroke="#d9b25c" stroke-width="2.5"/><rect x="6" y="21" width="11" height="11" fill="none" stroke="#d9b25c" stroke-width="2.5"/><path d="M22 22h4v4h-4zM28 28h4v4h-4z" fill="#11a3a3"/>'],
]

const SIDES = [
  ['For clients and planners', 'Plan your event with us in one shared space: layouts, seating, guest lists, meals, files and approvals, all visible and agreed long before the day.', ['Precise layouts and custom booth sizes', 'Shared comments and approvals', 'Seating, meals and check-in handled']],
  ['For venues and partners', 'Work with Miraya to bring premium events to your space. We showcase your venue to our clients and plan with your team, so every event runs as one.', ['Your space presented beautifully', 'Joint planning with our team', 'More quality events for your venue']],
]


const SPORTS = [['kabaddi', 'Kabaddi'], ['football', 'Football'], ['basketball', 'Basketball'], ['volleyball', 'Volleyball'], ['badminton', 'Badminton'], ['skating', 'Skating']]
const SHAPES = [['round', 'Round'], ['rect', 'Rectangular']]
const AC = { x: 300, y: 190 }, PF = { w: 184, h: 140 }

function Field({ sport }) {
  const fx = AC.x - 62, fy = AC.y - 50, fw = 124, fh = 80
  if (sport === 'kabaddi') return (<g className="f-kab">
    <rect x={fx} y={fy} width={fw} height={fh} rx="2" className="mat" />
    <line x1={AC.x} y1={fy} x2={AC.x} y2={fy + fh} /><line x1={AC.x - 26} y1={fy} x2={AC.x - 26} y2={fy + fh} /><line x1={AC.x + 26} y1={fy} x2={AC.x + 26} y2={fy + fh} />
    <line x1={AC.x - 40} y1={fy} x2={AC.x - 40} y2={fy + fh} className="d" /><line x1={AC.x + 40} y1={fy} x2={AC.x + 40} y2={fy + fh} className="d" />
    <rect x={fx} y={fy - 7} width={fw} height="5" className="lobby" /><rect x={fx} y={fy + fh + 2} width={fw} height="5" className="lobby" />
  </g>)
  if (sport === 'football') return (<g className="f-foot">
    <rect x={fx} y={fy} width={fw} height={fh} rx="2" className="turf" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={fx + i * fw / 6} y={fy} width={fw / 12} height={fh} className="stripe" />)}
    <rect x={fx} y={fy} width={fw} height={fh} rx="2" className="ln" /><line x1={AC.x} y1={fy} x2={AC.x} y2={fy + fh} className="ln" /><circle cx={AC.x} cy={AC.y - 10} r="13" className="ln" />
    <rect x={fx} y={AC.y - 26} width="16" height="32" className="ln" /><rect x={fx + fw - 16} y={AC.y - 26} width="16" height="32" className="ln" />
    <rect x={fx - 5} y={AC.y - 17} width="5" height="14" className="goal" /><rect x={fx + fw} y={AC.y - 17} width="5" height="14" className="goal" />
  </g>)
  if (sport === 'basketball') return (<g className="f-bb">
    <rect x={fx} y={fy} width={fw} height={fh} rx="2" className="wood" />
    <rect x={fx} y={fy} width={fw} height={fh} rx="2" className="ln" /><line x1={AC.x} y1={fy} x2={AC.x} y2={fy + fh} className="ln" /><circle cx={AC.x} cy={AC.y - 10} r="11" className="ln" />
    <rect x={fx} y={AC.y - 22} width="24" height="24" className="key" /><rect x={fx + fw - 24} y={AC.y - 22} width="24" height="24" className="key" />
    <path d={`M${fx} ${AC.y - 42} A34 34 0 0 1 ${fx} ${AC.y + 22}`} className="ln" transform={`translate(0 0)`} />
    <path d={`M${fx + fw} ${AC.y - 42} A34 34 0 0 0 ${fx + fw} ${AC.y + 22}`} className="ln" />
    <circle cx={fx + 6} cy={AC.y - 10} r="3" className="hoop" /><circle cx={fx + fw - 6} cy={AC.y - 10} r="3" className="hoop" />
  </g>)
  if (sport === 'volleyball') return (<g className="f-vb">
    <rect x={fx - 8} y={fy - 4} width={fw + 16} height={fh + 8} rx="2" className="free" />
    <rect x={fx + 10} y={fy + 6} width={fw - 20} height={fh - 12} className="court" />
    <rect x={fx + 10} y={fy + 6} width={fw - 20} height={fh - 12} className="ln" /><line x1={AC.x - 17} y1={fy + 6} x2={AC.x - 17} y2={fy + fh - 6} className="ln" /><line x1={AC.x + 17} y1={fy + 6} x2={AC.x + 17} y2={fy + fh - 6} className="ln" />
    <line x1={AC.x} y1={fy} x2={AC.x} y2={fy + fh} className="net" />
  </g>)
  if (sport === 'badminton') return (<g className="f-bd">
    {[-1, 1].map((k) => { const cx = AC.x + k * 32, x = cx - 26, y = fy + 4, w = 52, h = fh - 8; return <g key={k}>
      <rect x={x} y={y} width={w} height={h} className="court" /><rect x={x} y={y} width={w} height={h} className="ln" />
      <line x1={x + 4} y1={y} x2={x + 4} y2={y + h} className="ln" /><line x1={x + w - 4} y1={y} x2={x + w - 4} y2={y + h} className="ln" />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} className="net" /><line x1={cx} y1={y} x2={cx} y2={y + h / 2 - 9} className="ln" /><line x1={cx} y1={y + h / 2 + 9} x2={cx} y2={y + h} className="ln" />
    </g> })}
  </g>)
  return (<g className="f-sk">
    <rect x={fx - 6} y={fy} width={fw + 12} height={fh} rx="38" className="rink" />
    <rect x={fx + 6} y={fy + 12} width={fw - 12} height={fh - 24} rx="26" className="lane" />
    <rect x={fx + 18} y={fy + 24} width={fw - 36} height={fh - 48} rx="14" className="lane" />
    <line x1={AC.x} y1={fy} x2={AC.x} y2={fy + 12} className="start" />
  </g>)
}

function Arena({ sport, shape, light }) {
  const seats = []
  if (shape === 'round') {
    for (let i = 0; i < 4; i++) {
      const rx = 142 + i * 26, ry = 107 + i * 17, n = Math.round((2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2)) / 12)
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2, deg = ((a * 180) / Math.PI) % 90
        if (deg < 7 || deg > 83) continue
        seats.push(<circle key={`r${i}-${k}`} cx={AC.x + Math.cos(a) * rx} cy={AC.y + Math.sin(a) * ry} r="3.6" className={i === 0 ? 'v-seat vipseat' : 'v-seat'} />)
      }
    }
  } else {
    const L = AC.x - PF.w / 2, R = AC.x + PF.w / 2, T = AC.y - PF.h / 2, B = AC.y + PF.h / 2
    for (let r = 0; r < 4; r++) for (let x = L - 40; x <= R + 40; x += 13) {
      if (Math.abs(x - AC.x) < 10) continue
      seats.push(<rect key={`t${r}-${x}`} x={x} y={T - 22 - r * 14} width="9" height="9" rx="2" className={r === 0 ? 'v-seat vipseat' : 'v-seat'} />)
      seats.push(<rect key={`b${r}-${x}`} x={x} y={B + 13 + r * 14} width="9" height="9" rx="2" className={r === 0 ? 'v-seat vipseat' : 'v-seat'} />)
    }
    for (let c = 0; c < 5; c++) for (let y = T - 2; y <= B - 6; y += 13) {
      seats.push(<rect key={`l${c}-${y}`} x={L - 24 - c * 14} y={y} width="9" height="9" rx="2" className={c === 0 ? 'v-seat vipseat' : 'v-seat'} />)
      seats.push(<rect key={`rr${c}-${y}`} x={R + 15 + c * 14} y={y} width="9" height="9" rx="2" className={c === 0 ? 'v-seat vipseat' : 'v-seat'} />)
    }
  }
  const towers = [[38, 34], [W - 38, 34], [38, H - 40], [W - 38, H - 40]]
  return (<g>
    {light && towers.map(([x, y], i) => {
      const dx = AC.x - x, dy = AC.y - y, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, sp = 70
      return <path key={i} className={`v-flood f${i}`} d={`M${x} ${y} L${AC.x + nx * sp} ${AC.y + ny * sp} L${AC.x - nx * sp} ${AC.y - ny * sp}Z`} fill={`url(#vf${i})`} />
    })}
    <g className="v-items">{seats}</g>
    {shape === 'round'
      ? <ellipse cx={AC.x} cy={AC.y} rx={PF.w / 2 + 14} ry={PF.h / 2 + 10} className="v-plat" />
      : <rect x={AC.x - PF.w / 2} y={AC.y - PF.h / 2} width={PF.w} height={PF.h} rx="8" className="v-plat" />}
    <Field sport={sport} />
    <g className="v-win">
      <rect x={AC.x - 27} y={AC.y + 44} width="18" height="12" /><rect x={AC.x - 9} y={AC.y + 38} width="18" height="18" className="g1" /><rect x={AC.x + 9} y={AC.y + 48} width="18" height="8" />
      <text x={AC.x - 18} y={AC.y + 53} textAnchor="middle">2</text><text x={AC.x} y={AC.y + 50} textAnchor="middle">1</text><text x={AC.x + 18} y={AC.y + 55} textAnchor="middle">3</text>
    </g>
    <text x={AC.x} y={AC.y + 66} textAnchor="middle" className="v-sm2 d">PODIUM</text>
    {towers.map(([x, y], i) => <g key={`tw${i}`} className="v-tower"><rect x={x - 9} y={y - 6} width="18" height="10" rx="2" />{[-5, 0, 5].map((o) => <circle key={o} cx={x + o} cy={y - 1} r="2.2" className={light ? 'on' : ''} />)}</g>)}
  </g>)
}

function build(kind, booth) {
  const items = []
  let seats = 0
  if (kind === 'theatre') {
    for (let r = 0; r < 14; r++) for (let c = 0; c < 36; c++) {
      if (c === 9 || c === 26) continue
      const x = 70 + c * 13.2, y = 98 + r * 19
      if (y > 334) continue
      items.push(<rect key={`${r}-${c}`} x={x} y={y} width="9" height="9" rx="2" className="v-seat" />); seats++
    }
  }
  if (kind === 'banquet') {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      if (r === 0 && (c === 3 || c === 4)) continue
      const cx = 72 + c * 65 + (r % 2 ? 30 : 0), cy = 120 + r * 64
      if (cx > 560) continue
      const vip = r === 0
      items.push(<g key={`t${r}-${c}`}><circle cx={cx} cy={cy} r="15" className={vip ? 'v-table vip' : 'v-table'} /><text x={cx} y={cy + 4} textAnchor="middle" className="v-tn">{vip ? 'VIP' : ''}</text></g>)
      for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; items.push(<circle key={`s${r}-${c}-${k}`} cx={cx + Math.cos(a) * 22} cy={cy + Math.sin(a) * 22} r="3.6" className="v-seat" />); seats++ }
    }
  }
  if (kind === 'classroom') {
    for (let r = 0; r < 10; r++) for (let c = 0; c < 6; c++) {
      const x = 62 + c * 82 + (c > 2 ? 14 : 0), y = 100 + r * 26
      items.push(<rect key={`d${r}-${c}`} x={x} y={y} width="66" height="9" rx="2" className="v-table" />)
      for (let k = 0; k < 3; k++) { items.push(<rect key={`c${r}-${c}-${k}`} x={x + 8 + k * 20} y={y + 12} width="9" height="7" rx="2" className="v-seat" />); seats++ }
    }
  }
  if (kind === 'expo') {
    const [bw, bd] = booth // in metres; 1 m = 10 units
    const w = bw * 10 * 1.6, d = bd * 10 * 1.6, gap = 18
    const cols = Math.floor((W - 80 + gap) / (w + gap)), rows = Math.floor((H - 120 + gap) / (d + gap))
    const ox = (W - (cols * (w + gap) - gap)) / 2
    const lc0 = Math.floor((cols - 1) / 2), lc1 = Math.ceil((cols - 1) / 2)
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = ox + c * (w + gap), y = 96 + r * (d + gap)
      if (rows > 2 && r > 0 && r < rows - 1 && (c === lc0 || c === lc1) && cols > 3) continue
      items.push(<g key={`b${r}-${c}`}><rect x={x} y={y} width={w} height={d} rx="3" className="v-booth" /><rect x={x} y={y} width={w} height="6" rx="2" className="v-fascia" /></g>)
      seats++
    }
  }
  if (kind === 'cocktail') {
    for (let i = 0; i < 46; i++) {
      const x = 70 + (i * 97) % 470, y = 110 + ((i * 53) % 230)
      items.push(<circle key={`h${i}`} cx={x} cy={y} r="8" className="v-table" />)
    }
    seats = 46 * 8
    items.push(<g key="bar"><rect x="470" y="300" width="110" height="20" rx="6" className="v-lounge" /><text x="525" y="314" textAnchor="middle" className="v-lbl">Bar</text></g>)
  }
  return { items, seats }
}

const SETUPS = [
  ['arena', 'Sports arena', ''],
  ['theatre', 'Theatre', 'seats in this sample plan'],
  ['banquet', 'Banquet', 'guests at rounds of 10 in this sample plan'],
  ['classroom', 'Classroom', 'delegates in this sample plan'],
  ['expo', 'Expo', 'booths in this sample plan'],
  ['cocktail', 'Cocktail', 'guests standing in this sample plan'],
]

const VENUES = [
  ['hall', 'Exhibition hall', 'Expos, carnivals and sports arenas', 'hall', 'arena', 'Large indoor halls for trade fairs, carnivals and sporting events, with a raised podium, audience seating all around and arena lighting.'],
  ['grounds', 'Open grounds', 'Outdoor grounds and pavilions', 'grounds', 'expo', 'Grand open grounds for expos, concerts, weddings and festivals.'],
  ['ballroom', 'Grand ballroom', 'Five-star ballroom', 'ballroom', 'banquet', 'Elegant ballrooms for galas, award nights and VIP dinners.'],
  ['conference', 'Conference hall', 'Summits and keynotes', 'ballroom', 'theatre', 'Refined halls for leadership summits, conferences and launches.'],
  ['lawns', 'Garden lawns', 'Receptions under the sky', 'grounds', 'cocktail', 'Lush lawns for receptions, soirées and intimate celebrations.'],
]

const BOOTHS = [[3, 3], [6, 3], [6, 6], [9, 6]]

function Decor({ type }) {
  if (type === 'ballroom') return (
    <g className="v-chand" aria-hidden="true">
      {[150, 300, 450].map((x) => [150, 270].map((y) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="26" /><circle cx={x} cy={y} r="14" /><circle cx={x} cy={y} r="4" className="c" /></g>))}
    </g>
  )
  if (type === 'grounds') return (
    <g className="v-trees" aria-hidden="true">
      {[[24, 30], [24, 120], [24, 300], [576, 40], [576, 140], [576, 300], [120, 352], [480, 352]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" />)}
    </g>
  )
  return null
}

export default function Venue() {
  const [venue, setVenue] = useState(VENUES[0])
  const [kind, setKind] = useState('arena')
  const [booth, setBooth] = useState(BOOTHS[0])
  const [light, setLight] = useState(true)
  const [sport, setSport] = useState('kabaddi')
  const [shape, setShape] = useState('round')
  const { items } = useMemo(() => build(kind, booth), [kind, booth])
  const setup = SETUPS.find((x) => x[0] === kind)
  const pick = (v) => { setVenue(v); setKind(v[4]) }
  const type = venue[3]

  return (
    <section id="venue" className="pad" data-s="2.2">
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 60, rotateX: 22, scale: 0.96, transformPerspective: 1100 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1, ease }} style={{ maxWidth: 820 }}>
          <div className="kicker">Custom. Fast. Collaborative.</div>
          <h2>Every space, planned with precision</h2>
          <p className="lead">From exhibition halls and open grounds to five-star ballrooms, we plan each space together with you: layout, seating, guest flow and atmosphere, agreed long before the day.</p>
        </motion.div>

        <motion.div className="v-app" initial={{ opacity: 0, y: 60, rotateX: 22, scale: 0.96, transformPerspective: 1100 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1, ease, delay: 0.1 }}>
          <div className="v-bar"><i /><i /><i /><span>Miraya venue planner</span><em>Illustrative layouts</em></div>
          <div className="v-venues" role="tablist" aria-label="Type of space">
            {VENUES.map((v) => <button key={v[0]} id={`venue-${v[0]}`} role="tab" aria-selected={venue[0] === v[0]} className={venue[0] === v[0] ? 'on' : ''} onClick={() => pick(v)}>{v[1]}</button>)}
          </div>
          <div className="v-body">
            <div className="v-side">
              <div><h3>{venue[1]}</h3><p className="v-sub">{venue[2]}</p></div>
              <p className="v-desc">{venue[5]}</p>
              <p className="v-lab">Choose a setup</p>
              <div className="v-tabs" role="tablist" aria-label="Seating setup">
                {SETUPS.map(([k, t]) => <button key={k} id={`setup-${k}`} role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{t}</button>)}
              </div>
              {kind === 'expo' && <>
                <p className="v-lab">Booth size (fully customisable)</p>
                <div className="v-tabs sm" role="tablist" aria-label="Booth size">
                  {BOOTHS.map((b) => { const on = b[0] === booth[0] && b[1] === booth[1]; return <button key={b.join('x')} id={`booth-${b.join('x')}`} role="tab" aria-selected={on} className={on ? 'on' : ''} onClick={() => setBooth(b)}>{b[0]} × {b[1]} m</button> })}
                </div>
              </>}
              {kind === 'arena' && <>
                <p className="v-lab">Sport</p>
                <div className="v-tabs sm" role="tablist" aria-label="Sport">
                  {SPORTS.map(([k, t]) => <button key={k} id={`sport-${k}`} role="tab" aria-selected={sport === k} className={sport === k ? 'on' : ''} onClick={() => setSport(k)}>{t}</button>)}
                </div>
                <p className="v-lab">Audience seating</p>
                <div className="v-tabs sm" role="tablist" aria-label="Audience seating">
                  {SHAPES.map(([k, t]) => <button key={k} id={`shape-${k}`} role="tab" aria-selected={shape === k} className={shape === k ? 'on' : ''} onClick={() => setShape(k)}>{t}</button>)}
                </div>
                <p className="v-desc">A raised podium at the centre, the audience all around and show lighting overhead.</p>
              </>}
              {kind === 'banquet' && <div className="v-leg"><span><i className="lg-vip" />VIP tables</span><span><i className="lg-g" />Guest tables</span></div>}
              <label className="v-tog" htmlFor="v-light"><input id="v-light" type="checkbox" checked={light} onChange={(e) => setLight(e.target.checked)} /> Show lighting</label>
            </div>
            <div className="v-plan">
              <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Illustrative ${setup[1]} layout in a ${venue[1].toLowerCase()} with stage, podium and lighting`}>
                <defs>
                  <pattern id="vg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.05)" /></pattern>
                  <pattern id="vc" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 2l12 12-12 12L2 14z" fill="none" stroke="rgba(217,178,92,.09)" /></pattern>
                  <linearGradient id="vb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" stopOpacity=".75" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></linearGradient>
                  {[0, 1, 2, 3].map((i) => <linearGradient key={i} id={`vf${i}`} x1={i % 2 ? '1' : '0'} y1={i < 2 ? '0' : '1'} x2={i % 2 ? '0' : '1'} y2={i < 2 ? '1' : '0'}><stop offset="0" stopColor="#fff6d0" stopOpacity=".7" /><stop offset=".55" stopColor="#ffe9a8" stopOpacity=".18" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient>)}
                  <radialGradient id="vu"><stop offset="0" stopColor="#ffcf7a" stopOpacity=".65" /><stop offset="1" stopColor="#ff9f4a" stopOpacity="0" /></radialGradient>
                  <radialGradient id="vl" cx=".5" cy="0" r=".9"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".5" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
                </defs>
                <rect x="10" y="8" width={W - 20} height={H - 16} rx="10" className={`v-floor ${type}`} />
                <rect x="10" y="8" width={W - 20} height={H - 16} rx="10" fill={type === 'ballroom' ? 'url(#vc)' : 'url(#vg)'} />
                <Decor type={type} />
                {kind === 'arena' ? <Arena sport={sport} shape={shape} light={light} /> : <>
                {light && <g className="v-beams">
                  <path d={`M${STAGE.x + 20} ${STAGE.y + STAGE.h} L${STAGE.x - 70} ${H - 30} L${STAGE.x + STAGE.w + 70} ${H - 30} L${STAGE.x + STAGE.w - 20} ${STAGE.y + STAGE.h}Z`} fill="url(#vl)" />
                  {[STAGE.x + 14, STAGE.x + 70, STAGE.x + STAGE.w - 70, STAGE.x + STAGE.w - 14].map((x, i) => <path key={x} className={`v-beam b${i}`} d={`M${x} ${STAGE.y + 4} L${x - 26 + i * 8} ${STAGE.y + 150} L${x + 26 + i * 8} ${STAGE.y + 150}Z`} fill="url(#vb)" />)}
                  {[40, 130, 220, 310].map((y) => <g key={y}><circle cx="22" cy={y} r="14" fill="url(#vu)" className="v-up" /><circle cx={W - 22} cy={y} r="14" fill="url(#vu)" className="v-up" /></g>)}
                </g>}
                <rect x={STAGE.x} y={STAGE.y} width={STAGE.w} height={STAGE.h} rx="6" className="v-stage" />
                <rect x={STAGE.x + 30} y={STAGE.y + 5} width={STAGE.w - 60} height="14" rx="2" className="v-led" />
                <text x={W / 2} y={STAGE.y + 15} textAnchor="middle" className="v-sm2">LED WALL</text>
                <text x={W / 2} y={STAGE.y + 34} textAnchor="middle" className="v-lbl">STAGE</text>
                <g className="v-podium"><rect x={STAGE.x + STAGE.w - 46} y={STAGE.y + 26} width="26" height="18" rx="3" /><rect x={STAGE.x + STAGE.w - 42} y={STAGE.y + 22} width="18" height="5" rx="2" className="top" /><circle cx={STAGE.x + STAGE.w - 33} cy={STAGE.y + 20} r="2" className="mic" /></g>
                <text x={STAGE.x + STAGE.w - 33} y={STAGE.y + STAGE.h + 11} textAnchor="middle" className="v-sm2 d">PODIUM</text>
                <g className="v-truss">
                  <rect x={STAGE.x - 14} y={STAGE.y - 6} width={STAGE.w + 28} height="5" rx="2" />
                  {[STAGE.x + 14, STAGE.x + 70, STAGE.x + STAGE.w - 70, STAGE.x + STAGE.w - 14].map((x) => <circle key={x} cx={x} cy={STAGE.y - 4} r="4.5" className={light ? 'on' : ''} />)}
                </g>
                {light && <><g className="v-spk"><rect x={STAGE.x - 26} y={STAGE.y + 14} width="12" height="26" rx="2" /><rect x={STAGE.x + STAGE.w + 14} y={STAGE.y + 14} width="12" height="26" rx="2" /></g></>}
                {kind !== 'expo' && <rect x="110" y="80" width="380" height="6" rx="3" className="v-aisle" />}
                <g key={kind + booth.join()} className="v-items">{items}</g>
                </>}
                <g className="v-exit"><rect x="10" y="170" width="6" height="40" /><rect x={W - 16} y="170" width="6" height="40" /><rect x="270" y={H - 14} width="60" height="6" /></g>
                <text x="24" y={H - 18} className="v-sm">Exit</text><text x={W - 52} y={H - 18} className="v-sm">Entry</text>
              </svg>
            </div>
          </div>
        </motion.div>
        <p className="note">Layouts are illustrative. Every final plan follows the venue's approved floor plan, capacity and safety rules.</p>

        <div className="v-feats">
          {FEATURES.map(([t, d, ic], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 50, rotateY: -14, rotateX: 10, transformPerspective: 1000 }} whileInView={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}>
              <svg viewBox="0 0 38 38" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic }} />
              <div><h3>{t}</h3><p>{d}</p></div>
            </motion.div>
          ))}
        </div>

        <div className="v-sides">
          {SIDES.map(([t, d, pts], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 50, rotateY: -14, rotateX: 10, transformPerspective: 1000 }} whileInView={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: i * 0.1 }}>
              <h3>{t}</h3><p>{d}</p>
              <ul>{pts.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className={i ? 'btn o' : 'btn g'} href="#contact">{i ? 'Partner with Miraya' : 'Plan your event'}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
