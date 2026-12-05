import { Award } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/testimonials'
import { Reveal } from './Reveal'

const PILLARS = [
  { n: '01', title: 'Consistent effort', text: 'Small, regular steps that add up over time.' },
  { n: '02', title: 'The right guidance', text: 'Support that keeps your preparation on track.' },
  { n: '03', title: 'Practical learning', text: 'Skills built through doing, not just reading.' },
]

export function Achievements() {
  return (
    <section id="achievements" className="section-y ruled bg-ivory-soft/70" aria-labelledby="achievements-title">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-blue">Student success</p>
            <h2 id="achievements-title" className="mt-5 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
              Every Achievement Begins with <em className="text-brown">Preparation.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-14">
            <p className="text-lg text-brown/85">
              At SAS Academy, we believe consistent effort, the right guidance and practical learning can help students
              move closer to their goals.
            </p>
            <ol className="mt-8 divide-y divide-brown/12 border-y border-brown/12">
              {PILLARS.map((p) => (
                <li key={p.n} className="flex gap-5 py-5">
                  <span className="font-serif text-[22px] text-coral">{p.n}</span>
                  <span>
                    <span className="block font-semibold text-brown">{p.title}</span>
                    <span className="block text-[15px] text-brown/75">{p.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {ACHIEVEMENTS.length > 0 && (
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Student achievements">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal as="li" key={`${a.name}-${a.year}`} delay={0.06 * i} className="card h-full p-7">
                  <div className="flex items-center gap-4">
                    {a.photo ? (
                      <img src={a.photo} alt={a.name} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                    ) : (
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-blue/10 text-blue">
                        <Award className="h-6 w-6" aria-hidden="true" />
                      </span>
                    )}
                    <div>
                      <p className="font-semibold text-brown">{a.name}</p>
                      <p className="text-[14px] text-brown/70">{a.year}</p>
                    </div>
                  </div>
                  <p className="mt-5 font-serif text-[22px] leading-snug text-blue">{a.achievement}</p>
                  {a.quote && <p className="mt-3 text-[15px] text-brown/80">&ldquo;{a.quote}&rdquo;</p>}
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
