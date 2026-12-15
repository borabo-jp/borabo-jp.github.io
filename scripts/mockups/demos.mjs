// Renders the three demo screens (invented data) into public/images/work. Separate from render.mjs so it never
// overwrites the real screenshots. Run: node scripts/mockups/demos.mjs
import { chromium } from 'playwright'

const base = `*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;font-family:Segoe UI,Inter,system-ui,sans-serif;overflow:hidden}`
const bars = (vals, c, h = 150) => `<div style="display:flex;align-items:flex-end;gap:10px;height:${h}px">${vals.map(v => `<div style="flex:1;height:${v}%;background:${c};border-radius:4px 4px 0 0"></div>`).join('')}</div>`
const line = (pts, c, w = 520, h = 150) => { const p = pts.map((v, i) => `${(i / (pts.length - 1)) * w},${h - v * h / 100}`).join(' '); return `<svg width="${w}" height="${h}"><polyline points="${p}" fill="none" stroke="${c}" stroke-width="3"/></svg>` }

const macro = `<style>${base}body{background:#e9edf3;color:#222}.rib{background:#1f6f43;color:#fff;padding:10px 24px;font-size:15px;display:flex;gap:28px}.tools{background:#f6f8fa;border-bottom:1px solid #cfd6de;padding:14px 24px;display:flex;gap:18px;align-items:center}
.btn{background:#1f6f43;color:#fff;font-weight:700;font-size:20px;padding:16px 30px;border-radius:8px;box-shadow:0 4px 0 #14502f}.t{font-size:14px;color:#556}
.grid{margin:20px 24px;display:grid;grid-template-columns:1.1fr 1fr;gap:20px}.card{background:#fff;border:1px solid #cfd6de;border-radius:6px;padding:0;overflow:hidden;min-height:730px}
table{width:100%;border-collapse:collapse;font-size:15px}th{background:#dfe7ef;text-align:left;padding:8px 12px;font-weight:600;border:1px solid #c8d0da}td{padding:8px 12px;border:1px solid #e1e6ec}td.n{text-align:right;font-variant-numeric:tabular-nums}.ok{color:#1f6f43;font-weight:700}.ttl{padding:12px 14px;font-weight:700;border-bottom:1px solid #e1e6ec}.k{display:flex;gap:14px;padding:16px}.k div{flex:1;background:#f3f7f4;border:1px solid #cfe3d6;border-radius:8px;padding:14px}.k b{display:block;font-size:30px}</style>
<div class="rib"><span>File</span><span>Home</span><span>Insert</span><span><b>Reports</b></span><span>Data</span><span>View</span></div>
<div class="tools"><div class="btn">▶ Generate daily report</div><div class="t">Source: today's extracts · 4 sites · 1,240 agents</div><div style="margin-left:auto" class="t ok">✔ Done in 14 seconds (manual: about 1 hour)</div></div>
<div class="grid"><div class="card"><div class="ttl">Daily performance summary</div><table><tr><th>Site</th><th>Calls</th><th>Service level</th><th>Absent</th><th>Status</th></tr>
${[['Site A',8420,'82%','3.1%'],['Site B',6310,'79%','4.4%'],['Site C',9980,'86%','2.2%'],['Site D',5120,'74%','5.9%'],['Site E',7050,'81%','3.6%'],['Site F',4380,'88%','1.9%']].map(r=>`<tr><td>${r[0]}</td><td class=n>${r[1].toLocaleString()}</td><td class=n>${r[2]}</td><td class=n>${r[3]}</td><td class=ok>✔ Checked</td></tr>`).join('')}</table></div>
<div class="card"><div class="ttl">Absenteeism trend, last 14 days</div><div style="padding:16px">${bars([40,52,44,60,48,36,30,55,63,50,42,38,46,34],'#2e8b57',250)}</div><div class="k"><div>Reports built<b>12</b></div><div>Checks passed<b>48/48</b></div><div>Time saved<b>~1 hr</b></div></div></div></div>`

const looker = `<style>${base}body{background:#f1f3f4;color:#202124}.top{background:#fff;border-bottom:1px solid #dadce0;padding:14px 28px;display:flex;justify-content:space-between;font-size:18px}.chips{display:flex;gap:10px;padding:14px 28px}.chip{background:#fff;border:1px solid #dadce0;border-radius:18px;padding:7px 16px;font-size:14px}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:0 28px}.c{background:#fff;border:1px solid #dadce0;border-radius:8px;padding:18px}.c small{color:#5f6368;font-size:13px}.c b{display:block;font-size:36px;margin-top:6px;font-weight:400}.up{color:#188038;font-size:13px}.dn{color:#d93025;font-size:13px}
.two{display:grid;grid-template-columns:1.6fr 1fr;gap:16px;padding:16px 28px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:8px;border-bottom:1px solid #eee;text-align:left}td.n,th.n{text-align:right}</style>
<div class="top"><b>Operations overview</b><span style="color:#5f6368">Last updated 06:30 · data source: warehouse tables</span></div>
<div class="chips"><div class="chip">Last 28 days ▾</div><div class="chip">All regions ▾</div><div class="chip">All teams ▾</div></div>
<div class="row">${[['Orders processed','128,430','▲ 6.2%'],['On-time rate','94.1%','▲ 1.4%'],['Backlog','2,310','▼ 8.0%'],['Avg handle time','5m 12s','▼ 3.1%']].map(x=>`<div class=c><small>${x[0]}</small><b>${x[1]}</b><span class=up>${x[2]} vs previous</span></div>`).join('')}</div>
<div class="two"><div class="c"><small>Orders per day</small>${line([40,48,44,58,52,66,60,72,68,80,74,86],'#1a73e8',860,300)}</div>
<div class="c"><small>By team</small><table><tr><th>Team</th><th class=n>Orders</th><th class=n>On time</th></tr>${[['North',31200,'95%'],['South',28850,'93%'],['East',34120,'96%'],['West',22410,'92%'],['Central',11850,'91%']].map(r=>`<tr><td>${r[0]}</td><td class=n>${r[1].toLocaleString()}</td><td class=n>${r[2]}</td></tr>`).join('')}</table></div></div>`

const pbi = `<style>${base}body{background:#eceef1;color:#252423;display:flex}.nav{width:60px;background:#2b2b2b}.main{flex:1;padding:22px 26px}.h{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:22px;font-weight:600}.sl{display:flex;gap:10px}.s{background:#fff;border:1px solid #d6d6d6;padding:6px 14px;font-size:13px}.s.a{background:#f2c811;border-color:#f2c811}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.c{background:#fff;border:1px solid #e0e0e0;padding:16px}.c small{color:#605e5c;font-size:13px}.c b{display:block;font-size:34px;font-weight:300}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:7px;border-bottom:1px solid #eee;text-align:left}td.n,th.n{text-align:right}.bar{height:12px;background:#f2c811;border-radius:2px}</style>
<div class="nav"></div><div class="main"><div class="h"><span>Workforce attendance and service level</span><div class="sl"><span class="s a">Site</span><span class="s">Team</span><span class="s">Day</span></div></div>
<div class="k">${[['Attendance','96.2%'],['Absenteeism','3.8%'],['Service level','82.4%'],['Schedule adherence','91.0%']].map(x=>`<div class=c><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
<div class="two"><div class="c"><small>Service level by day</small>${bars([78,82,80,85,83,76,72,84,86,81,79,88,85,82],'#2b6cb0',230)}</div>
<div class="c"><small>Drill down: site to team</small><table><tr><th>Team</th><th class=n>Attend.</th><th style="width:40%"></th></tr>${[['Site A / Team 1',97],['Site A / Team 2',95],['Site B / Team 1',93],['Site B / Team 2',98],['Site C / Team 1',94],['Site C / Team 2',96],['Site D / Team 1',91]].map(r=>`<tr><td>${r[0]}</td><td class=n>${r[1]}%</td><td><div class=bar style="width:${r[1]-60}%"></div></td></tr>`).join('')}</table></div></div></div>`

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1600, height: 900 } })
for (const [id, html] of Object.entries({ 'macro-report-automation': macro, 'looker-dashboard-demo': looker, 'power-bi-demo': pbi })) {
  await p.setContent(`<!doctype html><meta charset=utf8>${html}`)
  await p.screenshot({ path: `public/images/work/${id}-ui.png` })
  console.log('wrote', id)
}
await b.close()
