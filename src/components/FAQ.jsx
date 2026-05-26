import { useState, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Why magnesium glycinate specifically?',
    a: 'Magnesium glycinate is chelated — bound to the amino acid glycine — which dramatically increases absorption and eliminates the GI side effects (cramping, diarrhea) common with cheaper forms like oxide or citrate. Glycinate also crosses the blood-brain barrier, making it uniquely effective for sleep and anxiety.',
  },
  {
    q: 'How is Everluna different from other magnesium supplements?',
    a: 'Most magnesium supplements use oxide, which has roughly 4% bioavailability. Everluna uses exclusively chelated glycinate at a therapeutic 300mg dose, with no fillers, no flow agents, and no magnesium stearate. Third-party tested. That\'s it — one ingredient, done right.',
  },
  {
    q: 'When should I take it?',
    a: 'We recommend one capsule 30–60 minutes before bed. Magnesium glycinate has a natural calming effect that supports your body\'s transition into deep sleep. Some customers take a second capsule with breakfast for daytime calm — this is safe and within the recommended daily intake.',
  },
  {
    q: 'How long until I notice results?',
    a: 'Most women report improved sleep quality within the first 5–7 days. The full benefits — reduced anxiety, less muscle tension, better recovery — typically develop over 2–4 weeks as your body rebuilds its magnesium stores. Consistency is key.',
  },
  {
    q: 'Can I take this with other medications?',
    a: 'Magnesium glycinate is generally well-tolerated and safe alongside most medications. However, it can interact with certain antibiotics, bisphosphonates, and blood pressure medications. We always recommend consulting your healthcare provider before starting any new supplement.',
  },
  {
    q: 'Is the subscription flexible?',
    a: 'Completely. You can pause, skip a month, change your delivery schedule, or cancel anytime — no penalties, no hoops, no retention calls. Manage everything from your account dashboard or email us directly.',
  },
  {
    q: 'What\'s your return policy?',
    a: 'We offer a 60-day, no-questions-asked money-back guarantee. If Everluna doesn\'t work for you, send back the bottle (even if it\'s empty) and we\'ll refund every penny. We\'re that confident.',
  },
]

function FAQItem({ item, isOpen, onToggle }) {
  const contentRef = useRef(null)

  return (
    <div className="border-b border-moss/8">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 md:py-6 text-left group"
      >
        <span className={`font-sans font-semibold text-base md:text-lg transition-colors duration-300 ${
          isOpen ? 'text-moss' : 'text-charcoal/80 group-hover:text-charcoal'
        }`}>
          {item.q}
        </span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 mt-1 text-moss/40 transition-transform duration-400 ${
            isOpen ? 'rotate-180 text-clay' : ''
          }`}
        />
      </button>
      <div
        ref={contentRef}
        className={`faq-content ${isOpen ? 'open' : ''}`}
        style={{ maxHeight: isOpen ? contentRef.current?.scrollHeight + 'px' : '0px' }}
      >
        <p className="text-charcoal/50 text-sm md:text-base leading-relaxed pb-6 pr-8">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-24 md:py-36 bg-cream">
      <div className="max-w-3xl mx-auto px-6 md:px-16">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-mono text-[11px] md:text-xs text-moss/40 tracking-[0.25em] uppercase mb-4">
            Questions
          </p>
          <h2 className="font-sans font-bold text-charcoal text-2xl sm:text-3xl md:text-4xl tracking-tight">
            Everything you need{' '}
            <span className="font-serif italic text-clay">to know.</span>
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              item={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
