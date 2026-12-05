import { HeartHandshake, PenLine, Star, MessageSquareQuote } from 'lucide-react'
import { SITE } from '../data/site'

const ITEMS = [
  { icon: Star, title: `${SITE.google.rating} Google Rating*`, text: 'Rated on our Google Business Profile', link: true },
  { icon: MessageSquareQuote, title: `${SITE.google.reviewCount}+ Reviews*`, text: 'Shared by students on Google', link: true },
  { icon: HeartHandshake, title: 'Student-Focused Teaching', text: 'Guidance that meets you where you are' },
  { icon: PenLine, title: 'Practical Learning Approach', text: 'Structured, regular, hands-on practice' },
]

export function TrustBar() {
  return (
    <section aria-label="Trust and credibility" className="relative z-10 bg-brown text-ivory on-dark">
      <div className="container-x">
        <ul className="grid grid-cols-1 divide-y divide-ivory/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {ITEMS.map(({ icon: Icon, title, text, link }) => {
            const body = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory/8 text-coral">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-[20px] leading-tight text-ivory">{title}</span>
                  <span className="mt-1 block text-[13.5px] text-ivory/70">{text}</span>
                </span>
              </>
            )
            return (
              <li key={title} className="py-6 lg:px-7 lg:first:pl-0 lg:last:pr-0">
                {link ? (
                  <a
                    href={SITE.google.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 transition-opacity hover:opacity-85"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex items-center gap-4">{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
