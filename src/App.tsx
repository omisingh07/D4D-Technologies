import { useState } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { FLAGSHIP_PRODUCTS } from './data/products'
import {
  INSIGHTS_ARTICLES,
  PORTFOLIO_CONCEPTS,
  SERVICES,
} from './data/siteContent'
import { RouterProvider } from './lib/router'
import { useRouter } from './lib/routerContext'
import { AboutPage } from './pages/AboutPage'
import { CareersPage } from './pages/CareersPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { InsightDetailPage } from './pages/InsightDetailPage'
import { InsightsPage } from './pages/InsightsPage'
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages'
import { NotFoundPage } from './pages/NotFoundPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServicesPage } from './pages/ServicesPage'

interface InquiryPrefill {
  topic?: string
  service?: string
  nonce: number
}

function AppShell() {
  const { pathname } = useRouter()
  const [prefill, setPrefill] = useState<InquiryPrefill>({ nonce: 0 })

  const updatePrefill = (next: { topic?: string; service?: string }) => {
    setPrefill((prev) => ({
      topic: next.topic,
      service: next.service,
      nonce: prev.nonce + 1,
    }))
  }

  const renderRoute = () => {
    if (pathname === '/') {
      return (
        <HomePage
          prefilledTopic={prefill.topic}
          prefilledService={prefill.service}
          prefillNonce={prefill.nonce}
        />
      )
    }

    if (pathname === '/about') {
      return <AboutPage />
    }

    if (pathname === '/services') {
      return <ServicesPage />
    }

    if (pathname.startsWith('/services/')) {
      const slug = pathname.slice('/services/'.length)
      const service = SERVICES.find((s) => s.slug === slug)
      return service ? (
        <ServiceDetailPage
          service={service}
          onStartProject={(title) => updatePrefill({ service: title })}
        />
      ) : (
        <NotFoundPage />
      )
    }

    if (pathname === '/portfolio') {
      return <PortfolioPage />
    }

    if (pathname.startsWith('/portfolio/')) {
      const slug = pathname.slice('/portfolio/'.length)
      const product = FLAGSHIP_PRODUCTS.find((p) => p.slug === slug)
      if (product) {
        return (
          <ProductDetailPage
            product={product}
            onRequestSimilar={(name) => updatePrefill({ topic: name })}
          />
        )
      }
      const project = PORTFOLIO_CONCEPTS.find((p) => p.slug === slug)
      return project ? (
        <ProjectDetailPage
          project={project}
          onRequestSimilar={(name) => updatePrefill({ topic: name })}
        />
      ) : (
        <NotFoundPage />
      )
    }

    if (pathname === '/careers') {
      return (
        <CareersPage
          onApplyInterest={() =>
            updatePrefill({ service: 'General Inquiry / Careers' })
          }
        />
      )
    }

    if (pathname === '/insights') {
      return <InsightsPage />
    }

    if (pathname.startsWith('/insights/')) {
      const slug = pathname.slice('/insights/'.length)
      const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug)
      return article ? <InsightDetailPage article={article} /> : <NotFoundPage />
    }

    if (pathname === '/contact') {
      return (
        <ContactPage
          key={`page-contact-${prefill.nonce}`}
          prefilledTopic={prefill.topic}
          prefilledService={prefill.service}
        />
      )
    }

    if (pathname === '/privacy-policy') {
      return <PrivacyPolicyPage />
    }

    if (pathname === '/terms') {
      return <TermsPage />
    }

    return <NotFoundPage />
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {renderRoute()}
      </main>

      <Footer />
    </div>
  )
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  )
}

export default App
