import { BookMarked, Lightbulb, Repeat } from 'lucide-react'
import { IMAGES } from '../data/images'
import { FACULTY } from '../data/testimonials'
import { Reveal } from './Reveal'

const PRINCIPLES = [
  { icon: Lightbulb, title: 'Understand', text: 'Concepts explained clearly, with time for questions.' },
  { icon: Repeat, title: 'Practise', text: 'Regular, structured practice that builds real skill.' },
  { icon: BookMarked, title: 'Improve', text: 'Steady progress through feedback and guidance.' },
]

export function Faculty() {
  const showProfile = FACULTY.verified && FACULTY.name
  return (
    <section id="faculty" className="section-y" aria-labelledby="faculty-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-blue/10 shadow-soft">
            {showProfile && FACULTY.photo ? (
              <img src={FACULTY.photo} alt={`${FACULTY.name}, ${FACULTY.designation}`} loading="lazy" className="img-cover" />
            ) : (
              <img
                src={IMAGES.notebook.src}
                srcSet={IMAGES.notebook.srcSet}
                sizes="(min-width: 1024px) 480px, 92vw"
                width={IMAGES.notebook.width}
                height={IMAGES.notebook.height}
                alt={IMAGES.notebook.alt}
                loading="lazy"
                decoding="async"
                className="img-cover"
              />
            )}
          </div>
          {showProfile && (
            <div className="absolute right-4 -bottom-6 left-4 rounded-[20px] bg-ivory-soft p-5 shadow-lift sm:right-auto sm:left-8">
              <p className="font-serif text-[24px] text-blue">{FACULTY.name}</p>
              {FACULTY.designation && <p className="text-[14px] text-brown/75">{FACULTY.designation}</p>}
            </div>
          )}
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow text-blue">Faculty &amp; mentorship</p>
            <h2 id="faculty-title" className="h-section mt-5">
              Guidance That Makes a Difference.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="relative mt-9 border-l-[3px] border-coral pl-6">
              <p className="font-serif text-[1.65rem] leading-snug text-brown md:text-[2rem]">
                &ldquo;Good teaching is not just about explaining concepts. It&apos;s about helping students understand,
                practise and improve.&rdquo;
              </p>
            </blockquote>
            {showProfile && FACULTY.bio && <p className="mt-6 text-[16.5px] text-brown/85">{FACULTY.bio}</p>}
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={0.1 + 0.06 * i} className="h-full rounded-[20px] border border-brown/10 p-5">
                  <Icon className="h-6 w-6 text-blue" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 font-serif text-[22px] text-blue">{title}</p>
                  <p className="mt-1 text-[14.5px] text-brown/80">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
