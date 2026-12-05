import { Phone } from 'lucide-react'
import { MESSAGES, SITE, TEL_URL, whatsappUrl } from '../data/site'
import { Reveal } from './Reveal'
import { StrokeFlourish, WhatsAppIcon } from './icons'

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-brown py-24 text-ivory on-dark md:py-32" aria-labelledby="cta-title">
      <StrokeFlourish className="pointer-events-none absolute -bottom-6 -left-10 h-40 w-[560px] text-ivory/6" />
      <StrokeFlourish className="pointer-events-none absolute -top-4 -right-16 h-32 w-[460px] rotate-180 text-coral/20" />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow justify-center text-ivory/80">Admissions open for enquiries</p>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-4xl text-[2.6rem] leading-[1.04] text-ivory sm:text-6xl lg:text-[4.4rem]">
            Your Next Chapter Begins with the Right Skill.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-ivory/80">
            Whether you&apos;re starting your stenography journey, preparing for competitive examinations or developing
            professional computer skills, SAS Academy is ready to help you take the next step.
          </p>
          <div className="mt-11 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl(MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !min-h-14 !px-8 !text-[17px]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
            </a>
            <a href={TEL_URL} className="btn-outline-light !min-h-14 !px-8 !text-[17px]" aria-label={`Call SAS Academy on ${SITE.phoneDisplay}`}>
              <Phone className="h-5 w-5" /> Call SAS Academy
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
