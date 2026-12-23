import { useEffect, useState } from "react";
import { releases, artists, services, family, stats } from "./content.js";
import cjid from "./assets/cjid.png";

const Logo = ({ size }) => (
  <svg viewBox="0 0 400 400" width={size} height={size} aria-hidden="true">
    <path
      d="M58 238 20 200 200 20 380 200 342 238M128 308 200 380 272 308"
      fill="none"
      stroke="#D4A23A"
      strokeWidth="8"
    />
    <path
      fill="#F6F1E7"
      d="M110 118h30v164h-30zM92 110h66v10H92zM92 280h66v10H92zM260 118h30v164h-30zM242 110h66v10h-66zM242 280h66v10h-66zM140 191h120v18H140zM185 84h30v232h-30zM165 78h70v10h-70zM165 312h70v10h-70z"
    />
    <path
      d="M200 182 218 200 200 218 182 200Z"
      fill="#D4A23A"
      stroke="#1E1B3A"
      strokeWidth="5"
    />
  </svg>
);

const validEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

const EMAIL = "innervasionhub@gmail.com";

// Both forms are emailed to EMAIL through FormSubmit (formsubmit.co).
async function deliver(form, subject) {
  const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...Object.fromEntries(new FormData(form)),
      _subject: subject,
    }),
  });
  const data = await res.json();
  if (!res.ok || String(data.success) !== "true") throw new Error(data.message);
}
const failed = (
  <>
    Sorry, that didn’t send. Please <a href={"mailto:" + EMAIL}>email us</a>.
  </>
);
const Trap = () => (
  <input
    name="_honey"
    tabIndex="-1"
    autoComplete="off"
    style={{ display: "none" }}
  />
);

function SubmitForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();

    if (!name || !validEmail(data.get("email")))
      return setMsg("Please add your name and a valid email address.");

    setBusy(true);
    setMsg("");
    try {
      await deliver(form, "Website enquiry: " + data.get("kind"));
      setMsg(`Thank you, ${name}. Your message has been sent.`);
      form.reset();
    } catch {
      setMsg(failed);
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="form" onSubmit={send} noValidate>
      <Trap />
      <label>
        Your name
        <input name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label>
        What is it about?
        <select name="kind">
          {[
            "Music",
            "Spoken word poetry",
            "Podcast idea",
            "Audio drama script",
            "Audio commercial for my brand",
            "Studio hire",
          ].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Link to your work or a short brief
        <textarea
          name="brief"
          rows="3"
          placeholder="https://audiomack.com/your-name"
        />
      </label>
      <button className="btn" disabled={busy}>
        {busy ? "Sending…" : "Send"}
      </button>
      {msg && (
        <p className="msg" role="status">
          {msg}
        </p>
      )}
    </form>
  );
}

function Footer() {
  const [msg, setMsg] = useState("");
  const join = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validEmail(form.email.value))
      return setMsg("Please enter a valid email address.");
    setMsg("Sending…");
    try {
      await deliver(form, "New newsletter sign-up");
      setMsg("Thanks, you’re on the list.");
      form.reset();
    } catch {
      setMsg(failed);
    }
  };
  return (
    <footer>
      <div className="wrap">
        <div>
          <p className="brand">Innervasion Hub</p>
          <p>Lagos, Nigeria</p>
          <a
            className="email-link"
            href={"mailto:" + EMAIL}
            aria-label="Email Innervasion Hub"
          >
            Email Us
          </a>
          <div className="social-link">
            <span>Connect with us</span>
            <a
              href="https://www.instagram.com/innervasionhub"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Innervasion Hub on Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" className="instagram-dot" />
              </svg>
            </a>
          </div>
          <p>Inner. Authentic. African.</p>
        </div>
        <form onSubmit={join} noValidate>
          <Trap />
          <label htmlFor="nl">Get new releases and news</label>
          <div className="sub">
            <input
              id="nl"
              name="email"
              type="email"
              placeholder="you@example.com"
            />
            <button className="btn btn-gold">Subscribe</button>
          </div>
          {msg && <p role="status">{msg}</p>}
        </form>
      </div>
      <p className="wrap note">
        © Innervasion Hub. Innervasion Records is an Innervasion Hub company.
      </p>
    </footer>
  );
}

const nav = [
  ["about", "About"],
  ["records", "Records"],
  ["foundation", "Foundation"],
  ["brands", "Work with us"],
  ["contact", "Contact"],
];
const faq = [
  [
    "What does Innervasion mean?",
    "A journey into the inner self: reconnecting with who we are, what we carry and where we come from.",
  ],
  [
    "What does a studio session or project cost?",
    "Studio hire rates are on request. Tell us about your project and ask for a quote.",
  ],
  [
    "Where can I listen?",
    "Our releases are coming soon to Boomplay, Audiomack, Spotify, Apple Music and YouTube.",
  ],
  [
    "Do I have to join Innervasion after training?",
    "No. Joining Innervasion afterwards is always your choice.",
  ],
];
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = nav.map(([id]) => id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const revealTargets = document.querySelectorAll(
      ".rel, .cards article, .fam, .people figure, .stats div, .steps li",
    );
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal-ready");
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index % 5, 4) * 70}ms`,
      );
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );

    revealTargets.forEach((element) => revealObserver.observe(element));

    const closeMenu = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeMenu);

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("keydown", closeMenu);
    };
  }, []);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#home">
            <Logo size={48} />
            <span>
              THE INNERVASION <b>HUB</b>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            id="main-navigation"
            className={menuOpen ? "is-open" : ""}
            aria-label="Main"
          >
            {nav.map(([h, l]) => (
              <a
                key={h}
                className={activeSection === h ? "active" : ""}
                href={"#" + h}
                aria-current={activeSection === h ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <section
          id="home"
          className="hero wrap"
        >
          <div>
            <p className="eyebrow">Stories for the inner journey</p>
            <h1>African stories that bring you back to yourself</h1>
            <p>
              Innervasion Hub tells African stories through music, film and
              stage, to reconnect people with their identity and inspire
              self-worth and national pride. Starting in Nigeria.
            </p>
            <p className="hero-actions">
              <a className="btn" href="#work">
                Hear what’s coming <span aria-hidden="true">↗</span>
              </a>{" "}
              <a className="btn line" href="#about">
                Our story
              </a>
            </p>
          </div>
          <div className="mark">
            <Logo size="100%" />
          </div>
        </section>

        <section id="about" className="wrap band split">
          <div>
            <h2>Inner + Invasion</h2>
          </div>
          <div className="stack">
            <p>
              Innervasion means a journey into the inner self: reconnecting with
              who we are, what we carry and where we come from.
            </p>
            <p>
              Founded in 2020 in the performing arts and youth mentoring,
              Innervasion is now a creative group of three companies that unite
              to create musicals for stage and screen.
            </p>
          </div>
        </section>

        <section id="work" className="wrap band">
          <h2 className="center">Coming soon</h2>
          <div className="releases">
            {releases.map((r) => (
              <article className="rel" key={r.title}>
                <div className="art">
                  <img
                    src={r.img}
                    alt={`${r.title} — ${r.by}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="soon">Coming soon</span>
                  <span className="kind">{r.kind}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.by}</p>
                <a className="play" href="#contact">
                  Notify me
                </a>
              </article>
            ))}
          </div>
          <p className="center">
            Our first releases. Subscribe below to hear them first.
            <br />
            Coming soon to Boomplay, Audiomack, Spotify, Apple Music and
            YouTube.
          </p>
        </section>

        <section id="records" className="dark">
          <div className="wrap band center">
            <h2 className="huge">African stories, told in sound</h2>
            <p>
              Innervasion Records is a music and audio company producing music,
              spoken word poetry, podcasts, audio commercials and audio drama.
            </p>
          </div>
        </section>

        <section id="brands" className="soft">
          <div className="wrap band">
            <h2 className="center">Your story, told in sound</h2>
            <p className="center">For brands and creators</p>
            <div className="cards">
              {services.map(([n, t]) => (
                <article key={n}>
                  <h3>{n}</h3>
                  <p>{t}</p>
                </article>
              ))}
            </div>
            <p className="center">
              <a className="btn" href="#contact">
                Request a quote
              </a>
            </p>
          </div>
        </section>

        <section className="accent">
          <div className="wrap band center">
            <h2 className="huge">
              Inner. Authentic. <b>African.</b>
            </h2>
            <p>
              Our vision: a generation of Africans who see themselves, their
              culture and their stories as world-class.
            </p>
          </div>
        </section>

        <section className="deep">
          <div className="wrap band">
            <h2>The Innervasion family</h2>
            <div className="family">
              {family.map(([n, s, t, color, href]) => {
                const Tag = href ? "a" : "div";
                return (
                  <Tag
                    className={`fam${href?.startsWith("https://") ? " external-link" : ""}`}
                    key={n}
                    href={href}
                    target={href?.startsWith("https://") ? "_blank" : undefined}
                    rel={
                      href?.startsWith("https://")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    style={{ borderColor: href ? color : undefined }}
                  >
                    <small style={{ color }}>{s.toUpperCase()}</small>
                    <strong>{n}</strong>
                    <span>{t}</span>
                  </Tag>
                );
              })}
            </div>
          </div>
        </section>

        <section id="foundation" className="dark">
          <div className="wrap band split">
            <div>
              <p>
                <a
                  className="foundation-link"
                  href="https://artsforimpactfoundation.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit the Arts for Impact Foundation website (opens in a new tab)"
                >
                  Arts for Impact Foundation <span aria-hidden="true">↗</span>
                </a>
              </p>
              <h2>Discover your voice</h2>
              <p>
                We find and train young creative talent, then open a route into
                paid work. Singers, poets, producers, voice actors: your story
                starts here. Joining Innervasion afterwards is always your
                choice.
              </p>
              <p>
                <a className="btn" href="#contact">
                  Apply or audition
                </a>{" "}
                <a className="btn line" href="#contact">
                  Partner with us
                </a>
              </p>
            </div>
            <ol className="steps">
              {["Find", "Train", "Paid work"].map((h) => (
                <li key={h}>
                  <h3>{h}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="artists" className="wrap band">
          <h2 className="center">Our artists</h2>
          <div className="people">
            {artists.map(([n, r, img]) => (
              <figure key={n}>
                <img
                  src={img}
                  alt={`${n}, ${r}`}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <h3>{n}</h3>
                  {r}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="wrap band center">
          <h2>Six years of stories and talent</h2>
          <div className="stats">
            {stats.map(([n, t]) => (
              <div key={n}>
                <b>{n}</b>
                {t}
              </div>
            ))}
          </div>
          <h3 className="with">Who we’ve worked with</h3>
          <div className="logos">
            <img
              src={cjid}
              alt="Centre for Journalism Innovation and Development"
              loading="lazy"
              decoding="async"
            />
            <strong>
              Department of Theatre and Film Arts, University of Jos
            </strong>
            <strong>Window on America, University of Jos</strong>
          </div>
        </section>

        <section className="wrap band faq">
          <h2 className="center">Frequently asked questions</h2>
          {faq.map(([q, t]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{t}</p>
            </details>
          ))}
        </section>

        <section id="contact" className="wrap band split">
          <div>
            <h2 className="huge">Have a story to tell?</h2>
            <p>
              Singers, poets, producers and storytellers: send us your work.
              Brands: tell us about your project.
            </p>
          </div>
          <SubmitForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
