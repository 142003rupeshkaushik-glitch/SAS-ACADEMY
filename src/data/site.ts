/**
 * Single source of truth for SAS Academy business information.
 * Every value here was supplied by the academy. Anything that still needs
 * confirmation is flagged with TODO(SAS Academy).
 */

export const SITE = {
  name: 'SAS Academy',
  phoneDisplay: '+91 81788 44795',
  phoneE164: '+918178844795',
  whatsappNumber: '918178844795',
  address: {
    line1: 'Chawla Stand, Old Roshanpura',
    line2: 'New Roshanpura, Najafgarh',
    city: 'New Delhi, Delhi – 110043',
    country: 'India',
    full: 'SAS Academy, Chawla Stand, Old Roshanpura, New Roshanpura, Najafgarh, New Delhi, Delhi – 110043, India',
  },
  hours: [
    { days: 'Monday – Saturday', time: '8:00 AM – 6:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  /**
   * Google rating as supplied by the academy on 5 Dec 2026.
   * TODO(SAS Academy): re-check against the live Google Business Profile before publishing.
   */
  google: {
    rating: '5.0',
    reviewCount: 190,
    /**
     * TODO(SAS Academy): replace with the exact Google Business Profile link
     * (Google Maps → your listing → Share → Copy link, e.g. https://maps.app.goo.gl/…).
     * Until then this opens a Google Maps search for the academy's name and address.
     */
    profileUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('SAS Academy Chawla Stand Old Roshanpura Najafgarh New Delhi 110043'),
  },
} as const

const MAP_QUERY = 'SAS Academy, Chawla Stand, Old Roshanpura, Najafgarh, New Delhi 110043'

/** Keyless Google Maps embed, resolved from the business name and address (no guessed coordinates). */
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`

/** Opens Google Maps navigation to the academy. */
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`

export const TEL_URL = `tel:${SITE.phoneE164}`

export const MESSAGES = {
  general:
    'Hello SAS Academy, I found your website and would like to know more about the academy and available courses.',
  stenography:
    'Hello SAS Academy, I am interested in your Stenography Training course. Please share the course details, fees and available batches.',
  government: 'Hello SAS Academy, I would like to know more about your Government Exam Preparation courses.',
  tally: 'Hello SAS Academy, I am interested in learning Tally Prime and GST. Please share the course details.',
  computer: 'Hello SAS Academy, I would like to know about your Computer Courses.',
  fees: 'Hello SAS Academy, could you please share the course fees and available batches?',
  visit: 'Hello SAS Academy, I would like to visit the academy. When is a good time to come?',
} as const

/** Builds a wa.me link with a properly URL-encoded prefilled message. */
export function whatsappUrl(message: string = MESSAGES.general): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}
