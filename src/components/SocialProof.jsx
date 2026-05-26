import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Karen M.',
    age: 54,
    location: 'Portland, OR',
    stars: 5,
    text: "I haven't slept through the night in three years. By the end of week one with Everluna, I woke up at 6am and realized I hadn't been up since I closed my eyes. I actually cried.",
    tag: 'Sleep',
  },
  {
    name: 'Diana L.',
    age: 47,
    location: 'Austin, TX',
    stars: 5,
    text: "The 3am anxiety spiral is gone. Not reduced — gone. My husband noticed before I did. I'm calmer during the day too. This is the only supplement that has ever done what it promised.",
    tag: 'Calm',
  },
  {
    name: 'Priya S.',
    age: 51,
    location: 'Chicago, IL',
    stars: 5,
    text: "My legs used to twitch every single night. I'd lie there exhausted but my body wouldn't cooperate. Two weeks on Everluna and the restlessness just... stopped. Simple as that.",
    tag: 'Recovery',
  },
  {
    name: 'Joanne T.',
    age: 62,
    location: 'Denver, CO',
    stars: 5,
    text: "My doctor told me most magnesium supplements are basically chalk. She specifically recommended glycinate. Everluna is the cleanest formula I've found — no fillers, no nonsense.",
    tag: 'Quality',
  },
  {
    name: 'Michelle W.',
    age: 44,
    location: 'Nashville, TN',
    stars: 5,
    text: "I was spending $80/month on sleep gummies, CBD, and melatonin. Replaced all of it with one Everluna capsule. Better results. A quarter of the cost. I'm furious I didn't find this sooner.",
    tag: 'Value',
  },
  {
    name: 'Sarah B.',
    age: 58,
    location: 'Seattle, WA',
    stars: 5,
    text: "The morning stiffness in my hands and shoulders has improved dramatically. I didn't even take this for joint support — it was a surprise bonus. My grip strength feels like it did ten years ago.",
    tag: 'Recovery',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-clay text-clay" />
      ))}
    </div>
  )
}

export default function SocialProof() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.testimonial-card').forEach((el, i) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="reviews" ref={ref} className="py-24 md:py-36 bg-cream-dark/50">
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-mono text-[11px] md:text-xs text-moss/40 tracking-[0.25em] uppercase mb-4">
            Real results
          </p>
          <h2 className="font-sans font-bold text-charcoal text-2xl sm:text-3xl md:text-4xl tracking-tight mb-3">
            Women are{' '}
            <span className="font-serif italic text-clay">sleeping again.</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <Stars count={5} />
            <span className="text-charcoal/50 text-sm font-mono">4.9 / 5 from 2,400+ reviews</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card card-organic p-6 md:p-7 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <Stars count={t.stars} />
                <span className="text-[10px] font-mono text-moss/30 tracking-widest uppercase bg-moss/5 px-2.5 py-1 rounded-full">
                  {t.tag}
                </span>
              </div>
              <p className="text-charcoal/70 text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-moss/5 pt-4">
                <p className="text-charcoal font-semibold text-sm">{t.name}, {t.age}</p>
                <p className="text-charcoal/35 text-xs font-mono">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
