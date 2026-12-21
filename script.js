const svgPos = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="#12151c"/><rect x="20" y="20" width="280" height="180" rx="8" fill="#171a22" stroke="#262b36"/><circle cx="36" cy="34" r="3" fill="#3a404e"/><circle cx="47" cy="34" r="3" fill="#3a404e"/><circle cx="58" cy="34" r="3" fill="#3a404e"/><rect x="74" y="27" width="150" height="14" rx="4" fill="#0f1218"/><text x="82" y="37.5" font-family="ui-monospace,Consolas,monospace" font-size="9" fill="#9aa0b2">guesthouse-proposal</text><rect x="36" y="56" width="124" height="74" rx="4" fill="#232733"/><rect x="172" y="60" width="110" height="10" rx="3" fill="#2c3240"/><rect x="172" y="78" width="90" height="7" rx="3" fill="#262b36"/><rect x="172" y="91" width="100" height="7" rx="3" fill="#262b36"/><rect x="172" y="110" width="56" height="18" rx="4" fill="#3a404e"/><rect x="36" y="144" width="74" height="40" rx="4" fill="#20242e"/><rect x="122" y="144" width="74" height="40" rx="4" fill="#20242e"/><rect x="208" y="144" width="74" height="40" rx="4" fill="#20242e"/></svg>`;

const projects = [
 {pic:`<img src="/images/work/evan-desktop-720.webp" srcset="/images/work/evan-desktop-720.webp 720w, /images/work/evan-desktop.webp 1200w" sizes="(max-width: 820px) 92vw, 680px" alt="The evanbythesea.ro home page" width="1200" height="750" loading="lazy" decoding="async">`, t:"Evan by the Sea", d:"Website for two sea-view holiday apartments in Costinești: apartment pages, free dates synced with Airbnb and Booking.com, guest reviews and direct contact by WhatsApp, phone or email.", tags:["Website","Rentals","Costinești"], link:"https://evanbythesea.ro", host:"evanbythesea.ro", story:"/work/evanbythesea/"},
 {pic:svgPos, t:"Guesthouse website proposals", d:"Design mockups for guesthouse owners, so they can see what their own site would look like before any code is written.", tags:["Design","Accommodation"]}
];
const projEl = document.getElementById('projects');
if (projEl) projEl.innerHTML = projects.map(p=>`<article class="proj"><div class="pic">${p.pic}</div><div class="tx"><h3>${p.t}</h3><p>${p.d}</p><p class="tag">${p.tags.join(' · ')}</p>${p.story?`<a class="visit story" href="${p.story}"><span>Read the project story</span> <b>→</b></a>`:''}${p.link?`<a class="visit" href="${p.link}" target="_blank" rel="noopener"><span>See it live</span> <b>${p.host} ↗</b></a>`:''}</div></article>`).join('');

const steps = [
 ["Talk","We go through your business, your customers and what the site has to do. The first call is free."],
 ["Design","I mock up the main pages so you can see and click the site before anything is built."],
 ["Build","I code it, set up the contact and booking request forms, and test it on real phones."],
 ["Launch","Your site goes live on your domain, and I stay around for changes and fixes."]
];
const stepsEl = document.getElementById('steps');
if (stepsEl) stepsEl.innerHTML = steps.map((s,i)=>`<li><button class="step" type="button" data-i="${i}"><span class="n">${i+1}</span><b>${s[0]}</b><p>${s[1]}</p></button></li>`).join('');

// How I work: one screen per step, highlight follows the scroll
if (document.getElementById('howTrack')) {
const track = document.getElementById('howTrack');
const stepBtns = [...document.querySelectorAll('.step')], exs = [...document.querySelectorAll('.exi')];
let cur = -1;
function setStep(i) {
 if (i === cur) return; cur = i;
 stepBtns.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); });
 exs.forEach((e, k) => e.classList.toggle('on', k === i));
}
function howScroll() {
 const r = track.getBoundingClientRect(), span = r.height - (innerHeight - 64);
 const p = Math.min(Math.max(-r.top / Math.max(span, 1), 0), 0.9999);
 setStep(Math.floor(p * steps.length));
}
stepBtns.forEach(b => b.addEventListener('click', () => {
 const r = track.getBoundingClientRect(), span = r.height - (innerHeight - 64);
 const top = scrollY + r.top + ((+b.dataset.i + 0.5) / steps.length) * span;
 scrollTo({top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}));
addEventListener('scroll', howScroll, {passive: true});
addEventListener('resize', howScroll);
howScroll();
}

const svc = [
 ["Business websites","A clear site with your services, prices, photos and contact, built to load fast."],
 ["Booking request forms","Guests send their dates and details through your site, and the request arrives in your email."],
 ["Rental and accommodation sites","Room pages, photo galleries and booking requests in one place."],
 ["Calendar sync with Airbnb and Booking.com","Your availability calendar stays in sync with Airbnb and Booking.com, so guests see the real free days on your site."],
 ["Redesigns","I rebuild old or slow sites so they work on phones and load quickly."],
 ["Care after launch","Updates, new pages and small fixes when you need them."]
];
const svcEl = document.getElementById('svc');
if (svcEl) svcEl.innerHTML = svc.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// code typing itself onto the laptop screen
if (document.getElementById('code')) {
 const T = '#8fa6ff', A = '#c9ccd6', S = '#a8b0c2', X = '#eceef4', C = '#5d6475';
 const L = [
  [['<!-- your new website -->', C]],
  [['<header ', T], ['class', A], ['=', X], ['"hero"', S], ['>', T]],
  [['  <h1>', T], ['Your business', X], ['</h1>', T]],
  [['  <p>', T], ['Book your stay today', X], ['</p>', T]],
  [['  <a ', T], ['href', A], ['=', X], ['"#book"', S], ['>', T], ['Book now', X], ['</a>', T]],
  [['</header>', T]]
 ];
 const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '\u00a0');
 const lens = L.map(l => l.reduce((a, s) => a + s[0].length, 0));
 const total = lens.reduce((a, b) => a + b, 0);
 const code = document.getElementById('code'), toast = document.getElementById('toast'), art = document.getElementById('art');
 function render(n) {
  let h = '', left = n;
  for (let i = 0; i < L.length; i++) {
   const y = 134 + i * 15;
   h += `<text x="298" y="${y}" fill="#4a5060">${i + 1}</text>`;
   if (left <= 0 && i > 0) break;
   let t = '';
   for (const [txt, col] of L[i]) { if (left <= 0) break; const part = txt.slice(0, left); left -= part.length; t += `<tspan fill="${col}">${esc(part)}</tspan>`; }
   const done = left > 0 || i === L.length - 1;
   if (!done || i === L.length - 1) { h += `<text x="316" y="${y}">${t}<tspan class="cur" fill="#3d63ff">▍</tspan></text>`; break; }
   h += `<text x="316" y="${y}">${t}</text>`;
  }
  code.innerHTML = h;
 }
 if (reduceMotion) { render(total); }
 else {
  let n = 0, wait = 0, on = true;
  new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(art);
  setInterval(() => {
   if (!on || document.hidden) return;
   if (wait > 0) { wait--; if (!wait) { toast.classList.remove('on'); n = 0; } return; }
   n++;
   render(n);
   if (n >= total) { toast.classList.add('on'); wait = 70; }
  }, 30);
 }
}

// YangLabs title that turns to dust as you scroll (home page only)
if (document.getElementById('dust')) {
const cv = document.getElementById('dust'), cx = cv.getContext('2d');
const fc = document.getElementById('fall'), fx = fc.getContext('2d');
const COLS = ['#ffffff', '#c9ccd6', '#8a90a0'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAD = 80, PADY = 60;
let W = 0, H = 0, dpr = 1, img = null, parts = [], last = -1, partsFor = null;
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
 g.font = `700 ${fs}px Archivo, system-ui, sans-serif`;
 // fit to the box width
 const w = g.measureText('YangLabs').width;
 if (w > box) { g.font = `700 ${fs * box / w}px Archivo, system-ui, sans-serif`; }
 g.letterSpacing = '-0.02em';
 const tw = Math.min(w, box), tx = innerWidth <= 720 ? PAD + (box - tw) / 2 : PAD;
 g.fillText('YangLabs', tx, PADY + fs * 0.78);
 img = o;
 parts = []; partsFor = null;
 fc.width = innerWidth * dpr; fc.height = innerHeight * dpr;
 last = -1; draw();
}
function makeParts() {
 const o = img, g = o.getContext('2d'), box = W - PAD * 2;
 const d = g.getImageData(0, 0, o.width, o.height).data, st = 3, ow = o.width;
 parts = [];
 for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) {
  if (d[(Math.round(y * dpr) * ow + Math.round(x * dpr)) * 4 + 3] > 0 || d[((Math.round(y * dpr) + 2) * ow + Math.round(x * dpr) + 2) * 4 + 3] > 0) {
   const r = Math.random();
   if (Math.random() < 0.35) parts.push({x, y, f: 0.55 + Math.random() * 0.6, dx: (Math.random() - 0.5) * 120, d: ((x - PAD) / box) * 0.55 + r * 0.2, c: COLS[Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2], sz: 2 + Math.random() * 2, w: Math.random() * 6.28});
   else parts.push({x, y, f: 0, d: ((x - PAD) / box) * 0.55 + r * 0.2});
  }
 }
 partsFor = img;
}
function draw() {
 if (!img) return;
 if (scrollY > 0 && partsFor !== img) makeParts();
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
(document.fonts ? document.fonts.load('700 100px Archivo') : Promise.resolve()).catch(() => {}).then(() => ro.observe(cv.parentElement));
}
// Background motion: soft drifting light and floating code symbols
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
 // Gentle fade-up for blocks as they scroll into view
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
 document.querySelectorAll('.proj, .rq, .qs details, section h2:not(#work h2), .how .lead, .fq>div:first-child, .about img, .about>div, .svc li, .svc>div, .price, .pr>div:first-child, .contact .card, .contact .wrap>div:first-child, #work h2, #work .lead').forEach((el, k) => {
  el.classList.add('rv'); el.style.transitionDelay = (k % 3) * 0.08 + 's'; io.observe(el);
 });
}

// FAQ: one answer open at a time
const qs = document.querySelectorAll('#qs details');
qs.forEach(d => d.addEventListener('toggle', () => { if (d.open) qs.forEach(o => { if (o !== d) o.open = false; }); }));
document.getElementById('yr').textContent = new Date().getFullYear();
// Floating WhatsApp: shows after the page header, hidden on the contact page
if (!document.getElementById('contact')) {
 const f = document.getElementById('fWa'), seen = new Set();
 const io = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id));
  f.classList.toggle('on', !seen.has('top') && !seen.has('contact'));
 });
 ['top'].forEach(id => { const el = document.getElementById(id); el ? io.observe(el) : f.classList.add('on'); });
}

// Highlight the menu item for the page you're on
{
 const here = location.pathname.replace(/index\.html$/, '');
 for (const a of document.querySelectorAll('#menu a.l')) {
  const h = a.getAttribute('href');
  if (h !== '/' && here.startsWith(h)) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
 }
}

// English / Romanian switch
const RO = {
"Website for two sea-view holiday apartments in Costinești: apartment pages, free dates synced with Airbnb and Booking.com, guest reviews and direct contact by WhatsApp, phone or email.": "Site pentru două apartamente de vacanță cu vedere la mare în Costinești: pagini pentru apartamente, zile libere sincronizate cu Airbnb și Booking.com, recenzii de la oaspeți și contact direct pe WhatsApp, telefon sau email.",
"Calendar sync with Airbnb and Booking.com": "Sincronizare calendar cu Airbnb și Booking.com",
"Your availability calendar stays in sync with Airbnb and Booking.com, so guests see the real free days on your site.": "Calendarul de disponibilitate rămâne sincronizat cu Airbnb și Booking.com, așa că oaspeții văd pe site zilele libere reale.",
"Each apartment has its own page with photos, size, beds and the full list of what's in it. An availability page shows the free days for each apartment, synced with the Airbnb and Booking.com calendars, and every page ends with a way to call, write on WhatsApp or send an email.": "Fiecare apartament are pagina lui, cu poze, suprafață, paturi și lista completă cu ce găsești în el. O pagină de disponibilitate arată zilele libere pentru fiecare apartament, sincronizate cu calendarele Airbnb și Booking.com, iar fiecare pagină se termină cu un mod de a suna, a scrie pe WhatsApp sau a trimite un email.",
"Calendar sync": "Sincronizare calendar",
"The free days for Voyage and Escape stay in sync with Airbnb and Booking.com, so guests see the same dates everywhere.": "Zilele libere pentru Voyage și Escape rămân sincronizate cu Airbnb și Booking.com, așa că oaspeții văd aceleași date peste tot.",
"The apartments": "Apartamentele",
"Photos from Voyage and Escape, as guests see them on the site.": "Poze din Voyage și Escape, așa cum le văd oaspeții pe site.",
"Sunrise over the Black Sea, seen from the apartment": "Răsărit la Marea Neagră, văzut din apartament",
"Living room of Voyage with the balcony and the sea behind it": "Livingul din Voyage, cu balconul și marea în spate",
"The canopy bed in Escape": "Patul cu baldachin din Escape",
"Living and dining area in Voyage": "Zona de living și de masă din Voyage",
"Kitchen and living area in Escape": "Bucătăria și livingul din Escape",
"The Costinești shipwreck and the beach": "Epava din Costinești și plaja",
"Website for two sea-view holiday apartments in Costinești: apartment pages, free dates synced with Airbnb and Booking.com, guest reviews and direct contact by WhatsApp, phone or email.": "Site pentru două apartamente de vacanță cu vedere la mare în Costinești: pagini pentru apartamente, zile libere, recenzii de la oaspeți și contact direct pe WhatsApp, telefon sau email.",
"The evanbythesea.ro home page": "Pagina principală evanbythesea.ro",
"Read the project story": "Citește povestea proiectului",
"Want to see how a project goes?": "Vrei să vezi cum decurge un proiect?",
"Read the Evan by the Sea story": "Citește povestea Evan by the Sea",
"Tell me what your business does and I'll reply with ideas, a timeline and a price.": "Spune-mi cu ce se ocupă afacerea ta și îți răspund cu idei, un termen și un preț.",
"Sites and designs I've made for small businesses. Each one is built to work on phones first.": "Site-uri și machete pe care le-am făcut pentru afaceri mici. Fiecare e gândit întâi pentru telefon.",
"What I build for small businesses, and how a project goes from the first call to launch.": "Ce construiesc pentru afaceri mici și cum ajunge un proiect de la prima discuție la lansare.",
"What you get": "Ce primești",
"Every site starts with the basics in the list. Anything extra is priced in your quote.": "Orice site pornește de la ce e în listă. Orice în plus apare în oferta ta.",
"Work - YangLabs": "Proiecte - YangLabs",
"Services - YangLabs": "Servicii - YangLabs",
"Prices - YangLabs": "Prețuri - YangLabs",
"About me - YangLabs": "Despre mine - YangLabs",
"Contact - YangLabs": "Contact - YangLabs",
"Privacy policy - YangLabs": "Politica de confidențialitate - YangLabs",
"Evan by the Sea - YangLabs": "Evan by the Sea - YangLabs",
"A website for two sea-view holiday apartments in Costinești, on the Romanian Black Sea coast.": "Un site pentru două apartamente de vacanță cu vedere la mare în Costinești, pe litoralul Mării Negre.",
"Client": "Client",
"Evan by the Sea, holiday apartments": "Evan by the Sea, apartamente de vacanță",
"What I did": "Ce am făcut",
"Design, build and launch": "Design, programare și lansare",
"Languages": "Limbi",
"Romanian and English": "Română și engleză",
"Live site": "Site live",
"The context": "Contextul",
"Evan by the Sea rents out two apartments, Voyage and Escape, a few steps from the beach in Costinești. Both are listed on Airbnb and Booking.com.": "Evan by the Sea închiriază două apartamente, Voyage și Escape, la câțiva pași de plajă în Costinești. Amândouă sunt listate pe Airbnb și Booking.com.",
"The owners wanted a site of their own, where guests can see the apartments, check the free dates and get in touch with them directly.": "Proprietarii și-au dorit un site propriu, unde oaspeții să vadă apartamentele, să verifice zilele libere și să îi contacteze direct.",
"What I built": "Ce am construit",
"A site in Romanian and English that works as well on a phone as on a laptop.": "Un site în română și engleză care merge la fel de bine pe telefon ca pe laptop.",
"What's on the site": "Ce găsești pe site",
"Apartment pages": "Pagini pentru apartamente",
"Photos, 47 m², up to 4 guests, the beds and the full list of amenities.": "Poze, 47 m², până la 4 oaspeți, paturile și lista completă de dotări.",
"Availability": "Disponibilitate",
"Guest reviews": "Recenzii de la oaspeți",
"Reviews from Airbnb guests, with their name, the apartment and the month of their stay.": "Recenzii de la oaspeți de pe Airbnb, cu numele lor, apartamentul și luna sejurului.",
"Things to do": "Ce poți face",
"Sunrise from the balcony, the beach, the walk to the shipwreck and the festivals nearby.": "Răsăritul de pe balcon, plaja, plimbarea până la epavă și festivalurile din apropiere.",
"Questions and house rules": "Întrebări și reguli ale casei",
"Check-in times, parking, smoking, quiet hours and online check-in, answered before guests have to ask.": "Orele de check-in, parcarea, fumatul, orele de liniște și check-in-ul online, cu răspuns înainte ca oaspeții să întrebe.",
"Direct contact": "Contact direct",
"WhatsApp, phone and email on every page, plus a WhatsApp button that stays on screen.": "WhatsApp, telefon și email pe fiecare pagină, plus un buton de WhatsApp care rămâne pe ecran.",
"Coming soon": "În curând",
"A page for the owners' next places: a glamping and a third apartment in Schitu.": "O pagină pentru următoarele locuri ale proprietarilor: un glamping și un al treilea apartament în Schitu.",
"Legal pages": "Pagini legale",
"Privacy policy, legal information and the ANPC link that a Romanian business needs.": "Politica de confidențialitate, informațiile legale și linkul ANPC de care are nevoie o afacere din România.",
"Want a site like this?": "Vrei un site ca acesta?",
"Tell me about your place and I'll reply with ideas, a timeline and a price.": "Spune-mi despre locul tău și îți răspund cu idei, un termen și un preț.",
"The evanbythesea.ro home page on a laptop: the heading Your seaside escape, ratings from Airbnb and Booking.com, and photos of the apartment and the sea": "Pagina principală evanbythesea.ro pe laptop: titlul Your seaside escape, notele de pe Airbnb și Booking.com și poze cu apartamentul și marea",
"The page for the Escape apartment: size, guests, sea view, parking and a large photo of the room with the canopy bed": "Pagina apartamentului Escape: suprafață, oaspeți, vedere la mare, parcare și o poză mare cu camera cu patul cu baldachin",
"The evanbythesea.ro home page on a phone": "Pagina principală evanbythesea.ro pe telefon",
"YangLabs home": "YangLabs, pagina principală",
"Bucharest, Romania": "București, România",
"See it live": "Vezi site-ul live",
"Privacy policy": "Politica de confidențialitate",
"Last updated: 21 December 2026": "Ultima actualizare: 21 decembrie 2026",
"Who handles your data": "Cine se ocupă de datele tale",
"Stefan, who runs yanglabs. You can reach me at contact@yanglabs.ro or 0799 029 358.": "Stefan, care conduce yanglabs. Mă poți contacta la contact@yanglabs.ro sau 0799 029 358.",
"What I collect": "Ce date colectez",
"Only what you send me yourself when you call, write on WhatsApp or send an email: your name, phone number, email address and what you tell me about your project.": "Doar ce îmi trimiți chiar tu când mă suni, îmi scrii pe WhatsApp sau trimiți un email: numele, numărul de telefon, adresa de email și ce îmi spui despre proiectul tău.",
"Why I use it": "De ce le folosesc",
"To reply to you, send you a quote and, if we work together, build your website. The legal basis is taking steps at your request before a contract (GDPR art. 6(1)(b)).": "Ca să îți răspund, să îți trimit o ofertă și, dacă lucrăm împreună, să îți fac site-ul. Temeiul legal este efectuarea de demersuri la cererea ta înainte de încheierea unui contract (GDPR art. 6 alin. (1) lit. b)).",
"How long I keep it": "Cât timp le păstrez",
"If we don't start a project, I delete your messages and details within 12 months of our last contact. If we work together, I keep them for as long as the project and the law require.": "Dacă nu începem un proiect, îți șterg mesajele și datele în cel mult 12 luni de la ultimul contact. Dacă lucrăm împreună, le păstrez cât timp o cer proiectul și legea.",
"Who else sees it": "Cine mai are acces",
"I don't sell or share your data. Messages reach me through the services you choose: WhatsApp (Meta), email (Cloudflare email forwarding and Gmail) and your phone operator. The site is hosted on Cloudflare.": "Nu vând și nu dau nimănui datele tale. Mesajele ajung la mine prin serviciile pe care le alegi: WhatsApp (Meta), email (redirecționare email Cloudflare și Gmail) și operatorul tău de telefonie. Site-ul este găzduit pe Cloudflare.",
"Cookies and tracking": "Cookie-uri și urmărire",
"This site uses no cookies, no analytics and no tracking. It only saves your language choice (English or Romanian) in your own browser.": "Acest site nu folosește cookie-uri, analiză de trafic sau urmărire. Salvează doar limba aleasă (engleză sau română) în browserul tău.",
"Your rights": "Drepturile tale",
"You can ask me to see, correct or delete your data, to limit how I use it, or to object to it, by writing to contact@yanglabs.ro. If you think I've handled your data wrongly, you can complain to ANSPDCP, the Romanian data protection authority, at dataprotection.ro.": "Îmi poți cere să vezi, să corectezi sau să ștergi datele tale, să limitez folosirea lor sau te poți opune, scriindu-mi la contact@yanglabs.ro. Dacă crezi că am folosit greșit datele tale, poți depune o plângere la ANSPDCP, autoritatea română pentru protecția datelor, pe dataprotection.ro.",
"Close": "Închide",
"The Lab": "Laboratorul",
"“Stefan built the website for our holiday apartments, evanbythesea.ro, and I couldn't be happier. He listened to what we needed, explained everything simply, and the site was ready quickly. It looks beautiful on phones, and guests can find us and get in touch easily. I recommend him to any small business.”": "„Stefan a făcut site-ul pentru apartamentele noastre de vacanță, evanbythesea.ro, și nu puteam fi mai mulțumită. A ascultat ce aveam nevoie, ne-a explicat totul simplu, iar site-ul a fost gata repede. Arată superb pe telefon, iar oaspeții ne găsesc și ne contactează ușor. Îl recomand oricărei afaceri mici.”",
"Holiday apartments, Costinești": "Apartamente de vacanță, Costinești",
"Like what you see?": "Îți place ce vezi?",
"Let's build yours": "Hai să-l construim pe al tău",
"Works on phones first": "Gândit întâi pentru telefon",
"Domain and HTTPS set up": "Domeniu și HTTPS configurate",
"Page titles and sitemap for Google": "Titluri de pagină și sitemap pentru Google",
"Call and WhatsApp buttons": "Butoane de apel și WhatsApp",
"FAQ": "Întrebări",
"Questions": "Întrebări frecvente",
"The things people usually ask before we start.": "Ce mă întreabă de obicei oamenii înainte să începem.",
"What do I need to get started?": "De ce am nevoie ca să începem?",
"A few words about your business and what you want the site to do. Logo, photos and texts help, but we can sort those out together.": "Câteva cuvinte despre afacerea ta și ce vrei să facă site-ul. Logo-ul, pozele și textele ajută, dar le putem pregăti împreună.",
"How long does it take?": "Cât durează?",
"It depends on how many pages and features you need. You get a timeline together with the quote, before any work starts.": "Depinde de câte pagini și funcții ai nevoie. Primești un termen împreună cu oferta, înainte să înceapă lucrul.",
"Is 200 EUR the final price?": "Sunt 200 EUR prețul final?",
"200 EUR is where a simple site starts. You get an exact price for your project before we begin, with no surprises later.": "De la 200 EUR pornește un site simplu. Primești prețul exact pentru proiectul tău înainte să începem, fără surprize mai târziu.",
"Do I own the domain and the site?": "Domeniul și site-ul sunt ale mele?",
"Yes. The domain is registered in your name and the site is yours.": "Da. Domeniul este înregistrat pe numele tău și site-ul îți aparține.",
"Can I change things after launch?": "Pot schimba lucruri după lansare?",
"Yes. Send me what you want changed and I'll update it.": "Da. Îmi trimiți ce vrei schimbat și actualizez eu.",
"Can the site be in English and Romanian?": "Poate fi site-ul în engleză și română?",
"Yes, I build sites in both languages, with a switch like the one at the top of this page.": "Da, fac site-uri în ambele limbi, cu un buton ca cel din partea de sus a acestei pagini.",
"Back to top ↑": "Înapoi sus ↑",
"Prices": "Prețuri",
"Clear prices, agreed before any work starts.": "Prețuri clare, stabilite înainte să înceapă lucrul.",
"Simple web development": "Dezvoltare web simplă",
"starts from": "începând de la",
"The final price depends on what your site needs. Tell me about your project and I'll send you an exact quote.": "Prețul final depinde de ce are nevoie site-ul tău. Spune-mi despre proiectul tău și îți trimit o ofertă exactă.",
"Get a quote": "Cere o ofertă",
"Call me": "Sună-mă",
"Message on WhatsApp": "Scrie-mi pe WhatsApp",
"Send an email": "Trimite un email",
"Work": "Proiecte",
"About me": "Despre mine",
"How I work": "Cum lucrez",
"Services": "Servicii",
"Get in touch": "Contactează-mă",
"Hi, I'm Stefan": "Salut, sunt Stefan",
"I build websites for small businesses.": "Construiesc site-uri pentru afaceri mici.",
"I design and code websites for small businesses: guesthouses, holiday rentals and local shops. I run": "Proiectez și programez site-uri pentru afaceri mici: pensiuni, apartamente de vacanță și magazine locale. Conduc",
", my web studio, and I work directly with owners from the first sketch to launch day.": ", studioul meu web, și lucrez direct cu proprietarii, de la prima schiță până în ziua lansării.",
"See my work": "Vezi proiectele",
"Start a project": "Începe un proiect",
"Websites": "Site-uri",
"for shops, salons, rentals": "pentru magazine, saloane, cazări",
"English & Romanian": "Engleză și română",
"sites in both": "site-uri în ambele limbi",
"Recent work": "Proiecte recente",
"A few things I've designed and built lately, from rental booking sites to design proposals.": "Câteva lucruri pe care le-am proiectat și construit recent, de la site-uri de rezervări pentru cazări la propuneri de design.",
"Website · Rentals · Costinești": "Site · Închirieri · Costinești",
"Design · Accommodation": "Design · Cazare",
"Guesthouse website proposals": "Propuneri de site-uri pentru pensiuni",
"Design mockups for guesthouse owners, so they can see what their own site would look like before any code is written.": "Machete pentru proprietari de pensiuni, ca să vadă cum ar arăta propriul site înainte să scriu vreo linie de cod.",
"The person behind yanglabs": "Omul din spatele yanglabs",
"I'm Stefan. When you work with yanglabs, you work with me: I'm the one who listens to what your business needs, designs the pages and writes the code.": "Sunt Stefan. Când lucrezi cu yanglabs, lucrezi cu mine: eu ascult de ce are nevoie afacerea ta, proiectez paginile și scriu codul.",
"I like working with small businesses because I talk to the owner directly and every page has a clear job: show what you offer and make it easy to contact you.": "Îmi place să lucrez cu afaceri mici pentru că vorbesc direct cu proprietarul și fiecare pagină are un rol clar: să arate ce oferi și să le fie ușor clienților să te contacteze.",
"I build sites in English and Romanian, and I keep things simple to explain, simple to update and quick to load.": "Fac site-uri în engleză și română și păstrez totul simplu de explicat, simplu de actualizat și rapid la încărcare.",
"You talk to me the whole way through. No account managers, no hand-offs. Scroll to walk through a project.": "Vorbești cu mine de la început până la sfârșit, fără intermediari. Derulează ca să vezi cum decurge un proiect.",
"Talk": "Discuție",
"We go through your business, your customers and what the site has to do. The first call is free.": "Vorbim despre afacerea ta, clienții tăi și ce trebuie să facă site-ul. Prima discuție e gratuită.",
"I mock up the main pages so you can see and click the site before anything is built.": "Fac macheta paginilor principale, ca să poți vedea și da click prin site înainte să fie construit.",
"Build": "Execuție",
"I code it, set up the contact and booking request forms, and test it on real phones.": "Îl programez, configurez formularele de contact și de cerere de rezervare și îl testez pe telefoane reale.",
"Launch": "Lansare",
"Your site goes live on your domain, and I stay around for changes and fixes.": "Site-ul tău intră online pe domeniul tău, iar eu rămân alături pentru modificări și reparații.",
"Tell me about your business. Who are your customers?": "Povestește-mi despre afacerea ta. Cine sunt clienții tăi?",
"A small guesthouse. Mostly couples on weekend trips.": "O pensiune mică. Mai ales cupluri, în excursii de weekend.",
"What should the site do for you?": "Ce ar trebui să facă site-ul pentru tine?",
"Show the rooms and get booking requests without phone calls.": "Să arate camerele și să primesc cereri de rezervare fără telefoane.",
"Project brief": "Brief de proiect",
"4 pages: home, rooms, location, contact. Booking request form. Romanian and English.": "4 pagini: acasă, camere, locație, contact. Formular de cerere de rezervare. Română și engleză.",
"Example: the first call, turned into a one-page brief.": "Exemplu: prima discuție, transformată într-un brief de o pagină.",
"Home": "Acasă",
"Rooms": "Camere",
"Clickable mock-up": "Machetă pe care poți da click",
"Your feedback in one round": "Feedbackul tău într-o singură rundă",
"Example: page sketches you can click through before any code.": "Exemplu: schițe de pagini prin care poți da click înainte de orice cod.",
"Tested on real phones": "Testat pe telefoane reale",
"Fast to load": "Se încarcă rapid",
"Forms connected": "Formulare conectate",
"Example: the booking form, built and checked on a phone.": "Exemplu: formularul de rezervare, construit și verificat pe telefon.",
"Your site is online": "Site-ul tău e online",
"Customers can reach you from today.": "Clienții te pot contacta de azi.",
"Domain and HTTPS set up": "Domeniu și HTTPS configurate",
"Sitemap sent to Google": "Sitemap trimis la Google",
"Contact form tested": "Formular de contact testat",
"Changes whenever you need": "Modificări oricând ai nevoie",
"Example: launch day checklist.": "Exemplu: lista de verificare din ziua lansării.",
"What I can build for you": "Ce pot construi pentru tine",
"Most of my clients are small businesses, like holiday rentals and guesthouses, that want customers to call, message or send a booking request.": "Majoritatea clienților mei sunt afaceri mici, ca apartamente de vacanță și pensiuni, care vor ca clienții să sune, să scrie sau să trimită o cerere de rezervare.",
"Every site I hand over works on phones first, is easy for you to update, and has page titles and a sitemap set up for Google.": "Fiecare site pe care îl predau e gândit întâi pentru telefon, e ușor de actualizat și are titluri de pagină și sitemap pregătite pentru Google.",
"Business websites": "Site-uri de prezentare",
"A clear site with your services, prices, photos and contact, built to load fast.": "Un site clar, cu serviciile, prețurile, pozele și datele tale de contact, făcut să se încarce repede.",
"Booking request forms": "Formulare de cerere de rezervare",
"Guests send their dates and details through your site, and the request arrives in your email.": "Clienții trimit datele și detaliile prin site, iar cererea ajunge în emailul tău.",
"Rental and accommodation sites": "Site-uri pentru închirieri și cazări",
"Room pages, photo galleries and booking requests in one place.": "Pagini pentru camere, galerii foto și cereri de rezervare într-un singur loc.",
"Redesigns": "Redesign",
"I rebuild old or slow sites so they work on phones and load quickly.": "Refac site-uri vechi sau lente ca să meargă pe telefon și să se încarce repede.",
"Care after launch": "Suport după lansare",
"Updates, new pages and small fixes when you need them.": "Actualizări, pagini noi și mici reparații când ai nevoie.",
"Have a project in mind?": "Ai un proiect în minte?",
"Tell me what your business does and what you want the site to do. I'll reply with ideas, a timeline and a price.": "Spune-mi ce face afacerea ta și ce vrei să facă site-ul. Îți răspund cu idei, un termen și un preț.",
"Phone": "Telefon",
"Websites for small businesses": "Site-uri pentru afaceri mici",
"Stefan smiling, in a black shirt, outdoors": "Stefan zâmbind, în cămașă neagră, în aer liber",
"Illustration of Stefan typing on a laptop while code appears on the screen": "Ilustrație cu Stefan scriind la laptop, în timp ce codul apare pe ecran",
"✓ Site is live": "✓ Site-ul e live",
"Menu": "Meniu",
"YangLabs - Place where ideas become websites": "YangLabs - Locul unde ideile devin site-uri"
};
const ATTRS = ['alt', 'aria-label'];
// Ready-made messages for the WhatsApp and email buttons
const MSG = {
 en: {
  wa: "Hi Stefan! I found you on yanglabs.ro and I'd like a website for my business. Can we talk?",
  subject: "Website for my business",
  body: "Hi Stefan,\n\nI'd like a website for my business.\n\nBusiness name:\nWhat we do:\nWhat the site should do:\nWhen I'd like it ready:\n\nThanks,\n"
 },
 ro: {
  wa: "Salut Stefan! Te-am găsit pe yanglabs.ro și aș vrea un site pentru afacerea mea. Putem vorbi?",
  subject: "Site pentru afacerea mea",
  body: "Salut Stefan,\n\nAș vrea un site pentru afacerea mea.\n\nNumele afacerii:\nCe facem:\nCe ar trebui să facă site-ul:\nCând aș vrea să fie gata:\n\nMulțumesc,\n"
 }
};
function translate(lang) {
 const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 let n;
 while ((n = tw.nextNode())) {
  if (n.parentElement.closest('pre,script,style')) continue;
  if (n.enText === undefined) { const t = n.nodeValue.trim(); if (!t || !(t in RO)) continue; n.enText = n.nodeValue; }
  const t = n.enText.trim();
  n.nodeValue = lang === 'ro' ? n.enText.replace(t, RO[t]) : n.enText;
 }
 for (const a of ATTRS) for (const el of document.querySelectorAll(`[${a}]`)) {
  const k = 'en' + a.replace('-', '');
  if (el.dataset[k] === undefined) { if (!(el.getAttribute(a) in RO)) continue; el.dataset[k] = el.getAttribute(a); }
  el.setAttribute(a, lang === 'ro' ? RO[el.dataset[k]] : el.dataset[k]);
 }
 document.documentElement.lang = lang;
 const M = MSG[lang];
 const waHref = 'https://wa.me/40799029358?text=' + encodeURIComponent(M.wa);
 for (const id of ['fWa', 'cWa']) { const el = document.getElementById(id); if (el) el.href = waHref; }
 const mail = document.getElementById('cMail');
 if (mail) mail.href = 'mailto:contact@yanglabs.ro?subject=' + encodeURIComponent(M.subject) + '&body=' + encodeURIComponent(M.body);
 document.title = lang === 'ro' ? (RO[enTitle] || enTitle) : enTitle;
 langBtn.setAttribute('aria-checked', lang === 'ro' ? 'true' : 'false');
}
const langBtn = document.getElementById('lang');
const enTitle = document.title;
let lang = 'en';
try { lang = localStorage.getItem('lang') || ((navigator.language || '').toLowerCase().startsWith('ro') ? 'ro' : 'en'); } catch (e) {}
translate(lang);
langBtn.addEventListener('click', () => {
 lang = lang === 'ro' ? 'en' : 'ro';
 try { localStorage.setItem('lang', lang); } catch (e) {}
 translate(lang);
});

// Mobile menu
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
function setMenu(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); }
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.getElementById('menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

