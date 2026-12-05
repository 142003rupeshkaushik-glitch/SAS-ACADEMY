/**
 * Student testimonials.
 *
 * IMPORTANT: only add reviews that are copied word-for-word from the academy's
 * public Google reviews, or supplied by students with their permission.
 * Never invent names, quotes or photographs.
 *
 * While this list is empty, the Reviews section shows the Google rating summary
 * and links visitors to read the reviews on Google. As soon as entries are
 * added, a swipeable testimonial carousel appears automatically.
 *
 * Example entry:
 * { quote: '…exact review text…', name: 'Reviewer name as shown on Google', source: 'Google review', date: 'March 2026' }
 */
export interface Testimonial {
  quote: string
  name: string
  source: 'Google review' | 'Student (shared with permission)'
  date?: string
}

export const TESTIMONIALS: Testimonial[] = []

/**
 * Verified student achievements — add only with the student's permission.
 * Example: { name: 'Student name', achievement: 'Selected as …', year: '2026', quote: '…', photo: undefined }
 */
export interface Achievement {
  name: string
  achievement: string
  year: string
  quote?: string
  photo?: string
}

export const ACHIEVEMENTS: Achievement[] = []

/**
 * Faculty profile. `verified` must stay false until the full name, designation
 * and permission to publish a photograph have been confirmed by the academy.
 * TODO(SAS Academy): confirm details for "Bharatt Sir".
 */
export const FACULTY = {
  verified: false,
  name: 'Bharatt Sir',
  designation: '',
  bio: '',
  photo: undefined as string | undefined,
}
