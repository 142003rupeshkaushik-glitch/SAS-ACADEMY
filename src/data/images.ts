/**
 * Photography — licensed under the Unsplash License (free for commercial use).
 * These are representative images. TODO(SAS Academy): replace with authentic
 * photographs of the academy, classrooms and (with permission) students/faculty.
 */
import heroPen800 from '../assets/images/hero-pen-800.webp'
import heroPen1400 from '../assets/images/hero-pen-1400.webp'
import stenoNotes800 from '../assets/images/steno-notes-800.webp'
import stenoNotes1400 from '../assets/images/steno-notes-1400.webp'
import classroom800 from '../assets/images/classroom-800.webp'
import classroom1400 from '../assets/images/classroom-1400.webp'
import govExam800 from '../assets/images/gov-exam-800.webp'
import govExam1400 from '../assets/images/gov-exam-1400.webp'
import tally800 from '../assets/images/tally-gst-800.webp'
import tally1400 from '../assets/images/tally-gst-1400.webp'
import computer800 from '../assets/images/computer-800.webp'
import computer1400 from '../assets/images/computer-1400.webp'
import notebook800 from '../assets/images/notebook-800.webp'
import notebook1400 from '../assets/images/notebook-1400.webp'

export interface ResponsiveImage {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
}

const img = (small: string, large: string, ratio: number, alt: string): ResponsiveImage => ({
  src: small,
  srcSet: `${small} 800w, ${large} 1400w`,
  width: 1400,
  height: Math.round(1400 / ratio),
  alt,
})

export const IMAGES = {
  heroPen: img(heroPen800, heroPen1400, 1800 / 1352, 'Close-up of a fountain pen writing flowing lines on ruled paper'),
  stenoNotes: img(stenoNotes800, stenoNotes1400, 1.5, 'A student writing practice notes by hand at a desk'),
  classroom: img(classroom800, classroom1400, 1.5, 'Students writing notes in a classroom while a classmate stands beside them'),
  govExam: img(govExam800, govExam1400, 1800 / 1352, 'Open books and a notebook laid out for exam study'),
  tally: img(tally800, tally1400, 1800 / 1265, 'Accounting papers, tax forms and a calculator on a desk'),
  computer: img(computer800, computer1400, 4 / 3, 'A group of learners gathered around a laptop'),
  notebook: img(notebook800, notebook1400, 1.5, 'An open notebook with a fountain pen resting on it'),
} as const
