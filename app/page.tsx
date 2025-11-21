import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ContentSection } from "@/components/content-section"
import { ScheduleSection } from "@/components/schedule-section"
import { PricingSection } from "@/components/pricing-section"
import { TherapistSection } from "@/components/therapist-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ContentSection />
      <ScheduleSection />
      <PricingSection />
      <TherapistSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
