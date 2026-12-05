import { useState, type FormEvent } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { COURSE_OPTIONS } from '../data/courses'
import { whatsappUrl } from '../data/site'
import { normaliseIndianMobile } from '../lib/validation'

type ContactMethod = 'WhatsApp' | 'Phone call'

interface FormState {
  name: string
  phone: string
  course: string
  method: ContactMethod
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const INITIAL: FormState = { name: '', phone: '', course: '', method: 'WhatsApp', message: '' }

function validate(v: FormState): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (!normaliseIndianMobile(v.phone)) e.phone = 'Please enter a valid 10-digit Indian mobile number.'
  if (!v.course) e.course = 'Please choose a course.'
  if (v.message.length > 600) e.message = 'Please keep your message under 600 characters.'
  return e
}

function buildEnquiryMessage(v: FormState): string {
  const phone = normaliseIndianMobile(v.phone)
  const lines = [
    'Hello SAS Academy, I would like to make an enquiry.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone: +91 ${phone}`,
    `Interested course: ${v.course}`,
    `Preferred contact method: ${v.method}`,
  ]
  if (v.message.trim()) lines.push(`Message: ${v.message.trim()}`)
  return lines.join('\n')
}

const field =
  'mt-2 block w-full rounded-[14px] border bg-ivory-soft px-4 py-3.5 text-[16px] text-brown placeholder:text-brown/45 transition-colors focus:border-blue focus:bg-white focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-blue/15'

export function ContactForm() {
  const [values, setValues] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [opened, setOpened] = useState<string | null>(null)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    const next = { ...values, [key]: value }
    setValues(next)
    if (touched) setErrors(validate(next))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`enquiry-${first}`)?.focus()
      return
    }
    const url = whatsappUrl(buildEnquiryMessage(values))
    // ('noopener' in the features string would make window.open return null, so detach the opener manually.)
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    // If a pop-up blocker prevented the new tab, continue in the same tab.
    else window.location.href = url
    setOpened(url)
  }

  const errorFor = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`enquiry-${k}-error`} className="mt-1.5 text-[13.5px] font-medium text-[#a8321c]" role="alert">
        {errors[k]}
      </p>
    ) : null

  const border = (k: keyof FormState) => (errors[k] ? 'border-[#a8321c]' : 'border-brown/15')

  if (opened) {
    return (
      <div className="card p-8 md:p-10" role="status" aria-live="polite">
        <CheckCircle2 className="h-12 w-12 text-blue" strokeWidth={1.6} aria-hidden="true" />
        <h3 className="mt-5 text-[30px]">WhatsApp is ready with your enquiry.</h3>
        <p className="mt-3 text-[16px] text-brown/85">
          We&apos;ve opened WhatsApp with your details filled in. <strong>Tap Send in WhatsApp</strong> to deliver your
          message to SAS Academy — it isn&apos;t sent until you do.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={opened} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Open WhatsApp again
          </a>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setOpened(null)
              setValues(INITIAL)
              setTouched(false)
              setErrors({})
            }}
          >
            Start a new enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card p-7 md:p-9" aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="text-[30px]">
        Send an enquiry
      </h3>
      <p className="mt-1.5 text-[15px] text-brown/75">Fill in your details and we&apos;ll continue the conversation on WhatsApp.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="text-[14px] font-semibold text-brown">
            Student name <span className="text-[#a8321c]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            className={`${field} ${border('name')}`}
            placeholder="Your full name"
          />
          {errorFor('name')}
        </div>
        <div>
          <label htmlFor="enquiry-phone" className="text-[14px] font-semibold text-brown">
            Phone number <span className="text-[#a8321c]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            className={`${field} ${border('phone')}`}
            placeholder="98765 43210"
          />
          {errorFor('phone')}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-course" className="text-[14px] font-semibold text-brown">
          Interested course <span className="text-[#a8321c]" aria-hidden="true">*</span>
        </label>
        <select
          id="enquiry-course"
          name="course"
          required
          value={values.course}
          onChange={(e) => set('course', e.target.value)}
          aria-invalid={!!errors.course}
          aria-describedby={errors.course ? 'enquiry-course-error' : undefined}
          className={`${field} ${border('course')} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23315B8C' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:20px] bg-[right_14px_center] bg-no-repeat pr-12`}
        >
          <option value="" disabled>
            Select a course
          </option>
          {COURSE_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errorFor('course')}
      </div>

      <fieldset className="mt-5">
        <legend className="text-[14px] font-semibold text-brown">Preferred contact method</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(['WhatsApp', 'Phone call'] as const).map((m) => (
            <label
              key={m}
              className={`flex cursor-pointer items-center gap-3 rounded-[14px] border px-4 py-3.5 text-[15px] transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blue/25 ${
                values.method === m ? 'border-blue bg-blue/8 font-semibold text-blue' : 'border-brown/15 bg-ivory-soft text-brown'
              }`}
            >
              <input
                type="radio"
                name="method"
                value={m}
                checked={values.method === m}
                onChange={() => set('method', m)}
                className="h-4 w-4 accent-[#315B8C]"
              />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="enquiry-message" className="text-[14px] font-semibold text-brown">
          Message <span className="font-normal text-brown/60">(optional)</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          maxLength={600}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
          className={`${field} ${border('message')} resize-y`}
          placeholder="Anything you'd like to ask — e.g. batch timings or fees"
        />
        {errorFor('message')}
      </div>

      <button type="submit" className="btn-primary mt-7 w-full">
        <Send className="h-[18px] w-[18px]" />
        Continue on WhatsApp
      </button>
      <p className="mt-3 text-center text-[12.5px] text-brown/60">
        Your details are not stored on this website — they are only added to your WhatsApp message.
      </p>
    </form>
  )
}
