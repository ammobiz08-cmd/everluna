import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Shield, Leaf, Award, Moon, Loader2 } from 'lucide-react'
import { useShopifyProduct } from '../hooks/useShopifyProduct'
import { formatPrice } from '../lib/shopify'

export default function Hero() {
  const ref = useRef(null)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const { product, loading, buildCheckoutUrl } = useShopifyProduct()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.4,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const { subscribeAmount, oneTimeAmount, oneTimeCurrency } = product.pricing ?? {}

  const handleCheckout = async (e) => {
    e.preventDefault()
    setCheckoutLoading(true)
    const url = await buildCheckoutUrl(true) // Default to subscribe
    window.location.href = url
    setCheckoutLoading(false)
  }

  return (
    <section id="hero" ref={ref} className="relative min-h-[100dvh] flex flex-col overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1920&q=80"
          alt="Serene morning light"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/45 to-charcoal/55" />
      </div>

      {/* Content — vertically centered */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-16 pt-32 pb-12">
        <div className="max-w-5xl">
          {/* Logo / Brandmark */}
          <div className="hero-anim flex items-center gap-2 mb-4 font-serif font-medium text-xl tracking-[0.15em] text-forest">
            <Moon size={20} className="text-forest fill-forest" />
            <span>Everluna</span>
          </div>

          <p className="hero-anim font-mono text-[11px] md:text-xs text-cream/50 tracking-[0.25em] uppercase mb-6 md:mb-8">
            Chelated Magnesium Glycinate · 300 mg
          </p>

          <h1 className="mb-6 md:mb-8">
            <span className="hero-anim block font-sans font-extrabold text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
              Sleep wasn't the problem.
            </span>
            <span className="hero-anim block font-serif italic text-clay-light text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-[1.05] mt-2">
              Magnesium was.
            </span>
          </h1>

          <p className="hero-anim text-cream/60 text-base md:text-lg max-w-xl leading-relaxed mb-8 md:mb-10 font-light">
            {loading ? (
              '300mg of chelated magnesium glycinate — the most bioavailable form — formulated for women navigating the second act.'
            ) : (
              product.description || '300mg of chelated magnesium glycinate — the most bioavailable form — formulated for women navigating the second act.'
            )}
          </p>

          <div className="hero-anim flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10 md:mb-12">
            <button onClick={handleCheckout} disabled={checkoutLoading} className={`btn-magnetic bg-clay text-cream px-8 py-4 rounded-full text-base font-semibold flex items-center gap-3 shadow-xl shadow-clay/25 hover:shadow-clay/40 ${checkoutLoading ? 'opacity-70 cursor-not-allowed' : ''}`}>
              <span className="btn-bg bg-clay-dark rounded-full" />
              <span className="btn-label flex items-center gap-3">
                {checkoutLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    Restore Your Calm — {!loading ? `${formatPrice(subscribeAmount, oneTimeCurrency)}/mo` : '$31/mo'}
                    <ArrowRight size={18} />
                  </>
                )}
              </span>
            </button>
            <span className="text-cream/35 text-sm font-mono">
              or {!loading ? formatPrice(oneTimeAmount, oneTimeCurrency) : '$39'} one-time
            </span>
          </div>

          <div className="hero-anim flex flex-wrap items-center gap-6 text-cream/40 text-xs font-mono tracking-wide">
            <span className="flex items-center gap-2"><Shield size={13} /> Third-Party Tested</span>
            <span className="flex items-center gap-2"><Leaf size={13} /> Non-GMO</span>
            <span className="flex items-center gap-2"><Award size={13} /> GMP Certified</span>
          </div>
        </div>
      </div>

      {/* Bottom trust strip */}
      <div className="relative z-10 border-t border-cream/8 px-6 md:px-16 py-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[10px] text-cream/25 tracking-[0.3em] uppercase">Chelated Magnesium Glycinate · 300mg</p>
        <p className="font-mono text-[10px] text-cream/20 tracking-widest uppercase">60-Day Money-Back Guarantee</p>
      </div>
    </section>
  )
}
