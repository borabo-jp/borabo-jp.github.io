import type { ToolMark } from './schema'

/** A tool shown as a plain name chip (no third-party logo files are shipped). */
const t = (name: string): ToolMark => ({ name, logo: '' })

export const tools = {
  bigquery: t('BigQuery'),
  sql: t('SQL'),
  python: t('Python'),
  typescript: t('TypeScript'),
  react: t('React'),
  electron: t('Electron'),
  appsScript: t('Google Apps Script'),
  claude: t('Claude'),
  mcp: t('MCP'),
  restApis: t('REST APIs'),
  vba: t('VBA'),
  powershell: t('PowerShell'),
  powerBi: t('Power BI'),
  looker: t('Looker Studio'),
  excel: t('Excel'),
  sheets: t('Google Sheets'),
  cloudRun: t('Cloud Run'),
  access: t('MS Access'),
}
