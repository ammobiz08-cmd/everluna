import { useState } from 'react'
import { ArrowRight, Moon } from 'lucide-react'

const navColumns = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', href: '#mechanism' },
      { label: 'Ingredients', href: '#mechanism' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story', href: '#hero' },
      { label: 'Science', href: '#mechanism' },
      { label: 'Blog', href: '#top' },
      { label: 'Contact', href: '#top' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Shipping Policy', href: '#top' },
      { label: 'Returns', href: '#top' },
      { label: 'Account', href: '#top' },
      { label: 'Help Center', href: '#top' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubscribe = (e) => {
    e.preventDefault()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setStatus('error')
      return
    }
    setStatus('loading')
    setTimeout(() => setStatus('success'), 800)
  }

  return (
    <footer className="bg-charcoal rounded-t-2xl relative overflow-hidden">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 pt-16 md:pt-24 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8 mb-16 md:mb-20">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2 font-serif font-medium text-cream text-2xl tracking-[0.15em]">
              <Moon size={22} className="text-clay fill-clay" />
              <span>Everluna</span>
            </a>
            <p className="text-cream/35 text-sm leading-relaxed mt-4 max-w-xs">
              Chelated magnesium glycinate, formulated for women who've earned the right to sleep through the night.
            </p>

            {/* System status */}
            <div className="flex items-center gap-2 mt-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
              <span className="font-mono text-[10px] text-cream/30 tracking-widest uppercase">
                All systems operational
              </span>
            </div>
          </div>

          {/* Nav columns */}
          {navColumns.map(col => (
            <div key={col.title}>
              <h4 className="font-mono text-[10px] text-cream/25 tracking-[0.25em] uppercase mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="link-lift text-cream/40 text-sm hover:text-cream/70 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter in footer */}
        <div className="border-t border-cream/8 pt-10 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h4 className="font-sans font-semibold text-cream text-base mb-1">Stay in the know.</h4>
            <p className="text-cream/30 text-sm">New research, exclusive offers, and sleep tips — no noise.</p>
          </div>
          {status === 'success' ? (
            <div className="flex items-center gap-2 text-clay-light bg-clay/10 px-6 py-3 rounded-full border border-clay/20 w-full md:w-auto">
              <span className="font-semibold text-sm">Thanks! We will be in touch.</span>
            </div>
          ) : (
            <form className="flex flex-col sm:flex-row gap-2 w-full md:w-auto" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className={`bg-cream/5 border rounded-full px-5 py-2.5 text-sm text-cream placeholder:text-cream/20 focus:outline-none w-full sm:w-64 transition-colors ${status === 'error' ? 'border-red-500 focus:border-red-500' : 'border-cream/10 focus:border-cream/20'}`}
              />
              <button disabled={status === 'loading'} className="btn-magnetic bg-clay text-cream px-5 py-2.5 rounded-full text-sm font-semibold flex-shrink-0 disabled:opacity-70 disabled:cursor-not-allowed">
                <span className="btn-label flex items-center justify-center gap-1.5">
                  {status === 'loading' ? 'Joining...' : 'Join'} {!status && <ArrowRight size={13} />}
                </span>
              </button>
            </form>
          )}
        </div>

        {/* FDA Disclaimer */}
        <div className="border-t border-cream/8 pt-8 mb-8">
          <p className="text-cream/15 text-[10px] md:text-[11px] leading-relaxed font-mono max-w-4xl">
            *These statements have not been evaluated by the Food and Drug Administration. 
            This product is not intended to diagnose, treat, cure, or prevent any disease. 
            Consult your healthcare provider before starting any new supplement regimen, 
            especially if you are pregnant, nursing, have a medical condition, or are taking 
            prescription medications. Individual results may vary. Magnesium supplementation 
            should complement, not replace, a balanced diet and healthy lifestyle.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-cream/15 text-[10px] font-mono tracking-wide">
          <p>© 2026 Everluna Wellness Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#top" className="hover:text-cream/30 transition-colors">Privacy Policy</a>
            <a href="#top" className="hover:text-cream/30 transition-colors">Terms of Service</a>
            <a href="#top" className="hover:text-cream/30 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
