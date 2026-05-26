import { useState } from 'react'
import { X, ArrowRight } from 'lucide-react'

export default function EmailModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  if (!open) return null

  return (
    <div className={`modal-overlay ${open ? 'active' : ''} fixed inset-0 z-[60] flex items-center justify-center p-4`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="modal-content relative bg-cream-light rounded-5xl p-8 md:p-10 max-w-md w-full shadow-2xl border border-moss/8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-charcoal/30 hover:text-charcoal/60 transition-colors"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <p className="font-mono text-[10px] text-clay tracking-[0.3em] uppercase mb-4">
              Limited offer
            </p>
            <h3 className="font-sans font-bold text-charcoal text-xl md:text-2xl tracking-tight mb-3">
              15% off your{' '}
              <span className="font-serif italic text-clay">first order.</span>
            </h3>
            <p className="text-charcoal/50 text-sm leading-relaxed mb-6">
              Join 12,000+ women who've restored their sleep, their calm, and their mornings. 
              We'll send your discount code immediately.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full bg-cream border border-moss/10 rounded-full px-5 py-3.5 text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-moss/30 focus:ring-2 focus:ring-moss/5 transition-all"
              />
              <button
                type="submit"
                className="btn-magnetic w-full bg-clay text-cream py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-clay/20"
              >
                <span className="btn-bg bg-clay-dark rounded-full" />
                <span className="btn-label flex items-center gap-2">
                  Get 15% Off
                  <ArrowRight size={15} />
                </span>
              </button>
            </form>

            <p className="text-charcoal/25 text-[10px] text-center mt-4 font-mono">
              No spam. Unsubscribe anytime.
            </p>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-moss/10 rounded-full flex items-center justify-center mx-auto mb-5">
              <span className="text-2xl">✓</span>
            </div>
            <h3 className="font-sans font-bold text-charcoal text-xl mb-2">
              Check your inbox.
            </h3>
            <p className="text-charcoal/50 text-sm">
              Your 15% discount code is on its way. Welcome to Everluna.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
