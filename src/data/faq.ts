import { MESSAGES } from './site'

export interface FaqItem {
  q: string
  a: string
  /** Optional WhatsApp follow-up for questions we cannot answer on the page. */
  whatsapp?: { label: string; message: string }
}

export const FAQS: FaqItem[] = [
  {
    q: 'What courses are available at SAS Academy?',
    a: 'SAS Academy offers Stenography Training (our primary specialisation), Government Exam Preparation, Tally Prime + GST, and Computer Courses covering basic computer skills, MS Office and advanced computer skills.',
  },
  {
    q: 'Does SAS Academy offer stenography training?',
    a: 'Yes. Stenography is our main specialisation. Training covers shorthand fundamentals, dictation practice, and regular practice focused on improving speed and accuracy.',
    whatsapp: { label: 'Ask about stenography', message: MESSAGES.stenography },
  },
  {
    q: 'What are the timings of the academy?',
    a: 'The academy is open Monday to Saturday, 8:00 AM to 6:00 PM, and closed on Sunday. These are general opening hours, not class timings. Please ask us on WhatsApp for current batch timings.',
  },
  {
    q: 'How can I enquire about course fees?',
    a: 'Fees depend on the course you choose. Send us a message on WhatsApp or call +91 81788 44795 and our team will share the current fee details.',
    whatsapp: { label: 'Ask about fees', message: MESSAGES.fees },
  },
  {
    q: 'How can I visit SAS Academy?',
    a: 'We are at Chawla Stand, Old Roshanpura, New Roshanpura, Najafgarh, New Delhi – 110043. Use the "Get Directions" button in the Location section to open Google Maps navigation. You can visit Monday to Saturday between 8:00 AM and 6:00 PM.',
    whatsapp: { label: 'Plan a visit', message: MESSAGES.visit },
  },
  {
    q: 'How do I enrol?',
    a: 'Choose the course you are interested in, contact us on WhatsApp or by phone to discuss the details, then visit the academy to complete the admission process.',
    whatsapp: { label: 'Start your enquiry', message: MESSAGES.general },
  },
  {
    q: 'Are there different batches available?',
    a: 'Batch availability can change, so please message us on WhatsApp for the batches currently open for your course.',
    whatsapp: { label: 'Ask about batches', message: MESSAGES.fees },
  },
  {
    q: 'Is practical training included?',
    a: 'Our teaching approach is centred on practical learning — guided practice, regular exercises and personal guidance. For exactly what each course includes, ask us on WhatsApp.',
    whatsapp: { label: 'Ask about a course', message: MESSAGES.general },
  },
]
