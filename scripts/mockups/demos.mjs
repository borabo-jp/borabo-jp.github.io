// Renders the three demo screens (invented data) into public/images/work. Separate from render.mjs so it never
// overwrites the real screenshots. Run: node scripts/mockups/demos.mjs
import { chromium } from 'playwright'

const W = 1600, H = 900
const base = `*{box-sizing:border-box;margin:0;padding:0}body{width:${W}px;height:${H}px;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif}`
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }
const fmt = (n) => n.toLocaleString('en-US')

// ---------- chart helpers ----------
const lineChart = ({ w, h, series, colors, grid = '#e3e6ea', labels = [], fill = false, min = 0, font = '12px Roboto,Segoe UI,sans-serif', axis = '#5f6368' }) => {
  const pad = { l: 46, r: 14, t: 12, b: 28 }
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b
  const max = Math.max(...series.flat()) * 1.1
  const X = (i, n) => pad.l + (i / (n - 1)) * iw, Y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih
  let g = ''
  for (let i = 0; i <= 4; i++) { const y = pad.t + (ih / 4) * i; g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y}" y2="${y}" stroke="${grid}"/><text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font="${font}" style="font:${font};fill:${axis}">${Math.round(max - ((max - min) / 4) * i)}</text>` }
  labels.forEach((l, i) => { g += `<text x="${X(i, labels.length)}" y="${h - 8}" text-anchor="middle" style="font:${font};fill:${axis}">${l}</text>` })
  const lines = series.map((s, k) => {
    const pts = s.map((v, i) => `${X(i, s.length)},${Y(v)}`).join(' ')
    const area = fill ? `<polygon points="${pad.l},${pad.t + ih} ${pts} ${X(s.length - 1, s.length)},${pad.t + ih}" fill="${colors[k]}" opacity=".12"/>` : ''
    return `${area}<polyline points="${pts}" fill="none" stroke="${colors[k]}" stroke-width="2.4" stroke-linejoin="round"/>`
  }).join('')
  return `<svg width="${w}" height="${h}">${g}${lines}</svg>`
}
const colChart = ({ w, h, vals, labels, color, grid = '#e3e6ea', font = '12px Roboto,Segoe UI,sans-serif', axis = '#5f6368', second }) => {
  const pad = { l: 46, r: 14, t: 12, b: 28 }
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b
  const max = Math.max(...vals, ...(second || [0])) * 1.12
  let g = ''
  for (let i = 0; i <= 4; i++) { const y = pad.t + (ih / 4) * i; g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y}" y2="${y}" stroke="${grid}"/><text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" style="font:${font};fill:${axis}">${Math.round(max - (max / 4) * i)}</text>` }
  const bw = iw / vals.length
  const bars = vals.map((v, i) => {
    const bh = (v / max) * ih
    const two = second ? `<rect x="${pad.l + i * bw + bw * 0.52}" y="${pad.t + ih - (second[i] / max) * ih}" width="${bw * 0.3}" height="${(second[i] / max) * ih}" fill="${second.color}"/>` : ''
    return `<rect x="${pad.l + i * bw + bw * (second ? 0.18 : 0.2)}" y="${pad.t + ih - bh}" width="${bw * (second ? 0.3 : 0.6)}" height="${bh}" fill="${color}" rx="1"/>${two}<text x="${pad.l + i * bw + bw / 2}" y="${h - 8}" text-anchor="middle" style="font:${font};fill:${axis}">${labels[i]}</text>`
  }).join('')
  return `<svg width="${w}" height="${h}">${g}${bars}</svg>`
}
const donut = ({ size, parts, colors, label, sub }) => {
  const r = size / 2 - 14, c = size / 2, tot = parts.reduce((a, b) => a + b, 0)
  let a0 = -Math.PI / 2, out = ''
  parts.forEach((p, i) => {
    const a1 = a0 + (p / tot) * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0
    const [x0, y0, x1, y1] = [c + r * Math.cos(a0), c + r * Math.sin(a0), c + r * Math.cos(a1), c + r * Math.sin(a1)]
    out += `<path d="M${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1}" stroke="${colors[i]}" stroke-width="26" fill="none"/>`
    a0 = a1
  })
  return `<svg width="${size}" height="${size}">${out}<text x="${c}" y="${c + 2}" text-anchor="middle" style="font:600 26px Segoe UI;fill:#252423">${label}</text><text x="${c}" y="${c + 22}" text-anchor="middle" style="font:12px Segoe UI;fill:#605e5c">${sub}</text></svg>`
}
const spark = (vals, color, w = 130, h = 36) => {
  const max = Math.max(...vals), min = Math.min(...vals)
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - 3 - ((v - min) / (max - min || 1)) * (h - 8)}`).join(' ')
  return `<svg width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/></svg>`
}

// ---------- 1. Excel with a macro button ----------
const sites = ['Manila', 'Cebu', 'Davao', 'Clark', 'Iloilo', 'Bacolod', 'Baguio', 'Cagayan']
const r1 = rnd(11)
const rows = Array.from({ length: 28 }, (_, i) => {
  const calls = Math.round(3200 + r1() * 7800), sl = 70 + r1() * 22, ab = 1.4 + r1() * 5.2, aht = 280 + Math.round(r1() * 150)
  return [`${sites[i % sites.length]} ${['A', 'B', 'C'][i % 3]}`, `Team ${(i % 5) + 1}`, fmt(calls), sl.toFixed(1) + '%', ab.toFixed(1) + '%', `${Math.floor(aht / 60)}:${String(aht % 60).padStart(2, '0')}`, fmt(Math.round(calls * (1 - r1() * 0.07))), (91 + r1() * 8).toFixed(1) + '%']
})
const cols = 'ABCDEFGHIJKL'.split('')
const excel = `<style>${base}body{background:#fff;color:#201f1e;font-size:13px}
.title{background:#217346;color:#fff;height:34px;display:flex;align-items:center;padding:0 14px;gap:16px;font-size:13px}.title b{font-weight:600}.title .sp{flex:1;text-align:center}
.tabs{background:#217346;color:#fff;display:flex;gap:2px;padding:0 10px;height:30px;align-items:flex-end}.tabs span{padding:6px 14px;font-size:13px}.tabs .on{background:#f3f2f1;color:#217346;border-radius:4px 4px 0 0}
.ribbon{background:#f3f2f1;border-bottom:1px solid #d2d0ce;height:96px;display:flex;gap:0;padding:6px 10px}.grp{padding:0 16px;border-right:1px solid #d2d0ce;display:flex;flex-direction:column;align-items:center;justify-content:space-between}.grp .ic{display:flex;gap:10px;align-items:flex-start;flex:1;padding-top:6px}.grp small{color:#605e5c;font-size:11px}
.ico{width:34px;height:34px;border-radius:6px;background:linear-gradient(135deg,#9bd0b0,#217346)}.ico.b{background:linear-gradient(135deg,#a9c9ef,#2b6cb0)}.ico.o{background:linear-gradient(135deg,#ffd8a8,#e8710a)}
.macro{background:#217346;color:#fff;border-radius:6px;padding:8px 14px;font-weight:600;font-size:12px}
.fx{display:flex;align-items:center;height:28px;border-bottom:1px solid #d2d0ce;background:#fff}.nb{width:90px;border-right:1px solid #d2d0ce;padding:0 8px;height:100%;display:flex;align-items:center}.fxl{padding:0 12px;color:#605e5c;font-style:italic}.fxv{padding:0 6px;font-family:Consolas,monospace;font-size:12px}
.sheet{position:relative;height:${H - 34 - 30 - 96 - 28 - 26 - 24}px;overflow:hidden}table{border-collapse:collapse;table-layout:fixed;width:100%}th{background:#f3f2f1;font-weight:400;color:#323130;border:1px solid #d2d0ce;height:22px}td{border:1px solid #e1dfdd;height:24px;padding:0 6px;white-space:nowrap}td.rn{background:#f3f2f1;color:#323130;text-align:center;border-color:#d2d0ce;width:44px}td.n{text-align:right}.hd td{background:#217346;color:#fff;font-weight:600}.sel{outline:2px solid #217346;outline-offset:-2px}
.btn{position:absolute;left:1180px;top:24px;width:360px;height:58px;border:1px solid #6b6b6b;background:linear-gradient(#fafafa,#e6e6e6);box-shadow:1px 1px 0 #fff inset, 3px 3px 8px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font:600 17px Segoe UI;color:#1d1d1d;border-radius:3px}
.done{position:absolute;left:1180px;top:96px;width:360px;background:#fff;border:1px solid #b7d9c5;border-left:5px solid #217346;padding:10px 14px;box-shadow:0 6px 16px rgba(0,0,0,.18);font-size:13px;line-height:1.45}
.chart{position:absolute;left:1180px;top:200px;width:380px;height:280px;background:#fff;border:1px solid #c8c6c4;box-shadow:0 4px 12px rgba(0,0,0,.12);padding:8px}
.shtabs{height:26px;background:#f3f2f1;border-top:1px solid #d2d0ce;display:flex;gap:2px;padding:0 10px;align-items:flex-end}.shtabs span{padding:3px 16px;font-size:12px;border:1px solid transparent}.shtabs .on{background:#fff;border-color:#d2d0ce #d2d0ce #fff;color:#217346;font-weight:600}
.status{height:24px;background:#217346;color:#fff;display:flex;gap:24px;align-items:center;padding:0 12px;font-size:12px}</style>
<div class="title"><b>Daily_Performance_Report.xlsm</b><span style="opacity:.8">Saved to this PC</span><span class="sp">Search</span><span>Analyst</span></div>
<div class="tabs"><span>File</span><span class="on">Home</span><span>Insert</span><span>Page Layout</span><span>Formulas</span><span>Data</span><span>Review</span><span>View</span><span>Developer</span></div>
<div class="ribbon">
 <div class="grp"><div class="ic"><div class="ico"></div><div class="ico b"></div></div><small>Clipboard</small></div>
 <div class="grp"><div class="ic" style="flex-direction:column;gap:4px"><div style="font:13px Calibri">Calibri &nbsp; 11 &nbsp; <b>B</b> <i>I</i> <u>U</u></div><div style="display:flex;gap:6px"><div class="ico" style="width:22px;height:22px"></div><div class="ico o" style="width:22px;height:22px"></div><div class="ico b" style="width:22px;height:22px"></div></div></div><small>Font</small></div>
 <div class="grp"><div class="ic"><div class="ico b"></div><div class="ico"></div><div class="ico o"></div></div><small>Alignment</small></div>
 <div class="grp"><div class="ic"><div class="ico"></div><div class="ico b"></div></div><small>Number</small></div>
 <div class="grp"><div class="ic"><div class="ico o"></div><div class="ico"></div></div><small>Styles</small></div>
 <div class="grp"><div class="ic"><div class="macro">▶ Run macro<br><span style="font-weight:400;opacity:.85">GenerateDailyReport</span></div></div><small>Macros</small></div>
</div>
<div class="fx"><div class="nb">E2</div><div class="fxl">fx</div><div class="fxv">=IFERROR(SUMIFS(Extract!$C:$C,Extract!$A:$A,$A2)/COUNTIFS(Extract!$A:$A,$A2),0)</div></div>
<div class="sheet"><table><colgroup><col style="width:44px">${cols.map((c, i) => `<col style="width:${[130, 90, 100, 110, 110, 100, 120, 120, 90, 90, 90, 90][i]}px">`).join('')}</colgroup>
<tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>
<tr class="hd"><td class="rn">1</td>${['Site / Team', 'Group', 'Calls offered', 'Service level', 'Absenteeism', 'AHT', 'Calls handled', 'Schedule adh.'].map(h => `<td>${h}</td>`).join('')}<td></td><td></td><td></td><td></td></tr>
${rows.map((r, i) => `<tr><td class="rn">${i + 2}</td>${r.map((c, j) => `<td class="${j > 1 ? 'n' : ''}${i === 0 && j === 3 ? ' sel' : ''}">${c}</td>`).join('')}<td></td><td></td><td></td><td></td></tr>`).join('')}
</table>
<div class="btn">Generate Daily Report</div>
<div class="done"><b style="color:#217346">✔ Report built in 14 seconds</b><br>8 sites · 24 teams · 48 of 48 checks passed<br><span style="color:#605e5c">Saved to the shared reports folder. Manual time: about 1 hour.</span></div>
<div class="chart"><div style="font:600 13px Segoe UI;margin-bottom:2px">Service level by team</div>${colChart({ w: 360, h: 245, vals: [82, 79, 86, 74, 81, 88, 77, 84], labels: ['MNL','CEB','DVO','CLK','ILO','BCD','BAG','CGY'], color: '#217346', second: Object.assign([71, 69, 75, 66, 72, 78, 68, 74], { color: '#9bd0b0' }), grid: '#edebe9', font: '11px Segoe UI', axis: '#605e5c' })}</div>
</div>
<div class="shtabs"><span class="on">Report</span><span>Extract</span><span>Absenteeism</span><span>Settings</span><span>+</span></div>
<div class="status"><span>Ready</span><span>Average: 82.4%</span><span>Count: 22</span><span style="margin-left:auto">100%</span></div>`

// ---------- 2. Looker Studio ----------
const days = Array.from({ length: 28 }, (_, i) => `${i + 1}`)
const r2 = rnd(5)
const ordersSeries = Array.from({ length: 28 }, (_, i) => 3800 + i * 38 + r2() * 600)
const prevSeries = ordersSeries.map((v) => v * (0.82 + r2() * 0.08))
const lookerRows = [['North', 31200, 95.1, 5.2], ['East', 34120, 96.0, 4.9], ['South', 28850, 93.4, 5.6], ['West', 22410, 92.2, 5.1], ['Central', 11850, 91.0, 5.8], ['Islands', 7320, 94.2, 5.0]]
const looker = `<style>${base}body{background:#f1f3f4;color:#202124;font-family:Roboto,"Segoe UI",sans-serif}
.top{height:56px;background:#fff;border-bottom:1px solid #dadce0;display:flex;align-items:center;padding:0 16px;gap:14px}.logo{width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#4285f4,#1a73e8 60%,#174ea6)}.top h1{font:400 18px Roboto,'Segoe UI',sans-serif;flex:1}.pill{border:1px solid #dadce0;border-radius:18px;padding:6px 16px;font-size:13px;color:#3c4043}.share{background:#1a73e8;color:#fff;border-radius:18px;padding:7px 18px;font-size:13px;font-weight:500}.av{width:30px;height:30px;border-radius:50%;background:#e8710a;color:#fff;display:grid;place-items:center;font-size:13px}
.bar{height:44px;background:#fff;border-bottom:1px solid #dadce0;display:flex;align-items:center;padding:0 16px;gap:10px;font-size:13px;color:#5f6368}
.page{margin:16px auto 0;width:1500px;background:#fff;border:1px solid #dadce0;box-shadow:0 1px 3px rgba(60,64,67,.25);height:${H - 56 - 44 - 32}px;position:relative;padding:20px 24px}
.hd{display:flex;align-items:center;gap:12px;margin-bottom:14px}.hd h2{font:500 22px Roboto,'Segoe UI',sans-serif;flex:1}.ctl{border:1px solid #dadce0;border-radius:4px;padding:7px 12px;font-size:13px;color:#3c4043;background:#fff}.ctl b{font-weight:500;color:#1a73e8}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:14px}.card{border:1px solid #dadce0;border-radius:6px;padding:14px 16px}.card small{font-size:12px;color:#5f6368}.card .v{font:400 34px Roboto,'Segoe UI',sans-serif;margin:2px 0}.card .d{font-size:12px}.up{color:#188038}.dn{color:#d93025}.card .sp{float:right;margin-top:-34px}
.grid{display:grid;grid-template-columns:1.7fr 1fr;gap:14px}.panel{border:1px solid #dadce0;border-radius:6px;padding:12px 14px}.panel h3{font:500 13px Roboto,'Segoe UI',sans-serif;color:#3c4043;margin-bottom:6px}.leg{display:flex;gap:16px;font-size:12px;color:#5f6368;margin:2px 0 4px}.leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}
table{width:100%;border-collapse:collapse;font-size:13px}th{font-weight:500;color:#5f6368;text-align:right;padding:8px;border-bottom:2px solid #dadce0;font-size:12px}th:first-child,td:first-child{text-align:left}td{padding:9px 8px;border-bottom:1px solid #eceff1;text-align:right}.bb{display:inline-block;height:8px;background:#8ab4f8;border-radius:2px;vertical-align:middle;margin-right:8px}.pg{display:flex;justify-content:flex-end;gap:10px;font-size:12px;color:#5f6368;margin-top:8px}</style>
<div class="top"><div class="logo"></div><h1>Operations overview · Weekly</h1><span class="pill">Edit</span><span class="pill">View</span><span class="share">Share</span><div class="av">JB</div></div>
<div class="bar"><span>Page 1 of 3</span><span>·</span><span>Data last updated 06:30 AM</span><span style="margin-left:auto">Reset</span><span>Refresh data</span></div>
<div class="page"><div class="hd"><h2>Operations overview</h2><div class="ctl">Date range: <b>Last 28 days</b> ▾</div><div class="ctl">Region: <b>All</b> ▾</div><div class="ctl">Team: <b>All</b> ▾</div></div>
<div class="cards">${[['Orders processed', '128,430', '▲ 6.2% vs previous period', 'up', [30, 34, 33, 40, 44, 42, 50]], ['On-time rate', '94.1%', '▲ 1.4 pts', 'up', [60, 62, 58, 66, 70, 69, 74]], ['Open backlog', '2,310', '▼ 8.0% (better)', 'up', [70, 66, 68, 60, 55, 52, 48]], ['Avg handle time', '5m 12s', '▲ 2.1% (worse)', 'dn', [40, 42, 41, 45, 44, 47, 49]]].map(c => `<div class="card"><small>${c[0]}</small><div class="v">${c[1]}</div><div class="d ${c[3]}">${c[2]}</div><div class="sp">${spark(c[4], '#1a73e8', 90, 30)}</div></div>`).join('')}</div>
<div class="grid"><div class="panel"><h3>Orders per day</h3><div class="leg"><span><i style="background:#1a73e8"></i>This period</span><span><i style="background:#9aa0a6"></i>Previous period</span></div>${lineChart({ w: 880, h: 470, series: [ordersSeries, prevSeries], colors: ['#1a73e8', '#9aa0a6'], labels: days.filter((_, i) => i % 3 === 0), fill: true }).replace(/(<text[^>]*>)(\d+)(<\/text>)/g, '$1$2$3')}</div>
<div class="panel"><h3>By team</h3><table><tr><th>Team</th><th>Orders</th><th>On time</th><th>AHT (min)</th></tr>${lookerRows.map(r => `<tr><td>${r[0]}</td><td><span class="bb" style="width:${r[1] / 450}px"></span>${fmt(r[1])}</td><td>${r[2]}%</td><td>${r[3]}</td></tr>`).join('')}</table><div class="pg"><span>1 - 6 / 6</span><span>‹</span><span>›</span></div>
<h3 style="margin-top:18px">Orders by channel</h3><div style="display:flex;gap:18px;align-items:center">${donut({ size: 170, parts: [48, 27, 17, 8], colors: ['#1a73e8', '#34a853', '#fbbc04', '#ea4335'], label: '128k', sub: 'orders' })}<div style="font-size:13px;line-height:2"><span style="color:#1a73e8">●</span> Web 48%<br><span style="color:#34a853">●</span> Phone 27%<br><span style="color:#fbbc04">●</span> Email 17%<br><span style="color:#ea4335">●</span> Other 8%</div></div></div></div></div>`

// ---------- 3. Power BI ----------
const r3 = rnd(9)
const attend = Array.from({ length: 14 }, (_, i) => 94 + Math.sin(i / 2) * 2 + r3() * 1.4)
const slvl = Array.from({ length: 14 }, (_, i) => 78 + Math.cos(i / 3) * 5 + r3() * 3)
const pbi = `<style>${base}body{background:#e6e6e6;color:#252423;font-family:"Segoe UI",sans-serif;display:flex;flex-direction:column}
.bar{height:42px;background:#252423;color:#fff;display:flex;align-items:center;padding:0 16px;gap:18px;font-size:13px}.bar b{font-weight:600}.bar .y{width:22px;height:22px;background:#f2c811;border-radius:3px}.bar .sp{flex:1}
.rib{height:60px;background:#fff;border-bottom:1px solid #d2d0ce;display:flex;align-items:center;padding:0 16px;gap:22px;font-size:12px;color:#323130}.rib div{text-align:center}.rib i{display:block;width:26px;height:22px;margin:0 auto 4px;border-radius:4px}
.body{flex:1;display:flex;min-height:0}.rail{width:56px;background:#f3f2f1;border-right:1px solid #d2d0ce;display:flex;flex-direction:column;gap:14px;align-items:center;padding-top:16px}.rail i{width:26px;height:26px;border-radius:6px;background:#c8c6c4}.rail i.on{background:#f2c811}
.canvas{flex:1;padding:18px 22px;display:grid;grid-template-columns:repeat(12,1fr);overflow:hidden;grid-template-rows:104px 176px 1fr;gap:12px;min-height:0}.v{background:#fff;border:1px solid #e1dfdd;padding:10px 14px;position:relative}.v h4{font:600 12px "Segoe UI";color:#605e5c;margin-bottom:4px}.kpi{grid-column:span 3}.kpi .n{font:300 34px "Segoe UI";color:#252423;line-height:1.1}.kpi .t{font-size:12px;color:#01b8aa}.kpi .t.r{color:#fd625e}
.slc{grid-column:span 4;display:flex;flex-direction:column;gap:6px}.sl{border:1px solid #8a8886;height:28px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:12px;color:#323130}
.wide{grid-column:span 5}.mid{grid-column:span 3}.mtx{grid-column:span 4}
table{width:100%;border-collapse:collapse;font-size:12px}th{text-align:left;font-weight:600;border-bottom:1px solid #8a8886;padding:5px 6px;color:#252423}td{padding:5px 6px;border-bottom:1px solid #edebe9}td.n,th.n{text-align:right}.cell{display:inline-block;width:100%;padding:2px 6px;text-align:right}
.tabs{height:34px;background:#f3f2f1;border-top:1px solid #d2d0ce;display:flex;gap:2px;padding:0 70px;align-items:flex-end;font-size:12px}.tabs span{padding:6px 18px;border:1px solid transparent}.tabs .on{background:#fff;border-color:#d2d0ce #d2d0ce #fff;font-weight:600}</style>
<div class="bar"><div class="y"></div><b>Power BI</b><span>Workforce Attendance &amp; Service · Last refresh 06:00</span><span class="sp"></span><span>Share</span><span>Export ▾</span><span>Subscribe</span></div>
<div class="rib"><div><i style="background:#c8d9f0"></i>Home</div><div><i style="background:#f9e79a"></i>Filters</div><div><i style="background:#c9ead8"></i>Bookmarks</div><div><i style="background:#f4c7c3"></i>Focus mode</div><div><i style="background:#d8d2f0"></i>Insights</div></div>
<div class="body"><div class="rail"><i class="on"></i><i></i><i></i><i></i></div>
<div class="canvas">
 <div class="v kpi"><h4>Attendance</h4><div class="n">96.2%</div><div class="t">▲ 0.8 pts vs last week</div></div>
 <div class="v kpi"><h4>Absenteeism</h4><div class="n">3.8%</div><div class="t">▼ 0.8 pts (better)</div></div>
 <div class="v kpi"><h4>Service level</h4><div class="n">82.4%</div><div class="t r">▼ 1.1 pts</div></div>
 <div class="v kpi"><h4>Schedule adherence</h4><div class="n">91.0%</div><div class="t">▲ 0.4 pts</div></div>
 <div class="v slc" style="grid-column:span 3;grid-row:2"><h4>Site</h4><div class="sl">All <span>▾</span></div><h4 style="margin-top:4px">Month</h4><div class="sl">December 2026 <span>▾</span></div><h4 style="margin-top:4px">Shift</h4><div class="sl">Day, Mid, Night <span>▾</span></div></div>
 <div class="v wide" style="grid-row:2"><h4>Attendance rate by day</h4>${lineChart({ w: 560, h: 118, series: [attend], min: 90, colors: ['#01b8aa'], grid: '#edebe9', labels: [], font: '10px Segoe UI', fill: true })}</div>
 <div class="v mid" style="grid-row:2;grid-column:span 4"><h4>Absence reasons</h4><div style="display:flex;align-items:center;gap:12px">${donut({ size: 118, parts: [42, 26, 18, 14], colors: ['#01b8aa', '#374649', '#fd625e', '#f2c811'], label: '3.8%', sub: '' }).replace('width="118" height="118"', 'width="118" height="118"')}<div style="font-size:11px;line-height:1.7"><span style="color:#01b8aa">■</span> Sick leave<br><span style="color:#374649">■</span> Planned leave<br><span style="color:#fd625e">■</span> No call<br><span style="color:#f2c811">■</span> Other</div></div></div>
 <div class="v" style="grid-column:span 5"><h4>Service level vs target by site</h4>${colChart({ w: 600, h: 400, vals: [82, 79, 86, 74, 81, 88], second: Object.assign([80, 80, 80, 80, 80, 80], { color: '#374649' }), labels: ['Manila', 'Cebu', 'Davao', 'Clark', 'Iloilo', 'Bacolod'], color: '#01b8aa', grid: '#edebe9', font: '11px Segoe UI', axis: '#605e5c' })}</div>
 <div class="v mtx" style="grid-column:span 7"><h4>Drill down: site &gt; team (click to expand)</h4><table><tr><th>Site / team</th><th class="n">Headcount</th><th class="n">Attendance</th><th class="n">Absent</th><th class="n">Service level</th></tr>
 ${[['▾ Manila', 412, 96.8, 3.2, 82.0, 1], ['    Team 1', 96, 97.4, 2.6, 84.1], ['    Team 2', 104, 96.1, 3.9, 80.7], ['    Team 3', 88, 97.0, 3.0, 82.9], ['▸ Cebu', 288, 95.2, 4.8, 79.1, 1], ['▸ Davao', 244, 97.6, 2.4, 86.2, 1], ['▸ Clark', 196, 93.9, 6.1, 74.4, 1], ['▸ Iloilo', 168, 96.0, 4.0, 81.3, 1], ['▸ Bacolod', 152, 96.4, 3.6, 83.0, 1], ['▸ Baguio', 131, 95.8, 4.2, 80.2, 1], ['Total', 1991, 96.2, 3.8, 82.4, 1]].map(r => `<tr><td style="${r[5] ? 'font-weight:600' : 'padding-left:22px'}">${r[0].trim() ? r[0] : ''}</td><td class="n">${r[1]}</td><td class="n"><span class="cell" style="background:rgba(1,184,170,${(r[2] - 92) / 12})">${r[2]}%</span></td><td class="n">${r[3]}%</td><td class="n"><span class="cell" style="background:rgba(${r[4] < 80 ? '253,98,94' : '1,184,170'},${Math.abs(r[4] - 80) / 14 + 0.1})">${r[4]}%</span></td></tr>`).join('')}</table></div>
</div></div>
<div class="tabs"><span class="on">Overview</span><span>Teams</span><span>Trends</span><span>Data quality</span></div>`

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: W, height: H } })
for (const [id, html] of Object.entries({ 'macro-report-automation': excel, 'looker-dashboard-demo': looker, 'power-bi-demo': pbi })) {
  await p.setContent(`<!doctype html><meta charset=utf8>${html}`)
  await p.screenshot({ path: `public/images/work/${id}-ui.png` })
  console.log('wrote', id)
}
await b.close()
