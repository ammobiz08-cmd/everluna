import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, BookOpen, FlaskConical } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Authority() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.auth-reveal').forEach(el => {
        gsap.from(el, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 md:py-36 bg-cream relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="auth-reveal relative">
            <div className="rounded-5xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"
                alt="Dr. Sarah Chen, MD"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating credential badge */}
            <div className="absolute -bottom-4 -right-4 md:bottom-6 md:-right-6 bg-cream-light border border-moss/10 rounded-4xl px-5 py-4 shadow-xl">
              <p className="font-mono text-[10px] text-moss/40 tracking-widest uppercase mb-1">Board Certified</p>
              <p className="font-sans font-bold text-charcoal text-sm">Integrative Medicine</p>
              <p className="text-charcoal/40 text-xs">15+ years clinical practice</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="auth-reveal font-mono text-[11px] md:text-xs text-moss/40 tracking-[0.25em] uppercase mb-6">
              Doctor formulated
            </p>
            <h2 className="auth-reveal font-sans font-bold text-charcoal text-2xl md:text-3xl tracking-tight mb-6 leading-snug">
              &ldquo;Magnesium glycinate is the{' '}
              <span className="font-serif italic text-clay">first supplement I recommend</span>{' '}
              to every woman over 40.&rdquo;
            </h2>
            <p className="auth-reveal text-charcoal/55 text-base leading-relaxed mb-4">
              — Dr. Sarah Chen, MD · Integrative Medicine · NYU School of Medicine
            </p>
            <p className="auth-reveal text-charcoal/45 text-sm leading-relaxed mb-8">
              &ldquo;Most of my patients arrive with a constellation of symptoms — disrupted sleep,
              anxiety, muscle tension, brain fog — and assume they need five different interventions.
              In reality, correcting their magnesium status addresses all of them at the source.
              Glycinate is the form I trust because it doesn't cause GI distress, it crosses
              the blood-brain barrier, and the clinical data is unambiguous.&rdquo;
            </p>

            {/* Credentials */}
            <div className="auth-reveal space-y-3">
              {[
                { Icon: FlaskConical, text: 'Formulated with clinical-grade chelated magnesium' },
                { Icon: BookOpen, text: 'Backed by 200+ peer-reviewed studies on magnesium glycinate' },
                { Icon: Award, text: 'Manufactured in a GMP-certified, FDA-registered facility' },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <c.Icon size={16} className="text-moss/50 mt-0.5 flex-shrink-0" />
                  <span className="text-charcoal/50 text-sm">{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
