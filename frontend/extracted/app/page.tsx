import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { ProblemSection } from '@/components/problem-section'
import { SolutionSection } from '@/components/solution-section'
import { InstallSection } from '@/components/install-section'
import { CommandsSection } from '@/components/commands-section'
import { UseCasesSection } from '@/components/use-cases-section'
import { TechnicalSection } from '@/components/technical-section'
import { SecuritySection } from '@/components/security-section'
import { TroubleshootingSection } from '@/components/troubleshooting-section'
import { FAQSection } from '@/components/faq-section'
import { FinalCTASection } from '@/components/final-cta-section'
import { Footer } from '@/components/footer'

export default function BobSyncLandingPage() {
  return (
    <main className="min-h-screen bg-[#0C0C0C]">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <InstallSection />
      <CommandsSection />
      <UseCasesSection />
      <TechnicalSection />
      <SecuritySection />
      <TroubleshootingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
