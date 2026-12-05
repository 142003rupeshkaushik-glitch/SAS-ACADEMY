import { useEffect, useState } from 'react'
import { MESSAGES, whatsappUrl } from '../data/site'
import { WhatsAppIcon } from './icons'

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappUrl(MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAS Academy on WhatsApp"
      className={`group fixed right-4 z-40 flex items-center gap-2 rounded-full bg-coral p-4 text-ink shadow-[0_14px_30px_-10px_rgb(65_51_51/0.55)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_36px_-12px_rgb(65_51_51/0.6)] sm:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      tabIndex={visible ? 0 : -1}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-coral/40 [animation-duration:2.6s]" aria-hidden="true" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden text-[15px] font-semibold whitespace-nowrap transition-all duration-500 group-hover:max-w-[160px] group-hover:pr-1 md:inline">
        Chat with us
      </span>
    </a>
  )
}
