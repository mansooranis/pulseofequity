import { useState, useEffect, useRef, type ReactNode } from 'react'
import {
  Zap, Wind, Activity, Heart, ClipboardList, Users, ShieldCheck,
  MessageCircle, TrendingUp, AlertTriangle, Columns2, Menu, X, AtSign
} from 'lucide-react'
import ctaImg from '../images/39623-removebg-preview.png'
import './App.css'

/* ── Scroll-reveal hook ── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

/* ── Animated section wrapper ── */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__logo">
        <span className="navbar__heart" />
        <span className="navbar__brand">PULSE OF EQUITY</span>
      </div>
      <ul className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
        {[
          { label: 'Why It Matters', href: '#why' },
          { label: 'Symptoms',       href: '#symptoms' },
          { label: 'Take Action',    href: '#action' },
          { label: 'Resources',      href: '#resources' },
        ].map(({ label, href }) => (
          <li key={label}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
        ))}
      </ul>
      <a href="#resources" className="btn btn--pink navbar__cta">Get Involved</a>
      <button className="navbar__hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </nav>
  )
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  return (
    <section className="hero">
      <div className="hero__blob hero__blob--teal" />

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Women's Heart &amp; Stroke Awareness
          </div>
          <h1 className="hero__title">
            Your Heart.<br />Your Story.<br />Your Power.
          </h1>
          <p className="hero__sub">
            Heart disease is the #1 cause of premature death in women in Canada —
            yet most women don't know their unique risks. It's time to change that.
          </p>
          <div className="hero__btns">
            <a href="#" className="btn btn--pink btn--lg">Empower Yourself</a>
            <a href="#" className="btn btn--ghost btn--lg">Learn the Signs</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   STATS
══════════════════════════════════════════ */
function StatsSection() {
  const stats = [
    { num: '#1',  label: 'Cause of premature death\nin women in Canada' },
    { num: '2/3', label: 'Of heart research has\nfocused only on men' },
    { num: '1/2', label: 'Of women\'s heart attacks\ngo unrecognized' },
    { num: '∞',   label: 'Gaps in research, diagnosis\nand care persist today' },
  ]
  return (
    <section id="why" className="stats">
      {stats.map((s, i) => (
        <div key={i} className="stats__item">
          <span className="stats__num">{s.num}</span>
          <span className="stats__label">{s.label}</span>
          {i < stats.length - 1 && <div className="stats__divider" />}
        </div>
      ))}
    </section>
  )
}

/* ══════════════════════════════════════════
   SYMPTOMS
══════════════════════════════════════════ */
function SymptomsSection() {
  const symptoms = [
    {
      icon: <Zap size={18} />,
      color: '#E8547A',
      bg: 'rgba(232,84,122,0.1)',
      title: 'Fatigue & Nausea',
      desc: 'Unusual tiredness or stomach upset before or during a heart event',
    },
    {
      icon: <Wind size={18} />,
      color: '#9B6CB5',
      bg: 'rgba(155,108,181,0.1)',
      title: 'Jaw, Neck or Back Pain',
      desc: 'Pain spreading beyond the chest — often dismissed or misdiagnosed',
    },
    {
      icon: <Activity size={18} />,
      color: '#4BB8C8',
      bg: 'rgba(75,184,200,0.1)',
      title: 'Shortness of Breath',
      desc: 'Breathlessness even without physical exertion or chest pain',
    },
  ]
  return (
    <section id="symptoms" className="symptoms">
      <Reveal>
        <div className="section-tag section-tag--teal">Empower Yourself</div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="section-title">Know the Signs<br />Unique to Women</h2>
      </Reveal>
      <Reveal delay={160}>
        <p className="section-desc">
          Women's heart attacks don't always look like what you see in movies.
          Stay alert for these often-missed symptoms:
        </p>
      </Reveal>
      <div className="symptoms__grid">
        {symptoms.map((s, i) => (
          <Reveal key={i} delay={i * 100} className="symptoms__card">
            <div className="symp-icon" style={{ background: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div>
              <h3 className="symp-title">{s.title}</h3>
              <p className="symp-desc">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   ACTION CARDS
══════════════════════════════════════════ */
function ActionSection() {
  const cards = [
    {
      num: '01', numColor: '#4BB8C8',
      icon: <Heart size={22} />, iconColor: '#4BB8C8', iconBg: 'rgba(75,184,200,0.13)',
      title: 'Heart-Healthy\nHabits',
      desc: '30 mins of daily walking, more fruits & veggies, less salt, and quit smoking to cut your risk in half.',
    },
    {
      num: '02', numColor: '#E8547A',
      icon: <ClipboardList size={22} />, iconColor: '#E8547A', iconBg: 'rgba(232,84,122,0.13)',
      title: 'Prepare for\nYour Appointment',
      desc: 'Jot down symptoms, medications & questions. Bring a trusted friend. Insist on a full heart check tailored to women\'s risks.',
    },
    {
      num: '03', numColor: '#9B6CB5',
      icon: <Users size={22} />, iconColor: '#9B6CB5', iconBg: 'rgba(155,108,181,0.13)',
      title: 'Be an Ally\n& Advocate',
      desc: 'Spread the word, challenge the myth that heart disease is just for men, and push for more women in medical trials.',
    },
    {
      num: '04', numColor: '#E8547A',
      icon: <ShieldCheck size={22} />, iconColor: '#E8547A', iconBg: 'rgba(232,84,122,0.13)',
      title: 'Recognize\nYour Risks',
      desc: 'Diabetes, high blood pressure, and smoking hit women harder. Check your risks yearly and adapt with movement and balanced meals.',
    },
  ]
  return (
    <section id="action" className="actions">
      <Reveal className="actions__header">
        <div className="section-tag section-tag--teal">Take Action</div>
        <h2 className="section-title section-title--light">What You Can Do Today</h2>
        <p className="section-desc section-desc--light">
          Small steps, bold impact. Every action you take helps protect your heart
          and the hearts of women around you.
        </p>
      </Reveal>
      <div className="actions__grid">
        {cards.map((c, i) => (
          <Reveal key={i} delay={i * 80} className="action-card">
            <span className="action-card__num" style={{ color: c.numColor }}>{c.num}</span>
            <div className="action-card__icon" style={{ background: c.iconBg, color: c.iconColor }}>
              {c.icon}
            </div>
            <h3 className="action-card__title">{c.title}</h3>
            <p className="action-card__desc">{c.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   MISSION
══════════════════════════════════════════ */
function MissionSection() {
  const facts = [
    {
      icon: <TrendingUp size={20} />, color: '#E8547A', bg: 'rgba(232,84,122,0.1)',
      title: 'Biased Research',
      desc: '2/3 of all clinical research has focused on men',
    },
    {
      icon: <AlertTriangle size={20} />, color: '#9B6CB5', bg: 'rgba(155,108,181,0.1)',
      title: 'Missed Diagnoses',
      desc: '1 in 2 women have their heart attack symptoms go unrecognized',
    },
    {
      icon: <Columns2 size={20} />, color: '#4BB8C8', bg: 'rgba(75,184,200,0.1)',
      title: 'Inequitable Care',
      desc: 'Systemic gaps in treatment continue to harm women\'s health outcomes',
    },
  ]

  return (
    <section className="mission">
      <div className="mission__inner">
        {/* Left col — tag, title, desc, ask box */}
        <div className="mission__left-col">
          <Reveal>
            <div className="section-tag section-tag--purple">Our Mission</div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mission__title">
              Transforming Women's<br />Heart Health
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mission__desc">
              Pulse of Equity tackles systemic barriers like biased research and outdated guidelines.
              We empower students and allies to spot unique risks, advocate boldly, and build an equitable care system.
            </p>
          </Reveal>
          <Reveal delay={240} className="ask-box">
            <div className="ask-box__icon">
              <MessageCircle size={22} />
            </div>
            <div className="ask-box__content">
              <h3 className="ask-box__title">Ask Your Doctor</h3>
              <p className="ask-box__desc">Always ask if your symptoms could be heart-related. Don't let them be dismissed.</p>
            </div>
          </Reveal>
        </div>

        {/* Right col — 3 fact cards */}
        <div className="mission__right-col">
          {facts.map((f, i) => (
            <Reveal key={i} delay={i * 80} className="fact-card">
              <div className="fact-card__icon" style={{ background: f.bg, color: f.color }}>
                {f.icon}
              </div>
              <div className="fact-card__text">
                <h3 className="fact-card__title">{f.title}</h3>
                <p className="fact-card__desc">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   CTA
══════════════════════════════════════════ */
function CTASection() {
  return (
    <section id="resources" className="cta-section">
      <div className="cta-card">
        <div className="cta-card__content">
          <Reveal>
            <h2 className="cta-card__title">
              Your Heart Deserves<br />Equitable Care
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="cta-card__desc">
              Gender gaps in diagnosis, treatment and research are hurting women.
              Together, we can change that. Join the movement.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="cta-card__btns">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdqJKDhKMHkP8q8jdyGbL0xIukNGe2R5AGkQJNaJitVS0GEDA/viewform"
                target="_blank" rel="noreferrer"
                className="btn btn--white"
              >
                Fill Out Our Feedback Form
              </a>
              <a href="https://instagram.com/pulseofequity" target="_blank" rel="noreferrer" className="btn btn--ghost-light">
                Follow @pulseofequity
              </a>
            </div>
          </Reveal>
        </div>
        <img src={ctaImg} alt="Women supporting each other" className="cta-card__image" />
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__heart" />
            <span className="footer__logo-text">PULSE OF EQUITY</span>
          </div>
          <p className="footer__tagline">
            Women's Heart &amp; Stroke Awareness<br />
            Gender Gaps in Diagnosis, Treatment, and Research
          </p>
          <div className="footer__socials">
            <a href="https://instagram.com/pulseofequity" className="footer__social-btn" target="_blank" rel="noreferrer">
              <AtSign size={14} /> Instagram
            </a>
            <a href="https://facebook.com/pulseofequity" className="footer__social-btn" target="_blank" rel="noreferrer">
              <AtSign size={14} /> Facebook
            </a>
          </div>
        </div>
        <div className="footer__links">
          <h4 className="footer__col-title footer__col-title--teal">QUICK LINKS</h4>
          {["Why Women's Heart Health", "Know Your Symptoms", "Take Action Today", "Our Mission"].map(l => (
            <a key={l} href="#" className="footer__link">{l}</a>
          ))}
        </div>
        <div className="footer__feedback">
          <h4 className="footer__col-title footer__col-title--pink">FEEDBACK</h4>
          <p className="footer__feedback-desc">
            Scan the QR code or click below<br />to share your feedback with us.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdqJKDhKMHkP8q8jdyGbL0xIukNGe2R5AGkQJNaJitVS0GEDA/viewform"
            target="_blank" rel="noreferrer"
            className="btn btn--pink btn--sm"
          >
            Open Feedback Form
          </a>
        </div>
      </div>
      <div className="footer__divider" />
      <div className="footer__bottom">
        <span>© 2026 Pulse of Equity. Women's Heart &amp; Stroke Awareness.</span>
        <span>Gender equity in healthcare starts with awareness.</span>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════
   APP
══════════════════════════════════════════ */
export default function App() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <StatsSection />
      <SymptomsSection />
      <ActionSection />
      <MissionSection />
      <CTASection />
      <Footer />
    </div>
  )
}
