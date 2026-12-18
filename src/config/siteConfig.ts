export type SocialPlatform =
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'github'
  | 'x'

export interface SocialLinkConfig {
  platform: SocialPlatform
  label: string
  url: string
}

function cleanEnv(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return false
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function normalizeWhatsappNumber(value: string): string {
  return value.replace(/[^\d]/g, '')
}

const rawSocials: Array<{ platform: SocialPlatform; label: string; raw: string }> = [
  { platform: 'linkedin', label: 'LinkedIn', raw: cleanEnv(import.meta.env.VITE_SOCIAL_LINKEDIN) },
  { platform: 'instagram', label: 'Instagram', raw: cleanEnv(import.meta.env.VITE_SOCIAL_INSTAGRAM) },
  { platform: 'facebook', label: 'Facebook', raw: cleanEnv(import.meta.env.VITE_SOCIAL_FACEBOOK) },
  { platform: 'youtube', label: 'YouTube', raw: cleanEnv(import.meta.env.VITE_SOCIAL_YOUTUBE) },
  { platform: 'github', label: 'GitHub', raw: cleanEnv(import.meta.env.VITE_SOCIAL_GITHUB) },
  { platform: 'x', label: 'X', raw: cleanEnv(import.meta.env.VITE_SOCIAL_X) },
]

export const siteConfig = {
  brandName: 'D4D Technologies',
  shortName: 'D4D',
  tagline: 'Built Beyond Limits.',
  siteUrl: cleanEnv(import.meta.env.VITE_SITE_URL),
  contactEndpoint: cleanEnv(import.meta.env.VITE_CONTACT_ENDPOINT),
  contactEmail: cleanEnv(import.meta.env.VITE_CONTACT_EMAIL),
  whatsappNumber: normalizeWhatsappNumber(cleanEnv(import.meta.env.VITE_WHATSAPP_NUMBER)),
  socialLinks: rawSocials
    .filter((item) => isValidHttpUrl(item.raw))
    .map<SocialLinkConfig>(({ platform, label, raw }) => ({
      platform,
      label,
      url: raw,
    })),
}
