/**
 * The BPO career timeline on Home, newest first, from the CV. Titles and dates are the CV's; the
 * summaries are shortened CV bullets. No client names, no figures beyond the CV.
 */
export type CareerEntry = { company: string; role: string; department?: string; start: string; end: string; summary: string; tags?: string[] }

export const career = {
  eyebrow: 'Career',
  title: 'Eight years inside BPO operations.',
  lede: 'The workforce and operational reporting a contact center runs on, built and then automated: from Excel macros and Access to pipelines and apps.',
  entries: [
    { company: 'AMS Management', role: 'Data & Automations', start: 'Feb 2026', end: 'Present', summary: 'Lead the data and automation function: internal apps, BigQuery pipelines, dashboards and scheduled automation, and train the people who run them.' , tags: ['BigQuery','Python','Apps Script','Electron'] },
    { company: 'Intelegencia', role: 'Brand/Data Support Specialist', start: 'Mar 2025', end: 'Feb 2026', summary: 'Automated reports with Google Apps Script and macros, and managed data extraction for dashboards.' , tags: ['Apps Script','Macros','Dashboards'] },
    { company: 'Alorica', role: 'Reporting Analyst', department: 'Workforce', start: 'Apr 2024', end: 'Feb 2025', summary: 'Built VBA macros and MS Access solutions to replace legacy Excel sheets, and delivered Power BI operational reports.' , tags: ['VBA','MS Access','Power BI'] },
    { company: 'Ubiquity', role: 'MIS Reporting Analyst', department: 'Workforce', start: 'Jul 2023', end: 'Apr 2024', summary: 'Automated daily performance, absenteeism and the other common BPO reports with VBA macros, MS Access and Power BI.' , tags: ['VBA','MS Access','Power BI'] },
    { company: 'Ubiquity', role: 'Business Insights Analyst', start: 'Jun 2022', end: 'Feb 2023', summary: 'Turned analysis into actionable insights and visualisations for client presentations.' , tags: ['Insights','Visualisation'] },
    { company: 'Ubiquity', role: 'Operational Risk Analyst', start: 'Jan 2022', end: 'Jun 2022', summary: 'Investigated and resolved payment claims, including Regulation E and Z disputes and card chargebacks.' , tags: ['Disputes','Chargebacks'] },
    { company: 'TechMahindra', role: 'MIS Reporting Analyst', department: 'Workforce', start: 'Apr 2019', end: 'Oct 2021', summary: 'Built automated Excel-macro reports and dashboards tracking call center performance, and managed real-time inbound call traffic across locations.' , tags: ['Excel macros','Dashboards','Real-time traffic'] },
    { company: 'TechMahindra', role: 'Escalation Specialist', start: 'Oct 2018', end: 'Apr 2019', summary: 'Resolved complex customer complaints, documented guidelines and trained new agents.' , tags: ['Escalations','Training'] },
    { company: 'TechMahindra', role: 'Customer Service Associate', start: 'Mar 2017', end: 'Oct 2018', summary: 'Resolved technical and account inquiries with accurate documentation of every interaction.' , tags: ['Support','Documentation'] },
  ] satisfies CareerEntry[],
}
