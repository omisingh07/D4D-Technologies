import { useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { PortfolioSection } from './components/PortfolioSection'
import { ProcessSection } from './components/ProcessSection'
import { ServicesSection } from './components/ServicesSection'
import { WhyChooseUsSection } from './components/WhyChooseUsSection'

export function App() {
  const [conceptSelection, setConceptSelection] = useState<{
    topic: string
    nonce: number
  } | null>(null)

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection
          onRequestSimilar={(name) =>
            setConceptSelection((prev) => ({
              topic: name,
              nonce: (prev?.nonce ?? 0) + 1,
            }))
          }
        />
        <WhyChooseUsSection />
        <ProcessSection />
        <ContactSection
          key={conceptSelection ? `${conceptSelection.topic}-${conceptSelection.nonce}` : 'default'}
          prefilledTopic={conceptSelection?.topic}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
