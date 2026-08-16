import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import VelocityEngine from './components/VelocityEngine'
import TechStack from './components/TechStack'
import Work from './components/Work'
import CaseStudies from './components/CaseStudies'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Privacy from './components/Privacy'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

/** Fixed ambient backdrop: warm blueprint grid, gold glows, film grain. */
function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-48 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-gold-500/[0.13] blur-[150px]" />
      <div className="animate-float absolute top-[40%] -left-44 h-[440px] w-[440px] rounded-full bg-amber-700/[0.14] blur-[130px]" />
      <div className="animate-float-delayed absolute top-[66%] -right-44 h-[460px] w-[460px] rounded-full bg-gold-700/[0.15] blur-[140px]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-gray-400">
      <Background />
      <div
        aria-hidden
        className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.06] mix-blend-soft-light"
      />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <VelocityEngine />
        <TechStack />
        <Work />
        <CaseStudies />
        <Testimonials />
        <Process />
        <Pricing />
        <Faq />
        <Blog />
        <Contact />
        <Privacy />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
