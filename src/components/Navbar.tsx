import { useEffect, useState } from 'react'
import { AppLink } from '../lib/router'
import { useRouter } from '../lib/routerContext'
import { BrandLogo } from './BrandLogo'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
] as const

export function Navbar() {
  const { pathname } = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`glass-nav rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'bg-[#090B10]/85 border-white/15 shadow-2xl' : ''
          }`}
        >
          <AppLink
            to="/"
            aria-label="D4D Technologies Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo />
          </AppLink>

          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-300">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to)
              return (
                <li key={item.to}>
                  <AppLink
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                      active ? 'text-cyan-300' : 'hover:text-white'
                    }`}
                  >
                    {item.label}
                  </AppLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <AppLink
              to="/contact"
              className="btn-primary-white hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold tracking-tight"
            >
              <span>Let&apos;s Talk</span>
              <span aria-hidden="true" className="text-xs">
                ↗
              </span>
            </AppLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <>
                    <path d="M6 6L18 18" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7H20" />
                    <path d="M4 12H20" />
                    <path d="M4 17H20" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="glass-nav mt-2 rounded-2xl p-4 lg:hidden animate-in fade-in"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.to)
                return (
                  <li key={item.to}>
                    <AppLink
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-cyan-400/12 text-cyan-300'
                          : 'text-zinc-200 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 pt-3 border-t border-white/10">
              <AppLink
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary-white flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Start a Project</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
