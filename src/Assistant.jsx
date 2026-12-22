import { useEffect, useRef, useState } from 'react'
import { CONTACT, waLink } from './data.js'

const MAIN = ['Plan an event', 'Our services', 'Bharat Global Cultural Expo', 'How we deliver', 'Pricing', 'Talk to the team']

const KB = [
  [/servic|what do you|offer|type/i, 'We plan and deliver large-scale events in India and abroad: expos and trade fairs, cultural festivals, institution and academy events, aviation events, corporate conferences and launches, film industry premieres and award nights, and government delegations.', ['Plan an event', 'Themed décor', 'Talk to the team']],
  [/bgce|bharat|expo|cultural/i, 'The Bharat Global Cultural Expo is our signature event. The BGCE Roadshow has been executed successfully, and the five-day expo is now in planning, bringing trade, tourism, creative industries and culture onto one global platform, with 20+ countries and 28 Indian states expected. Visit bgce.in or follow @bharatglobalculturalexpo on Instagram for updates. Would you like to exhibit, sponsor or partner?', ['Exhibit or sponsor', 'Talk to the team']],
  [/deliver|3d|design|walkthrough|layout|stand|booth|fabricat|stage/i, 'We plan A to Z: venue, layout and markings, podiums, stage décor, lighting, projections and furniture. Every detail is pre-checked and rehearsed, then our coordinators and crew carry it out flawlessly. We also design and build exhibition stands that keep your brand front and centre.', ['Plan an event', 'Talk to the team']],
  [/décor|decor|theme|heritage|aviation|film|institut|academ|corporate/i, 'Each industry gets its own décor module: heritage and culture for expos and festivals, runway-style aviation sets, convocation stages for institutions, keynote and launch stages for corporates, and red-carpet premieres for film.', ['Plan an event', 'Talk to the team']],
  [/safe|secur|fire|medical|crowd|emergenc|permit/i, 'Safety comes first at every Miraya event: crowd management, licensed security and access control, fire safety, medical teams and ambulance standby, structural and electrical checks, permits and insurance, and a full emergency plan. A dedicated event manager and a live command centre coordinate everything.', ['Plan an event', 'Talk to the team']],
  [/seat|meal|check-in|checkin|guest list|collaborat|venue|palace|biec|hotel|marriott|sheraton|itc|taj|leela|floor plan|diagram|booth size/i, 'We plan events at venues like Palace Grounds, BIEC and Bengaluru\'s five-star hotels, with booth sizes fully customised. We plan your event space with precision: to-scale floor plans, seating charts with VIP and guest tables, meal preferences, check-in and a shared plan where you, the venue and our team comment and approve together.', ['Plan an event', 'Talk to the team']],
  [/pric|cost|budget|quote|rate/i, 'Every event is custom, so we quote after understanding the scale, city, dates and décor. Share a few details and the team will send a quote.', ['Plan an event', 'Talk to the team']],
  [/director|jayashri|founder|experience|who/i, 'Miraya Events is led by Director Jayashri, who has almost 20 years of experience in the event industry.', ['Plan an event', 'Talk to the team']],
  [/contact|phone|call|email|whatsapp|human|team|talk|exhibit|sponsor/i, null, null],
  [/\b(hi|hello|hey|namaste)\b/i, 'Namaste! How can I help you today?', MAIN],
]

const STAGES = {
  name: (t) => [`Lovely to meet you, ${t}. What kind of event are you planning?`, ['Expo or festival', 'Institution or academy', 'Aviation', 'Corporate', 'Film industry', 'International'], 'type'],
  type: () => ['Which city, and roughly when?', null, 'when'],
  when: () => ['About how many guests are you expecting?', ['Under 200', '200–1,000', '1,000–5,000', '5,000+'], 'size'],
}

export default function Assistant({ reduce }) {
  const [open, setOpen] = useState(false)
  const [bubble, setBubble] = useState(false)
  const [msgs, setMsgs] = useState([])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const stage = useRef(null)
  const lead = useRef({})
  const started = useRef(false)
  const logRef = useRef(null)
  const inRef = useRef(null)

  useEffect(() => {
    const a = setTimeout(() => setBubble(true), 7000)
    const b = setTimeout(() => setBubble(false), 15000)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])
  useEffect(() => { logRef.current && (logRef.current.scrollTop = logRef.current.scrollHeight) }, [msgs, typing])

  const botSay = (text, chips, wa) => {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, { from: 'b', text, chips, wa }])
    }, reduce ? 0 : 650)
  }

  const summary = () => {
    const l = lead.current
    return `Hello Miraya Events,\n\nName: ${l.name || '-'}\nEvent: ${l.type || '-'}\nCity and date: ${l.when || '-'}\nGuests: ${l.size || '-'}\n\n(Sent from the website assistant)`
  }

  const handle = (t) => {
    setMsgs((m) => [...m.map((x) => ({ ...x, chips: null })), { from: 'u', text: t }])
    const s = stage.current
    if (s === 'size') {
      lead.current.size = t; stage.current = null
      return botSay(`Thank you, ${lead.current.name}. I've put your details together. Tap below to send them to our team on WhatsApp, and we'll get back to you quickly.`, null, waLink(summary()))
    }
    if (s && STAGES[s]) {
      lead.current[s] = t
      const [text, chips, next] = STAGES[s](t)
      stage.current = next
      return botSay(text, chips)
    }
    if (/plan(?!ning)|book|organi/i.test(t)) { stage.current = 'name'; return botSay("Wonderful, let's get you started. What's your name?") }
    for (const [re, ans, chips] of KB) {
      if (re.test(t)) {
        if (!ans) return botSay(`Our team is one tap away on WhatsApp, or call ${CONTACT.phone}, or email ${CONTACT.email}. Our office is at ${CONTACT.address.join(', ')}.`, null, waLink(summary()))
        return botSay(ans, chips)
      }
    }
    botSay("I'm the automated assistant, so I may not have that answer. Our team can help directly on WhatsApp.", null, waLink(summary()))
  }

  const toggle = (o) => {
    setOpen(o); setBubble(false)
    if (o && !started.current) { started.current = true; botSay("Namaste! I'm the Miraya assistant. I can answer questions about our events, or help you plan one and pass it to our team on WhatsApp.", MAIN) }
    if (o) setTimeout(() => inRef.current && inRef.current.focus(), 300)
  }

  return (
    <>
      <div className="fab">
        <span className={'bub' + (bubble && !open ? ' on' : '')}>Planning an event? Ask me</span>
        <button className="ai" aria-label="Chat with the Miraya assistant" aria-expanded={open} onClick={() => toggle(!open)}>
          <svg viewBox="0 0 24 24" fill="#1a1205"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 7a1.3 1.3 0 1 0 0-2.6A1.3 1.3 0 0 0 8 11zm4 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6zm4 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z" /></svg>
        </button>
        <a className="wa" href={waLink("Hello Miraya Events, I'd like to plan an event.")} aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1-4.2-1.6-6-5.3-6.2-5.6-.2-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" /></svg>
        </a>
      </div>

      <div id="bot" className={open ? '' : 'shut'} role="dialog" aria-label="Miraya assistant">
        <div className="bh">
          <div className="av"><img src="logo.png" alt="" /></div>
          <div><b>Miraya Assistant</b><span>● Replies instantly · hands off to WhatsApp</span></div>
          <button aria-label="Close chat" onClick={() => toggle(false)}>×</button>
        </div>
        <div id="log" ref={logRef} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'contents' }}>
              <div className={'m ' + m.from}>{m.text}</div>
              {m.chips && <div className="qr">{m.chips.map((c) => <button type="button" key={c} onClick={() => handle(c)}>{c}</button>)}</div>}
              {m.wa && <div className="qr"><a href={m.wa}>Continue on WhatsApp →</a></div>}
            </div>
          ))}
          {typing && <div className="m b typing">Typing…</div>}
        </div>
        <form className="bf" onSubmit={(e) => { e.preventDefault(); const v = input.trim(); if (!v) return; setInput(''); handle(v) }}>
          <input id="bi" ref={inRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" autoComplete="off" aria-label="Your message" />
          <button aria-label="Send">➤</button>
        </form>
      </div>
    </>
  )
}
