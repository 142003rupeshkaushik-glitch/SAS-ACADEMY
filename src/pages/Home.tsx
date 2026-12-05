import { About } from '../components/About'
import { Achievements } from '../components/Achievements'
import { AdmissionProcess } from '../components/AdmissionProcess'
import { Courses } from '../components/Courses'
import { CTASection } from '../components/CTASection'
import { Faculty } from '../components/Faculty'
import { FAQ } from '../components/FAQ'
import { Hero } from '../components/Hero'
import { Location } from '../components/Location'
import { Testimonials } from '../components/Testimonials'
import { TrustBar } from '../components/TrustBar'
import { WhyChooseUs } from '../components/WhyChooseUs'

export function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Courses />
      <WhyChooseUs />
      <Faculty />
      <Achievements />
      <Testimonials />
      <AdmissionProcess />
      <FAQ />
      <Location />
      <CTASection />
    </>
  )
}
