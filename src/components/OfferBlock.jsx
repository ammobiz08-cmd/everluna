import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Truck, Shield, Leaf, RefreshCw, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  { icon: Shield, label: 'Third-Party Tested' },
  { icon: Leaf, label: 'Non-GMO · Gluten-Free' },
  { icon: Truck, label: 'Free Shipping' },
  { icon: RefreshCw, label: '60-Day Guarantee' },
]

export default function OfferBlock() {
  const [isSubscribe, setIsSubscribe] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.offer-reveal').forEach(el => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const price = isSubscribe ? 31 : 39
  const perDay = isSubscribe ? '1.03' : '1.30'

  return (
    <section id="offer" ref={ref} className="py-24 md:py-36 bg-cream">
      <div className="max-w-4xl mx-auto px-6 md:px-16">
        {/* Header */}
        <div className="offer-reveal text-center mb-12 md:mb-16">
          <p className="font-mono text-[11px] md:text-xs text-moss/40 tracking-[0.25em] uppercase mb-4">
            Simple pricing
          </p>
          <h2 className="font-sans font-bold text-charcoal text-2xl sm:text-3xl md:text-4xl tracking-tight mb-3">
            One formula.{' '}
            <span className="font-serif italic text-clay">No upsells.</span>
          </h2>
          <p className="text-charcoal/50 text-base md:text-lg max-w-lg mx-auto">
            60 capsules per bottle. 300mg chelated magnesium glycinate per serving. 30 days of deep, restorative calm.
          </p>
        </div>

        {/* Toggle */}
        <div className="offer-reveal flex items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setIsSubscribe(true)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-400 ${
              isSubscribe ? 'bg-moss text-cream shadow-lg shadow-moss/20' : 'bg-moss/5 text-charcoal/50 hover:bg-moss/10'
            }`}
          >
            Subscribe & Save
          </button>
          <button
            onClick={() => setIsSubscribe(false)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-400 ${
              !isSubscribe ? 'bg-moss text-cream shadow-lg shadow-moss/20' : 'bg-moss/5 text-charcoal/50 hover:bg-moss/10'
            }`}
          >
            One-Time
          </button>
        </div>

        {/* Pricing Card */}
        <div className="offer-reveal card-organic max-w-lg mx-auto p-8 md:p-10 text-center">
          {isSubscribe && (
            <div className="inline-block bg-clay/10 text-clay text-xs font-mono font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
              SAVE 20% — MOST POPULAR
            </div>
          )}

          <h3 className="font-sans font-bold text-charcoal text-lg mb-6">
            Everluna Magnesium Glycinate
          </h3>

          {/* Price */}
          <div className="flex items-baseline justify-center gap-3 mb-2">
            <span className="text-charcoal/30 line-through text-xl font-light">$49</span>
            <span className="text-charcoal font-bold text-5xl md:text-6xl tracking-tight">${price}</span>
            {isSubscribe && (
              <span className="text-charcoal/40 text-sm font-mono">/month</span>
            )}
          </div>

          {/* Per-day reframe */}
          <p className="text-moss/60 text-sm font-mono mb-8">
            ≈${perDay}/day · {isSubscribe ? 'Cancel anytime' : '60 capsules'}
          </p>

          {/* Details */}
          <div className="space-y-3 text-left mb-8">
            {[
              '300mg chelated magnesium glycinate per serving',
              'Bioavailability-optimized capsule delivery',
              'Third-party tested for purity & potency',
              isSubscribe ? 'Free shipping every month' : 'Free shipping on first order',
              isSubscribe ? 'Pause, skip, or cancel anytime' : '60-day money-back guarantee',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check size={16} className="text-moss mt-0.5 flex-shrink-0" />
                <span className="text-charcoal/60 text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://shop.everluna.co/products/everluna-magnesium-glycinate"
            className="btn-magnetic w-full flex items-center justify-center gap-3 bg-clay text-cream py-4 rounded-full font-semibold text-base shadow-xl shadow-clay/20 hover:shadow-clay/35 mb-4"
          >
            <span className="btn-bg bg-clay-dark rounded-full" />
            <span className="btn-label flex items-center gap-3">
              {isSubscribe ? 'Start Your Subscription' : 'Buy Now — $39'}
              <ArrowRight size={16} />
            </span>
          </a>

          <p className="text-charcoal/30 text-xs font-mono">
            Secure checkout · 256-bit SSL encryption
          </p>
        </div>

        {/* Trust badges */}
        <div className="offer-reveal flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-10 md:mt-14">
          {features.map(f => (
            <div key={f.label} className="flex items-center gap-2 text-moss/40">
              <f.icon size={16} />
              <span className="text-xs font-mono tracking-wide">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
