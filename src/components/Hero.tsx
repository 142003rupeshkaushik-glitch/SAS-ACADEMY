import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BookOpenCheck, MessageCircle } from 'lucide-react'
import { IMAGES } from '../data/images'
import { MESSAGES, SITE, whatsappUrl } from '../data/site'
import { GoogleStars, StrokeFlourish } from './icons'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70])

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        }

  return (
    <section id="home" className="ruled relative overflow-hidden pt-[112px] pb-16 md:pt-[136px] md:pb-24" aria-labelledby="hero-title">
      {/* Margin line, like a shorthand notebook */}
      <div className="pointer-events-none absolute inset-y-0 left-[6%] hidden w-px bg-coral/25 xl:block" aria-hidden="true" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        <div className="relative z-10">
          <motion.p {...enter(0.05)} className="eyebrow text-blue">
            Skills that shape your future
          </motion.p>

          <motion.h1
            {...enter(0.15)}
            id="hero-title"
            className="mt-6 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem] xl:text-[4.75rem]"
          >
            Master <span className="relative inline-block text-brown italic">
              Stenography.
              <StrokeFlourish preserveAspectRatio="none" className="absolute -bottom-2 left-[2%] h-3 w-[96%] text-coral md:-bottom-3 md:h-4" />
            </span>
            <br />
            Build Your Career.
          </motion.h1>

          <motion.p {...enter(0.28)} className="mt-8 max-w-[34rem] text-[17px] leading-relaxed text-brown/85 md:text-lg">
            Develop the speed, accuracy and confidence to move towards your career goals with practical training, expert
            guidance and a learning environment built around student success.
          </motion.p>

          <motion.div {...enter(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#courses" className="btn-primary group">
              Explore Our Courses
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <MessageCircle className="h-[18px] w-[18px]" />
              Talk to Our Team
            </a>
          </motion.div>

          <motion.ul
            {...enter(0.52)}
            className="mt-11 grid max-w-xl grid-cols-1 gap-x-6 gap-y-4 border-t border-brown/12 pt-7 sm:grid-cols-3"
            aria-label="Why students trust SAS Academy"
          >
            <li>
              <a href={SITE.google.profileUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="flex items-center gap-2 font-serif text-[28px] leading-none text-blue">
                  {SITE.google.rating}
                  <GoogleStars className="text-[15px] text-coral" />
                </span>
                <span className="mt-1.5 block text-[13.5px] text-brown/75 group-hover:text-blue group-hover:underline">
                  Google rating*
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.google.profileUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block font-serif text-[28px] leading-none text-blue">{SITE.google.reviewCount}+</span>
                <span className="mt-1.5 block text-[13.5px] text-brown/75 group-hover:text-blue group-hover:underline">
                  Google reviews*
                </span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <BookOpenCheck className="mt-0.5 h-6 w-6 shrink-0 text-blue" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-[14px] leading-snug font-medium text-brown">Practical, skill-based learning</span>
            </li>
          </motion.ul>
          <p className="mt-4 text-[12px] text-brown/60">
            *Overall rating across all courses on SAS Academy&apos;s Google Business Profile.
          </p>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div className="absolute -top-6 -right-4 h-40 w-40 rounded-full bg-coral/20 blur-[2px] md:h-56 md:w-56" aria-hidden="true" />

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, clipPath: 'inset(8% 8% 8% 8% round 32px)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)' }}
            transition={{ duration: 1.2, delay: 0.1, ease }}
            className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-blue/10 shadow-lift sm:aspect-[5/5] lg:aspect-[4/5]"
          >
            <motion.img
              style={{ y: imgY }}
              src={IMAGES.heroPen.src}
              srcSet={IMAGES.heroPen.srcSet}
              sizes="(min-width: 1024px) 560px, 92vw"
              width={IMAGES.heroPen.width}
              height={IMAGES.heroPen.height}
              alt={IMAGES.heroPen.alt}
              fetchPriority="high"
              className="img-cover scale-[1.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown/35 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute top-5 left-5 rounded-full bg-ivory/92 px-4 py-2 text-[12.5px] font-semibold tracking-wide text-blue backdrop-blur">
              Our specialisation · Stenography
            </span>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0] }}
            transition={
              reduce
                ? undefined
                : { opacity: { duration: 0.6, delay: 0.9 }, y: { duration: 6, delay: 1.4, repeat: Infinity, ease: 'easeInOut' } }
            }
            className="absolute -bottom-8 left-4 max-w-[270px] rounded-[22px] bg-ivory-soft p-5 shadow-lift sm:-left-8 md:bottom-12 md:p-6"
          >
            <span className="block h-1.5 w-10 rounded-full bg-coral" aria-hidden="true" />
            <p className="mt-3.5 font-serif text-[24px] leading-tight text-blue">Learn. Practise. Improve.</p>
            <p className="mt-1.5 text-[14px] leading-snug text-brown/80">Every stroke brings you closer to your goal.</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
