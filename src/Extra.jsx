import { motion } from 'framer-motion'
import { STEPS, TAGLINES, WHY, STANDS } from './data.js'
import { CountUp } from './Fx.jsx'

const ease = [0.2, 0.7, 0.2, 1]
const Reveal = ({ delay = 0, children, ...p }) => (
  <motion.div initial={{ opacity: 0, y: 60, rotateX: 22, scale: 0.96, transformPerspective: 1100 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1, ease, delay }} {...p}>
    {children}
  </motion.div>
)

export function Design() {
  return (
    <section id="design" className="pad" data-s="2">
      <div className="wrap">
        <Reveal className="panel">
          <div className="kicker">How we deliver</div>
          <h2>Ideas into action. Plans into perfection.</h2>
          <p className="lead">Our coordinators and on-ground crew turn your idea into a clean, precise plan of action, then carry it out without a single compromise.</p>
          <ol className="steps" id="steps">
            {STEPS.map(([t, d], i) => <li key={t}><em>{i + 1}</em><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}


export function Stands() {
  return (
    <section id="stands" className="pad" data-s="2.5">
      <div className="wrap stands">
        <Reveal className="booth-pic"><img src="work/alipay.jpg" alt="Exhibition stand with a hanging brand rig, illuminated walls and reception counter" loading="lazy" /><img src="work/qoyod-lounge.jpg" alt="Double-deck exhibition stand with a glass meeting lounge" loading="lazy" /></Reveal>
        <Reveal className="panel">
          <div className="kicker">Stands, stages and fabrication</div>
          <h2>Your brand, impossible to miss</h2>
          <p className="lead">Whatever the budget, your brand stays the hero. We design, fabricate and install stands and stages that stop people in the aisle.</p>
          <ul className="ticks">
            {STANDS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section id="why" className="pad" data-s="1.7">
      <div className="wrap">
        <Reveal style={{ maxWidth: 820 }}>
          <div className="kicker">Why Miraya</div>
          <h2>Unique. Spectacular. Unforgettable.</h2>
          <p className="lead">We plan every event as if it were our own, so the people who attend are still talking about it long after the lights go down.</p>
        </Reveal>
        <div className="why">
          {WHY.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 0.08}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
    </section>
  )
}

export function Ribbon() {
  return (
    <div className="ribbon pad" aria-label="The Miraya promise">
      <div className="rb-in">
        {TAGLINES.map((t, i) => (
          <motion.span key={t} initial={{ opacity: 0, y: 14, rotateX: 40, transformPerspective: 600 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease, delay: i * 0.06 }}>{t}</motion.span>
        ))}
      </div>
    </div>
  )
}

const COORD = [
  ['A dedicated event manager', 'One senior point of contact who owns your event from the first call to the final report.'],
  ['Live command centre', 'Coordinators linked by radio and a live run-of-show, so every cue happens on time.'],
  ['Every vendor in sync', 'Venue, décor, AV, catering, hospitality and transport briefed and managed by one team.'],
  ['A backup for everything', 'Standby power, spare equipment and contingency plans for weather, delays and changes.'],
]

const SAFETY = [
  ['Crowd management', 'Planned entry and exit flow, barricading, queue design and trained marshals.'],
  ['Security and access control', 'Licensed security staff, accreditation, bag checks, CCTV and secure VIP movement.'],
  ['Fire safety', 'Fire-rated materials, extinguishers, marked exits and fire-safety clearance.'],
  ['Medical support', 'First-aid teams and ambulance standby, with links to the nearest hospitals.'],
  ['Structural and electrical checks', 'Stages, trusses and booths inspected and load-checked; wiring tested by certified technicians.'],
  ['Permits and compliance', 'Police, fire and local authority permissions arranged, plus event insurance.'],
  ['Emergency readiness', 'Evacuation plans, emergency announcements and a briefed response team on every shift.'],
  ['Guest care', 'Help desks, women\'s safety support, lost-and-found and accessibility assistance.'],
]

export function Safety() {
  return (
    <section id="safety" className="pad" data-s="2.7">
      <div className="wrap">
        <Reveal style={{ maxWidth: 840 }}>
          <div className="kicker">Coordination and safety</div>
          <h2>The best team on the floor. Safety in every decision.</h2>
          <p className="lead">Our event coordination team is the best of the best: experienced, calm under pressure and always a step ahead. And because a great event must first be a safe one, the safety and security of every guest is our first priority.</p>
        </Reveal>
        <div className="sf-grid">
          <Reveal className="sf-coord">
            <h3>Coordination, best of the best</h3>
            <ul>{COORD.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          </Reveal>
          <div className="sf-safe">
            {SAFETY.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 0.08}><i aria-hidden="true">✓</i><div><h4>{t}</h4><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const STATS = [
  ['300+', '', 'events delivered'],
  ['20', 'years', 'of event leadership by our Director, Jayashri'],
  ['5–15', '', 'large-scale events every year'],
  ['Lakhs', '', 'of delighted guests and visitors'],
  ['29', '', 'industries we create events for'],
]

export function Stats() {
  return (
    <div className="stx pad" aria-label="Miraya at a glance">
      <div className="stx-in">
        {STATS.map(([n, u, l], i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 30, rotateX: 35, transformPerspective: 700 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: i * 0.08 }}>
            <b><CountUp value={n} /><small>{u}</small></b><span>{l}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const WORK = [
  ['haier.jpg', 'Haier', 'Island stand with illuminated header and product zones'],
  ['tecnopol.jpg', 'Tecnopol', 'Arched stand with living green wall'],
  ['comelit-design.jpg', 'Comelit', 'Design render, prepared before build'],
]

export function Gallery() {
  return (
    <section id="work" className="pad" data-s="2.6">
      <div className="wrap">
        <Reveal style={{ maxWidth: 780 }}>
          <div className="kicker">Recent stands</div>
          <h2>Built to stand out, on the show floor</h2>
          <p className="lead">A few of the exhibition stands we've designed and executed, from the first render to the finished build.</p>
        </Reveal>
        <div className="gal">
          {WORK.map(([f, n, d], i) => (
            <Reveal key={f} className={'g' + i} delay={(i % 3) * 0.08}>
              <figure><img src={`work/${f}`} alt={`${n} exhibition stand: ${d}`} loading="lazy" /><figcaption><b>{n}</b><span>{d}</span></figcaption></figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
