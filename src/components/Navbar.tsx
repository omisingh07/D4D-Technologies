import { useEffect, useState } from 'react'
import { BrandLogo } from './BrandLogo'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export function Navbar() {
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`glass-nav rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'bg-[#090B10]/85 border-white/15 shadow-2xl' : ''
          }`}
        >
          <a
            href="#home"
            aria-label="QYNTRIVA TECHNOLOGIES Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo />
          </a>

          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary-white hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold tracking-tight"
            >
              <span>Let&apos;s Talk</span>
              <span aria-hidden="true" className="text-xs">
                ↗
              </span>
            </a>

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
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/8 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-white/10">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary-white flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Let&apos;s Talk</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
