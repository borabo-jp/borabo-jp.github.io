// Renders the made-up-data tool screens used on the Home work tiles and case-study sheets.
// All names and numbers are invented. Run: node scripts/mockups/render.mjs
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const css = `
*{box-sizing:border-box;margin:0}body{width:1600px;height:820px;font:14px/1.45 Inter,'Segoe UI',system-ui,sans-serif;color:#18181b;background:#fafafa;display:flex;overflow:hidden}
.side{width:230px;background:#fff;border-right:1px solid #e4e4e7;padding:22px 16px;flex:none}
.logo{display:flex;gap:10px;align-items:center;font-weight:700;font-size:15px;margin-bottom:26px}.logo i{width:28px;height:28px;border-radius:8px;background:#4f46e5;display:block}
.nav div{padding:9px 12px;border-radius:8px;color:#52525b;font-weight:500;margin-bottom:2px}.nav .on{background:#eef2ff;color:#4338ca;font-weight:600}
.main{flex:1;padding:26px 34px;display:flex;flex-direction:column;gap:18px;min-width:0}
h1{font-size:24px;font-weight:700;letter-spacing:-.02em}.sub{color:#52525b;font-size:13px;margin-top:2px}
.row{display:flex;gap:14px}.card{background:#fff;border:1px solid #e4e4e7;border-radius:12px;padding:16px 18px}
.kpi{flex:1}.kpi b{display:block;font-size:28px;font-weight:700;letter-spacing:-.02em;margin-top:4px;font-variant-numeric:tabular-nums}.kpi span{font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#52525b}
.up{color:#059669;font-size:12px;font-weight:600}.dn{color:#dc2626;font-size:12px;font-weight:600}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th{font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#52525b;text-align:left;padding:9px 12px;background:#f4f4f5;border-bottom:1px solid #e4e4e7}
td{padding:10px 12px;border-bottom:1px solid #f0f0f2;font-family:'JetBrains Mono',ui-monospace,Consolas,monospace;font-size:12.5px}td:first-child{font-family:inherit;font-weight:500}
.pill{display:inline-block;padding:2px 9px;border-radius:99px;font:600 11px Inter,system-ui,sans-serif}
.ok{background:#d1fae5;color:#047857}.warn{background:#fef3c7;color:#b45309}.bad{background:#fee2e2;color:#b91c1c}.info{background:#eef2ff;color:#4338ca}
.btn{display:inline-block;padding:9px 16px;border-radius:9px;background:#4f46e5;color:#fff;font-weight:600;font-size:13px}.btn.g{background:#fff;color:#18181b;border:1px solid #d4d4d8}
.bar{height:8px;border-radius:9px;background:#ececef;overflow:hidden}.bar i{display:block;height:100%;background:#4f46e5}
.tabs{display:flex;gap:6px}.tabs span{padding:6px 12px;border-radius:8px;font-weight:600;font-size:12px;color:#52525b;background:#f4f4f5}.tabs .on{background:#18181b;color:#fff}
.log{font:12.5px/1.7 'JetBrains Mono',Consolas,monospace;color:#3f3f46}.log b{color:#059669;font-weight:600}.log u{color:#d97706;text-decoration:none}
`
const rows = (data) => data.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')
const pill = (t, k) => `<span class="pill ${k}">${t}</span>`
const shell = (app, nav, active, title, sub, body, actions = '') => `<style>${css}</style>
<div class="side"><div class="logo"><i></i>${app}</div><div class="nav">${nav.map((n, i) => `<div class="${i === active ? 'on' : ''}">${n}</div>`).join('')}</div></div>
<div class="main"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h1>${title}</h1><div class="sub">${sub}</div></div><div style="display:flex;gap:8px">${actions}</div></div>${body}</div>`
const kpis = (k) => `<div class="row">${k.map(([l, v, d, c]) => `<div class="card kpi"><span>${l}</span><b>${v}</b><div class="${c}">${d}</div></div>`).join('')}</div>`
const spark = (pts, color = '#4f46e5') => { const w = 560, h = 150, m = Math.max(...pts); const p = pts.map((v, i) => `${(i / (pts.length - 1)) * w},${h - (v / m) * (h - 12) - 6}`).join(' '); return `<svg width="100%" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="${color}" stroke-width="2.5" points="${p}"/><polyline fill="${color}" fill-opacity=".08" stroke="none" points="0,${h} ${p} ${w},${h}"/></svg>` }

const accts = ['Account 01', 'Account 02', 'Account 03', 'Account 04', 'Account 05', 'Account 06', 'Account 07', 'Account 08']
const screens = {
  'training-video-skill': shell('Lesson Studio', ['Source', 'Script', 'Voiceover', 'Build', 'Preview'], 1, 'Script review', 'Lesson 07 · from a team SOP · 42 spoken lines · waiting for approval',
    kpis([['Source', 'SOP doc', '14 sections read', 'up'], ['Lines', '42', 'each with a visual note', 'up'], ['Runtime', '5:20', 'estimated', 'up'], ['Status', 'In review', 'voiceover next', 'warn']]) +
    `<div class="row" style="flex:1"><div class="card" style="flex:1.5;padding:0;overflow:hidden"><table><tr><th style="width:40px">#</th><th>Spoken line</th><th>Visual note</th></tr>${rows([
      [1, 'Every Monday, the team prepares the weekly cycle.', '[VISUAL] calendar, Monday highlighted'], [2, 'First, open the shared folder and check the new exports.', '[VISUAL] folder with 5 files sliding in'], [3, 'The tool validates every file before anything moves.', '[VISUAL] checklist ticking green'], [4, 'If a check fails, you will see exactly which row to fix.', '[VISUAL] red row zoom, tooltip'], [5, 'Press export and the file is ready to upload.', '[VISUAL] button press, file icon']])}</table></div><div class="card" style="flex:1"><div class="log"><b>1</b> read the source<br><b>2</b> draft the script<br><u>3</u> you review it here<br><span style="color:#71717a">4 add the voiceover MP3<br>5 build the 3D video<br>6 preview, then render the MP4</span></div><div style="margin-top:16px" class="bar"><i style="width:38%"></i></div></div></div>`,
    '<span class="btn g">Request changes</span><span class="btn">Approve script</span>'),

  'campaign-launcher': shell('Campaign Launcher', ['Build', 'Ledger', 'Validation', 'Exports', 'Settings'], 1, 'Campaign ledger', 'Account 04 · 128 campaigns · ready to export',
    kpis([['Campaigns', '128', '+24 this batch', 'up'], ['Keywords', '4,310', '0 duplicates', 'up'], ['Rules passed', '46 / 46', 'all checks green', 'up'], ['Budget', '$2,940', '/ day', 'up']]) +
    `<div class="card" style="padding:0;overflow:hidden;flex:1"><table><tr><th>Campaign</th><th>Type</th><th>Match</th><th>Bid</th><th>Budget</th><th>Status</th></tr>${rows(
      Array.from({ length: 11 }, (_, i) => [`SP | Brand A | ${['Exact', 'Phrase', 'Broad', 'Auto'][i % 4]} | Set ${i + 1}`, 'Sponsored Products', ['exact', 'phrase', 'broad', 'auto'][i % 4], `$${(0.62 + i * 0.07).toFixed(2)}`, `$${20 + i * 5}`, i === 6 ? pill('Needs review', 'warn') : pill('Ready', 'ok')]))}</table></div>`,
    '<span class="btn g">Validate</span><span class="btn">Export bulk file</span>'),

  'bid-optimisation-autorun': shell('Bid Run Console', ['Overview', 'Schedule', 'Workbooks', 'Uploads', 'Logs'], 0, 'Weekly bid cycle', 'Run 2026-W50 · scheduled Monday 02:00',
    kpis([['Workbooks', '38 / 38', 'all processed', 'up'], ['Bad uploads', '0', 'validated before send', 'up'], ['Run time', '41 min', '-3 h vs manual', 'up'], ['Next run', 'Mon 02:00', 'in 6 days', 'up']]) +
    `<div class="row" style="flex:1"><div class="card" style="flex:1.2;padding:0;overflow:hidden"><table><tr><th>Workbook</th><th>Rows</th><th>Changes</th><th>Check</th></tr>${rows(accts.concat(['Account 09', 'Account 10', 'Account 11']).map((a, i) => [a, (1200 + i * 211).toLocaleString(), `${40 + i * 7}`, pill('Passed', 'ok')]))}</table></div><div class="card log" style="flex:1"><b>02:00:03</b> run started<br><b>02:00:11</b> loaded 38 workbooks<br><b>02:14:52</b> bids recalculated<br><u>02:15:08</u> 2 rows clamped to floor<br><b>02:31:40</b> pre-upload check: 0 errors<br><b>02:41:17</b> uploaded 38 / 38<br><b>02:41:18</b> summary sent<br><br><span style="color:#71717a">no failed uploads</span></div></div>`),

  'reporting-pipelines': shell('Pipeline Monitor', ['Runs', 'Sources', 'Tables', 'Quality', 'Alerts'], 0, 'Drive to BigQuery runs', 'Last 24 hours · 6 accounts',
    kpis([['Loads', '84', '100% succeeded', 'up'], ['Rows loaded', '1.9 M', '+4% vs avg', 'up'], ['Schema drift', '1', 'auto-handled', 'up'], ['Latency', '6 min', 'p95', 'up']]) +
    `<div class="row" style="flex:1"><div class="card" style="flex:1.3;padding:0;overflow:hidden"><table><tr><th>Source file</th><th>Table</th><th>Rows</th><th>Status</th></tr>${rows(
      ['campaign_report', 'search_terms', 'business_report', 'inventory', 'impression_share', 'bulk_export', 'campaign_report', 'search_terms', 'business_report', 'inventory'].map((f, i) => [`${f}_${i + 1}.csv`, `raw.${f}`, (90000 - i * 7300).toLocaleString(), i === 4 ? pill('Drift fixed', 'warn') : pill('Loaded', 'ok')]))}</table></div><div class="card" style="flex:1"><span style="font-size:11px;font-weight:600;letter-spacing:.05em;color:#52525b">ROWS PER HOUR</span>${spark([3, 4, 3, 6, 9, 8, 12, 11, 14, 13, 17, 16, 19, 18])}<div class="log" style="margin-top:10px"><b>✓</b> shared drive → staging<br><b>✓</b> validate columns<br><b>✓</b> merge into warehouse<br><b>✓</b> refresh dashboards</div></div></div>`),

  'kpi-dashboards': shell('KPI Dashboard', ['Overview', 'By account', 'Trends', 'Targets'], 0, 'Weekly performance', 'Week 50 · all accounts · source: warehouse',
    kpis([['Ad spend', '$128.4K', '+3.1%', 'up'], ['Sales', '$612.9K', '+6.8%', 'up'], ['ACoS', '20.9%', '-0.7 pt', 'up'], ['Orders', '18,204', '+5.2%', 'up']]) +
    `<div class="row" style="flex:1"><div class="card" style="flex:1.4"><div class="tabs"><span class="on">Sales</span><span>Spend</span><span>ACoS</span></div>${spark([40, 44, 43, 50, 55, 52, 60, 66, 63, 72, 78, 76, 85, 91], '#4f46e5')}${spark([20, 22, 21, 26, 24, 28, 27, 31, 30, 33, 34, 36, 35, 38], '#0891b2')}</div><div class="card" style="flex:1;padding:0;overflow:hidden"><table><tr><th>Account</th><th>Sales</th><th>ACoS</th></tr>${rows(accts.map((a, i) => [a, `$${(96 - i * 9).toFixed(1)}K`, `${(17 + i * 1.3).toFixed(1)}%`]))}</table></div></div>`),

  'search-term-audit': shell('Search Term Audit', ['Import', 'Rules', 'Findings', 'Report'], 2, 'Findings', 'Account 02 · 8 rules applied · 5 diff checks',
    kpis([['Terms scanned', '52,840', '', 'up'], ['Wasted spend', '$3,126', '312 terms', 'dn'], ['Negatives to add', '287', 'ready to export', 'up'], ['Rules fired', '8 / 8', '', 'up']]) +
    `<div class="card" style="padding:0;overflow:hidden;flex:1"><table><tr><th>Search term</th><th>Clicks</th><th>Spend</th><th>Orders</th><th>Rule</th><th>Action</th></tr>${rows(
      ['wireless charger stand', 'usb c hub 7 in 1', 'phone case clear', 'laptop sleeve 14', 'desk lamp led', 'cable organizer', 'webcam cover', 'monitor riser', 'mouse pad xl', 'screen cleaner kit'].map((t, i) => [t, 42 + i * 9, `$${(31 + i * 6.4).toFixed(2)}`, 0, `R${(i % 8) + 1} no-sale clicks`, i % 3 === 0 ? pill('Negative exact', 'bad') : pill('Negative phrase', 'warn')]))}</table></div>`,
    '<span class="btn g">Rules</span><span class="btn">Export negatives</span>'),

  'catalog-alerting': shell('Catalog Alerts', ['Inbox', 'Rules', 'Recipients', 'History'], 0, 'Today’s alerts', 'Checked 06:00 · 4 rules · 3 recipients',
    kpis([['Listings watched', '2,418', '', 'up'], ['Alerts today', '7', '3 new', 'dn'], ['Resolved', '41', 'this week', 'up'], ['Mean time to fix', '2.4 h', '-1.1 h', 'up']]) +
    `<div class="card" style="padding:0;overflow:hidden;flex:1"><table><tr><th>Listing</th><th>Alert</th><th>Detected</th><th>Owner</th><th>Status</th></tr>${rows(
      [['SKU-10482', 'Suppressed listing', '06:00', 'Team A', pill('Open', 'bad')], ['SKU-20917', 'Price below floor', '06:00', 'Team B', pill('Open', 'bad')], ['SKU-33170', 'Stock under 7 days', '06:00', 'Team A', pill('Open', 'warn')], ['SKU-11864', 'Buy box lost', '06:00', 'Team C', pill('Open', 'warn')], ['SKU-40235', 'Image missing', 'Yesterday', 'Team B', pill('Resolved', 'ok')], ['SKU-18053', 'Suppressed listing', 'Yesterday', 'Team A', pill('Resolved', 'ok')], ['SKU-27741', 'Price below floor', 'Yesterday', 'Team C', pill('Resolved', 'ok')], ['SKU-30099', 'Stock under 7 days', 'Mon', 'Team B', pill('Resolved', 'ok')]])}</table></div>`),

  'inventory-consolidation': shell('Inventory Snapshot', ['Months', 'Sources', 'Consolidate', 'Output'], 2, 'Monthly consolidation', 'November 2026 · 5 source sheets → 1 table',
    kpis([['Source sheets', '5', 'all found', 'up'], ['SKUs', '9,640', '+212', 'up'], ['Mismatches', '0', 'reconciled', 'up'], ['Total units', '412,880', '', 'up']]) +
    `<div class="card" style="padding:0;overflow:hidden;flex:1"><table><tr><th>SKU</th><th>Warehouse A</th><th>Warehouse B</th><th>In transit</th><th>Total</th><th>Check</th></tr>${rows(
      Array.from({ length: 10 }, (_, i) => [`SKU-${10000 + i * 731}`, 120 + i * 14, 60 + i * 9, 30 + i * 3, 210 + i * 26, pill('Reconciled', 'ok')]))}</table></div>`),

  'campaign-pausing-tool': shell('Campaign Pausing Tool', ['Select', 'Preview', 'Apply', 'History'], 1, 'Preview changes', 'Account 06 · 64 campaigns will be paused',
    kpis([['To pause', '64', 'of 212', 'warn'], ['Daily spend freed', '$1,180', '', 'up'], ['Protected', '9', 'skipped by rule', 'up'], ['Undo file', 'ready', '', 'up']]) +
    `<div class="card" style="padding:0;overflow:hidden;flex:1"><table><tr><th>Campaign</th><th>Spend 14d</th><th>Sales 14d</th><th>Rule</th><th>Action</th></tr>${rows(
      Array.from({ length: 9 }, (_, i) => [`SP | Brand B | Set ${i + 1}`, `$${(210 - i * 14).toFixed(2)}`, `$${(i * 11).toFixed(2)}`, i % 2 ? 'Low ROAS' : 'No sales', pill('Pause', 'warn')]))}</table></div>`,
    '<span class="btn g">Download undo file</span><span class="btn">Apply</span>'),
}

mkdirSync('public/images/work', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 820 }, deviceScaleFactor: 1 })
for (const [id, html] of Object.entries(screens)) {
  await page.setContent(`<!doctype html><meta charset=utf-8>${html}`)
  await page.screenshot({ path: `public/images/work/${id}-ui.png` })
  console.log('wrote', id)
}
await browser.close()
