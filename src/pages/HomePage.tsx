import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { HeroSection } from '../components/HeroSection'
import { PortfolioSection } from '../components/PortfolioSection'
import { ProcessSection } from '../components/ProcessSection'
import { ServicesSection } from '../components/ServicesSection'
import { WhyChooseUsSection } from '../components/WhyChooseUsSection'
import { usePageMeta } from '../lib/seo'

interface HomePageProps {
  prefilledTopic?: string
  prefilledService?: string
  prefillNonce: number
}

export function HomePage({
  prefilledTopic,
  prefilledService,
  prefillNonce,
}: HomePageProps) {
  usePageMeta({
    title: 'D4D Technologies — Built Beyond Limits.',
    description:
      'D4D Technologies — Built Beyond Limits. Custom software development, web & mobile applications, AI & automation, SaaS products, and enterprise technology solutions.',
  })

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection
        key={`home-contact-${prefillNonce}`}
        prefilledTopic={prefilledTopic}
        prefilledService={prefilledService}
      />
    </>
  )
}
