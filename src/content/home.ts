import { findChapter, chapterPath, workChapters, workCount } from './work'

export { findChapter, chapterPath, workChapters }

/**
 * Home page copy. The hero pairs a thin line with a bold one. The bold line is sized in `cqi` in
 * features/home/hero/hero.css so it fills the column: re-measure it when you change the words.
 */
export const homeHero = {
  headlineThin: 'I turn messy data work',
  headlineBold: 'into systems a team can run.',
  subhead:
    'Data & Automations Lead. 8+ years in data and reporting, 50+ manual workflows automated, and 801 automated tests across five shipped tools.',
  cta: { label: 'See the work', to: '/#work' },
}

export const homeSections = {
  work: {
    eyebrow: 'Selected work',
    title: 'Systems I built and run.',
  },
}

export const ctaBand = {
  title: 'Tell me what is eating your week.',
  body: 'Tell me which report, export or spreadsheet someone rebuilds by hand every week.',
  button: 'Email me',
}

export const workSection = {
  ...homeSections.work,
  /** The title as one display line in the hero's thin + bold pairing. */
  titleThin: 'Systems I',
  titleBold: 'built and run.',
  all: { label: `See all ${workCount} case studies`, to: '/#work' },
}
