import type { Faq } from './schema'

/** The questions people ask before they write. */
export const faqs = {
  whatYouBuild: {
    question: 'What do you actually build?',
    answer:
      'Internal tools and data systems that replace manual spreadsheet work: desktop and web apps, BigQuery reporting pipelines, Apps Script dashboards, and scheduled automation and alerts, plus Claude-based AI workflows: skills, agents, MCP servers and API integrations. I document and test what I build so a team can run it.',
  },
  hours: {
    question: 'What hours do you work?',
    answer: 'Flexible hours; I mostly work nights (Philippine time) to match US business hours.',
  },
  tools: {
    question: 'Which tools do you work in?',
    answer: 'BigQuery, SQL, Python, TypeScript, Google Apps Script, VBA, Power BI, Looker Studio and Excel, plus Claude for AI workflows (skills, agents, MCP servers) and API integrations.',
  },
  getInTouch: {
    question: 'How do I get in touch?',
    answer: `Email ${'Jaypeeborabo81@gmail.com'}, or message me on Upwork or OnlineJobs.ph. The links are in the sidebar.`,
  },
} satisfies Record<string, Faq>

export const allFaqs: Faq[] = Object.values(faqs)
