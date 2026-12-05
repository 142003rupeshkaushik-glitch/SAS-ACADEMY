import { ArrowRight } from 'lucide-react'
import { STENOGRAPHY, SUPPORTING_COURSES } from '../data/courses'
import { whatsappUrl } from '../data/site'
import { CourseCard } from './CourseCard'
import { Reveal } from './Reveal'
import { StrokeFlourish, WhatsAppIcon } from './icons'

export function Courses() {
  const c = STENOGRAPHY
  return (
    <section id="courses" className="section-y bg-ivory-soft/60" aria-labelledby="courses-title">
      <div className="container-x">
        <Reveal className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-blue">Our courses</p>
            <h2 id="courses-title" className="h-section mt-5">
              Skills That Open New Possibilities.
            </h2>
          </div>
          <p className="max-w-md text-lg text-brown/85 md:justify-self-end">
            Choose the right learning path and take the next step towards your goals.
          </p>
        </Reveal>

        {/* Featured: Stenography */}
        <Reveal className="mt-14">
          <article
            id={c.id}
            aria-labelledby="steno-title"
            className="relative grid overflow-hidden rounded-[32px] bg-blue text-ivory shadow-lift on-dark lg:grid-cols-[1.05fr_1fr]"
          >
            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[380px]">
              <img
                src={c.image.src}
                srcSet={c.image.srcSet}
                sizes="(min-width: 1024px) 640px, 100vw"
                width={c.image.width}
                height={c.image.height}
                alt={c.image.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 img-cover transition-transform duration-[1.6s] hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue/70 via-blue/0 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-blue/30" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-coral py-2 pr-5 pl-2 text-[13px] font-semibold text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-serif text-[14px] text-ivory">01</span>
                Our primary specialisation
              </div>
            </div>

            <div className="relative p-8 sm:p-10 lg:p-14">
              <StrokeFlourish className="absolute top-8 right-8 hidden h-10 w-36 text-ivory/15 sm:block" />
              <p className="eyebrow text-ivory/85">{c.title}</p>
              <h3 id="steno-title" className="mt-5 text-[2.3rem] leading-[1.05] text-ivory sm:text-[2.8rem] lg:text-[3.1rem]">
                {c.headline}
              </h3>
              <p className="mt-5 max-w-lg text-[17px] text-ivory/85">{c.description}</p>

              <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2" aria-label="What stenography training covers">
                {c.learningAreas.map((area, i) => (
                  <li key={area} className="flex items-center gap-3 border-b border-ivory/12 pb-3 text-[15.5px]">
                    <span className="font-serif text-[15px] text-coral">{String(i + 1).padStart(2, '0')}</span>
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <WhatsAppIcon className="h-5 w-5" />
                  {c.cta}
                </a>
                <a href="#admission" className="btn-outline-light group">
                  How admission works
                  <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-20 mb-8 flex flex-col justify-between gap-3 border-b border-brown/12 pb-5 sm:flex-row sm:items-end">
          <h3 className="text-[28px] text-brown sm:text-[32px]">More ways to build your skills</h3>
          <p className="max-w-md text-[14.5px] text-brown/75">
            Alongside our stenography specialisation, we offer these courses. Ask us for current details and batches.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPORTING_COURSES.map((course, i) => (
            <Reveal key={course.id} delay={0.08 * i} className="h-full">
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
