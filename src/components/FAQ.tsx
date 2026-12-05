import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQS } from '../data/faq'
import { MESSAGES, SITE, TEL_URL, whatsappUrl } from '../data/site'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './icons'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" className="section-y" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-blue">FAQ</p>
          <h2 id="faq-title" className="h-section mt-5">
            Questions, Answered.
          </h2>
          <p className="mt-6 max-w-md text-lg text-brown/85">
            Can&apos;t find what you&apos;re looking for? Our team is happy to help on WhatsApp or by phone.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
            </a>
            <a href={TEL_URL} className="btn-outline">
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="divide-y divide-brown/12 border-y border-brown/12">
            {FAQS.map((item, i) => {
              const isOpen = open === i
              const btnId = `${baseId}-q${i}`
              const panelId = `${baseId}-a${i}`
              return (
                <div key={item.q}>
                  <h3 className="font-sans text-base">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className={`text-[17.5px] font-semibold transition-colors md:text-[19px] ${isOpen ? 'text-blue' : 'text-brown group-hover:text-blue'}`}>
                        {item.q}
                      </span>
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen ? 'rotate-45 border-coral bg-coral text-ink' : 'border-brown/20 text-brown group-hover:border-blue group-hover:text-blue'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-[18px] w-[18px]" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pr-14 pb-7">
                          <p className="text-[16px] text-brown/85">{item.a}</p>
                          {item.whatsapp && (
                            <a
                              href={whatsappUrl(item.whatsapp.message)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-blue underline-offset-4 hover:underline"
                            >
                              <WhatsAppIcon className="h-4 w-4" /> {item.whatsapp.label}
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
