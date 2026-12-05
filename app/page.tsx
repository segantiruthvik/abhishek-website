import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import PhilosophySection from '@/components/PhilosophySection'
import RemediesSection from '@/components/RemediesSection'
import PricingSection from '@/components/PricingSection'
import ContactSection from '@/components/ContactSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'

export default function Home() {
  return (
    <main className="relative">
      {/* Colourful orbs + grid that the frosted glass cards blur */}
      <div className="glass-backdrop" aria-hidden="true">
        <span className="glass-orb glass-orb--violet" />
        <span className="glass-orb glass-orb--gold" />
        <span className="glass-orb glass-orb--blue" />
        <span className="glass-orb glass-orb--rose" />
        <span className="glass-orb glass-orb--teal" />
      </div>
      <HeroSection />
      <AboutSection />
      <PhilosophySection />
      <PricingSection />
      <RemediesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
