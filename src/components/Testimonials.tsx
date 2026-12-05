import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react'
import { SITE } from '../data/site'
import { TESTIMONIALS } from '../data/testimonials'
import { Reveal } from './Reveal'
import { GoogleStars } from './icons'

function Carousel() {
  const track = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <div className="mt-14">
      <ul
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:mx-0 sm:px-0"
        aria-label="Student reviews"
        tabIndex={0}
      >
        {TESTIMONIALS.map((t, i) => (
          <li key={i} className="card flex w-[86%] shrink-0 snap-start flex-col p-7 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <Quote className="h-8 w-8 text-coral" aria-hidden="true" />
            <blockquote className="mt-4 flex-1 text-[16px] text-brown/90">&ldquo;{t.quote}&rdquo;</blockquote>
            <div className="mt-6 border-t border-brown/10 pt-4">
              <p className="font-semibold text-brown">{t.name}</p>
              <p className="text-[13.5px] text-brown/70">
                {t.source}
                {t.date ? ` · ${t.date}` : ''}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label="Previous reviews"
          className="grid h-12 w-12 place-items-center rounded-full border border-blue/25 text-blue transition hover:bg-blue hover:text-ivory disabled:pointer-events-none disabled:opacity-35">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={!canNext} aria-label="Next reviews"
          className="grid h-12 w-12 place-items-center rounded-full border border-blue/25 text-blue transition hover:bg-blue hover:text-ivory disabled:pointer-events-none disabled:opacity-35">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="reviews" className="section-y overflow-hidden" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-blue">Student reviews</p>
            <h2 id="reviews-title" className="h-section mt-5">
              Trusted by Students. Recommended Through Experience.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-brown/85">
              Our students share their experiences on Google. Read what they have to say in their own words — and if
              you have studied with us, we would be grateful for your review too.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.google.profileUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                Read More Student Reviews
                <ArrowUpRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={SITE.google.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-[30px] bg-blue p-9 text-ivory shadow-lift transition-transform duration-500 hover:-translate-y-1 md:p-12"
              aria-label={`Rated ${SITE.google.rating} out of 5 from ${SITE.google.reviewCount} Google reviews — open on Google`}
            >
              <span className="absolute -right-10 -bottom-16 font-serif text-[220px] leading-none text-ivory/6" aria-hidden="true">
                &ldquo;
              </span>
              <span className="text-[13px] font-semibold tracking-[0.18em] text-ivory/80 uppercase">Google rating*</span>
              <span className="mt-4 flex items-end gap-4">
                <span className="font-serif text-[96px] leading-[0.85] md:text-[120px]">{SITE.google.rating}</span>
                <span className="pb-2 text-[22px] text-ivory/70">/ 5</span>
              </span>
              <GoogleStars className="mt-5 text-[26px] text-coral" />
              <span className="mt-6 block border-t border-ivory/15 pt-5 text-[17px]">
                Based on <strong className="font-semibold">{SITE.google.reviewCount} Google reviews</strong>
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[14.5px] text-ivory/80 group-hover:text-ivory group-hover:underline">
                View on Google <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <p className="mt-3 text-[12px] text-brown/60">
              *Overall rating across all courses, as shown on SAS Academy&apos;s Google Business Profile.
            </p>
          </Reveal>
        </div>

        {TESTIMONIALS.length > 0 && <Carousel />}
      </div>
    </section>
  )
}
