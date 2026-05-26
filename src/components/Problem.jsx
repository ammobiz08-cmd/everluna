import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Problem() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.problem-reveal').forEach(el => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 md:py-36 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-[0.06]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-charcoal/[0.97]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-16">
        {/* Lead-in — the "you've tried everything" hook */}
        <div className="mb-16 md:mb-20">
          <p className="problem-reveal font-mono text-[11px] md:text-xs text-cream/30 tracking-[0.25em] uppercase mb-10">
            The real issue
          </p>
          <p className="problem-reveal text-cream/50 text-lg md:text-xl leading-relaxed max-w-2xl">
            You've tried the teas. The weighted blankets. The melatonin.
            The &ldquo;sleep hygiene&rdquo; routines that assume the problem is discipline.
          </p>
        </div>

        {/* The revelation */}
        <div className="mb-16 md:mb-20">
          <p className="problem-reveal text-cream/40 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
            But no amount of lavender can fix a mineral deficiency. After 40,
            your body's magnesium stores deplete faster than diet alone can replenish.
            The result?
          </p>
          <div className="problem-reveal flex flex-wrap gap-3 md:gap-4 mb-10">
            {['3 a.m. wake-ups', 'Racing thoughts', 'Morning stiffness', 'Restless legs'].map(s => (
              <span key={s} className="border border-cream/10 text-cream/50 text-sm font-mono px-4 py-2 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* The manifesto statement */}
        <div className="problem-reveal border-l-2 border-clay/60 pl-6 md:pl-10">
          <p className="text-cream/30 text-sm md:text-base mb-3 font-medium">
            Most supplements for women focus on multivitamins, calcium, and collagen.
          </p>
          <p className="text-cream text-2xl sm:text-3xl md:text-4xl leading-snug font-light">
            We focus on the{' '}
            <span className="font-serif italic text-clay-light">single mineral deficiency</span>{' '}
            behind your midnight wake-ups, racing thoughts, and morning stiffness.
          </p>
        </div>

        {/* Closing line */}
        <p className="problem-reveal mt-16 md:mt-20 text-cream text-xl md:text-2xl font-sans font-bold tracking-tight">
          Everluna replaces what time takes.
        </p>
      </div>
    </section>
  )
}
