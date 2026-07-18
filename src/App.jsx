import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */

const SECTIONS = [
  { id: 'bm-a', cohort: 'BM', letter: 'A', name: 'Alpha Raiders', cry: 'First in the alphabet. First on the board.', color: '#ff5c5c' },
  { id: 'bm-b', cohort: 'BM', letter: 'B', name: 'Bravo Blitz', cry: 'Plan B? We never needed one.', color: '#ff9f1c' },
  { id: 'bm-c', cohort: 'BM', letter: 'C', name: 'Charlie Cartel', cry: 'We run the case. And the chase.', color: '#ffd60a' },
  { id: 'bm-d', cohort: 'BM', letter: 'D', name: 'Delta Dynamos', cry: 'Last listed. Never last.', color: '#38b000' },
  { id: 'hrm-a', cohort: 'HRM', letter: 'A', name: 'Ace United', cry: 'People first. Trophies second. Both ours.', color: '#3a86ff' },
  { id: 'hrm-b', cohort: 'HRM', letter: 'B', name: 'Bold Battalion', cry: 'High engagement. Higher scores.', color: '#8338ec' },
  { id: 'hrm-c', cohort: 'HRM', letter: 'C', name: 'Crown Collective', cry: 'Culture eats strategy. We eat both.', color: '#ff4d9d' },
]

const DAYS = [
  {
    day: '01',
    title: 'The Opening Salvo',
    events: [
      { name: 'War Paint', tag: 'FLAG-OFF', desc: 'Sections unveil their names, colors and war cries. Face paint mandatory, dignity optional.' },
      { name: 'Ad Zap', tag: 'MARKETING', desc: 'Sixty seconds to sell the unsellable. Live ads, live audience, live humiliation.' },
      { name: 'Brand Baazi', tag: 'QUIZ', desc: 'A rapid-fire marketing and pop-culture quiz. Buzzers, blunders and bragging rights.' },
    ],
  },
  {
    day: '02',
    title: 'The Escalation',
    events: [
      { name: 'Campus Conquest', tag: 'TREASURE HUNT', desc: 'Clues scattered across XLRI. Seven sections sprinting through Jamshedpur heat.' },
      { name: 'Meme Mandi', tag: 'MEME WAR', desc: 'Roast rival sections in meme format. Judged on savagery per square pixel.' },
      { name: 'Jingle Junction', tag: 'JINGLE BATTLE', desc: 'Write it, compose it, perform it. A brand jingle in three hours flat.' },
    ],
  },
  {
    day: '03',
    title: 'The Final Stand',
    events: [
      { name: 'Pitch Perfect', tag: 'GRAND FINALE', desc: 'One live brand challenge. One pitch. The entire batch watching.' },
      { name: 'The Gauntlet', tag: 'SURPRISE ROUND', desc: 'Sealed envelope. Unknown task. Revealed on stage. Chaos guaranteed.' },
      { name: 'The Crowning', tag: 'AWARDS', desc: 'Points tallied, one section takes the Section Wars Winner title for the year.' },
    ],
  },
]

const STANDINGS = [
  { id: 'bm-c', pts: 870 },
  { id: 'hrm-a', pts: 845 },
  { id: 'bm-a', pts: 790 },
  { id: 'hrm-c', pts: 760 },
  { id: 'bm-d', pts: 705 },
  { id: 'bm-b', pts: 680 },
  { id: 'hrm-b', pts: 645 },
]

const TICKER = [
  '7 SECTIONS', '3 DAYS', '1 TITLE', 'BM A · B · C · D', 'HRM A · B · C',
  'AD ZAP', 'TREASURE HUNT', 'MEME WAR', 'JINGLE BATTLE', 'GRAND FINALE',
]

/* ------------------------------------------------------------------ */
/*  Hooks                                                             */
/* ------------------------------------------------------------------ */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ------------------------------------------------------------------ */
/*  Components                                                        */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['#about', 'The War'],
    ['#contenders', 'Contenders'],
    ['#battleground', 'Battleground'],
    ['#leaderboard', 'Leaderboard'],
  ]
  return (
    <header className="nav">
      <a className="nav__logo" href="#top" aria-label="MAXI — Section Wars">
        MAXI<span className="nav__logo-dot" />
      </a>
      <span className="nav__title mono">SECTION WARS</span>
      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <button
        className={`nav__burger ${open ? 'is-open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__circle hero__circle--1" aria-hidden="true" />
      <div className="hero__circle hero__circle--2" aria-hidden="true" />
      <div className="hero__ring" aria-hidden="true" />

      <p className="mono hero__kicker" data-reveal>MAXI ★ THE MARKETING ASSOCIATION OF XLRI PRESENTS</p>

      <h1 className="hero__title" data-reveal>
        SECTION
        <br />
        <span className="hero__title-stroke">WARS</span>
      </h1>

      <svg className="hero__swoosh" viewBox="0 0 460 24" fill="none" aria-hidden="true" data-reveal>
        <path d="M4 18 C 120 2, 340 2, 456 14" stroke="url(#maxigrad)" strokeWidth="7" strokeLinecap="round" />
        <defs>
          <linearGradient id="maxigrad" x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f9c74f" />
            <stop offset="0.5" stopColor="#57cc99" />
            <stop offset="1" stopColor="#8338ec" />
          </linearGradient>
        </defs>
      </svg>

      <p className="hero__sub" data-reveal>
        Seven sections. Three days. One title.
        <br />
        XLRI&rsquo;s loudest intra-college battle royale.
      </p>

      <a className="btn" href="#contenders" data-reveal>PICK YOUR SIDE ↓</a>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="mono">{t} <em>✦</em> </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about__grid">
        <div data-reveal>
          <p className="mono section-kicker">// WHAT IS SECTION WARS</p>
          <h2 className="section-title">
            The friendliest <span className="hl hl--pink">rivalry</span> on campus.
            <br />
            Also the <span className="hl hl--green">fiercest</span>.
          </h2>
        </div>
        <div className="about__copy" data-reveal>
          <p>
            <strong>Section Wars</strong> is a three-day, no-holds-barred showdown organised by
            MAXI — the oldest co-curricular committee at XLRI — where every section of the
            batch battles for the <em>Section Wars Winner</em> title.
          </p>
          <p>
            Four BM sections. Three HRM sections. Ad-making, quizzing, treasure hunting,
            meme-slinging and one grand live pitch — every event drops points onto a live
            leaderboard, and every point is fought for like a summer placement.
          </p>
          <div className="about__stats">
            <div><span className="about__stat-num">07</span><span className="mono">SECTIONS</span></div>
            <div><span className="about__stat-num">03</span><span className="mono">DAYS</span></div>
            <div><span className="about__stat-num">09</span><span className="mono">EVENTS</span></div>
            <div><span className="about__stat-num">01</span><span className="mono">TITLE</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContenderCard({ s, cheerCount, onCheer }) {
  return (
    <article className="card" style={{ '--accent': s.color }} data-reveal>
      <div className="card__letter">{s.letter}</div>
      <p className="mono card__cohort">{s.cohort} · SECTION {s.letter}</p>
      <h3 className="card__name">{s.name}</h3>
      <p className="card__cry">&ldquo;{s.cry}&rdquo;</p>
      <button className="card__cheer mono" type="button" onClick={() => onCheer(s.id)}>
        📣 CHEER · {cheerCount}
      </button>
    </article>
  )
}

function Contenders({ cheers, onCheer }) {
  const bm = SECTIONS.filter((s) => s.cohort === 'BM')
  const hrm = SECTIONS.filter((s) => s.cohort === 'HRM')

  return (
    <section className="contenders" id="contenders">
      <p className="mono section-kicker" data-reveal>// THE CONTENDERS</p>
      <h2 className="section-title" data-reveal>
        Choose your <span className="hl hl--purple">allegiance</span>.
      </h2>
      <p className="contenders__hint mono" data-reveal>TAP 📣 TO CHEER FOR YOUR SECTION — LOUDEST FANBASE GETS ETERNAL BRAGGING RIGHTS</p>

      <h3 className="cohort-label" data-reveal><span>BM</span> Business Management — 4 sections</h3>
      <div className="card-grid card-grid--bm">
        {bm.map((s) => (
          <ContenderCard key={s.id} s={s} cheerCount={cheers[s.id] || 0} onCheer={onCheer} />
        ))}
      </div>

      <h3 className="cohort-label" data-reveal><span>HRM</span> Human Resource Management — 3 sections</h3>
      <div className="card-grid card-grid--hrm">
        {hrm.map((s) => (
          <ContenderCard key={s.id} s={s} cheerCount={cheers[s.id] || 0} onCheer={onCheer} />
        ))}
      </div>
    </section>
  )
}

function Battleground() {
  return (
    <section className="battle" id="battleground">
      <p className="mono section-kicker section-kicker--light" data-reveal>// THE BATTLEGROUND</p>
      <h2 className="section-title section-title--light" data-reveal>
        Three days of <span className="hl hl--yellow">beautiful chaos</span>.
      </h2>

      <div className="battle__days">
        {DAYS.map((d) => (
          <div className="day" key={d.day} data-reveal>
            <div className="day__head">
              <span className="day__num">{d.day}</span>
              <h3 className="day__title">{d.title}</h3>
            </div>
            <ul className="day__events">
              {d.events.map((e) => (
                <li key={e.name} className="event">
                  <span className="mono event__tag">{e.tag}</span>
                  <h4 className="event__name">{e.name}</h4>
                  <p className="event__desc">{e.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Leaderboard() {
  const max = Math.max(...STANDINGS.map((s) => s.pts))
  const rowsRef = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setAnimate(true); io.disconnect() } },
      { threshold: 0.3 },
    )
    if (rowsRef.current) io.observe(rowsRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="board" id="leaderboard">
      <p className="mono section-kicker" data-reveal>// LIVE STANDINGS · UPDATED AFTER EVERY EVENT</p>
      <h2 className="section-title" data-reveal>
        The <span className="hl hl--pink">leaderboard</span> never lies.
      </h2>

      <div className="board__rows" ref={rowsRef}>
        {STANDINGS.map((row, i) => {
          const s = SECTIONS.find((x) => x.id === row.id)
          return (
            <div className="board__row" key={row.id} data-reveal>
              <span className="board__rank mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="board__info">
                <span className="board__section">{s.cohort}-{s.letter} <em>{s.name}</em></span>
                <div className="board__bar-track">
                  <div
                    className="board__bar"
                    style={{
                      width: animate ? `${(row.pts / max) * 100}%` : '0%',
                      background: s.color,
                      transitionDelay: `${i * 90}ms`,
                    }}
                  />
                </div>
              </div>
              <span className="board__pts mono">{row.pts}</span>
            </div>
          )
        })}
      </div>
      <p className="board__note mono" data-reveal>* ILLUSTRATIVE STANDINGS. REAL POINTS DECIDED ON THE BATTLEFIELD.</p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__logo">MAXI</p>
          <p className="footer__tag">
            The Marketing Association of XLRI — the oldest co-curricular committee on campus,
            popularising marketing since 1971 through Section Wars, the world-renowned MAXI Fair,
            conclaves and competitions.
          </p>
        </div>
        <div className="footer__meta mono">
          <p>XLRI · XAVIER SCHOOL OF MANAGEMENT, JAMSHEDPUR</p>
          <p>maxi@xlri.ac.in</p>
          <p>SECTION WARS © {new Date().getFullYear()} · MAY THE BEST SECTION WIN ✦</p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  App                                                               */
/* ------------------------------------------------------------------ */

export default function App() {
  useReveal()

  const [cheers, setCheers] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sw-cheers')) || {} }
    catch { return {} }
  })

  const onCheer = (id) => {
    setCheers((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 }
      localStorage.setItem('sw-cheers', JSON.stringify(next))
      return next
    })
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Contenders cheers={cheers} onCheer={onCheer} />
        <Battleground />
        <Leaderboard />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
