import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { startScene } from './scene.js'
import Assistant from './Assistant.jsx'
import Portal from './Portal.jsx'
import { Design, Stands, Why, Ribbon, Safety, Stats, Gallery } from './Extra.jsx'
import Venue from './Venue.jsx'
import Intro from './Intro.jsx'
import { ScrollProgress, CountUp, usePointerFx, useScroll3D } from './Fx.jsx'
import { CONTACT, ICONS, SERVICES, THEMES, STEPS, WHO, EVENT_TYPES, PILLARS, PROMISES, INDUSTRIES, waLink } from './data.js'

const ease = [0.2, 0.7, 0.2, 1]
const Reveal = ({ as = 'div', delay = 0, children, ...p }) => {
  const M = motion[as]
  return (
    <M initial={{ opacity: 0, y: 60, rotateX: 22, scale: 0.96, transformPerspective: 1100 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1, ease, delay }} {...p}>
      {children}
    </M>
  )
}
const Svg = ({ k, box = 38 }) => <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: k }} />

function Header({ hdRef }) {
  return (
    <header className="pad" ref={hdRef}>
      <div className="in">
        <a href="#hero" aria-label="Miraya Events home"><img src="logo.png" srcSet="logo.png 1x, logo-hd.png 2x" alt="Miraya Events" /></a>
        <nav>
          <a href="#about">About</a><a href="#services">Events</a><a href="#venue">Venues</a><a href="#stands">Stands</a><a href="#safety">Safety</a><a href="#bgce">BGCE</a><a href="#contact">Contact</a>
        </nav>
        <div className="hc">
          <a className="tx" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          <a className="tx" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a className="lg" href="#client-login">Client login</a>
          <a className="btn g" href="#contact">Plan an event</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const up = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease, delay: d } })
  return (
    <section id="hero" className="pad" data-s="0">
      <div className="wrap hx">
        <div className="hx-copy">
          <motion.div className="hx-kick" {...up(0.1)}><i />Event management · Exhibitions · Corporate events</motion.div>
          <motion.h1 {...up(0.2)}>Grand events,<br /><span className="gold">flawlessly delivered.</span></motion.h1>
          <motion.p className="hx-sub" {...up(0.3)}>You plan the event. We deliver the best of it.</motion.p>
          <motion.p className="hx-lead" {...up(0.4)}>
            A Bengaluru event company for conferences, expos, brand experiences and cultural showcases across India and abroad, planned end to end by one accountable team.
          </motion.p>
          <motion.div className="hx-ctas" {...up(0.5)}>
            <a className="btn g" href="#contact">Plan your event</a>
            <a className="hx-link" href="#work">View our work <span aria-hidden="true">→</span></a>
          </motion.div>
        </div>
        <motion.div className="hx-visual" aria-hidden="true" initial={{ opacity: 0, rotateY: -18, x: 40 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} transition={{ duration: 1.4, ease, delay: 0.3 }}>
          <figure className="hx-f f1"><img src="work/haier.jpg" alt="" /></figure>
          <figure className="hx-f f2"><img src="work/tecnopol.jpg" alt="" /></figure>
          <figure className="hx-f f3"><img src="work/qoyod-lounge.jpg" alt="" /></figure>
          <span className="hx-frame" />
        </motion.div>
      </div>
      <motion.div className="wrap hx-facts" {...up(0.7)}>
        <div><b><CountUp value="300+" /></b><span>Events delivered</span></div>
        <div><b><CountUp value="20" /></b><span>Years of leadership</span></div>
        <div><b><CountUp value="29" /></b><span>Industries served</span></div>
        <div><b>India</b><span>&amp; international</span></div>
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="pad right" data-s="1">
      <div className="wrap">
        <Reveal className="panel">
          <div className="kicker">Domestic and international</div>
          <h2>Large-scale events, from Bengaluru to the world</h2>
          <p className="lead">We are a full-service event company for the moments that need thousands of people, dozens of partners and zero room for error.</p>
          <p>From state and national expos to international delegations and global stages, our team takes an event from first idea to final applause: concept, design, venue, production, partners, hospitality and on-ground operations.</p>
          <div className="stats">
            <div><b><CountUp value="300+" /></b><span>events delivered</span></div>
            <div><b>Lakhs</b><span>of delighted guests and visitors</span></div>
            <div><b>360°</b><span>planning, design and delivery in-house</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Leader() {
  return (
    <section id="leader" className="pad" data-s="1.3">
      <div className="wrap">
        <Reveal className="panel">
          <div className="kicker">Leadership</div>
          <h2>Led by two decades in events</h2>
          <p className="lead">Miraya Events is led by its Director, <span className="gold">Jayashree</span>, who has been creating and delivering events for almost 20 years.</p>
          <p>Over two decades, Jayashree has led events of every size, from intimate institutional ceremonies to multi-day international expos. That experience is why Miraya is trusted by senior professionals, leading institutions, corporates and public leaders across India, and why every event is planned in detail before it reaches the floor.</p>
          <div className="stats">
            <div><b><CountUp value="~20" /></b><span>years in the event industry</span></div>
            <div><b>2</b><span>decades of large-scale delivery</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="pad" data-s="1.6">
      <div className="wrap">
        <Reveal className="head">
          <div className="kicker">What we create</div>
          <h2>Every occasion, crafted to be extraordinary</h2>
          <p className="lead">One team for expos, institutions, aviation, corporate stages, film industry nights and cultural celebrations, at home and abroad.</p>
        </Reveal>
        <div className="svc">
          {SERVICES.map(([k, t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 0.09}><Svg k={ICONS[k]} /><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Themes() {
  return (
    <section id="themes-s" className="pad" data-s="1.8">
      <div className="wrap">
        <Reveal style={{ maxWidth: 780 }}>
          <div className="kicker">Themed décor modules</div>
          <h2>A different world for every industry</h2>
          <p className="lead">We don't reuse one look. Each event gets a décor module built for its industry and audience, designed down to the last detail and produced to a luxurious finish.</p>
        </Reveal>
        <div className="ths">
          {THEMES.map(([t, d, bg, ac, s], i) => (
            <Reveal key={t} className="th" delay={(i % 3) * 0.1} style={{ '--tb': bg, '--ta': ac }}>
              <Svg k={s} box={120} /><div><h3>{t}</h3><p>{d}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Bgce() {
  return (
    <section id="bgce" className="pad right" data-s="3">
      <div className="wrap">
        <Reveal className="panel">
          <div className="kicker">Signature event</div>
          <h2>Bharat Global Cultural Expo</h2>
          <p className="lead">Our upcoming signature expo: a five-day celebration that will bring Bharat's trade networks, tourism, creative industries and cultural heritage onto one global platform.</p>
          <p>BGCE unites nations, states, creators, thinkers, businesses and communities to build new bridges between Bharat and the world: where culture becomes an opportunity, and opportunity becomes a culture.</p>
          <div className="tl">
            <div><span className="tag">Delivered</span><h3>BGCE Roadshow</h3><p>Executed successfully, introducing the expo to partners, delegations, creators and businesses.</p></div>
            <div><span className="tag up">Coming next</span><h3>Bharat Global Cultural Expo</h3><p>Now in planning, with 20+ countries and 28 Indian states expected to take part.</p></div>
          </div>
          <div className="bg-links">
            <a className="btn g" href={CONTACT.bgce} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-3 3.5-3 14.5 0 18M12 3c3 3.5 3 14.5 0 18" /></svg> Visit bgce.in</a>
            <a className="btn o" href={CONTACT.instagram} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> @bharatglobalculturalexpo</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Digital() {
  return (
    <section id="digital" className="pad" data-s="3.3">
      <div className="wrap">
        <Reveal style={{ maxWidth: 820 }}>
          <div className="kicker">Beyond events</div>
          <h2>We don't just run events. We digitise, automate and operate them.</h2>
          <p className="lead">Behind every Miraya event is our own team of designers, engineers and operators. Along with the event itself, we build the technology that runs it, so everything from planning to the final report is handled by us, at the highest quality.</p>
        </Reveal>
        <Reveal className="pil">
          {PILLARS.map(([t, d], i) => <div key={t}><em>0{i + 1}</em><h3>{t}</h3><p>{d}</p></div>)}
        </Reveal>
        <Reveal className="sub"><h3>What this means for you</h3></Reveal>
        <div className="prm">
          {PROMISES.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 0.08}><i>✓</i><div><h3>{t}</h3><p>{d}</p></div></Reveal>)}
        </div>
        <Reveal className="sub"><h3>Industries we create events for</h3></Reveal>
        <Reveal className="ind" aria-label="Industries we serve">
          {INDUSTRIES.map((n) => <span key={n}>{n}</span>)}
        </Reveal>
      </div>
    </section>
  )
}

const HONOURED = [
  ['Shri D.K. Shivakumar', 'Chief Minister of Karnataka'],
  ['Shri U.T. Khader', 'Government of Karnataka'],
  ['Dr. Syed Habeeb Pasha', 'TEDx speaker, Director of TechUni Ventures Pvt. Ltd., leadership and motivation coach'],
  ['Dr. Shivarajkumar', 'Kannada film actor'],
  ['Dr. Shashi Tharoor', 'Member of Parliament and author'],
  ['Lucky Ali', 'Singer and composer'],
]

function Clients() {
  return (
    <section id="clients" className="pad" data-s="3.5">
      <div className="wrap">
        <Reveal style={{ maxWidth: 760 }}>
          <div className="kicker">Happy clients</div>
          <h2>Trusted by those who expect the very best</h2>
          <p className="lead">Our clients include public leaders and government bodies, institutions, aviation academies, corporates and names from the film industry.</p>
        </Reveal>
        <Reveal className="who">{WHO.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}</Reveal>
        <Reveal className="nda">
          <span className="nda-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></span>
          <div>
            <h3>Discreet events for the highest offices</h3>
            <p>We have hosted private, high-profile events for senior political leaders, including Members of Parliament and party high command. These engagements are protected by non-disclosure agreements, so names and details stay confidential. Discretion is part of the service.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function PromiseBand() {
  return (
    <section id="promise" className="pad" data-s="3.8">
      <div className="wrap">
        <Reveal className="promise">
          <p>A successful event is one</p>
          <p className="gold">nobody ever forgets.</p>
          <p className="psub">We create memories of elegance and quality that your guests carry for a lifetime.</p>
          <a className="btn g" href="#contact">Start planning with Miraya</a>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ nm: '', org: '', em: '', ph: '', ty: EVENT_TYPES[0], msg: '' })
  const [done, setDone] = useState(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const txt = `Hello Miraya Events,\n\nName: ${f.nm}\nOrganisation: ${f.org}\nEmail: ${f.em}\nPhone: ${f.ph}\nEvent type: ${f.ty}\n\n${f.msg}`
    setDone({ name: f.nm, link: waLink(txt) })
  }
  return (
    <section id="contact" className="pad" data-s="4">
      <div className="wrap">
        <Reveal>
          <div className="kicker">Let's build it together</div>
          <h2>Tell us your dream. We'll take it from here.</h2>
          <p className="lead">Tell us what you have in mind. We'll come back with ideas, a plan and a clear picture of how your event will look and feel.</p>
          <ul className="cl">
            <li><b>WhatsApp and phone</b><a href={`https://wa.me/${CONTACT.wa}`}>{CONTACT.phone}</a></li>
            <li><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li className="addr"><b>Office</b>
              <div className="addr-in">
                <a href={CONTACT.maps} className="qr-box" aria-label="Open the Miraya Events office in Google Maps"><img src="maps-qr.png" alt="QR code that opens the office location in Google Maps" width="112" height="112" /><small>Scan for directions</small></a>
                <div><address>{CONTACT.address.map((l) => <span key={l}>{l}</span>)}</address><a href={CONTACT.maps}>Open in Google Maps →</a></div>
              </div>
            </li>
            <li><b>BGCE on Instagram</b><a href={CONTACT.instagram} target="_blank" rel="noopener">@bharatglobalculturalexpo →</a></li>
            <li><b>Find us on Google</b><a href={CONTACT.google}>Miraya Events on Google →</a></li>
          </ul>
        </Reveal>
        <Reveal as="form" className="panel" style={{ maxWidth: 'none' }} onSubmit={submit}>
          <div className="row">
            <label htmlFor="nm">Your name<input id="nm" required autoComplete="name" value={f.nm} onChange={set('nm')} /></label>
            <label htmlFor="org">Organisation<input id="org" autoComplete="organization" value={f.org} onChange={set('org')} /></label>
          </div>
          <div className="row">
            <label htmlFor="em">Email<input id="em" type="email" autoComplete="email" value={f.em} onChange={set('em')} /></label>
            <label htmlFor="ph">Phone<input id="ph" type="tel" autoComplete="tel" value={f.ph} onChange={set('ph')} /></label>
          </div>
          <label htmlFor="ty">Type of event
            <select id="ty" value={f.ty} onChange={set('ty')}>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label htmlFor="msg">Tell us about it<textarea id="msg" required placeholder="Dates, city, expected guests, ideas" value={f.msg} onChange={set('msg')} /></label>
          <button className="btn g" type="submit">Send enquiry</button>
          {done && <div className="done">Thank you, {done.name}. Your enquiry is ready: <a href={done.link}>send it on WhatsApp</a>, or email it to {CONTACT.email}.</div>}
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="pad">
      <div className="wrap">
        <div><img src="logo.png" srcSet="logo.png 1x, logo-hd.png 2x" alt="Miraya Events" /><p style={{ marginTop: 12 }}>Elegant, large-scale domestic and international events, planned A to Z. Organiser of the Bharat Global Cultural Expo.</p></div>
        <div><b>Explore</b><a href="#about">About us</a><a href="#services">Events we create</a><a href="#themes-s">Themed décor</a><a href="#design">How we deliver</a><a href="#stands">Stands</a><a href="#venue">Venues</a><a href="#safety">Safety and security</a><a href="#bgce">BGCE</a><a href="#digital">Digital and automation</a><a href="#clients">Clients</a></div>
        <div><b>Visit us</b><a href={CONTACT.maps}>{CONTACT.address[0]}<br />{CONTACT.address[1]}<br />{CONTACT.address[2]}</a></div>
        <div><b>Contact</b><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a><a href={`https://wa.me/${CONTACT.wa}`}>WhatsApp us</a><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><span>{CONTACT.city}</span></div>
        <div><b>Clients</b><a href="#client-login">Client login</a></div>
        <div><b>Connect</b><a href={CONTACT.google}>Find us on Google</a><a href={CONTACT.linkedin}>LinkedIn</a><a href={CONTACT.instagram}>Instagram: BGCE</a><a href={CONTACT.bgce}>bgce.in</a></div>
        <div className="cp">© 2026 Miraya Events Private Limited · All rights reserved</div>
      </div>
    </footer>
  )
}

export default function App() {
  const cvRef = useRef(null)
  const hdRef = useRef(null)
  const lenisRef = useRef(null)
  const reduce = useReducedMotion()
  usePointerFx(reduce)
  useScroll3D(reduce)
  const [portal, setPortal] = useState(() => location.hash === '#client-login')
  useEffect(() => {
    const h = () => setPortal(location.hash === '#client-login')
    addEventListener('hashchange', h)
    return () => removeEventListener('hashchange', h)
  }, [])
  const closePortal = () => { setPortal(false); if (location.hash === '#client-login') history.replaceState(null, '', location.pathname + location.search) }

  useEffect(() => {
    if (!reduce) {
      lenisRef.current = new Lenis({ duration: 1.15, smoothWheel: true, autoRaf: false })
    }
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      if (a.getAttribute('href') === '#client-login') return
      const t = document.querySelector(a.getAttribute('href'))
      if (t && lenisRef.current) { e.preventDefault(); lenisRef.current.scrollTo(t, { offset: -10 }) }
    }
    document.addEventListener('click', onClick)
    const TILT = '.svc>div,.why>div,.th,.gal figure,.booth-pic img,.v-feats>div,.sf-safe>div,.honour li,.pil>div,.prm>div,.v-sides>div'
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce
    let tiltEl = null
    const onTilt = (e) => {
      const el = e.target.closest && e.target.closest(TILT)
      if (tiltEl && tiltEl !== el) { tiltEl.style.transform = ''; tiltEl = null }
      if (!el) return
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`
      tiltEl = el
    }
    if (fine) document.addEventListener('pointermove', onTilt, { passive: true })

    const secs = () => [...document.querySelectorAll('section[data-s]')]
    const sceneT = () => {
      const s = secs(), mid = innerHeight * 0.5
      for (let i = 0; i < s.length; i++) {
        const r = s[i].getBoundingClientRect(), a = +s[i].dataset.s
        const b = i < s.length - 1 ? +s[i + 1].dataset.s : a
        if ((mid >= r.top && mid < r.bottom) || (i === s.length - 1 && mid >= r.top)) { const p = (mid - r.top) / r.height; return a + (b - a) * Math.max(0, (p - 0.5) * 2) }
        if (mid < r.top) return a
      }
      return 0
    }
    const designP = () => { const el = document.getElementById('design'); if (!el) return 0; const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height * 0.9))) }
    const stop = startScene(cvRef.current, {
      sceneT, designP, hd: hdRef.current, reduce,
      stepEls: () => [...document.querySelectorAll('#steps li')],
      getLenis: () => lenisRef.current,
    })
    return () => { stop(); document.removeEventListener('click', onClick); document.removeEventListener('pointermove', onTilt); lenisRef.current && lenisRef.current.destroy() }
  }, [reduce])

  return (
    <>
      <canvas id="gl" ref={cvRef} aria-hidden="true" />
      <div className="vignette" />
      <Header hdRef={hdRef} />
      <main>
        <Hero /><Ribbon /><About /><Leader /><Services /><Stats /><Why /><Themes /><Design /><Venue /><Stands /><Gallery /><Safety /><Bgce /><Digital /><Clients /><PromiseBand /><Contact />
      </main>
      <Footer />
      <Assistant reduce={reduce} />
      <ScrollProgress />
      <Intro reduce={reduce} />
      <Portal open={portal} onClose={closePortal} />
    </>
  )
}
