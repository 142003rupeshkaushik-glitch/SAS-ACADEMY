import { WhatsAppIcon } from './icons'
import { MESSAGES, whatsappUrl } from '../data/site'
import { Reveal } from './Reveal'

const STEPS = [
  { n: '01', title: 'Choose Your Course', text: 'Explore the available courses and identify the skill you want to develop.' },
  { n: '02', title: 'Connect with SAS Academy', text: 'Speak with our team to understand course details, fees and available batches.' },
  { n: '03', title: 'Begin Your Learning Journey', text: 'Visit the academy, complete the admission process and get started.' },
]

export function AdmissionProcess() {
  return (
    <section id="admission" className="section-y bg-ivory-soft/60" aria-labelledby="admission-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-blue">Admission process</p>
          <h2 id="admission-title" className="h-section mt-5">
            Your Journey Starts with One Conversation.
          </h2>
        </Reveal>

        <div className="relative mt-16">
        <span className="absolute top-8 right-[16%] left-[16%] hidden border-t-2 border-dashed border-blue/25 md:block" aria-hidden="true" />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={0.1 * i} className="relative text-center">
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-blue font-serif text-[22px] text-ivory ring-8 ring-ivory">
                  {s.n}
                </span>
                <p className="mt-2 text-[12px] font-semibold tracking-[0.18em] text-brown/60 uppercase">Step {s.n}</p>
                <h3 className="mt-3 text-[26px]">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[20rem] text-[15.5px] text-brown/80">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        </div>

        <Reveal className="mt-14 text-center">
          <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <WhatsAppIcon className="h-5 w-5" />
            Start Your Enquiry
          </a>
        </Reveal>
      </div>
    </section>
  )
}
