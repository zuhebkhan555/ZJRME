export const CONTACT = {
  phone: '+91 98459 40022',
  tel: '+919845940022',
  wa: '919845940022',
  email: 'director@mirayaevents.com',
  city: 'Bengaluru, Karnataka, India',
  address: ['Block 3, 408, 3rd A Main Road', 'Next to Café Coffee Day, HRBR Layout 3rd Block', 'Kalyan Nagar, Bengaluru, Karnataka 560043'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Miraya%20Events%2C%20Block%203%2C%20408%2C%203rd%20A%20Main%20Rd%2C%20HRBR%20Layout%203rd%20Block%2C%20Kalyan%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560043',
  linkedin: 'https://www.linkedin.com/company/miraya-llc',
  bgce: 'http://bgce.in/',
  instagram: 'https://www.instagram.com/bharatglobalculturalexpo/',
  google: 'https://share.google/8h5bPMY3oJCOTf7rQ',
}

export const waLink = (text) => `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(text)}`

export const ICONS = {
  expo: '<path d="M4 16h30v18H4z" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M8 16l11-10 11 10" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M12 34V24h6v10M22 24h6v5h-6z" fill="none" stroke="#11a3a3" stroke-width="2"/>',
  culture: '<path d="M19 4c6 6 6 14 0 20-6-6-6-14 0-20z" fill="#11a3a3"/><path d="M6 30c6 6 20 6 26 0z" fill="#d9b25c"/>',
  academy: '<path d="M2 14l17-8 17 8-17 8z" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M9 18v8c6 5 14 5 20 0v-8" fill="none" stroke="#11a3a3" stroke-width="2"/><path d="M33 15v11" stroke="#d9b25c" stroke-width="2"/>',
  aviation: '<path d="M35 20v-3l-13-7V4c0-1.5-1-2.5-3-2.5S16 2.5 16 4v6L3 17v3l13-3v8l-4 3v2l7-2 7 2v-2l-4-3v-8z" fill="none" stroke="#d9b25c" stroke-width="2" transform="rotate(45 19 19)"/>',
  corporate: '<rect x="4" y="11" width="30" height="21" rx="3" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M13 11V6h12v5M4 20h30" fill="none" stroke="#11a3a3" stroke-width="2"/>',
  film: '<rect x="4" y="12" width="24" height="20" rx="2" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M28 18l7-4v16l-7-4" fill="none" stroke="#11a3a3" stroke-width="2"/><circle cx="10" cy="7" r="4" fill="none" stroke="#d9b25c" stroke-width="2"/><circle cx="21" cy="7" r="4" fill="none" stroke="#d9b25c" stroke-width="2"/>',
  globe: '<circle cx="19" cy="19" r="15" fill="none" stroke="#d9b25c" stroke-width="2"/><path d="M4 19h30M19 4c-7 8-7 22 0 30M19 4c7 8 7 22 0 30" fill="none" stroke="#11a3a3" stroke-width="2"/>',
  gov: '<path d="M4 14L19 5l15 9zM6 32h26M9 17v12M16 17v12M22 17v12M29 17v12" fill="none" stroke="#d9b25c" stroke-width="2"/>',
}

export const SERVICES = [
  ['expo', 'Expos and trade fairs', 'Multi-day expos with pavilions, B2B zones and thousands of visitors, run end to end.'],
  ['culture', 'Cultural festivals', 'Heritage, performance and craft showcases that celebrate India on a grand stage.'],
  ['academy', 'Institutions and academies', 'Convocations, annual days, fests, academic conferences and admission events.'],
  ['aviation', 'Aviation events', 'Aviation career summits, academy showcases and industry events with immersive staging.'],
  ['corporate', 'Corporate events', 'Conferences, launches, leadership summits, dealer meets and award nights.'],
  ['film', 'Film industry events', 'Premieres, launches, award shows and celebrity-led evenings with full production.'],
  ['globe', 'International events', 'Events abroad and global participation, from delegations to overseas pavilions.'],
  ['academy', 'Seminars and orientations', 'Seminars, orientations, workshops and conferences run with precision, from registration to the closing session.'],
  ['gov', 'Government and delegations', 'State pavilions, policy forums and hosting for national and international delegations.'],
]

export const THEMES = [
  ['Heritage and culture', 'For the Bharat Global Cultural Expo and cultural festivals: temple-arch gateways, marigold and brass, handloom drapes, folk art walls and live craft pavilions.', '#fbe3e1', '#8a2333', '<path d="M20 120V60c0-28 25-44 40-44s40 16 40 44v60" fill="none" stroke="#f3d48a" stroke-width="4"/><path d="M36 120V66c0-18 12-30 24-30s24 12 24 30v54" fill="#5a1420"/><circle cx="60" cy="10" r="6" fill="#f3d48a"/><path d="M0 16q30 22 60 4 30 18 60-4" fill="none" stroke="#f39c12" stroke-width="6" stroke-dasharray="2 8" stroke-linecap="round"/>'],
  ['Aviation', 'Runway-lit stages, aircraft models on plinths, cockpit and cabin zones, boarding-pass passes and sky-blue LED backdrops.', '#e2ecf8', '#1d4f91', '<path d="M10 100h100" stroke="#f4efe3" stroke-width="3" stroke-dasharray="10 8"/><path d="M104 46v-6l-36-18V8c0-4-3-6-6-6s-6 2-6 6v14L20 40v6l36-10v22l-10 8v6l16-4 16 4v-6l-10-8V36z" fill="#f4efe3" transform="rotate(30 62 46)"/>'],
  ['Institutions and academies', 'Convocation stages with crest backdrops, academic processions, exhibition halls for student work and branded campus wayfinding.', '#ebe7f7', '#4a3f8f', '<path d="M10 50l50-26 50 26-50 26z" fill="#d9b25c"/><path d="M30 62v26c18 14 42 14 60 0V62" fill="none" stroke="#f4efe3" stroke-width="4"/><path d="M104 54v34" stroke="#d9b25c" stroke-width="4"/>'],
  ['Corporate', 'Keynote stages with wide LED walls, product reveal moments, networking lounges and clean, on-brand environments.', '#ddf2ec', '#0d6e72', '<rect x="12" y="20" width="96" height="54" rx="4" fill="#123c42" stroke="#2fd0c0" stroke-width="3"/><path d="M24 62l18-18 14 10 22-22 18 14" fill="none" stroke="#f3d48a" stroke-width="4"/><path d="M40 100h40M60 74v26" stroke="#f4efe3" stroke-width="4"/>'],
  ['Film industry', 'Red-carpet arrivals, press walls, premiere screens, award stages and celebrity green rooms with full show production.', '#fae7dc', '#9b2c1c', '<path d="M30 120l16-80h28l16 80" fill="#9b1c2c"/><circle cx="20" cy="24" r="4" fill="#f3d48a"/><circle cx="100" cy="30" r="5" fill="#f3d48a"/><circle cx="60" cy="14" r="3" fill="#f3d48a"/><path d="M48 40l-28-30M72 40l28-30" stroke="#f3d48a" stroke-width="2" opacity=".6"/>'],
  ['International', 'Country pavilions, delegation lounges, multilingual signage and India showcases designed to travel abroad.', '#e0f0f4', '#145f7a', '<circle cx="60" cy="60" r="44" fill="none" stroke="#2fd0c0" stroke-width="3"/><path d="M16 60h88M60 16c-20 24-20 64 0 88M60 16c20 24 20 64 0 88" fill="none" stroke="#2fd0c0" stroke-width="2"/><circle cx="74" cy="54" r="5" fill="#f3d48a"/>'],
]

export const STEPS = [
  ['Listen to your dream', 'We start with what you want guests to feel, see and remember, and every requirement you have.'],
  ['Plan A to Z', 'Venue, layout and floor markings, podiums, stage décor, lighting, projections, furniture, people and timelines in one clear plan of action.'],
  ['Pre-check every detail', 'We preview the design, mark the venue and rehearse before the day, so nothing is left to chance.'],
  ['Execute flawlessly', 'Top coordinators and trained manpower carry it out cleanly, precisely and on time.'],
  ['Follow up for lasting impact', 'After the applause we follow up, report back and keep the momentum going when you need it.'],
]

export const WHO = [
  ['Public leaders', 'Politicians and government bodies'],
  ['Institutions', 'Universities, schools and academies'],
  ['Aviation', 'Aviation academies and industry'],
  ['Corporates', 'Companies and leadership teams'],
  ['Film industry', 'Producers, studios and talent'],
  ['Cultural bodies', 'States, councils and communities'],
]

export const REVIEWS = ['Government event', 'Institution', 'Corporate client']

export const EVENT_TYPES = ['Expo or trade fair', 'Cultural festival', 'Institution or academy event', 'Aviation event', 'Corporate event', 'Film industry event', 'International event', 'Partnering with BGCE', 'Something else']

export const PILLARS = [
  ['Design', 'Experiences, brand worlds, venues and digital interfaces, designed by our in-house team.'],
  ['Engineer', 'Websites, apps and event platforms built and produced in-house for each client.'],
  ['Intelligence', 'Live data and insight from every touchpoint, so decisions are made on facts, not guesses.'],
  ['Automate', 'Registrations, ticketing, guest communication and follow-ups that run themselves.'],
  ['Manage', 'An operations dashboard that tracks every vendor, task, guest and budget line in real time.'],
  ['Acquire', 'When you need more people at your event, we find them: marketing campaigns and outreach that bring in visitors, delegates, exhibitors and sponsors.'],
]

export const PROMISES = [
  ['Our own team builds your tech', 'Your event website, registration app and production tools are made by Miraya in-house, not outsourced.'],
  ['One live dashboard for your event', 'You and our team see every task, vendor, guest list and budget line in one place, updated in real time.'],
  ['You always know where things stand', 'Regular check-ins, shared progress and a client login, from the first brief to the final report.'],
  ['Tested before your guests arrive', 'Every system and set-up is rehearsed in real situations and checked before launch, so nothing fails on the day.'],
  ['Made to fit you', 'We adjust every tool and plan to your event, audience and brand. Nothing is one-size-fits-all.'],
  ['One company, A to Z', 'Design, technology, production and on-ground operations under one roof, with one team accountable to you.'],
]

export const INDUSTRIES = ['Culture and heritage', 'Government and public sector', 'Defence', 'Aviation', 'Drones and aerospace', 'Institutions and academies', 'Hospitals and healthcare', 'Pharma and life sciences', 'Manufacturing', 'Automobile', 'Real estate and infrastructure', 'Fintech', 'Banking and insurance', 'IT and technology', 'Startups', 'Telecom', 'Energy and power', 'Retail and FMCG', 'Hospitality and tourism', 'Agriculture and food', 'Fashion and lifestyle', 'Film and entertainment', 'Music and concerts', 'Sports', 'Media and advertising', 'Spiritual and religious gatherings', 'NGOs and social causes', 'Weddings and celebrations', 'Corporate']

export const TAGLINES = ['Moments that become memories', 'Your dream, our devotion', 'Every detail, perfected', 'Show-stopping by design', 'Planned A to Z. Delivered beyond.', 'Where your brand takes centre stage', 'Priceless memories, precisely made', 'Not just an event. An experience.']

export const WHY = [
  ['Dreams, delivered', 'Every requirement matters to us. We listen closely and bring your vision to life exactly as you imagined it, and then some.'],
  ['Exclusive and elegant', 'Each event is designed only for you: rich venues, luxurious décor and an architect\'s eye for every space.'],
  ['Effortless for you', 'Hand us the idea and relax. We plan and handle everything, so your part feels easy.'],
  ['Precision through coordination', 'Experienced coordinators and a strong on-ground crew produce precise, extraordinary results.'],
  ['No defaults, no compromises', 'We check, re-check and rehearse. We never settle for "good enough", so clients and audiences have nothing to complain about.'],
  ['Impact that lasts', 'We put the positive impact of every event first and follow up afterwards, because the story shouldn\'t end when the event does.'],
]

export const STANDS = [
  ['Custom booths and pavilions', 'Single and double-deck stands, island booths and country pavilions, built to your brand.'],
  ['Layouts and markings', 'Floor plans, zones and on-site markings prepared before the build, so everything lands exactly in place.'],
  ['Podiums and stage décor', 'Stages, podiums and backdrops that command the room.'],
  ['Lighting and projections', 'LED walls, light-lined platforms, hanging brand rigs and projection for maximum visibility.'],
  ['Premium furniture and finishes', 'Reception counters, lounges and display units in top-quality materials.'],
  ['Tested before doors open', 'Every joint, light and screen checked on site before your first visitor arrives.'],
]
