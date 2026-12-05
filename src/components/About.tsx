import { ArrowRight, Compass, PenTool, UserRoundCheck } from 'lucide-react'
import { IMAGES } from '../data/images'
import { Reveal } from './Reveal'

const POINTS = [
  { icon: PenTool, title: 'Practical Learning', text: 'Focus on developing real skills through structured practice.' },
  { icon: UserRoundCheck, title: 'Personal Guidance', text: 'Supportive teaching and doubt-clearing assistance.' },
  { icon: Compass, title: 'Career-Oriented Approach', text: 'Learn skills that can support your academic and professional journey.' },
]

export function About() {
  return (
    <section id="about" className="section-y overflow-hidden" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src={IMAGES.classroom.src}
              srcSet={IMAGES.classroom.srcSet}
              sizes="(min-width: 1024px) 560px, 92vw"
              width={IMAGES.classroom.width}
              height={IMAGES.classroom.height}
              alt={IMAGES.classroom.alt}
              loading="lazy"
              decoding="async"
              className="img-cover object-[40%_50%] transition-transform duration-[1.4s] hover:scale-[1.04]"
            />
          </div>
          <div className="absolute -right-3 bottom-8 rounded-full bg-blue px-6 py-3.5 font-serif text-[20px] text-ivory shadow-lift sm:-right-8">
            A Better Way to Learn
          </div>
          <div className="absolute -top-5 -left-5 -z-10 h-full w-full rounded-[30px] border-2 border-coral/35" aria-hidden="true" />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-blue">About SAS Academy</p>
            <h2 id="about-title" className="h-section mt-5">
              More Than Learning. It&apos;s About Moving Forward.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-brown/85">
              At SAS Academy, learning is centred around practical understanding, personal guidance and consistent
              improvement. Our goal is to help students develop skills, strengthen their confidence and prepare for
              opportunities ahead.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-2">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={0.08 * i} className="group flex gap-5 rounded-[20px] p-4 transition-colors hover:bg-ivory-soft sm:-mx-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-ivory">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-[18px] font-semibold text-brown">{title}</h3>
                    <span className="mt-1 block text-[15.5px] text-brown/80">{text}</span>
                  </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <a href="#why-sas" className="btn-outline group mt-9">
              Get to Know SAS Academy
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
