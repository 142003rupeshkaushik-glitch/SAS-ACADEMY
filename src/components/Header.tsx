import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'
import { MESSAGES, SITE, TEL_URL, whatsappUrl } from '../data/site'
import { useActiveSection } from '../lib/useActiveSection'
import { Logo } from './Logo'
import { WhatsAppIcon } from './icons'

const SECTION_IDS = NAV_ITEMS.map((n) => n.id)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Close the menu if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-brown/8 bg-ivory/90 shadow-[0_8px_30px_-18px_rgb(65_51_51/0.35)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-[72px]' : 'h-[84px]'}`}>
        <a href="#home" aria-label="SAS Academy — back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative px-3.5 py-2 text-[15px] font-medium transition-colors ${
                      isActive ? 'text-blue' : 'text-brown/80 hover:text-blue'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute right-3.5 -bottom-0.5 left-3.5 h-[2px] origin-left rounded-full bg-coral transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={TEL_URL}
            className="hidden h-11 w-11 place-items-center rounded-full border border-blue/20 text-blue transition-colors hover:bg-blue hover:text-ivory sm:grid"
            aria-label={`Call SAS Academy on ${SITE.phoneDisplay}`}
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <a
            href={whatsappUrl(MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !min-h-11 !px-5 sm:inline-flex"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Enquire Now
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-blue text-ivory lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-ivory lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-4 pb-8">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                    className="border-b border-brown/10"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? 'location' : undefined}
                      className={`flex items-center justify-between py-4 font-serif text-[28px] ${
                        active === item.id ? 'text-blue' : 'text-brown'
                      }`}
                    >
                      {item.label}
                      {active === item.id && <span className="h-2.5 w-2.5 rounded-full bg-coral" />}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-8">
                <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                  <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
                </a>
                <a href={TEL_URL} className="btn-outline w-full">
                  <Phone className="h-[18px] w-[18px]" /> Call {SITE.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
