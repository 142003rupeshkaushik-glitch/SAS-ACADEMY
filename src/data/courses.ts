import { IMAGES, type ResponsiveImage } from './images'
import { MESSAGES } from './site'

export interface Course {
  id: string
  index: string
  title: string
  headline: string
  description: string
  learningAreas: string[]
  image: ResponsiveImage
  whatsappMessage: string
  cta: string
}

/**
 * Course content. Fees, durations, batch timings, exam names and
 * certifications are intentionally NOT listed — they have not been confirmed.
 * TODO(SAS Academy): add verified details here when available.
 */
export const STENOGRAPHY: Course = {
  id: 'stenography',
  index: '01',
  title: 'Stenography Training',
  headline: 'Every Word Matters. Every Stroke Counts.',
  description:
    'Build your shorthand skills through structured learning, regular practice and a focus on speed and accuracy. Develop the foundation needed to progress in stenography.',
  learningAreas: [
    'Shorthand fundamentals',
    'Dictation practice',
    'Speed development',
    'Accuracy improvement',
    'Regular practice',
    'Guided learning',
  ],
  image: IMAGES.stenoNotes,
  whatsappMessage: MESSAGES.stenography,
  cta: 'Enquire About Stenography',
}

export const SUPPORTING_COURSES: Course[] = [
  {
    id: 'government-exams',
    index: '02',
    title: 'Government Exam Preparation',
    headline: 'Prepare with Purpose. Progress with Confidence.',
    description:
      'Build your understanding and strengthen your preparation with structured guidance for competitive government examinations.',
    // TODO(SAS Academy): name the specific examinations once confirmed.
    learningAreas: ['Structured preparation', 'Concept building', 'Guided practice', 'Doubt clearing'],
    image: IMAGES.govExam,
    whatsappMessage: MESSAGES.government,
    cta: 'Enquire About Exam Prep',
  },
  {
    id: 'tally-gst',
    index: '03',
    title: 'Tally Prime + GST',
    headline: 'Learn Accounting Skills That Matter.',
    description: 'Develop practical knowledge of accounting workflows, Tally Prime and GST concepts.',
    learningAreas: ['Tally Prime', 'Accounting workflows', 'GST concepts', 'Hands-on practice'],
    image: IMAGES.tally,
    whatsappMessage: MESSAGES.tally,
    cta: 'Enquire About Tally + GST',
  },
  {
    id: 'computer-courses',
    index: '04',
    title: 'Computer Courses',
    headline: 'Build Your Digital Confidence.',
    description:
      'Strengthen your computer knowledge through essential digital skills, MS Office and advanced computer learning.',
    learningAreas: ['Basic computer skills', 'MS Office', 'Advanced computer skills', 'Everyday digital skills'],
    image: IMAGES.computer,
    whatsappMessage: MESSAGES.computer,
    cta: 'Enquire About Computer Courses',
  },
]

export const ALL_COURSES: Course[] = [STENOGRAPHY, ...SUPPORTING_COURSES]

/** Options used by the enquiry form. */
export const COURSE_OPTIONS = [
  'Stenography Training',
  'Government Exam Preparation',
  'Tally Prime + GST',
  'Basic Computer Skills',
  'MS Office',
  'Advanced Computer Skills',
  'Not sure yet — please guide me',
] as const
