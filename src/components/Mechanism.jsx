import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ---------- CARD DATA ---------- */
const cards = [
  {
    step: '01',
    title: 'Chelated Absorption',
    subtitle: 'Bypass the gut. Reach the cell.',
    body: 'Magnesium glycinate is bound to the amino acid glycine, bypassing the gut issues that plague oxide and citrate forms. The result: 4× the bioavailability with zero digestive distress.',
    bg: 'bg-cream-light',
  },
  {
    step: '02',
    title: 'Neural Calm',
    subtitle: 'Quiet the noise at the receptor level.',
    body: 'Glycinate crosses the blood-brain barrier, binding to GABA receptors and quieting NMDA overactivity — the neurochemical root of racing thoughts and hypervigilance after 40.',
    bg: 'bg-cream',
  },
  {
    step: '03',
    title: 'Overnight Recovery',
    subtitle: 'Your body rebuilds while you rest.',
    body: 'While you sleep, magnesium cofactors over 300 enzymatic processes: muscle protein synthesis, cortisol regulation, bone mineral density maintenance. One capsule. Three hundred reactions.',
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
          <div key={c.step} className={`mech-card mechanism-card ${c.bg} rounded-2xl p-10 md:p-16 relative overflow-hidden min-h-[55vh] md:min-h-[65vh] flex items-center`}>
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
