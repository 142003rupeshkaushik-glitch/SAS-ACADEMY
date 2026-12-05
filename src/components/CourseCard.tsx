import { ArrowUpRight, Check } from 'lucide-react'
import type { Course } from '../data/courses'
import { whatsappUrl } from '../data/site'
import { WhatsAppIcon } from './icons'

export function CourseCard({ course }: { course: Course }) {
  return (
    <article
      id={course.id}
      className="group card flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
      aria-labelledby={`${course.id}-title`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.image.src}
          srcSet={course.image.srcSet}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw"
          width={course.image.width}
          height={course.image.height}
          alt={course.image.alt}
          loading="lazy"
          decoding="async"
          className="img-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ivory/92 px-3 py-1 font-serif text-[15px] text-blue backdrop-blur">
          {course.index}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[12.5px] font-semibold tracking-[0.16em] text-brown/70 uppercase">{course.title}</p>
        <h3 id={`${course.id}-title`} className="mt-3 text-[27px] leading-[1.12]">
          {course.headline}
        </h3>
        <p className="mt-3 text-[15.5px] text-brown/80">{course.description}</p>
        <ul className="mt-5 space-y-2" aria-label={`Key learning areas — ${course.title}`}>
          {course.learningAreas.map((area) => (
            <li key={area} className="flex items-center gap-2.5 text-[14.5px] text-brown">
              <Check className="h-4 w-4 shrink-0 text-blue" strokeWidth={2.4} aria-hidden="true" />
              {area}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
        <a
          href={whatsappUrl(course.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border-t border-brown/10 pt-5 text-[15px] font-semibold text-blue transition-colors hover:text-brown"
        >
          <span className="inline-flex items-center gap-2">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            {course.cta}
          </span>
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
        </div>
      </div>
    </article>
  )
}
