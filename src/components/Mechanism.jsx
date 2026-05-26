import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ---------- SVG MOTIFS ---------- */
function HelixMotif() {
  return (
    <div className="absolute top-8 right-8 w-32 h-32 md:w-44 md:h-44 opacity-20">
      <svg viewBox="0 0 200 200" className="w-full h-full animate-rotate-slow">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#CC6A3C" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="#CC6A3C" strokeWidth="0.5" strokeDasharray="4 6" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="#CC6A3C" strokeWidth="0.5" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#1F4A3F" strokeWidth="0.8" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#1F4A3F" strokeWidth="0.8" transform="rotate(60 100 100)" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#1F4A3F" strokeWidth="0.8" transform="rotate(120 100 100)" />
        {[0,60,120,180,240,300].map(a => (
          <circle key={a} cx={100 + 80 * Math.cos(a * Math.PI / 180)} cy={100 + 80 * Math.sin(a * Math.PI / 180)} r="3" fill="#CC6A3C" opacity="0.6" />
        ))}
      </svg>
    </div>
  )
}

function ScanGridMotif() {
  return (
    <div className="absolute top-8 right-8 w-32 h-32 md:w-44 md:h-44 opacity-15 overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Grid dots */}
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={20 + c * 24} cy={20 + r * 24} r="2" fill="#1F4A3F" opacity="0.4" />
          ))
        )}
        {/* Scan line */}
        <rect x="0" y="0" width="200" height="3" fill="url(#scanGrad)" className="animate-scan">
          <animateTransform attributeName="transform" type="translate" values="0 0;0 200;0 0" dur="3s" repeatCount="indefinite" />
        </rect>
        <defs>
          <linearGradient id="scanGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#CC6A3C" stopOpacity="0" />
            <stop offset="50%" stopColor="#CC6A3C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#CC6A3C" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

function WaveformMotif() {
  return (
    <div className="absolute top-8 right-8 w-36 h-24 md:w-52 md:h-32 opacity-20">
      <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
        <path
          d="M0,50 L30,50 L40,50 L50,20 L55,80 L60,10 L65,70 L70,30 L80,50 L110,50 L120,50 L130,20 L135,80 L140,10 L145,70 L150,30 L160,50 L190,50 L200,50 L210,20 L215,80 L220,10 L225,70 L230,30 L240,50 L300,50"
          fill="none"
          stroke="#CC6A3C"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="1000"
          className="animate-ekg"
        />
        <path
          d="M0,50 L300,50"
          fill="none"
          stroke="#1F4A3F"
          strokeWidth="0.3"
          opacity="0.4"
        />
      </svg>
    </div>
  )
}

/* ---------- CARD DATA ---------- */
const cards = [
  {
    step: '01',
    title: 'Chelated Absorption',
    subtitle: 'Bypass the gut. Reach the cell.',
    body: 'Magnesium glycinate is bound to the amino acid glycine, bypassing the gut issues that plague oxide and citrate forms. The result: 4× the bioavailability with zero digestive distress.',
    Motif: HelixMotif,
    bg: 'bg-cream-light',
  },
  {
    step: '02',
    title: 'Neural Calm',
    subtitle: 'Quiet the noise at the receptor level.',
    body: 'Glycinate crosses the blood-brain barrier, binding to GABA receptors and quieting NMDA overactivity — the neurochemical root of racing thoughts and hypervigilance after 40.',
    Motif: ScanGridMotif,
    bg: 'bg-cream',
  },
  {
    step: '03',
    title: 'Overnight Recovery',
    subtitle: 'Your body rebuilds while you rest.',
    body: 'While you sleep, magnesium cofactors over 300 enzymatic processes: muscle protein synthesis, cortisol regulation, bone mineral density maintenance. One capsule. Three hundred reactions.',
    Motif: WaveformMotif,
    bg: 'bg-cream-dark',
  },
]

/* ---------- COMPONENT ---------- */
export default function Mechanism() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const cardEls = gsap.utils.toArray('.mech-card')
      cardEls.forEach((card, i) => {
        if (i < cardEls.length - 1) {
          gsap.to(card, {
            scale: 0.92,
            filter: 'blur(8px)',
            opacity: 0.4,
            scrollTrigger: {
              trigger: cardEls[i + 1],
              start: 'top 80%',
              end: 'top 20%',
              scrub: 0.5,
            },
          })
        }
        gsap.from(card.querySelector('.mech-inner'), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="mechanism" ref={sectionRef} className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-16 mb-12 md:mb-16">
        <p className="font-mono text-[11px] md:text-xs text-moss/40 tracking-[0.25em] uppercase mb-4">
          How it works
        </p>
        <h2 className="font-sans font-bold text-charcoal text-2xl sm:text-3xl md:text-4xl tracking-tight">
          Three mechanisms.{' '}
          <span className="font-serif italic text-clay">One capsule.</span>
        </h2>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-16 space-y-6">
        {cards.map((c) => (
          <div key={c.step} className={`mech-card mechanism-card ${c.bg} rounded-5xl p-8 md:p-12 relative overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center`}>
            <c.Motif />
            <div className="mech-inner relative z-10 max-w-lg">
              <span className="font-mono text-moss/30 text-sm tracking-widest">{c.step}</span>
              <h3 className="font-sans font-bold text-charcoal text-2xl md:text-3xl mt-3 mb-2 tracking-tight">{c.title}</h3>
              <p className="font-serif italic text-clay text-lg md:text-xl mb-6">{c.subtitle}</p>
              <p className="text-charcoal/60 text-base md:text-lg leading-relaxed">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
