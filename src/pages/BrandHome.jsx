import { useState, useEffect, useRef } from 'react'
import { ArrowRight, ChevronDown, Check, Minus, Moon } from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ──────────────────────────────────────────
   NAV
────────────────────────────────────────── */
function BrandNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{ background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(26,26,26,0.06)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-5 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2" style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '1.25rem', letterSpacing: '0.25em', color: '#1A1A1A' }}>
          <Moon size={16} style={{ opacity: 0.6 }} />
          Everluna
        </a>

        <div className="hidden md:flex items-center gap-10">
          {[['Science', '#mechanism'], ['Products', '#products'], ['Compare', '#compare'], ['Membership', '#membership']].map(([label, href]) => (
            <a key={label} href={href} style={{ fontSize: '0.7rem', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', transition: 'color 0.25s' }}
              onMouseEnter={e => e.target.style.color = '#1A1A1A'}
              onMouseLeave={e => e.target.style.color = 'rgba(26,26,26,0.45)'}
            >{label}</a>
          ))}
        </div>

        <Link to="/magnesium" style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', border: '1px solid rgba(26,26,26,0.25)', padding: '0.6rem 1.4rem', color: '#1A1A1A', transition: 'all 0.3s' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#1A1A1A'; e.currentTarget.style.color = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1A1A1A' }}
        >Shop</Link>
      </div>
    </nav>
  )
}

/* ──────────────────────────────────────────
   HERO — 50/50 split
────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1, delay: 0.2,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} style={{ minHeight: '100svh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#FFFFFF' }} className="overflow-hidden">
      {/* Left — copy */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(6rem, 10vw, 9rem) clamp(2rem, 5vw, 5rem) 5rem 8rem' }}>
        <p className="hero-line" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'rgba(26,26,26,0.35)', textTransform: 'uppercase', marginBottom: '2.5rem', fontFamily: '"IBM Plex Mono", monospace' }}>
          Clinical Longevity · Est. 2026
        </p>

        <h1 style={{ marginBottom: '2rem' }}>
          <span className="hero-line" style={{ display: 'block', fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: 'clamp(3rem, 5vw, 5.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: '#1A1A1A' }}>
            The body does not<br />age. It becomes
          </span>
          <span className="hero-line" style={{ display: 'block', fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontStyle: 'italic', fontSize: 'clamp(3rem, 5vw, 5.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: '#2E4A3F' }}>
            deficient.
          </span>
        </h1>

        <p className="hero-line" style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'rgba(26,26,26,0.55)', maxWidth: '34ch', marginBottom: '3rem', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300 }}>
          Everluna formulates pharmaceutical-grade compounds targeting the specific molecular deficits that drive early aging. Not supplements. Precision interventions.
        </p>

        <div className="hero-line" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/magnesium" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: '#1A1A1A', color: '#fff', padding: '1rem 2rem', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', transition: 'background 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#2E4A3F'}
            onMouseLeave={e => e.currentTarget.style.background = '#1A1A1A'}
          >
            Optimize Cells <ArrowRight size={13} />
          </Link>
          <a href="#mechanism" style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.4)', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
            View the Science
          </a>
        </div>

        <div className="hero-line" style={{ marginTop: '5rem', display: 'flex', gap: '3rem' }}>
          {[['300mg', 'Elemental dose'], ['4×', 'Bioavailability'], ['0', 'Fillers']].map(([val, label]) => (
            <div key={label}>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: '1.75rem', letterSpacing: '-0.02em', color: '#1A1A1A' }}>{val}</p>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginTop: '0.3rem', fontFamily: '"IBM Plex Mono", monospace' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right — product image */}
      <div style={{ position: 'relative', overflow: 'hidden', background: '#F7F6F3' }}>
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=90"
          alt="Everluna — precision supplement on marble"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'brightness(0.88) contrast(1.05) saturate(0.9)' }}
        />
        {/* Subtle overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(247,246,243,0.3) 100%)' }} />
        {/* Corner tag */}
        <div style={{ position: 'absolute', bottom: '2.5rem', right: '2.5rem', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', padding: '0.85rem 1.25rem', border: '1px solid rgba(26,26,26,0.08)' }}>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.4)', marginBottom: '0.25rem' }}>Current Release</p>
          <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 500, fontSize: '0.8rem', color: '#1A1A1A' }}>Magnesium Glycinate 300</p>
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   MANIFESTO BAR
────────────────────────────────────────── */
function ManifestoBar() {
  return (
    <section style={{ background: '#FFFFFF', padding: '8rem 2rem', borderTop: '1px solid rgba(26,26,26,0.06)', borderBottom: '1px solid rgba(26,26,26,0.06)', textAlign: 'center' }}>
      <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontStyle: 'italic', fontSize: 'clamp(1.5rem, 3.5vw, 2.75rem)', lineHeight: 1.4, color: '#1A1A1A', maxWidth: '56ch', margin: '0 auto', letterSpacing: '-0.01em' }}>
        "Most people are not aging prematurely. They are operating under a chronic molecular shortfall that the supplement industry has never taken seriously enough to solve."
      </p>
      <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <div style={{ height: '1px', width: '3rem', background: 'rgba(26,26,26,0.15)' }} />
        <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)' }}>Everluna Research & Development</p>
        <div style={{ height: '1px', width: '3rem', background: 'rgba(26,26,26,0.15)' }} />
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   MECHANISM — dark cinematic section
────────────────────────────────────────── */
const mechanisms = [
  {
    num: '01',
    title: 'Molecular Deficiency',
    body: 'Aging is not a calendar event. It is the progressive depletion of cofactors that drive every cellular process — from ATP synthesis to DNA repair. Identifying which molecules are deficient is the first act of longevity.',
  },
  {
    num: '02',
    title: 'Chelated Delivery',
    body: 'Binding an active compound to an amino acid carrier changes everything. It bypasses intestinal absorption bottlenecks, raises plasma concentration by up to 4×, and eliminates the GI distress that renders most supplements ineffective.',
  },
  {
    num: '03',
    title: 'Cellular Restoration',
    body: 'At therapeutic concentrations, the target molecule crosses the blood-brain barrier, activates GABA receptor modulation, cofactors 300+ enzymatic reactions, and restores HPA axis calibration — the biological foundation of sleep, cognition, and metabolic rate.',
  },
]

function MechanismSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.mech-reveal').forEach(el => {
        gsap.from(el, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="mechanism" ref={ref} style={{ background: '#0B0C0E', padding: '9rem 2rem' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 4rem' }}>
        {/* Header */}
        <div className="mech-reveal" style={{ marginBottom: '5rem' }}>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '1.25rem' }}>
            Mechanism of action
          </p>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1.1, maxWidth: '20ch' }}>
            Three mechanisms.<br /><span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.5)' }}>One precise intervention.</span>
          </h2>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
          {mechanisms.map((m, i) => (
            <div key={m.num} className="mech-reveal" style={{ background: i % 2 === 1 ? 'rgba(255,255,255,0.03)' : 'transparent', padding: '3rem 2.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.18)', display: 'block', marginBottom: '2rem' }}>{m.num}</span>
              <h3 style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 400, fontSize: '1.1rem', color: '#FFFFFF', marginBottom: '1.25rem', letterSpacing: '-0.01em' }}>{m.title}</h3>
              <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.38)' }}>{m.body}</p>
            </div>
          ))}
        </div>

        {/* Data row */}
        <div className="mech-reveal" style={{ marginTop: '5rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          {[['200+', 'Peer-reviewed studies'], ['4×', 'Bioavailability vs oxide'], ['300', 'Enzymatic co-factors'], ['60', 'Day satisfaction guarantee']].map(([val, label]) => (
            <div key={label}>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: '2.5rem', color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.02em', lineHeight: 1 }}>{val}</p>
              <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.22)', marginTop: '0.75rem' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   PRODUCTS
────────────────────────────────────────── */
const products = [
  {
    name: 'Magnesium Glycinate 300',
    category: 'Neural & Sleep',
    status: 'available',
    description: 'Chelated magnesium bound to glycine for maximum bioavailability, sleep restoration, and neural calm.',
    to: '/magnesium',
    img: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Creatine Monohydrate',
    category: 'Cellular Energy',
    status: 'coming',
    description: 'Pharmaceutical-grade micronized creatine for ATP regeneration, cognitive stamina, and lean mass maintenance.',
    img: null,
  },
  {
    name: 'Omega-3 DHA/EPA',
    category: 'Cardiovascular & Cognition',
    status: 'coming',
    description: 'Ultra-pure triglyceride-form fish oil, third-party IFOS certified, with no oxidation and no aftertaste.',
    img: null,
  },
]

function ProductsSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.prod-reveal').forEach(el => {
        gsap.from(el, { y: 25, opacity: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 84%' } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="products" ref={ref} style={{ background: '#FFFFFF', padding: '9rem 2rem' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 4rem' }}>
        <div className="prod-reveal" style={{ marginBottom: '5rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginBottom: '1rem' }}>The Collection</p>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: '#1A1A1A', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Precision formulations.<br /><span style={{ fontStyle: 'italic' }}>Not compromises.</span>
            </h2>
          </div>
          <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.8, color: 'rgba(26,26,26,0.45)', maxWidth: '36ch' }}>
            Each Everluna compound is formulated to address a single, measurable deficit — nothing more.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {products.map((p, i) => (
            <div key={p.name} className="prod-reveal" style={{ border: '1px solid rgba(26,26,26,0.08)', overflow: 'hidden', transition: 'border-color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(26,26,26,0.2)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,26,26,0.08)'}
            >
              {/* Image */}
              <div style={{ height: '260px', background: '#F7F6F3', overflow: 'hidden', position: 'relative' }}>
                {p.img ? (
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.95)' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.2)' }}>In Development</p>
                  </div>
                )}
                <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', background: p.status === 'available' ? '#2E4A3F' : 'rgba(26,26,26,0.08)', padding: '0.3rem 0.75rem' }}>
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: p.status === 'available' ? '#fff' : 'rgba(26,26,26,0.4)' }}>
                    {p.status === 'available' ? 'Available' : 'Coming Soon'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '2rem' }}>
                <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginBottom: '0.6rem' }}>{p.category}</p>
                <h3 style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: '#1A1A1A', marginBottom: '0.85rem', letterSpacing: '-0.01em' }}>{p.name}</h3>
                <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.825rem', lineHeight: 1.75, color: 'rgba(26,26,26,0.5)', marginBottom: '1.75rem' }}>{p.description}</p>

                {p.status === 'available' ? (
                  <Link to={p.to} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#1A1A1A', borderBottom: '1px solid rgba(26,26,26,0.25)', paddingBottom: '0.2rem' }}>
                    View Product <ArrowRight size={11} />
                  </Link>
                ) : (
                  <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.25)', fontFamily: '"IBM Plex Mono", monospace' }}>Notify Me →</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   COMPARISON GRID
────────────────────────────────────────── */
const compareRows = [
  { attribute: 'Form', us: 'Bis-glycinate chelate', them: 'Oxide or citrate' },
  { attribute: 'Bioavailability', us: '~80% absorbed', them: '~4–12% absorbed' },
  { attribute: 'Third-Party Testing', us: 'Batch-certified, COA public', them: 'Self-reported or absent' },
  { attribute: 'Fillers & Excipients', us: 'None. Zero.', them: 'Magnesium stearate, silicon dioxide, dyes' },
  { attribute: 'Manufacturing Standard', us: 'NSF GMP · FDA-registered', them: 'Unverified or offshore' },
  { attribute: 'Blood-Brain Penetration', us: 'Clinically demonstrated', them: 'Not applicable / unverified' },
  { attribute: 'GI Tolerability', us: 'No distress at 300mg', them: 'Laxative effect common above 150mg' },
]

function ComparisonSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.compare-row', { x: -20, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.06, scrollTrigger: { trigger: ref.current, start: 'top 78%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="compare" ref={ref} style={{ background: '#FAFAF8', padding: '9rem 2rem', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 4rem' }}>
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginBottom: '1rem' }}>The standard we hold</p>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: '#1A1A1A', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Clinical grade vs.<br /><span style={{ fontStyle: 'italic', color: 'rgba(26,26,26,0.45)' }}>commodity grade.</span>
          </h2>
        </div>

        {/* Table */}
        <div style={{ border: '1px solid rgba(26,26,26,0.08)' }}>
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '1px solid rgba(26,26,26,0.08)' }}>
            <div style={{ padding: '1.25rem 2rem' }} />
            <div style={{ padding: '1.25rem 2rem', borderLeft: '1px solid rgba(26,26,26,0.08)' }}>
              <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2E4A3F' }}>Everluna</p>
            </div>
            <div style={{ padding: '1.25rem 2rem', borderLeft: '1px solid rgba(26,26,26,0.08)' }}>
              <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.3)' }}>Commodity</p>
            </div>
          </div>

          {compareRows.map((row, i) => (
            <div key={row.attribute} className="compare-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: i < compareRows.length - 1 ? '1px solid rgba(26,26,26,0.05)' : 'none', background: i % 2 === 0 ? 'transparent' : 'rgba(26,26,26,0.015)' }}>
              <div style={{ padding: '1.5rem 2rem' }}>
                <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 400, fontSize: '0.8rem', color: 'rgba(26,26,26,0.55)', letterSpacing: '-0.01em' }}>{row.attribute}</p>
              </div>
              <div style={{ padding: '1.5rem 2rem', borderLeft: '1px solid rgba(26,26,26,0.05)' }}>
                <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 500, fontSize: '0.8rem', color: '#1A1A1A', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Check size={12} style={{ color: '#2E4A3F', flexShrink: 0 }} />{row.us}
                </p>
              </div>
              <div style={{ padding: '1.5rem 2rem', borderLeft: '1px solid rgba(26,26,26,0.05)' }}>
                <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.8rem', color: 'rgba(26,26,26,0.35)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Minus size={12} style={{ color: 'rgba(26,26,26,0.2)', flexShrink: 0 }} />{row.them}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   MEMBERSHIP — two side-by-side cards
────────────────────────────────────────── */
function MembershipSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.member-card', { y: 35, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: ref.current, start: 'top 78%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="membership" ref={ref} style={{ background: '#FFFFFF', padding: '9rem 2rem', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginBottom: '1rem' }}>Commitment tiers</p>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: '#1A1A1A', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Choose your<br /><span style={{ fontStyle: 'italic' }}>maintenance routine.</span>
          </h2>
          <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.8, color: 'rgba(26,26,26,0.45)', maxWidth: '42ch', margin: '1.5rem auto 0' }}>
            Cellular restoration is a process, not an event. Both tiers deliver the same pharmaceutical-grade product — membership simply reflects your commitment to consistency.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', maxWidth: '54rem', margin: '0 auto' }}>
          {/* Single */}
          <div className="member-card" style={{ border: '1px solid rgba(26,26,26,0.1)', padding: '3rem' }}>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.35)', marginBottom: '2rem' }}>Single Order</p>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: '3rem', color: '#1A1A1A', letterSpacing: '-0.02em', lineHeight: 1 }}>$39</p>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.3)', marginTop: '0.5rem', marginBottom: '2.5rem' }}>One-time · 60 capsules</p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem' }}>
              {['300mg chelated magnesium glycinate', 'Third-party COA included', 'Free shipping over $50', '60-day return window'].map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.85rem' }}>
                  <Check size={12} style={{ color: '#2E4A3F', marginTop: '0.2rem', flexShrink: 0 }} />
                  <span style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.8rem', color: 'rgba(26,26,26,0.55)', lineHeight: 1.5 }}>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/magnesium" style={{ display: 'block', textAlign: 'center', border: '1px solid rgba(26,26,26,0.2)', padding: '0.9rem', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#1A1A1A', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1A1A1A'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1A1A1A' }}
            >Begin Single Order</Link>
          </div>

          {/* Subscription — highlighted */}
          <div className="member-card" style={{ background: '#1A1A1A', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#2E4A3F', padding: '0.3rem 0.85rem' }}>
              <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff' }}>20% off</span>
            </div>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '2rem' }}>Cellular Maintenance Routine</p>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: '3rem', color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1 }}>$31</p>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginTop: '0.5rem', marginBottom: '2.5rem' }}>Per month · Cancel anytime</p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem' }}>
              {['Everything in Single Order', 'Priority access to new formulations', 'Pause or cancel without penalty', 'Locked-in price as we expand'].map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.85rem' }}>
                  <Check size={12} style={{ color: '#2E4A3F', marginTop: '0.2rem', flexShrink: 0 }} />
                  <span style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/magnesium" style={{ display: 'block', textAlign: 'center', background: '#FFFFFF', padding: '0.9rem', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#1A1A1A', transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#F4F1E9'}
              onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
            >Initiate Ritual</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────
   FOOTER
────────────────────────────────────────── */
function BrandFooter() {
  return (
    <footer style={{ background: '#0B0C0E', padding: '5rem 2rem 3rem' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: '1.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>Everluna</p>
            <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', lineHeight: 1.8 }}>Clinical Longevity · Est. 2026</p>
          </div>
          <div style={{ display: 'flex', gap: '4rem' }}>
            {[['Product', ['Magnesium Glycinate', 'Coming Soon']], ['Company', ['Science', 'About', 'Contact']]].map(([col, links]) => (
              <div key={col}>
                <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.58rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: '1.25rem' }}>{col}</p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {links.map(link => (
                    <li key={link} style={{ marginBottom: '0.7rem' }}>
                      <a href="#" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300, fontSize: '0.825rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
                        onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.58rem', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.15)' }}>© 2026 Everluna Wellness Inc. All rights reserved.</p>
          <p style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.58rem', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.12)', maxWidth: '55ch', lineHeight: 1.6, textAlign: 'right' }}>
            *These statements have not been evaluated by the FDA. Not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ──────────────────────────────────────────
   PAGE EXPORT
────────────────────────────────────────── */
export default function BrandHome() {
  return (
    <div style={{ background: '#FFFFFF' }}>
      <BrandNav />
      <HeroSection />
      <ManifestoBar />
      <MechanismSection />
      <ProductsSection />
      <ComparisonSection />
      <MembershipSection />
      <BrandFooter />
    </div>
  )
}
