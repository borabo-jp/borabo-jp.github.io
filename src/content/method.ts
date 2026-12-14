import type { MethodStep } from './schema'

/** How the work goes: the three jobs, in order. */
export const method = {
  eyebrow: 'Method',
  title: 'Understand. Build. Hand over.',
  summary: 'Every tool I ship is understood first, built tested and scheduled, then documented so a team can run it.',
  steps: [
    { name: 'Understand', body: 'Sit with the manual work: where the files come from, who rebuilds what, and what a good result looks like.', inputs: ['Exports', 'Spreadsheets', 'Macros'] },
    { name: 'Build', body: 'Replace it with a tested, scheduled system: an app, a pipeline or a dashboard.', inputs: ['Automated tests', 'Schedules', 'Alerts'] },
    { name: 'Hand over', body: 'Write it up so someone else can run it, and train them.', inputs: ['SOPs', 'Documentation', 'Training'] },
  ] satisfies MethodStep[],
}
