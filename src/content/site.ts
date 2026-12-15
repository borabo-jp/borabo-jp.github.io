import type { SocialLink } from './schema'

/**
 * Who the site is about. Every page, the sidebar, the SEO tags and the legal pages read these
 * values, so changing them here changes them everywhere.
 */
export const site = {
  name: 'John Patrick Borabo',
  brand: 'John Patrick Borabo',
  /** The brand name as the sidebar logo shows it: the second part takes the accent color. */
  brandParts: ['John Patrick ', 'Borabo'],
  /** The logo mark, one file per theme (`light` = for light backgrounds). */
  logo: {
    light: '/images/brand/mark.webp',
    dark: '/images/brand/mark-light.webp',
    headerLight: '/images/brand/mark-96.webp',
    headerDark: '/images/brand/mark-light-96.webp',
  },
  /** The live address, no trailing slash. Canonical URLs, the sitemap and the JSON-LD use it. */
  url: 'https://borabo-jp.github.io',
  role: 'Data & Automations',
  email: 'Jaypeeborabo81@gmail.com',
  emailSubject: 'Project inquiry',
  replyPromise: 'Reach me by email, Upwork or OnlineJobs.ph.',
  location: 'Antipolo City, Philippines, GMT+8',
  /** Two-letter country code (ISO 3166) for the Person JSON-LD address. */
  countryCode: 'PH',
  /** The clock shown live at the top of the sidebar. Any IANA zone. */
  timeZone: 'Asia/Manila',
  timePlace: 'in Antipolo',
  avatar: { src: '/images/profile/avatar.webp', alt: 'John Patrick Borabo', width: 400, height: 400 },
  /** The sidebar picture (112px, 44px on the rail). */
  avatarSmall: '/images/profile/avatar-224.webp',
} as const

/** Employer shown in the Person JSON-LD (`worksFor`). */
export const employer = 'AMS Management'

/** Up to five fit the sidebar header. `icon` picks the glyph in components/brand/SocialIcon.tsx. */
export const socials: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/john-patrick-borabo-a7724227a/', external: true, icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/borabo-jp', external: true, icon: 'github' },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01d745440854205fed', external: true, icon: 'upwork' },
  { label: 'OnlineJobs.ph', href: 'https://www.onlinejobs.ph/jobseekers/info/1122576', external: true, icon: 'onlinejobs' },
]

/** The CV download, served from /public. */
export const cv = { label: 'Download CV', href: '/John-Patrick-Borabo-CV.pdf' } as const

export function mailtoHref(): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`
}
