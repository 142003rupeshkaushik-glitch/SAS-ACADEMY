import { ArrowUpRight } from 'lucide-react'
import { ALL_COURSES } from '../data/courses'
import { NAV_ITEMS } from '../data/navigation'
import { DIRECTIONS_URL, MESSAGES, SITE, TEL_URL, whatsappUrl } from '../data/site'
import { Logo } from './Logo'

const heading = 'text-[12.5px] font-semibold tracking-[0.18em] text-ivory/60 uppercase'
const link = 'text-[15px] text-ivory/85 transition-colors hover:text-coral'

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-brown pt-16 pb-28 text-ivory on-dark sm:pb-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr]">
          <div>
            <a href="#home" aria-label="SAS Academy — back to top">
              <Logo tone="light" />
            </a>
            <p className="mt-5 max-w-xs text-[15px] text-ivory/75">
              A coaching and professional skills training institute in Najafgarh, New Delhi, specialising in stenography
              training.
            </p>
            <a
              href={SITE.google.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2 text-[14px] text-ivory/90 hover:border-coral hover:text-coral"
            >
              ★ {SITE.google.rating} on Google · {SITE.google.reviewCount} reviews*
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer">
            <p className={heading}>Explore</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={link}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className={link}>
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className={heading}>Courses</p>
            <ul className="mt-4 space-y-2.5">
              {ALL_COURSES.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={link}>
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>Visit &amp; contact</p>
            <address className="mt-4 text-[15px] not-italic text-ivory/85">{SITE.address.full}</address>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={TEL_URL} className={link}>
                  Call: {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp: {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  Get directions on Google Maps ↗
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[14.5px] text-ivory/75">
              Mon – Sat: 8:00 AM – 6:00 PM
              <br />
              Sunday: Closed
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/12 pt-7 text-[13px] text-ivory/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} SAS Academy, Najafgarh, New Delhi. All rights reserved.</p>
          <p>*Rating and review count as shown on our Google Business Profile.</p>
        </div>
      </div>
    </footer>
  )
}
