import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT, waLink } from './data.js'

const DEMO = { email: 'demo@mirayaevents.com', pass: 'demo2027' }

const EVENT = {
  name: 'Annual Leadership Summit 2027',
  client: 'Sample client',
  date: '14 March 2027',
  venue: 'Bengaluru',
  guests: '1,200 guests',
  manager: 'Your Miraya event manager',
}

const MILESTONES = [
  ['Brief and concept approved', 'done', '2 Dec'],
  ['Venue booked and site visit', 'done', '9 Dec'],
  ['3D layout and stage design', 'done', '16 Dec'],
  ['Décor module and branding', 'active', 'In progress'],
  ['Registration website and app', 'active', 'In progress'],
  ['Speakers, artists and AV', 'next', 'From 6 Jan'],
  ['Rehearsal and validation run', 'next', '12 Mar'],
  ['Event day and live operations', 'next', '14 Mar'],
]

const UPDATES = [
  ['Today', 'Stage design v3 uploaded with the wider LED wall you asked for.'],
  ['Yesterday', 'Registration site is live for internal testing. 48 test sign-ups processed.'],
  ['16 Dec', '3D walkthrough approved by your team. Fabrication drawings started.'],
]

const DOCS = ['3D walkthrough (v3)', 'Floor plan and zones', 'Décor mood board', 'Run of show (draft)', 'Budget and invoices']

export default function Portal({ open, onClose }) {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) addEventListener('keydown', onKey)
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => removeEventListener('keydown', onKey)
  }, [open, onClose])

  const login = (e) => {
    e.preventDefault()
    if (email.trim().toLowerCase() === DEMO.email && pass === DEMO.pass) { setUser(email); setErr('') }
    else setErr('Those details did not match. Use the demo account below to preview the portal.')
  }
  const done = MILESTONES.filter((m) => m[1] === 'done').length
  const pct = Math.round(((done + 0.5 * MILESTONES.filter((m) => m[1] === 'active').length) / MILESTONES.length) * 100)

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="portal" role="dialog" aria-label="Client portal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <div className="pt-top pad">
            <img src="logo.png" srcSet="logo.png 1x, logo-hd.png 2x" alt="Miraya Events" />
            <span className="pt-tag">Client portal · demo</span>
            {user && <button className="btn o sm" onClick={() => setUser(null)}>Sign out</button>}
            <button className="pt-x" aria-label="Close client portal" onClick={onClose}>×</button>
          </div>

          {!user ? (
            <motion.form className="pt-login" onSubmit={login} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <h2>Client login</h2>
              <p className="lead">Sign in to follow your event: what's done, what's in progress and what's next.</p>
              <label htmlFor="pe">Email<input id="pe" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
              <label htmlFor="pp">Password<input id="pp" type="password" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} required /></label>
              {err && <p className="pt-err">{err}</p>}
              <button className="btn g" type="submit">Sign in</button>
              <button type="button" className="pt-demo" onClick={() => { setEmail(DEMO.email); setPass(DEMO.pass) }}>Fill in the demo account ({DEMO.email} / {DEMO.pass})</button>
              <p className="pt-help">Need access? <a href={waLink('Hello Miraya Events, I need access to the client portal.')}>Ask your event manager on WhatsApp</a>.</p>
            </motion.form>
          ) : (
            <motion.div className="pt-dash pad" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
              <div className="pt-head">
                <div>
                  <p className="pt-sample">Sample event for demonstration</p>
                  <h2>{EVENT.name}</h2>
                  <p className="pt-meta">{EVENT.date} · {EVENT.venue} · {EVENT.guests}</p>
                </div>
                <div className="pt-ring" style={{ '--p': pct }}><b>{pct}%</b><span>complete</span></div>
              </div>

              <div className="pt-grid">
                <div className="pt-card">
                  <h3>Progress</h3>
                  <ol className="pt-ms">
                    {MILESTONES.map(([t, s, d]) => (
                      <li key={t} className={'s-' + s}><i aria-hidden="true">{s === 'done' ? '✓' : s === 'active' ? '●' : ''}</i><div><b>{t}</b><span>{s === 'done' ? 'Done · ' + d : s === 'active' ? 'Doing now' : 'Up next · ' + d}</span></div></li>
                    ))}
                  </ol>
                </div>
                <div className="pt-side">
                  <div className="pt-card">
                    <h3>Latest updates</h3>
                    {UPDATES.map(([w, t]) => <div className="pt-up" key={t}><span>{w}</span><p>{t}</p></div>)}
                  </div>
                  <div className="pt-card">
                    <h3>Files</h3>
                    <ul className="pt-docs">{DOCS.map((d) => <li key={d}>{d}</li>)}</ul>
                  </div>
                  <div className="pt-card">
                    <h3>Your event team</h3>
                    <p>{EVENT.manager}, with Director Jayashree overseeing.</p>
                    <a className="btn g sm" href={waLink(`Hello Miraya Events, a question about ${EVENT.name}:`)}>Message on WhatsApp</a>
                    <p className="pt-help" style={{ marginTop: 10 }}>{CONTACT.phone} · {CONTACT.email}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
