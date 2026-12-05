import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { DIRECTIONS_URL, MAP_EMBED_URL, MESSAGES, SITE, TEL_URL, whatsappUrl } from '../data/site'
import { ContactForm } from './ContactForm'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './icons'

export function Location() {
  return (
    <section id="contact" className="section-y bg-ivory-soft/60" aria-labelledby="contact-title">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-blue">Location &amp; contact</p>
          <h2 id="contact-title" className="h-section mt-5">
            Your Learning Destination Is Closer Than You Think.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <Reveal className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-[26px] bg-blue/10 shadow-soft">
              {/* Shown behind the map while it loads, or if the embed is blocked */}
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 grid place-items-center p-6 text-center text-blue"
                tabIndex={-1}
                aria-hidden="true"
              >
                <span>
                  <MapPin className="mx-auto h-8 w-8 text-coral" />
                  <span className="mt-2 block font-serif text-[22px]">SAS Academy, Najafgarh</span>
                  <span className="text-[14px] text-brown/75">Open in Google Maps</span>
                </span>
              </a>
              <iframe
                title="Map showing SAS Academy, Chawla Stand, Najafgarh, New Delhi"
                src={MAP_EMBED_URL}
                className="relative block h-[320px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="card grid gap-7 p-7 sm:grid-cols-2 md:p-8">
              <div className="sm:col-span-2">
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-brown/70 uppercase">
                  <MapPin className="h-4 w-4 text-coral" aria-hidden="true" /> Address
                </p>
                <address className="mt-2 text-[17px] not-italic text-brown">
                  <strong className="font-serif text-[22px] font-normal text-blue">SAS Academy</strong>
                  <br />
                  {SITE.address.line1}, {SITE.address.line2},
                  <br />
                  {SITE.address.city}, {SITE.address.country}
                </address>
              </div>
              <div>
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-brown/70 uppercase">
                  <Phone className="h-4 w-4 text-coral" aria-hidden="true" /> Phone &amp; WhatsApp
                </p>
                <a href={TEL_URL} className="mt-2 block text-[17px] font-semibold text-blue hover:underline">
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl(MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-[15px] text-brown/80 hover:text-blue hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Message on WhatsApp
                </a>
              </div>
              <div>
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-brown/70 uppercase">
                  <Clock className="h-4 w-4 text-coral" aria-hidden="true" /> Opening hours
                </p>
                <dl className="mt-2 space-y-1 text-[15.5px]">
                  {SITE.hours.map((h) => (
                    <div key={h.days}>
                      <dt className="text-brown/80">{h.days}</dt>
                      <dd className="font-semibold text-brown">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">
                  <Navigation className="h-[18px] w-[18px]" /> Get Directions
                </a>
                <a href={whatsappUrl(MESSAGES.visit)} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
                  <WhatsAppIcon className="h-5 w-5" /> Contact on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
