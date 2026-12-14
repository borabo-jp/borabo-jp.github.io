import { site } from './site'

export type LegalSection = { heading: string; paragraphs: string[] }

export type LegalDoc = {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

/** What this site actually stores and loads. Keep in sync with src/lib/storage.ts. */
export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  updated: 'December 15, 2026',
  intro: `This policy covers ${site.url.replace('https://', '')}, the portfolio site of ${site.name}. It is a plain description of what the site does, not legal advice.`,
  sections: [
    {
      heading: 'What this site collects',
      paragraphs: [
        "Nothing. The site has no analytics, no tracking and no accounts. The contact form only opens your own email app with the message laid out; nothing is sent to or stored by this site.",
        `If you email ${site.email}, I read your message and reply. I keep correspondence only as long as it is useful and delete it on request.`,
      ],
    },
    {
      heading: 'What your browser stores',
      paragraphs: ['Your theme choice (light or dark) and whether the sidebar is collapsed are saved in your browser\'s local storage so the site remembers them. Nothing else is stored, and it never leaves your device.'],
    },
    {
      heading: 'Hosting',
      paragraphs: ['The site is hosted on GitHub Pages. GitHub may log technical data such as IP address, page requested and time, under its own privacy statement.'],
    },
    {
      heading: 'Your rights',
      paragraphs: [`To ask what I hold about you, or to have it deleted, write to ${site.email}.`],
    },
    {
      heading: 'Changes',
      paragraphs: ['If this policy changes, the date at the top changes.'],
    },
  ],
}

export const termsOfService: LegalDoc = {
  title: 'Terms of Service',
  updated: 'December 15, 2026',
  intro: `These terms cover your use of this portfolio site, run by ${site.name}. They are a plain description, not legal advice.`,
  sections: [
    {
      heading: 'Using this site',
      paragraphs: ['You may read and share the site freely. Case studies describe tools I built; client names and data are deliberately left out.'],
    },
    {
      heading: 'Working together',
      paragraphs: ['Nothing on this site is a binding offer. Work starts after we agree scope in writing.'],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The copy, diagrams and my own work shown here belong to me. The site is built on the BrewedOps V2 portfolio template, used under its licence; see the notice in the footer.',
      ],
    },
    {
      heading: 'No warranties',
      paragraphs: ['The site is provided as is. I aim to keep it accurate and available but make no promise of either.'],
    },
    {
      heading: 'External links',
      paragraphs: ['Links to other sites are for convenience. I am not responsible for their content or practices.'],
    },
    {
      heading: 'Governing law',
      paragraphs: ['These terms are governed by the laws of the Republic of the Philippines.'],
    },
    {
      heading: 'Contact',
      paragraphs: [`Questions about these terms: ${site.email}.`],
    },
  ],
}
