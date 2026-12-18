import { siteConfig, type SocialPlatform } from '../config/siteConfig'

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.36 8.22 13.48 9.21 13.03 9.93V8.5H9.66C9.7 9.48 9.66 19.5 9.66 19.5H13.03V13.36C13.03 13.02 13.06 12.69 13.16 12.45C13.43 11.78 14.04 11.09 15.08 11.09C16.42 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3.01 14.32 3.01C11.88 3.01 10.21 4.5 10.21 7.23V9.6H7.45V12.8H10.21V21H13.5Z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.62 8.84 21.98C9.34 22.07 9.52 21.76 9.52 21.49C9.52 21.25 9.51 20.44 9.51 19.59C7 20.06 6.35 18.95 6.15 18.38C6.04 18.09 5.55 17.2 5.12 16.96C4.77 16.77 4.27 16.3 5.11 16.29C5.9 16.28 6.47 17.03 6.66 17.34C7.57 18.9 9.02 18.46 9.6 18.19C9.69 17.52 9.95 17.07 10.24 16.81C8.02 16.55 5.69 15.67 5.69 11.75C5.69 10.64 6.08 9.72 6.72 9.01C6.62 8.75 6.27 7.69 6.82 6.27C6.82 6.27 7.66 5.99 9.57 7.32C10.37 7.09 11.22 6.98 12.07 6.98C12.92 6.98 13.77 7.09 14.57 7.32C16.48 5.98 17.32 6.27 17.32 6.27C17.87 7.69 17.52 8.75 17.42 9.01C18.06 9.72 18.45 10.63 18.45 11.75C18.45 15.68 16.11 16.55 13.88 16.81C14.25 17.13 14.57 17.75 14.57 18.72C14.57 20.1 14.56 21.17 14.56 21.49C14.56 21.76 14.74 22.08 15.25 21.98C19.21 20.62 22.08 16.77 22.08 12.25C22.08 6.59 17.52 2 12 2Z" />
        </svg>
      )
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      )
  }
}

export function SocialLinks() {
  if (siteConfig.socialLinks.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Official Social Profiles">
      {siteConfig.socialLinks.map((item) => (
        <a
          key={item.platform}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`D4D Technologies on ${item.label}`}
          title={item.label}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
        >
          <SocialIcon platform={item.platform} />
        </a>
      ))}
    </div>
  )
}
