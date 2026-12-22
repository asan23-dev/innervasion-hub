import { useEffect, useState } from 'react'
import { releases, artists, services, family, stats } from './content.js'
import cjid from './assets/cjid.png'

const Logo = ({ size }) => (
  <svg viewBox="0 0 400 400" width={size} height={size} aria-hidden="true">
    <path d="M58 238 20 200 200 20 380 200 342 238M128 308 200 380 272 308" fill="none" stroke="#D4A23A" strokeWidth="8" />
    <path fill="#F6F1E7" d="M110 118h30v164h-30zM92 110h66v10H92zM92 280h66v10H92zM260 118h30v164h-30zM242 110h66v10h-66zM242 280h66v10h-66zM140 191h120v18H140zM185 84h30v232h-30zM165 78h70v10h-70zM165 312h70v10h-70z" />
    <path d="M200 182 218 200 200 218 182 200Z" fill="#D4A23A" stroke="#1E1B3A" strokeWidth="5" />
  </svg>
)

const Releases = ({ list }) => (
  <div className="grid">
    {list.map(r => (
      <article className="rel" key={r.title}>
        <div className="art"><img src={r.img} alt={`${r.title} artwork featuring ${r.by}`} /><span className="kind">{r.kind}</span></div>
        <div><h3>{r.title}</h3><p>{r.by}</p></div>
        <a className="play" href="#contact">Notify me</a>
      </article>
    ))}
  </div>
)

const validEmail = v => /^\S+@\S+\.\S+$/.test(v)

function SubmitForm() {
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)
  const send = async e => {
    e.preventDefault()
    const d = new FormData(e.target)
    const name = d.get('name').trim()
    if (!name || !validEmail(d.get('email'))) return setMsg('Please add your name and a valid email address.')
    setSending(true)
    setMsg('')

    d.append('_subject', `Innervasion enquiry: ${d.get('kind')} - ${name}`)
    d.append('_replyto', d.get('email'))
    d.append('_template', 'table')
    d.append('_captcha', 'false')

    try {
      const response = await fetch('https://formsubmit.co/ajax/innervasionhub@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: d,
      })
      if (!response.ok) throw new Error('Submission failed')
      setMsg(`Thank you, ${name}. Your message has been sent.`)
      e.target.reset()
    } catch {
      setMsg('We could not send your message. Please try again or email innervasionhub@gmail.com directly.')
    } finally {
      setSending(false)
    }
  }
  return (
    <form className="form" onSubmit={send} noValidate>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="honeypot" aria-hidden="true" />
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label>What is it about?
        <select name="kind">{['Music', 'Spoken word poetry', 'Podcast idea', 'Audio drama script', 'Audio commercial for my brand', 'Studio hire'].map(o => <option key={o}>{o}</option>)}</select>
      </label>
      <label>Link to your work or a short brief<textarea name="brief" rows="3" placeholder="https://audiomack.com/your-name" /></label>
      <button className="btn" type="submit" disabled={sending} style={{ justifySelf: 'start', background: '#1E1B3A', color: '#F6F1E7' }}>
        {sending ? 'Sending...' : 'Send'}
      </button>
      {msg && <p className="msg" role="status">{msg}</p>}
    </form>
  )
}

function Footer() {
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)
  const join = async e => {
    e.preventDefault()
    const d = new FormData(e.target)
    if (!validEmail(d.get('email'))) return setMsg('Please enter a valid email address.')
    setSending(true)
    setMsg('')
    d.append('_subject', 'New Innervasion newsletter subscriber')
    d.append('_template', 'table')
    d.append('_captcha', 'false')

    try {
      const response = await fetch('https://formsubmit.co/ajax/innervasionhub@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: d,
      })
      if (!response.ok) throw new Error('Subscription failed')
      setMsg('Thanks. Your newsletter signup has been sent.')
      e.target.reset()
    } catch {
      setMsg('We could not complete your signup. Please try again or email us directly.')
    } finally {
      setSending(false)
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div>
          <p className="brand">THE INNERVASION <b>HUB</b></p>
          <p>Lagos, Nigeria<br /><a href="mailto:innervasionhub@gmail.com">innervasionhub@gmail.com</a></p>
          <p>Inner. Authentic. African.</p>
        </div>
        <form onSubmit={join} noValidate>
          <label htmlFor="nl">Get new releases and news</label>
          <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="honeypot" aria-hidden="true" />
          <div className="sub"><input id="nl" name="email" type="email" placeholder="you@example.com" required /><button className="btn btn-gold" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Subscribe'}</button></div>
          {msg && <p className="footer-status" role="status">{msg}</p>}
        </form>
      </div>
      <p className="wrap note">© Innervasion Hub. Innervasion Records is an Innervasion Hub company.</p>
    </footer>
  )
}

function Home() {
  return <>
    <section className="wrap hero">
      <div>
        <h1>African stories that bring you back to yourself</h1>
        <p className="lead">Innervasion Hub tells African stories through music, film and stage, to reconnect people with their identity and inspire self-worth and national pride. Starting in Nigeria.</p>
        <a className="btn btn-gold" href="#coming">Hear what’s coming</a> <a className="btn btn-line" href="#about">Our story</a>
      </div>
      <div className="mark"><Logo size="100%" /></div>
    </section>

    <section id="about" className="light"><div className="wrap band split">
      <div><h2 className="big">Inner + Invasion</h2><p>Inner. Authentic. African.</p></div>
      <div className="stack">
        <p>Innervasion means a journey into the inner self: reconnecting with who we are, what we carry and where we come from.</p>
        <p>Founded in 2020 in the performing arts and youth mentoring, Innervasion is now a creative group of three companies that unite to create musicals for stage and screen.</p>
        <p><strong>Our vision:</strong> a generation of Africans who see themselves, their culture and their stories as world-class.</p>
      </div>
    </div></section>

    <section id="coming" className="wrap band">
      <div className="head"><h2>From Innervasion Records</h2><a href="#records">See all from Records</a></div>
      <Releases list={releases} />
      <p className="note">Subscribe below to hear the latest releases.</p>
    </section>

    <section className="deep"><div className="wrap band">
      <h2 className="big">The Innervasion family</h2>
      <div className="grid">
        {family.map(([name, status, text, color, href]) => {
          const Tag = href ? 'a' : 'div'
          return <Tag className="fam" key={name} href={href} style={{ borderColor: color }}><small style={{ color }}>{status}</small><strong>{name}</strong><span>{text}</span></Tag>
        })}
      </div>
    </div></section>

    <section className="wrap band">
      <h2 style={{ marginBottom: 34 }}>Six years of stories and talent</h2>
      <div className="stats">{stats.map(([n, t]) => <div key={n}><b>{n}</b>{t}</div>)}</div>
      <div className="partners">
        <p>Who we’ve worked with</p>
        <div className="plist">
          <img src={cjid} alt="Centre for Journalism Innovation and Development" />
          <div className="pname"><strong>Department of Theatre and Film Arts</strong><span>University of Jos</span></div>
          <div className="pname"><strong>Window on America</strong><span>University of Jos</span></div>
        </div>
      </div>
    </section>

    <section id="foundation" className="light"><div className="wrap band split">
      <div className="stack">
        <h2 className="big">Discover your voice</h2>
        <p>The Arts for Impact Foundation finds and trains young creative talent. Singers, poets, producers, voice actors: your story starts here.</p>
        <p><a className="btn" href="#submit" style={{ background: '#6CC08A', color: '#12301C' }}>Apply or audition</a> <a className="btn" href="#contact" style={{ borderColor: '#1E1B3A', color: '#1E1B3A' }}>Partner with us</a></p>
      </div>
      <ol className="steps">
        {[['Discover', 'We find young creative talent.'], ['Train', 'We help you build your craft.'], ['Work', 'We open a route into paid work. Joining Innervasion afterwards is always your choice.']]
          .map(([h, t]) => <li key={h}><div><h3>{h}</h3><p>{t}</p></div></li>)}
      </ol>
    </div></section>
  </>
}

function Records() {
  const [tab, setTab] = useState('All')
  const list = releases.filter(r => tab === 'All' || r.type === tab)
  return <>
    <section className="wrap band">
      <h1 className="big">African stories, told in sound</h1>
      <p className="stack">Innervasion Records is a music and audio company producing music, spoken word poetry, podcasts, audio commercials and audio drama.</p>
    </section>
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <div className="tabs">{['All', 'Music', 'Spoken word', 'Podcasts', 'Audio drama'].map(t => <button key={t} aria-selected={t === tab} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
      {list.length ? <Releases list={list} /> : <p>Audio drama is on its way. Subscribe below to hear about it first.</p>}
      <p className="note">Find our releases on Boomplay, Audiomack, Spotify, Apple Music and YouTube.</p>
    </section>
    <section className="deep"><div className="wrap band">
      <h2 className="big">Our artists</h2>
      <div className="artists">{artists.map(([n, role, img]) => <article className="artist" key={n}><img src={img} alt={n} /><h3>{n}</h3><p>{role}</p></article>)}</div>
    </div></section>
    <section id="brands" className="wrap band">
      <h2 className="big">Your story, told in sound</h2>
      <p style={{ marginBottom: 28 }}>What we do for brands and creators.</p>
      <div className="rows">{services.map(([n, t], i) => <details key={n} open={i === 0}><summary>{n}</summary><p>{t}</p></details>)}</div>
      <p style={{ marginTop: 32 }}><a className="btn btn-gold" href="#submit">Request a quote</a></p>
    </section>
  </>
}

export default function App() {
  const [hash, setHash] = useState(location.hash.slice(1))
  useEffect(() => {
    const on = () => setHash(location.hash.slice(1))
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const records = hash === 'records' || hash === 'brands'
  // #submit and #contact exist on both pages, so stay on the current one.
  const [page, setPage] = useState(records ? 'records' : 'home')
  useEffect(() => {
    if (records) setPage('records')
    else if (!['submit', 'contact'].includes(hash)) setPage('home')
    requestAnimationFrame(() => {
      const el = hash && hash !== 'records' && document.getElementById(hash)
      el ? el.scrollIntoView() : scrollTo(0, 0)
    })
  }, [hash])

  return <>
    <header className="top"><div className="wrap">
      <a className="brand" href="#home"><Logo size={44} /><span>THE INNERVASION <b>HUB</b></span></a>
      <nav aria-label="Main">
        {[['about', 'About'], ['records', 'Records'], ['foundation', 'Foundation'], ['brands', 'Work with us'], ['contact', 'Contact']]
          .map(([h, l]) => <a key={h} href={'#' + h} aria-current={hash === h ? 'page' : undefined}>{l}</a>)}
      </nav>
    </div></header>
    <main>
      {page === 'records' ? <Records /> : <Home />}
      <section id="submit" className="gold"><div className="wrap band split">
        <div className="stack"><h2 className="big">Have a story to tell?</h2><p>Singers, poets, producers and storytellers: send us your work. Brands: tell us about your project.</p></div>
        <SubmitForm />
      </div></section>
    </main>
    <Footer />
  </>
}
