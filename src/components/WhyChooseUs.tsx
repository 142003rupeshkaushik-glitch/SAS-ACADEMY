import { Hand, Sprout, Target, UsersRound } from 'lucide-react'
import { Reveal } from './Reveal'

const FEATURES = [
  { n: '01', icon: Hand, title: 'Practical Approach', text: 'Understand concepts through guided practice and real learning exercises.' },
  { n: '02', icon: UsersRound, title: 'Personal Attention', text: 'Get support, guidance and opportunities to clear your doubts.' },
  { n: '03', icon: Target, title: 'Skill Development', text: 'Focus on improving your abilities through consistent learning.' },
  { n: '04', icon: Sprout, title: 'Supportive Environment', text: 'Learn in an environment that encourages progress and confidence.' },
]

export function WhyChooseUs() {
  return (
    <section id="why-sas" className="section-y relative overflow-hidden bg-blue text-ivory on-dark" aria-labelledby="why-title">
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full border border-ivory/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[320px] w-[320px] rounded-full border border-ivory/10"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-ivory/85">Why choose SAS Academy?</p>
          <h2 id="why-title" className="h-section mt-5 text-ivory">
            Learning That Goes Beyond the Classroom.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[26px] bg-ivory/14 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ n, icon: Icon, title, text }, i) => (
            <Reveal key={n} delay={0.08 * i} className="group bg-blue p-8 transition-colors duration-500 hover:bg-[#2c5280] lg:p-9">
              <div className="flex items-center justify-between">
                <span className="font-serif text-[42px] leading-none text-ivory/30 transition-colors group-hover:text-coral">{n}</span>
                <Icon className="h-7 w-7 text-ivory/90" strokeWidth={1.4} aria-hidden="true" />
              </div>
              <h3 className="mt-10 text-[26px] text-ivory">{title}</h3>
              <p className="mt-3 text-[15.5px] text-ivory/80">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
