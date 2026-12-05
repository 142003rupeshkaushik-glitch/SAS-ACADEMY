import { MotionConfig } from 'framer-motion'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { WhatsAppButton } from './components/WhatsAppButton'
import { Home } from './pages/Home'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main">
        <Home />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
