const svgApt = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#ffe6d6"/><circle cx="262" cy="46" r="22" fill="#ffb37a"/><path d="M0 150 q60-40 120-20 t120-10 t80 10 v80 h-320z" fill="#5ab0d8"/><path d="M0 168 q80-20 160 0 t160 0 v40 h-320z" fill="#2f86b8"/><rect x="70" y="58" width="110" height="92" fill="#fff"/><path d="M60 62 l65-34 l65 34z" fill="#e0604a"/><rect x="84" y="76" width="24" height="24" fill="#5ab0d8"/><rect x="142" y="76" width="24" height="24" fill="#5ab0d8"/><rect x="112" y="112" width="26" height="38" fill="#e0604a"/><rect x="200" y="96" width="96" height="44" rx="8" fill="#fff"/><rect x="210" y="106" width="60" height="7" rx="3" fill="#1d1d2b"/><rect x="210" y="120" width="40" height="10" rx="4" fill="#e0604a"/></svg>`;
const svgPos = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#1d3fd6"/><g transform="rotate(-6 110 100)"><rect x="44" y="26" width="130" height="160" rx="6" fill="#fff"/><rect x="56" y="40" width="106" height="66" rx="4" fill="#ffd6ef"/><path d="M56 96 l30-22 l24 14 l22-14 l30 22 v10 h-106z" fill="#ff7cc8"/><rect x="56" y="116" width="90" height="10" rx="3" fill="#111326"/><rect x="56" y="132" width="70" height="7" rx="3" fill="#9aa3cc"/><rect x="56" y="156" width="56" height="18" rx="6" fill="#1d3fd6"/></g><g transform="rotate(5 230 100)"><rect x="170" y="34" width="120" height="150" rx="6" fill="#ff7cc8"/><rect x="182" y="48" width="96" height="12" rx="3" fill="#10237a"/><rect x="182" y="66" width="70" height="8" rx="3" fill="#fff"/><g fill="#fff">${[0,1,2].map(i=>`<rect x="182" y="${90+i*26}" width="96" height="18" rx="4"/>`).join('')}</g></g></svg>`;

const projects = [
 {pic:svgApt, t:"Holiday apartment sites", d:"Booking websites for short-stay apartments: photo galleries, room pages, availability and a simple request-to-book flow that works on any phone.", tags:["Website","Rentals","Mobile first"]},
 {pic:svgPos, t:"Website offers for guesthouses", d:"Designs pitching ready-made booking sites to accommodation owners, showing what their own site could look like before any code is written.", tags:["Design","Accommodation"]}
];
document.getElementById('projects').innerHTML = projects.map(p=>`<article class="proj"><div class="pic">${p.pic}</div><div class="tx"><h3>${p.t}</h3><p>${p.d}</p><div class="tag">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></article>`).join('');

const steps = [
 ["Talk","We go through your business, your customers and what the site has to do. Free, no strings."],
 ["Design","I mock up the main pages so you can see and click the site before anything is built."],
 ["Build","I code it, connect bookings, forms and payments, and test it on real phones."],
 ["Launch","Your site goes live on your domain, and I stay around for changes and fixes."]
];
document.getElementById('steps').innerHTML = steps.map((s,i)=>`<div class="step"><span class="n">${i+1}</span><b>${s[0]}</b><p>${s[1]}</p></div>`).join('');

const svc = [
 ["Business websites","A clear site with your services, prices, photos and contact, built to load fast."],
 ["Online booking on your site","Customers pick a service, a day and a time on your website. Fewer calls, fewer no-shows."],
 ["Rental and accommodation sites","Rooms, galleries, availability and booking requests in one place."],
 ["Redesigns","Turn an old, slow site into one you're proud to send people to."],
 ["Care after launch","Updates, new pages and small fixes when you need them."]
];
document.getElementById('svc').innerHTML = svc.map(s=>`<li><span class="dot"></span><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join('');

// calendar grid on the monitor
const cal = document.getElementById('cal');
let g = '';
for (let r=0;r<5;r++) for (let c=0;c<5;c++) {
 const on = (r*5+c)===12;
 g += `<rect x="${380+c*25}" y="${142+r*23}" width="20" height="18" rx="4" ${on?'fill="#1d3fd6"':''}/>`;
}
cal.innerHTML = g;

// YangLabs title that turns to dust as you scroll
const cv = document.getElementById('dust'), cx = cv.getContext('2d');
const fc = document.getElementById('fall'), fx = fc.getContext('2d');
const COLS = ['#ffffff', '#ff7cc8', '#8fa6ff'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAD = 80, PADY = 60;
let W = 0, H = 0, dpr = 1, img = null, parts = [], last = -1;
function build() {
 const box = cv.parentElement.clientWidth;
 if (!box) return;
 dpr = Math.min(devicePixelRatio || 1, 2);
 const fs = Math.max(56, Math.min(box * 0.2, innerHeight * 0.2, 230));
 W = box + PAD * 2; H = Math.round(fs * 0.95) + PADY * 2;
 cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
 document.documentElement.style.setProperty('--th', (H - PADY * 2) + 'px');
 const o = document.createElement('canvas'); o.width = W * dpr; o.height = H * dpr;
 const g = o.getContext('2d'); g.scale(dpr, dpr);
 g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
 g.font = `800 ${fs}px Archivo, system-ui, sans-serif`;
 // fit to the box width
 const w = g.measureText('YangLabs').width;
 if (w > box) { g.font = `800 ${fs * box / w}px Archivo, system-ui, sans-serif`; }
 g.letterSpacing = '-0.02em';
 g.fillText('YangLabs', PAD, PADY + fs * 0.78);
 img = o;
 const d = g.getImageData(0, 0, o.width, o.height).data, st = 3, ow = o.width;
 parts = [];
 for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) {
  if (d[(Math.round(y * dpr) * ow + Math.round(x * dpr)) * 4 + 3] > 0 || d[((Math.round(y * dpr) + 2) * ow + Math.round(x * dpr) + 2) * 4 + 3] > 0) {
   const r = Math.random();
   if (Math.random() < 0.35) parts.push({x, y, f: 0.55 + Math.random() * 0.6, dx: (Math.random() - 0.5) * 120, d: ((x - PAD) / box) * 0.55 + r * 0.2, c: COLS[Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2], sz: 2 + Math.random() * 2, w: Math.random() * 6.28});
   else parts.push({x, y, f: 0, d: ((x - PAD) / box) * 0.55 + r * 0.2});
  }
 }
 fc.width = innerWidth * dpr; fc.height = innerHeight * dpr;
 last = -1; draw();
}
function draw() {
 const range = Math.max(H * 1.4, 320);
 const p = Math.min(Math.max(scrollY / range, 0), 1.2);
 if (p === last) return; last = p;
 cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
 if (p <= 0.001 || !parts.length || reduce) fx.clearRect(0, 0, fc.width, fc.height);
 if (p <= 0.001 || !parts.length) { cx.drawImage(img, 0, 0, W, H); return; }
 if (reduce) { cx.globalAlpha = Math.max(0, 1 - p * 1.5); cx.drawImage(img, 0, 0, W, H); cx.globalAlpha = 1; return; }
 cx.drawImage(img, 0, 0, W, H);
 cx.globalCompositeOperation = 'destination-out';
 for (const q of parts) if (p > q.d) cx.fillRect(q.x - 1.5, q.y - 1.5, 6, 6);
 cx.globalCompositeOperation = 'source-over';
 // falling dust on a see-through layer over the page: light, sparse, never blocks clicks
 fx.setTransform(dpr, 0, 0, dpr, 0, 0); fx.clearRect(0, 0, innerWidth, innerHeight);
 const r = cv.getBoundingClientRect(), vh = innerHeight;
 for (const q of parts) {
  if (!q.f) continue;
  const t = (p - q.d) / 0.5;
  if (t <= 0 || t >= 1) continue;
  const e = t * t;
  fx.globalAlpha = 0.75 * (1 - t);
  fx.fillStyle = q.c;
  fx.fillRect(r.left + q.x + q.dx * t + Math.sin(q.w + t * 5) * 10 * t, r.top + q.y + vh * q.f * e, q.sz, q.sz);
 }
 fx.globalAlpha = 1;
 cx.globalAlpha = 1;
}
let tick = false;
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; draw(); }); } }, {passive: true});
let lastW = 0;
const ro = new ResizeObserver(() => { const w = cv.parentElement.clientWidth + 'x' + innerHeight; if (w !== lastW) { lastW = w; build(); } });
addEventListener('resize', () => { const w = cv.parentElement.clientWidth + 'x' + innerHeight; if (w !== lastW) { lastW = w; build(); } });
(document.fonts ? document.fonts.load('800 100px Archivo') : Promise.resolve()).catch(() => {}).then(() => ro.observe(cv.parentElement));
