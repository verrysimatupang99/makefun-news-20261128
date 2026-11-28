import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { STORIES, REGION_ORDER, REGION_COLORS, STATS, TIMELINE, EXCLUDED, KICKER } from './data.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outFile = path.join(root, 'entry.png');

const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const counts = Object.fromEntries(REGION_ORDER.map(r => [r, STORIES.filter(s => s.region === r).length]));
const fieldCount = new Set(STORIES.map(s => s.field)).size;
const verifyColor = {
  CONFIRMED: '#14794f',
  OFFICIAL: '#1767ad',
  REPORTED: '#9a6518',
  CLAIM: '#a62d55'
};

const SMALL_COPY = {
  4: {
    headline: 'Strike kills 2 MSF staff in Gaza',
    summary: 'A marked clinic was hit; guards Ahmad Abou Hassira and Moaz Alitsbach died, taking MSF’s war toll to 17. Israel says the men were Hamas operatives.',
    why: 'Known medical sites are still being hit, shrinking Gaza’s surviving care system.'
  },
  5: {
    headline: 'Russia and Ukraine hit energy grids; 10 die',
    summary: 'Ukraine hit Novoshakhtinsk plus Samara and Bashkortostan oil sites. Russian attacks killed 10; Moscow claimed 1,246 drones downed.',
    why: 'Drone war now reaches deep into both states as winter power systems become targets.'
  },
  6: {
    summary: 'Eisenkot would serve first in a rotation; Netanyahu becomes alternate PM. His signed blocs hold 36 of the 61 seats needed.',
    why: 'A rotating premiership could break — or weaponize — Israel’s deadlock before the deadline.'
  },
  7: {
    headline: 'Cyber-attack hits UK benefits systems',
    summary: 'The portal was offline over 24h. DWP handles 2.5m payments a day and says no data loss is proven, but manual backlogs may hit tens of thousands.',
    why: 'Welfare access now depends on infrastructure treated as a national-security target.'
  },
  8: {
    summary: 'The M5.0 struck 5km from Manhattan Beach at 12.8km depth; a M4.5 followed. Crews from 106 stations found no initial injuries.',
    why: 'A moderate urban quake was a live rehearsal for the larger one Los Angeles expects.'
  },
  9: {
    summary: 'A Coalition majority ends 12 Labor years. Jess Wilson, 36, becomes premier; Ben Carroll loses a seat Labor held for 50 years.',
    why: 'Victoria shows incumbents squeezed from the centre, the Greens and the populist right.'
  },
  10: {
    headline: 'Albania protest turns violent; 35 hurt',
    summary: 'Water cannon, tear gas and a rubber-bullet volley met stones and petrol bombs. Thirty-five were hurt and a ministry interior burned.',
    why: 'A local-development protest has become a direct challenge to Rama’s EU-facing state.'
  },
  11: {
    headline: 'Storms flood east Australia after wet spring',
    summary: 'Warnings ran from Queensland to Tasmania; Amphitheatre had 85.4mm, SES took 340+ calls, and Flinders fire had burned 15,000ha.',
    why: 'Fire and flood hit the same emergency system within hours, exposing compound climate risk.'
  },
  12: {
    headline: 'Tribunal lets Falklands oil proceed',
    summary: 'ITLOS voted 18-3 against Argentina. Sea Lion lies 220km north; drilling cannot start before 21 March 2027.',
    why: 'The oil project advances while sovereignty moves into slower arbitration.'
  },
  13: {
    summary: 'OpenAI says Apple used a rehired employee to obtain dozens of confidential documents; Apple calls the countersuit a distraction.',
    why: 'The case will test ownership of AI-device know-how as the hardware race accelerates.'
  }
};

function scene(id) {
  const red = '#c73532', orange = '#f0a22e', cream = '#f4ead2', ink = '#17233a';
  const burst = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><circle r="20" fill="${orange}"/><path d="M0-34l7 18 19-12-10 18 23 3-20 9 12 19-18-7-3 23-10-19-17 14 3-22-23-3 18-11-14-17 20 5z" fill="${red}"/></g>`;
  const plane = `<path d="M19 24l41 12-41 10 8-10z" fill="#2d3c55"/><path d="M49 32l24-8-10 13 10 13z" fill="#2d3c55"/>`;
  const skyline = `<g fill="#263149"><rect x="12" y="50" width="18" height="38"/><rect x="35" y="39" width="21" height="49"/><rect x="62" y="57" width="15" height="31"/><rect x="83" y="45" width="24" height="43"/></g><g fill="#ffd66e"><rect x="17" y="57" width="4" height="4"/><rect x="41" y="47" width="4" height="4"/><rect x="49" y="57" width="4" height="4"/><rect x="89" y="54" width="4" height="4"/></g>`;
  const wrap = (bg, inner) => `<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="100" fill="${bg}"/>${inner}</svg>`;
  switch (id) {
    case 1: return wrap('#29324c', `<path d="M17 36l42 10-42 9 8-9z" fill="#20293d"/><path d="M48 42l25-8-10 12 10 12z" fill="#20293d"/><path d="M0 69h200v31H0z" fill="#6d4d37"/><path d="M77 69V49c12-16 35-16 47 0v20" fill="none" stroke="#f7dfb9" stroke-width="4"/><path d="M84 69V53c9-10 24-10 33 0v16" fill="none" stroke="#fff2d2" stroke-width="3"/><circle cx="89" cy="50" r="2.5" fill="#f2c14d"/><circle cx="113" cy="50" r="2.5" fill="#f2c14d"/><g fill="#1d2638"><circle cx="95" cy="60" r="4"/><rect x="91" y="64" width="8" height="10" rx="2"/><circle cx="109" cy="60" r="4"/><rect x="105" y="64" width="8" height="10" rx="2"/></g><path d="M139 69c8-12 18-16 29-12" stroke="#d9c2a1" stroke-width="5" fill="none" opacity=".8"/>${burst(158,51,.42)}`);
    case 2: return wrap('#c9d9dd', `<path d="M32 39l52-24 53 24" fill="#a64034"/><rect x="39" y="38" width="91" height="36" fill="#e8c884" stroke="#72452f" stroke-width="3"/><rect x="51" y="48" width="15" height="14" fill="#497ea8"/><rect x="76" y="48" width="15" height="14" fill="#497ea8"/><rect x="101" y="48" width="15" height="14" fill="#497ea8"/><path d="M118 36l13 10-5 28h-15z" fill="#d6c0a0" opacity=".9"/><path d="M119 39l-8 12 10-3-9 13" stroke="#5b4033" stroke-width="3" fill="none"/><rect x="147" y="57" width="20" height="17" rx="4" fill="#2e83c6"/><path d="M147 64h20" stroke="#f7f0df" stroke-width="3"/><path d="M138 69c9-11 20-14 33-8" stroke="#87939b" stroke-width="6" fill="none" opacity=".75"/>${burst(153,50,.38)}`);
    case 3: return wrap('#dfe9ef', `<path d="M154 29l27 8-27 8 6-8z" fill="#758191"/><path d="M37 39h60l-8 12H45z" fill="#244b7a"/><rect x="39" y="49" width="58" height="27" rx="4" fill="#f5f1e5" stroke="#1f3c60" stroke-width="3"/><path d="M51 58h34M51 66h24" stroke="#8793a1" stroke-width="4"/><path d="M141 29c12 10 15 28 6 43-8 13-23 18-34 11 14-10 17-29 7-43 6-7 13-10 21-11z" fill="#2d7d66"/><path d="M113 45l11 11 23-29" fill="none" stroke="#c52238" stroke-width="7"/><circle cx="35" cy="34" r="10" fill="#244b7a"/><path d="M30 34l4 4 8-9" stroke="#fff" stroke-width="3.5" fill="none"/>`);
    case 4: return wrap('#e8edf0', `<rect x="28" y="33" width="92" height="51" fill="#f8f5eb" stroke="#5c6c78" stroke-width="3"/><path d="M20 36l54-27 55 27" fill="#66899e"/><rect x="66" y="45" width="17" height="39" fill="#d84545"/><rect x="55" y="56" width="39" height="17" fill="#d84545"/><circle cx="145" cy="28" r="15" fill="#263b55"/><path d="M145 13v30M130 28h30" stroke="#fff" stroke-width="4"/><path d="M128 68c15-5 25-2 35 8" stroke="#c73532" stroke-width="5" fill="none"/><path d="M134 78h47" stroke="#263b55" stroke-width="5"/>`);
    case 5: return wrap('#202b42', `<path d="M22 86l27-55 26 55M32 66h34M27 76h44" stroke="#aab5c3" stroke-width="4" fill="none"/><path d="M145 83l23-49 23 49M153 68h31M149 77h39" stroke="#aab5c3" stroke-width="4" fill="none"/><path d="M50 33C83 8 118 9 153 31" stroke="#f2c14d" stroke-width="3" fill="none" stroke-dasharray="6 5"/><path d="M87 29l25 8-25 8 5-8z" fill="#e4e7ea"/><path d="M132 41l22 7-22 7 5-7z" fill="#e4e7ea"/>${burst(112,39,.48)}<circle cx="61" cy="75" r="5" fill="#f2c14d"/><circle cx="174" cy="72" r="5" fill="#f2c14d"/>`);
    case 6: return wrap('#e9e4d9', `<rect x="28" y="28" width="54" height="49" rx="5" fill="#244b7a"/><rect x="118" y="28" width="54" height="49" rx="5" fill="#a93645"/><path d="M48 46h15M43 58h25" stroke="#fff" stroke-width="5"/><path d="M138 46h15M133 58h25" stroke="#fff" stroke-width="5"/><path d="M84 39h32m-9-9 10 9-10 9" stroke="#17233a" stroke-width="5" fill="none"/><path d="M116 70H84m9 9-10-9 10-9" stroke="#17233a" stroke-width="5" fill="none"/><circle cx="100" cy="54" r="10" fill="#f3c34d" stroke="#17233a" stroke-width="3"/>`);
    case 7: return wrap('#1f2c42', `<rect x="28" y="24" width="86" height="57" rx="5" fill="#e8edf3"/><path d="M39 36h64M39 47h64M39 58h42" stroke="#617086" stroke-width="4"/><rect x="126" y="34" width="49" height="42" rx="7" fill="#d6a739"/><path d="M138 34v-8c0-18 25-18 25 0v8" fill="none" stroke="#d6a739" stroke-width="8"/><circle cx="150" cy="52" r="6" fill="#1f2c42"/><path d="M150 56v11" stroke="#1f2c42" stroke-width="5"/><path d="M18 83h164" stroke="#e34d55" stroke-width="4" stroke-dasharray="8 6"/><text x="28" y="18" font-family="monospace" font-size="12" fill="#73d69a">0101 1100</text>`);
    case 8: return wrap('#d9e7ec', `${skyline}<path d="M0 83c28-8 40 6 66-2s39 5 65-3 42 7 69 0v22H0z" fill="#9e815e"/><path d="M95 82l15 18 8-13 9 12" stroke="#29201c" stroke-width="4" fill="none"/><path d="M120 30c13 7 13 17 0 24s-13 17 0 24" stroke="#bf2f37" stroke-width="5" fill="none"/><path d="M132 28c8 5 8 12 0 17s-8 12 0 17" stroke="#e9b33b" stroke-width="4" fill="none"/><circle cx="132" cy="46" r="4" fill="#e9b33b"/>`);
    case 9: return wrap('#e6ecdf', `<path d="M118 14c19 11 29 35 17 56-9 15-31 19-47 9 16-11 20-30 13-49 5-8 10-13 17-16z" fill="#4f8d55"/><rect x="31" y="47" width="76" height="34" rx="4" fill="#fbf7ea" stroke="#27466b" stroke-width="3"/><path d="M47 40h43v14H47z" fill="#27466b"/><path d="M48 62h43M48 71h31" stroke="#8b96a1" stroke-width="4"/><path d="M111 44l10 11 21-28" fill="none" stroke="#c02538" stroke-width="7"/><circle cx="149" cy="70" r="16" fill="#f2c14d"/><text x="149" y="75" text-anchor="middle" font-family="serif" font-size="18" font-weight="bold" fill="#17233a">36</text>`);
    case 10: return wrap('#ddd8ce', `<rect x="20" y="23" width="68" height="54" fill="#8f3c36"/><rect x="31" y="34" width="46" height="31" fill="#e9e2d2"/><path d="M38 49h32" stroke="#313a4d" stroke-width="5"/><path d="M101 73c27-23 48-30 79-31" stroke="#5f9fc7" stroke-width="5" fill="none"/><path d="M101 79c29-15 51-18 80-15" stroke="#5f9fc7" stroke-width="3" fill="none"/><g fill="#273147"><circle cx="113" cy="61" r="7"/><rect x="107" y="68" width="12" height="22"/><circle cx="139" cy="57" r="7"/><rect x="133" y="64" width="12" height="25"/><circle cx="164" cy="61" r="7"/><rect x="158" y="68" width="12" height="22"/></g><g fill="#b8bdc2"><circle cx="103" cy="39" r="9"/><circle cx="114" cy="34" r="7"/><circle cx="94" cy="31" r="6"/></g>`);
    case 11: return wrap('#cfdde5', `<path d="M25 35c8-19 34-22 45-7 16-8 36 2 38 20H22z" fill="#5f7184"/><path d="M42 51l-9 21M64 51l-9 21M86 51l-9 21" stroke="#2e81ad" stroke-width="5"/><path d="M0 83c24-11 42 9 67-2s44 6 66-2 41 7 67 1v20H0z" fill="#397fa3"/><path d="M135 78c9-17 23-21 31-37 1 18 18 24 13 40-4 14-20 18-31 13-8-4-12-8-13-16z" fill="#c73532"/><path d="M155 85c-6-11 1-20 8-27 0 10 9 13 6 23-2 8-9 9-14 4z" fill="#f1aa2e"/>`);
    case 12: return wrap('#b8d5df', `<path d="M0 70c30-8 61 8 91-1s68 6 109-2v33H0z" fill="#2f7c9b"/><path d="M82 20h22v58H82z" fill="#e5e1d4"/><path d="M67 37h56M73 52h44M61 78h69" stroke="#354153" stroke-width="5"/><path d="M93 20v58" stroke="#354153" stroke-width="4"/><path d="M118 45h37l-12 10h-25z" fill="#354153"/><path d="M137 78l14-20 14 20z" fill="#d6a739"/><path d="M15 80c12-13 25-13 37 0" stroke="#e8f2f5" stroke-width="4" fill="none"/><g stroke="#8f2d35" stroke-width="3" fill="none"><path d="M31 19v38M16 27h30M31 57h-14m28 0H17"/><path d="M18 27l-8 16h16zM44 27l-8 16h16z" fill="#e8eef1"/></g>`);
    case 13: return wrap('#e8e5ee', `<circle cx="63" cy="49" r="31" fill="#f7f4ed" stroke="#263248" stroke-width="4"/><path d="M63 25c-8 12-8 36 0 48M39 49h48M45 34c11 8 25 8 36 0M45 64c11-8 25-8 36 0" stroke="#6e7d93" stroke-width="3" fill="none"/><path d="M120 24c17-9 38 2 39 22 1 23-15 39-28 39s-27-17-26-39c1-12 7-19 15-22z" fill="#263248"/><path d="M136 19c0-9 8-13 15-12-1 8-6 13-15 12z" fill="#5c8e55"/><path d="M134 49c9-8 16 10 25 2" stroke="#f7f4ed" stroke-width="4" fill="none"/><path d="M91 72h29m-7-8 9 8-9 8" stroke="#b9233d" stroke-width="5" fill="none"/><path d="M115 31H89m7 8-9-8 9-8" stroke="#b9233d" stroke-width="5" fill="none"/>`);
    default: return wrap('#dfe5e8', skyline);
  }
}

function badge(s) {
  return `<span class="verify" style="background:${verifyColor[s.verification]}">${s.verification}</span>`;
}

function card(s, large = false) {
  const color = REGION_COLORS[s.region];
  const d = large ? s : { ...s, ...(SMALL_COPY[s.id] || {}) };
  return `<article class="card ${large ? 'large-card' : 'small-card'}" style="border-color:${color}">
    <div class="scene">${scene(s.id)}<span class="num" style="background:${color}">${s.id}</span>${badge(s)}</div>
    <div class="card-body">
      <div class="kicker" style="color:${color}">${esc(s.city)} · ${esc(s.field)}</div>
      <h3>${esc(d.headline)}</h3>
      <p class="summary">${esc(d.summary)}</p>
      <p class="why"><b>WHY IT MATTERS</b> ${esc(d.why || '')}</p>
      <div class="source">${esc(s.source)} · ${esc(s.utc)} UTC</div>
    </div>
  </article>`;
}

const continentShapes = {
  northAmerica: [[-168,64],[-150,70],[-128,71],[-105,69],[-88,72],[-72,67],[-60,55],[-55,47],[-66,42],[-75,34],[-82,25],[-94,18],[-104,20],[-112,29],[-124,40],[-136,51],[-151,59],[-168,60]],
  centralAmerica: [[-104,20],[-94,18],[-84,14],[-79,9],[-83,8],[-92,15],[-100,22]],
  southAmerica: [[-79,9],[-70,12],[-60,8],[-50,0],[-42,-5],[-35,-10],[-38,-20],[-48,-30],[-58,-40],[-67,-53],[-73,-54],[-75,-43],[-71,-29],[-70,-17],[-77,-5],[-83,3]],
  greenland: [[-58,61],[-43,60],[-25,69],[-34,77],[-52,76],[-67,69]],
  europe: [[-10,36],[0,38],[9,41],[19,40],[30,43],[39,46],[48,49],[52,56],[43,61],[31,68],[18,70],[7,61],[-3,51],[-9,44]],
  africa: [[-17,15],[-11,27],[0,35],[10,33],[21,30],[32,28],[35,20],[43,11],[48,2],[42,-6],[38,-16],[34,-26],[28,-34],[19,-35],[14,-25],[10,-14],[4,-4],[-2,5],[-9,8]],
  madagascar: [[44,-12],[49,-15],[47,-25],[43,-24],[43,-17]],
  asia: [[35,30],[45,25],[57,25],[69,20],[79,8],[88,22],[98,16],[106,8],[113,19],[124,30],[138,35],[148,43],[158,54],[171,64],[151,70],[129,72],[105,70],[83,70],[66,61],[55,55],[45,50],[36,44]],
  seAsia: [[98,8],[104,2],[110,-2],[118,-5],[128,-4],[137,-5],[143,-8],[132,-8],[120,-8],[108,-6]],
  australia: [[113,-22],[122,-13],[135,-12],[145,-15],[153,-27],[148,-38],[138,-35],[128,-32],[119,-34],[113,-28]],
  nz1: [[167,-45],[172,-41],[174,-38],[170,-39]],
  nz2: [[172,-36],[176,-38],[174,-41],[171,-39]],
  japan: [[130,31],[136,34],[141,40],[145,44],[142,45],[136,39],[131,35]],
  uk: [[-5,50],[-2,53],[-4,58],[-8,55],[-7,51]]
};

function project(lon, lat, w, h) {
  return [((lon + 170) / 360) * w, ((75 - lat) / 140) * h];
}
function poly(points, w, h) {
  return points.map(([lo, la]) => project(lo, la, w, h).map(n => n.toFixed(1)).join(',')).join(' ');
}
function mapSvg() {
  const w = 292, h = 165;
  const land = Object.values(continentShapes).map(points => `<polygon points="${poly(points,w,h)}" fill="#d2c5a9" stroke="#8b806b" stroke-width="1.1"/>`).join('');
  const grat = [-120,-60,0,60,120].map(lo => `<line x1="${project(lo,-65,w,h)[0]}" y1="0" x2="${project(lo,-65,w,h)[0]}" y2="${h}" stroke="#c1d5dc" stroke-width=".5"/>`).join('') +
    [60,30,0,-30].map(la => `<line x1="0" y1="${project(-170,la,w,h)[1]}" x2="${w}" y2="${project(-170,la,w,h)[1]}" stroke="#c1d5dc" stroke-width=".5"/>`).join('');
  const offsets = {
    1:[4,3],2:[-8,-5],3:[6,4],4:[-11,8],5:[3,-12],6:[10,12],7:[-12,-11],8:[-3,3],9:[8,6],10:[13,-1],11:[-10,13],12:[1,2],13:[-8,-8]
  };
  const pins = STORIES.slice(0,13).map(s => {
    let [x,y] = project(s.lon,s.lat,w,h);
    const [dx,dy] = offsets[s.id] || [0,0];
    x += dx; y += dy;
    return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.1" fill="${REGION_COLORS[s.region]}" stroke="#fff" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="${(y+2.5).toFixed(1)}" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="DejaVu Sans">${s.id}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="mapsvg"><rect width="${w}" height="${h}" fill="#dcebf0"/>${grat}${land}${pins}</svg>`;
}

function regionChips() {
  return REGION_ORDER.map(r => `<div class="chip" style="background:${REGION_COLORS[r]}">${r.toUpperCase()} <b>${counts[r]}</b></div>`).join('');
}
function statsHtml() {
  return STATS.map(x => `<div class="stat"><div class="statnum">${esc(x.value)}</div><div class="statcap">${esc(x.caption)}</div></div>`).join('');
}
function timelineHtml() {
  return TIMELINE.map(x => `<div class="tlevent"><b>${esc(x.time)}</b> ${esc(x.label)}</div>`).join('<i></i>');
}
function compactLine(s) {
  return `<div class="line"><span class="linenum" style="background:${REGION_COLORS[s.region]}">${s.id}</span><span class="linetext"><b>${esc(s.city)}</b> — ${esc(s.headline)}</span><span class="linesrc">${esc(s.source.split('·')[0].trim())}</span></div>`;
}
function compactColumns() {
  const rows = STORIES.slice(13);
  const left = rows.slice(0,13).map(compactLine).join('');
  const right = rows.slice(13).map(compactLine).join('');
  return `<div class="listcol">${left}</div><div class="listcol">${right}</div>`;
}
function legend() {
  return REGION_ORDER.map(r => `<span><i style="background:${REGION_COLORS[r]}"></i>${r} (${counts[r]})</span>`).join('');
}

function html() {
  const top3 = STORIES.slice(0,3).map(s => card(s,true)).join('');
  const small1 = STORIES.slice(3,8).map(s => card(s,false)).join('');
  const small2 = STORIES.slice(8,13).map(s => card(s,false)).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box} html,body{margin:0;width:1024px;height:1024px;overflow:hidden;background:#101a2b}
  body{font-family:"Noto Sans","DejaVu Sans",Arial,sans-serif;color:#172033}
  .page{width:1024px;height:1024px;padding:7px;background:#f6f0e3;overflow:hidden}
  .mast{height:92px;border-top:4px solid #182947;border-bottom:2px solid #182947;position:relative;background:linear-gradient(#fbf7ed,#f6f0e3)}
  .micro{height:15px;display:flex;justify-content:space-between;align-items:center;font-size:8.5px;font-weight:900;letter-spacing:.8px;color:#17233a}
  .micro b{color:#b5122f}.date{font-family:"URW Bookman","Noto Serif CJK SC","DejaVu Serif",serif;font-weight:900;font-size:46px;line-height:51px;text-align:center;color:#182947;letter-spacing:-1.6px;margin-top:-1px}
  .kickerline{font-family:"P052","Noto Serif CJK SC",serif;font-style:italic;text-align:center;color:#b5122f;font-size:15px;line-height:19px;margin-top:-4px}
  .stats{height:43px;margin-top:4px;display:grid;grid-template-columns:repeat(6,1fr);border-top:1.5px solid #182947;border-bottom:1.5px solid #182947;background:#fbf7ed}
  .stat{padding:2px 7px 1px;border-right:1px solid #d4c9b6;min-width:0}.stat:last-child{border-right:0}.statnum{font-family:"URW Bookman","Noto Serif CJK SC",serif;font-size:22px;line-height:22px;font-weight:900;color:#bd182f;letter-spacing:-.8px;white-space:nowrap}.statcap{font-size:7.1px;line-height:8.2px;font-weight:700;color:#2c3445;margin-top:2px}
  .timeline{height:23px;margin-top:4px;background:#172946;color:#f8f0dc;display:flex;align-items:center;overflow:hidden;border:1px solid #172946}
  .timeline:before{content:'SATURDAY UTC';background:#bd182f;color:white;font-size:8px;font-weight:900;padding:5px 7px;margin-right:5px;letter-spacing:.4px}.tlevent{font-size:7.2px;white-space:nowrap;padding:0 4px}.tlevent b{color:#f4c244;font-size:7.9px}.timeline i{width:1px;height:13px;background:#65738c;flex:0 0 auto}
  .chips{height:21px;margin-top:4px;display:grid;grid-template-columns:repeat(9,1fr);gap:3px}.chip{color:white;font-size:7.4px;font-weight:900;text-align:center;line-height:21px;letter-spacing:.2px;white-space:nowrap;overflow:hidden}.chip b{font-size:9px}
  .lead{height:230px;margin-top:5px;display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.rowcards{height:130px;margin-top:4px;display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
  .card{background:#fffdf7;border:1.5px solid;overflow:hidden;position:relative;box-shadow:1px 1px 0 rgba(23,32,51,.18)}.scene{position:relative;overflow:hidden;border-bottom:1px solid #283347}.scene svg{width:100%;height:100%;display:block}.large-card .scene{height:82px}.small-card .scene{height:34px}.num{position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;color:#fff;text-align:center;line-height:22px;font-weight:900;font-size:11px;border:2px solid #fff;z-index:2}.small-card .num{width:17px;height:17px;line-height:17px;font-size:8.5px;border-width:1.5px}.verify{position:absolute;right:4px;top:4px;color:#fff;font-size:6.4px;line-height:8px;font-weight:900;padding:2px 4px;border-radius:2px;letter-spacing:.3px;z-index:2}.small-card .verify{font-size:5.4px;padding:1.5px 3px}
  .card-body{padding:4px 6px;display:flex;flex-direction:column;overflow:hidden}.large-card .card-body{height:145px}.small-card .card-body{height:93px;padding:2px 5px}.kicker{font-size:7.2px;font-weight:900;text-transform:uppercase;letter-spacing:.35px;white-space:nowrap;overflow:hidden;flex:0 0 auto}.large-card h3{font-family:"URW Bookman","Noto Serif CJK SC","DejaVu Serif",serif;font-size:18px;line-height:19px;margin:2px 0 3px;color:#101b2e;letter-spacing:-.35px;height:39px;overflow:hidden;flex:0 0 auto}.small-card h3{font-family:"URW Bookman","Noto Serif CJK SC","DejaVu Serif",serif;font-size:10px;line-height:10.4px;margin:1px 0;height:21px;overflow:hidden;color:#101b2e;flex:0 0 auto}.summary{margin:0;color:#333b48;flex:0 0 auto}.large-card .summary{font-size:9.4px;line-height:10.9px;height:44px;overflow:hidden}.small-card .summary{font-size:7px;line-height:7.9px;height:31px;overflow:hidden}.why{margin:2px 0 0;color:#b5122f;flex:0 0 auto}.why b{font-weight:900}.large-card .why{font-size:7.6px;line-height:8.7px;height:27px;overflow:hidden}.small-card .why{font-size:6.1px;line-height:6.9px;height:14px;overflow:hidden}.source{margin-top:auto;border-top:1px solid #ddd4c3;padding-top:2px;font-size:6.5px;line-height:8px;color:#69707c;white-space:nowrap;overflow:hidden;flex:0 0 auto}.small-card .source{font-size:5.8px;line-height:7px}
  .bottom{height:250px;margin-top:4px;display:grid;grid-template-columns:309px 1fr;gap:6px}.panel{background:#fbf7ed;border:1.5px solid #17233a;overflow:hidden}.paneltitle{height:18px;background:#17233a;color:#fff;font-size:8.5px;font-weight:900;line-height:18px;padding:0 7px;letter-spacing:.45px}.paneltitle span{float:right;color:#d9caa6;font-size:7px}.mapbox{padding:4px 5px 2px}.mapsvg{width:100%;height:165px;display:block;border:1px solid #91a7ad}.mapnote{font-size:6.4px;line-height:8px;color:#56606c;margin:2px 0}.regionlegend{display:grid;grid-template-columns:repeat(3,1fr);gap:2px 4px;padding:1px 5px}.regionlegend span{font-size:6.15px;line-height:8px;font-weight:700;white-space:nowrap}.regionlegend i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:3px;vertical-align:-1px}
  .listhead{height:18px;background:#17233a;color:#fff;display:flex;align-items:center;padding:0 7px;font-size:8.4px;font-weight:900;letter-spacing:.4px}.listhead span{margin-left:auto;color:#d9caa6;font-size:6.8px}.listwrap{height:229px;padding:4px 6px;display:grid;grid-template-columns:1fr 1fr;gap:6px}.listcol{display:grid;grid-template-rows:repeat(13,1fr);min-height:0}.line{display:flex;align-items:center;min-width:0;border-bottom:.6px solid #ded4c2;overflow:hidden}.linenum{width:15px;height:15px;border-radius:50%;flex:0 0 auto;color:white;text-align:center;line-height:15px;font-size:7px;font-weight:900;margin-right:4px}.linetext{font-size:7.55px;line-height:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#263142}.linetext b{color:#111c2e}.linesrc{margin-left:auto;padding-left:5px;font-size:6.1px;color:#68717e;text-align:right;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .datecheck{height:27px;margin-top:4px;border:1.5px solid #b5122f;background:#fff9ef;display:flex;align-items:center;overflow:hidden}.dclabel{flex:0 0 auto;background:#b5122f;color:#fff;font-size:8px;font-weight:900;line-height:24px;padding:0 7px;margin-right:7px}.datecheck .dctext{font-size:7.3px;line-height:9px;color:#333b48;min-width:0}.datecheck b{color:#b5122f}
  .footer{height:16px;margin-top:3px;font-size:6.5px;line-height:8px;color:#303948;display:flex;justify-content:space-between;gap:8px;align-items:center;overflow:hidden}.footer b{color:#b5122f}.footright{font-weight:700;color:#59616e;text-align:right;line-height:7.4px;max-width:455px}
  </style></head><body><div class="page">
    <header class="mast"><div class="micro"><span><b>THE WORLD IN ONE DAY</b></span><span>${STORIES.length} DATED STORIES · ${REGION_ORDER.length} REGIONS · ${fieldCount} FIELDS · ALL FROM SATURDAY 28 NOVEMBER 2026</span></div><div class="date">Saturday 28 November 2026</div><div class="kickerline">${esc(KICKER)}</div></header>
    <section class="stats">${statsHtml()}</section>
    <section class="timeline">${timelineHtml()}</section>
    <section class="chips">${regionChips()}</section>
    <section class="lead">${top3}</section>
    <section class="rowcards">${small1}</section>
    <section class="rowcards">${small2}</section>
    <section class="bottom">
      <div class="panel"><div class="paneltitle">WHERE IT HAPPENED <span>pins carry story numbers 1-13</span></div><div class="mapbox">${mapSvg()}<div class="mapnote">Hand-drawn simplified continents; positions approximate, pins cross-reference the illustrated cards.</div></div><div class="regionlegend">${legend()}</div></div>
      <div class="panel"><div class="listhead">ALSO ON SATURDAY 28 NOVEMBER — STORIES 14-38 <span>bold city — headline · source right</span></div><div class="listwrap">${compactColumns()}</div></div>
    </section>
    <section class="datecheck"><div class="dclabel">DATE CHECK · EXCLUDED</div><div class="dctext"><b>Left out — happened or first broke on other days:</b> ${EXCLUDED.map(esc).join(' · ')}</div></section>
    <footer class="footer"><div><b>HOW SURE</b> CONFIRMED = 2+ outlets · OFFICIAL = on record · REPORTED = single wire/local · CLAIM = one side’s account</div><div class="footright">Compiled after the day ended in UTC · Pictures drawn in code, not photos<br>No speculation shown as fact</div></footer>
  </div></body></html>`;
}

function chromePath() {
  const candidates = [
    process.env.CHROME_BIN,
    '/home/boxd/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome',
    '/home/boxd/.cache/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-linux64/headless_shell',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome'
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error('chromium executable not found');
}

function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'makefun-render-'));
  const htmlPath = path.join(tmp, 'index.html');
  const shotPath = path.join(tmp, 'shot.png');
  fs.writeFileSync(htmlPath, html());
  const chrome = chromePath();
  execFileSync(chrome, [
    '--headless', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1024,1146',
    `--screenshot=${shotPath}`, `file://${htmlPath}`
  ], { stdio: ['ignore','ignore','pipe'] });
  execFileSync('convert', [shotPath, '-crop', '1024x1024+0+0', '+repage', '-strip', '-quality', '82', `jpeg:${outFile}`], { stdio: ['ignore','ignore','pipe'] });
  const st = fs.statSync(outFile);
  console.log(`wrote ${outFile} ${st.size} bytes`);
}

main();
