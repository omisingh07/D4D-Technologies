import { SERVICES } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { BrandLogo } from './BrandLogo'
import { SocialLinks } from './SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-4 sm:px-6 pt-16 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/8">
          <div className="md:col-span-4 space-y-4">
            <AppLink to="/" aria-label="D4D Technologies Home" className="inline-block">
              <BrandLogo />
            </AppLink>
            <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-300/85 uppercase">
              Built Beyond Limits.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Custom software engineering, web &amp; mobile applications, AI automation,
              and scalable SaaS platforms built for Indian and international clients.
            </p>
            <SocialLinks />
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li>
                <AppLink to="/" className="hover:text-cyan-300 transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/about" className="hover:text-cyan-300 transition-colors">
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink to="/portfolio" className="hover:text-cyan-300 transition-colors">
                  Portfolio &amp; Products
                </AppLink>
              </li>
              <li>
                <AppLink to="/careers" className="hover:text-cyan-300 transition-colors">
                  Careers
                </AppLink>
              </li>
              <li>
                <AppLink to="/insights" className="hover:text-cyan-300 transition-colors">
                  Insights
                </AppLink>
              </li>
              <li>
                <AppLink to="/contact" className="hover:text-cyan-300 transition-colors">
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <AppLink
                    to={`/services/${service.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {service.title}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li>
                <AppLink to="/privacy-policy" className="hover:text-cyan-300 transition-colors">
                  Privacy Policy
                </AppLink>
              </li>
              <li>
                <AppLink to="/terms" className="hover:text-cyan-300 transition-colors">
                  Terms &amp; Conditions
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {CURRENT_YEAR} D4D Technologies. All rights reserved.</p>
          <p className="font-mono tracking-wider uppercase text-zinc-500">
            Flagship products &amp; concept studies by D4D Technologies.
          </p>
        </div>
      </div>
    </footer>
  )
}
