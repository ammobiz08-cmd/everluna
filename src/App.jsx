import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, Menu, ShoppingBag, ArrowRight, Moon } from 'lucide-react'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Mechanism from './components/Mechanism'
import OfferBlock from './components/OfferBlock'
import SocialProof from './components/SocialProof'
import Authority from './components/Authority'
import FAQ from './components/FAQ'
import EmailModal from './components/EmailModal'
import Footer from './components/Footer'
import { useShopifyProduct } from './hooks/useShopifyProduct'
import { formatPrice } from './lib/shopify'
gsap.registerPlugin(ScrollTrigger)

/* ============================================
   NOISE OVERLAY
   ============================================ */
function NoiseOverlay() {
  return (
    <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  )
}

/* ============================================
   ANNOUNCEMENT BAR
   ============================================ */
function AnnouncementBar() {
  return (
    <div className="bg-moss text-cream/90 text-center py-2.5 px-4 text-xs md:text-sm font-mono tracking-wider">
      <span>Free shipping on your first order</span>
      <span className="mx-3 opacity-40">·</span>
      <span className="hidden sm:inline">Subscribe & save 20%</span>
      <span className="sm:hidden">Save 20% — Subscribe</span>
    </div>
  )
}

/* ============================================
   FLOATING NAVBAR
   ============================================ */
function Navbar({ handleCheckout, checkoutLoading }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'How It Works', href: '#mechanism' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <nav className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] rounded-full px-5 md:px-8 py-3 md:py-3.5 flex items-center justify-between w-[94%] max-w-3xl ${
      scrolled
        ? 'bg-cream/70 backdrop-blur-xl border border-moss/10 shadow-lg shadow-moss/5'
        : 'bg-white/5 backdrop-blur-sm border border-white/10'
    }`}>
      <a href="#top" className={`flex items-center gap-2 font-serif font-medium text-lg tracking-[0.15em] transition-colors duration-500 ${scrolled ? 'text-moss' : 'text-cream'}`}>
        <Moon size={18} className={scrolled ? 'text-moss fill-moss' : 'text-cream fill-cream'} />
        <span>Everluna</span>
      </a>

      <div className="hidden md:flex items-center gap-7">
        {links.map(l => (
          <a key={l.label} href={l.href} className={`link-lift text-sm font-medium transition-colors duration-300 ${
            scrolled ? 'text-charcoal/60 hover:text-moss' : 'text-cream/60 hover:text-cream'
          }`}>{l.label}</a>
        ))}
      </div>

      <button onClick={handleCheckout} disabled={checkoutLoading} className={`hidden md:flex items-center gap-2 btn-magnetic rounded-full px-5 py-2 text-sm font-semibold ${
        scrolled ? 'bg-clay text-cream shadow-md shadow-clay/20' : 'bg-cream/15 text-cream border border-cream/20'
      } ${checkoutLoading ? 'opacity-70 cursor-not-allowed' : ''}`}>
        <ShoppingBag size={14} />
        <span className="btn-label">{checkoutLoading ? 'Loading...' : 'Shop Now'}</span>
      </button>

      <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden ${scrolled ? 'text-moss' : 'text-cream'}`}>
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-cream/95 backdrop-blur-2xl rounded-4xl border border-moss/10 p-6 md:hidden shadow-2xl">
          {links.map(l => (
            <a key={l.label} href={l.href} className="block py-3.5 text-charcoal/80 font-medium border-b border-moss/5 last:border-0" onClick={() => setMobileOpen(false)}>
              {l.label}
            </a>
          ))}
          <button onClick={handleCheckout} disabled={checkoutLoading} className="flex items-center justify-center gap-2 w-full bg-clay text-cream py-3.5 rounded-full font-semibold mt-5 disabled:opacity-70">
            <ShoppingBag size={15} />
            {checkoutLoading ? 'Loading...' : 'Shop Now'}
          </button>
        </div>
      )}
    </nav>
  )
}

/* ============================================
   STICKY ADD-TO-CART BAR
   ============================================ */
function StickyCart() {
  const [visible, setVisible] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const { product, loading, buildCheckoutUrl } = useShopifyProduct()

  useEffect(() => {
    const onScroll = () => {
      const offer = document.getElementById('offer')
      if (!offer) return
      const rect = offer.getBoundingClientRect()
      setVisible(rect.bottom < 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const { subscribeAmount, compareAtAmount, oneTimeCurrency } = product.pricing ?? {}

  const handleCheckout = async (e) => {
    e.preventDefault()
    setCheckoutLoading(true)
    const url = await buildCheckoutUrl(true) // Default to subscribe
    window.location.href = url
    setCheckoutLoading(false)
  }

  return (
    <div className={`sticky-cart ${visible ? 'visible' : ''} fixed bottom-0 left-0 right-0 z-40 bg-moss/95 backdrop-blur-xl border-t border-cream/10`}>
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <p className="text-cream font-semibold text-sm md:text-base">Everluna Magnesium</p>
          <div className="hidden sm:flex items-center gap-2">
            {!loading && (
              <>
                <span className="text-cream/40 line-through text-sm">
                  {formatPrice(compareAtAmount, oneTimeCurrency)}
                </span>
                <span className="text-clay-light font-bold">
                  {formatPrice(subscribeAmount, oneTimeCurrency)}/mo
                </span>
              </>
            )}
          </div>
        </div>
        <button onClick={handleCheckout} disabled={checkoutLoading} className={`btn-magnetic bg-clay text-cream px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-clay/30 ${checkoutLoading ? 'opacity-70 cursor-not-allowed' : ''}`}>
          <span className="btn-label">{checkoutLoading ? 'Loading...' : 'Add to Cart'}</span>
          {!checkoutLoading && <ArrowRight size={14} />}
        </button>
      </div>
    </div>
  )
}

/* ============================================
   MAIN APP
   ============================================ */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const { buildCheckoutUrl } = useShopifyProduct()

  useEffect(() => {
    const timer = setTimeout(() => setModalOpen(true), 25000)
    return () => clearTimeout(timer)
  }, [])

  const handleCheckout = async (e) => {
    e.preventDefault()
    setCheckoutLoading(true)
    const url = await buildCheckoutUrl(true) // Default to subscribe
    window.location.href = url
    setCheckoutLoading(false)
  }

  return (
    <>
      <NoiseOverlay />
      <AnnouncementBar />
      <Navbar handleCheckout={handleCheckout} checkoutLoading={checkoutLoading} />

      <main>
        <Hero />
        <Problem />
        <Mechanism />
        <OfferBlock />
        <SocialProof />
        <Authority />
        <FAQ />
      </main>

      <Footer />
      <StickyCart />
      <EmailModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
