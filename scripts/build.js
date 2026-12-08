/* Builds the static site from the data files. Run from the repository root:
     node scripts/build.js
   Output (committed, served by GitHub Pages as is):
     index.html, games/<id>/index.html, games/<id>/court.svg, browse/..., cards/, about/,
     sitemap.xml, robots.txt, 404.html
   Share images (games/<id>/og.png) are made by scripts/og.js. */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://hyeonhoyu.github.io/whistle-playbook/";
const ctx = {Math, console};
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, {filename: f});
const DATA = ["js/strings.js", "js/taxonomy.js", "js/games.js", "js/games-classic.js", "js/games-classic-2.js", "js/games-3.js"];
[...DATA, "js/court.js", "js/adapt.js", "js/units.js", "js/skills.js", "js/resources.js"].forEach(load);
for (const f of fs.existsSync(path.join(ROOT, "js/i18n")) ? fs.readdirSync(path.join(ROOT, "js/i18n")) : []) load("js/i18n/" + f);
vm.runInContext("this.X = {SUB_PLANS, SUB_RULES, RAINY_DAY, LETTERS, POSTER_EXTRAS, SKILLS, LEVELS, UNITS, LANGS, UI, COLLECTIONS, GRADES, STANDARDS, FILTERS, GAMES, WHISTLE_URL, labelOf, courtSVG, legendFor, adaptNotes, accessTags, ADAPT_AREAS, GAME_TEXT: typeof GAME_TEXT === 'undefined' ? {} : GAME_TEXT, I18N: typeof I18N === 'undefined' ? {} : I18N};", ctx);
const {SUB_PLANS, SUB_RULES, RAINY_DAY, LETTERS, POSTER_EXTRAS, SKILLS, LEVELS, UNITS, LANGS, UI, COLLECTIONS, STANDARDS, FILTERS, GAMES, WHISTLE_URL, labelOf, courtSVG, legendFor, adaptNotes, accessTags, ADAPT_AREAS, GAME_TEXT, I18N} = ctx.X;
GAMES.forEach(g => { g.access = accessTags(g); });

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const write = (rel, s) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, s); };
const today = new Date().toISOString().slice(0, 10);

/* ---------- checks ---------- */
const ids = new Set();
for (const g of GAMES) {
  if (ids.has(g.id)) throw new Error("Duplicate id " + g.id);
  ids.add(g.id);
  for (const f of FILTERS) for (const v of g[f.key]) if (!f.options.some(o => o[0] === v)) throw new Error(`${g.id}: unknown ${f.key} "${v}"`);
  for (const k of ["easier", "harder", "small", "inclusive"]) if (!g.variations[k]) throw new Error(`${g.id}: missing variation ${k}`);
  if (!fs.existsSync(path.join(ROOT, "assets/img", g.guide + ".webp"))) throw new Error(`${g.id}: missing image ${g.guide}`);
  const all = JSON.stringify(g);
  if (/[–—]/.test(all)) throw new Error(`${g.id}: contains a dash character the style guide avoids`);
}

for (const u of UNITS) {
  for (const w of u.weeks) for (const l of w.lessons) for (const id of [l.warm, ...l.games]) if (!ids.has(id)) throw new Error(`unit ${u.id}: unknown game ${id}`);
  if (/[\u2013\u2014]/.test(JSON.stringify(u))) throw new Error(`unit ${u.id}: contains a dash character the style guide avoids`);
}

for (const k of SKILLS) {
  if (!fs.existsSync(path.join(ROOT, "assets/img", k.art + ".webp"))) throw new Error(`skill ${k.id}: missing image ${k.art}`);
  if (/[\u2013\u2014]/.test(JSON.stringify(k))) throw new Error(`skill ${k.id}: contains a dash character the style guide avoids`);
}

for (const pl of [...SUB_PLANS, ...RAINY_DAY]) for (const id of [pl.warm, ...pl.games, pl.cool]) if (!ids.has(id)) throw new Error(`resource plan ${pl.band}: unknown game ${id}`);
if (/[\u2013\u2014]/.test(JSON.stringify([SUB_PLANS, SUB_RULES, RAINY_DAY, LETTERS]))) throw new Error("teacher resources contain a dash character the style guide avoids");

for (const [lang, set] of Object.entries(GAME_TEXT)) for (const [id, tx] of Object.entries(set)) {
  if (!ids.has(id)) throw new Error(`${lang} translation for unknown game ${id}`);
  if (/[\u2013\u2014]/.test(JSON.stringify(tx))) throw new Error(`${lang} ${id}: contains a dash character the style guide avoids`);
}

/* ---------- language state ---------- */
/* PFX is the language folder ("" for English, "es/" for Spanish). Links to pages that exist in
   every language use ${rel}${PFX}...; assets and English-only sections use ${rel} alone. */
let PFX = "", CUR = "en";
const I = () => I18N[CUR] || {};
const lab = (k, v) => ((I().tax || {})[k] || {})[v] || labelOf(k, v);
const flab = f => ((I().filterLabels || {})[f.key]) || f.label;
const fhint = f => ((I().filterHints || {})[f.key]) || f.hint;
const std = n => (I().standards || {})[n] || STANDARDS[n].text;
const coll = c => Object.assign({}, c, (I().collections || {})[c.slug] || {});
const hasLang = (lang, alt) => lang === "en" || (alt !== undefined && (!alt.startsWith("games/") || !!(GAME_TEXT[lang] || {})[alt.split("/")[1]]));

/* ---------- helpers ---------- */
function localize(g, lang) {
  const t = (GAME_TEXT[lang] || {})[g.id];
  const out = Object.assign({}, g, t || {}, {kind: g.kind || "original"});
  if (t && t.wnote && g.whistle) out.whistle = Object.assign({}, g.whistle, {note: t.wnote});
  if (t && t.labels) out.diagram = Object.assign({}, g.diagram, {els: g.diagram.els.map(e => e.t === "text" && t.labels[e.s] ? Object.assign({}, e, {s: t.labels[e.s]}) : e.label && t.labels[e.label] ? Object.assign({}, e, {label: t.labels[e.label]}) : e)});
  return out;
}

const gradeText = g => g.grades.map(x => lab("grades", x)).join(", ");
const filterAttr = g => FILTERS.map(f => `data-${f.key}="${g[f.key].join(" ")}"`).join(" ");

function head({t, lang, title, desc, url, image, rel, jsonld, noindex, alt}) {
  const langs = Object.keys(LANGS).filter(l => hasLang(l, alt));
  const hl = !noindex && alt !== undefined && langs.length > 1 ? langs.map(l => `<link rel="alternate" hreflang="${LANGS[l].htmlLang}" href="${SITE}${LANGS[l].path}${alt}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${alt}">` : "";
  const other = Object.keys(LANGS).filter(l => l !== lang);
  const switcher = other.map(l => `<a class="langlink" lang="${LANGS[l].htmlLang}" hreflang="${LANGS[l].htmlLang}" href="${rel}${LANGS[l].path}${hasLang(l, alt) ? alt : ""}">${LANGS[l].name}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="${LANGS[lang].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${hl}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}assets/img/head.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${rel}css/style.css">
${(jsonld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="${rel}${PFX}" aria-label="${t.siteName} home"><img class="avatar" src="${rel}assets/img/head.webp" alt="" width="36" height="36"><span class="brandtext">${t.siteName}<small>${t.siteTag}</small></span></a>
  <nav><a href="${rel}${PFX}">${t.navGames}</a><a href="${rel}${PFX}browse/">${t.navBrowse}</a>${CUR === "en" ? `<a href="${rel}units/">${t.navUnits}</a><a href="${rel}assessment/">${t.navAssess}</a><a href="${rel}posters/">${t.navPosters}</a><a href="${rel}adaptive-pe/">${t.navAdaptive}</a><a href="${rel}teacher-resources/">${t.navTeachers}</a><a href="${rel}about/">${t.navAbout}</a>` : ""}${switcher}</nav>
</div></header>
<main>`;
}
function foot({t, rel, scripts = []}) {
  return `</main>
<section class="support" aria-labelledby="supportTitle"><div class="wrap"><div class="support-card">
  <img class="supportimg" src="${rel}assets/img/referee.webp" alt="" width="433" height="640" loading="lazy">
  <div><h2 id="supportTitle">${t.coffeeTitle}</h2><p>${t.coffeeText}</p>
  <a class="bmc" href="https://buymeacoffee.com/henryyu" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 3c-2 2 2 3 0 5M16 3c-2 2 2 3 0 5" fill="none" stroke="#18221D" stroke-width="2" stroke-linecap="round"/><path d="M5 11h18l-2 16c0 1.5-1 2-2.5 2h-9C8 29 7 28.5 7 27z" fill="#F7F3E6" stroke="#18221D" stroke-width="2.4" stroke-linejoin="round"/><path d="M23 14c4-1 6 2 5 5s-4 4-6 3.5" fill="none" stroke="#18221D" stroke-width="2.4" stroke-linecap="round"/></svg>${t.coffeeBtn}</a></div>
</div></div></section>
<footer><div class="wrap">
  ${footLinks(t, rel)}
  <p>${t.footer}</p>
  <p>${t.sister}: <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a> &middot; <a href="https://buymeacoffee.com/henryyu" target="_blank" rel="noopener">${t.coffee}</a></p>
</div></footer>
${scripts.map(s => `<script src="${rel}${s}"></script>`).join("\n")}
</body>
</html>
`;
}

const PROJ_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8 21h8M12 17v4M10 8.5v5l4.5-2.5z" stroke="currentColor" stroke-width="2" fill="currentColor" stroke-linejoin="round"/></svg>`;
function card(g, t, rel) {
  return `<a class="card" href="${rel}${PFX}games/${g.id}/" data-id="${g.id}" ${filterAttr(g)} data-text="${esc([g.name, g.tagline, ...(g.also || []), ...g.skills.map(s => lab("skills", s)), ...g.seasons.map(s => lab("seasons", s))].join(" ").toLowerCase())}">
    <div class="thumb"><img src="${rel}games/${g.id}/court.svg" alt="" loading="lazy" width="1000" height="600"></div>
    <div class="cardbody">
      <div class="badges">${g.grades.map(x => `<span class="badge g${x}">${lab("grades", x)}</span>`).join("")}<span class="badge saved" hidden>${t.saved}</span></div>
      <h3>${esc(g.name)}</h3>
      <p class="blurb">${esc(g.tagline)}</p>
      <div class="meta"><span>${g.minutes} ${t.min}</span><span>${t.intensityLabels[g.intensity]} ${t.intensity}</span><span>${lab("skills", g.skills[0])}</span></div>
      <span class="projbtn" role="link" tabindex="0" data-href="${rel}${PFX}games/${g.id}/teach/">${PROJ_ICON}${t.teachBtn}</span>
    </div></a>`;
}

function inCollection(g, c) {
  if (c.key === "equipment") return g.equipment.includes(c.value);
  if (c.key === "origin") return !!g.origin;
  if (c.key === "ids") return c.value.includes(g.id);
  if (c.key === "access") return g.access.includes(c.value);
  return g[c.key].includes(c.value);
}

/* ---------- pages ---------- */
function buildLang(lang) {
  const P = LANGS[lang].path;
  const t = Object.assign({}, UI.en, UI[lang], {teach: Object.assign({}, UI.en.teach, (UI[lang] || {}).teach)});
  PFX = P; CUR = lang;
  /* A language lists only the games it has translated, so no page is half English. */
  const games = GAMES.filter(g => lang === "en" || (GAME_TEXT[lang] || {})[g.id]).map(g => localize(g, lang));
  const base = SITE + P;
  const urls = [];

  /* library */
  {
    const rel = P ? "../" : "";
    const url = base;
    urls.push(url);
    const jsonld = [
      {"@context": "https://schema.org", "@type": "WebSite", name: t.siteName, url, description: t.siteDesc, inLanguage: lang},
      {"@context": "https://schema.org", "@type": "CollectionPage", name: `${t.siteName}: ${t.siteTag}`, url,
        mainEntity: {"@type": "ItemList", numberOfItems: games.length, itemListElement: games.map((g, i) => ({"@type": "ListItem", position: i + 1, url: `${base}games/${g.id}/`, name: g.name}))}}
    ];
    const html = head({t, lang, title: t.homeTitle(games.length), desc: t.siteDesc, url, image: SITE + "assets/og.png", rel, jsonld, alt: ""}) + `
<div class="wrap">
  <div class="home-hero">
    <div>
      <p class="kicker">${t.heroKicker} <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a></p>
      <h1>${t.heroTitle}</h1>
      <p class="lede">${t.heroLede(games.length)}</p>
      <p class="newnote"><b>${t.teachNewLabel}</b> ${t.teachNew}</p>
    </div>
    <figure class="ref"><img src="${rel}assets/img/referee.webp" alt="${t.refAlt}" width="433" height="640">
      <figcaption class="bubble">${t.heroBubble}</figcaption></figure>
  </div>
  <div class="searchrow">
    <label class="search"><span class="sr">${t.search}</span><input id="q" type="search" placeholder="${t.search}"></label>
    <button type="button" class="chip savedchip" id="savedOnly" aria-pressed="false">${t.savedOnly}</button>
  </div>
  <details class="filters" id="filtersBox" open>
    <summary>${t.filters}</summary>
    <div id="filters">${FILTERS.map(f => `
      <div class="fgroup"><h3>${flab(f)}${f.mode === "subset" ? `<small>${t.subsetHint}</small>` : f.hint ? `<small>${fhint(f)}</small>` : ""}</h3><div class="chips">
        ${f.options.map(([v, l]) => `<button type="button" class="chip" aria-pressed="false" data-k="${f.key}" data-v="${v}">${lab(f.key, v)}</button>`).join("")}
      </div></div>`).join("")}</div>
  </details>
  <div class="resultbar"><span id="count" aria-live="polite" data-all="${t.all("{n}")}" data-some="${t.showing("{n}", "{t}")}">${t.all(games.length)}</span><span class="rbtns"><button class="linkbtn" id="printThese" type="button">${t.printThese}</button><button class="linkbtn" id="clear" type="button" hidden>${t.clearAll}</button></span></div>
  <div class="grid" id="grid">${games.map(g => card(g, t, rel)).join("")}</div>
  <p class="empty" id="empty" hidden>${t.empty}</p>
  <div class="morebar"><button type="button" class="btn primary" id="more" hidden>${t.showMore}</button></div>
</div>` + foot({t, rel, scripts: ["js/taxonomy.js", "js/site.js"]});
    write(P + "index.html", html);
  }

  /* game pages */
  games.forEach((g, i) => {
    const rel = P ? "../../../" : "../../";
    const url = `${base}games/${g.id}/`;
    urls.push(url);
    g.gradeText = gradeText(g);
    const prev = games[(i - 1 + games.length) % games.length], next = games[(i + 1) % games.length];
    const related = games.filter(x => x.id !== g.id && x.skills[0] === g.skills[0] && x.grades.some(gr => g.grades.includes(gr))).slice(0, 3);
    const more = related.length < 3 ? games.filter(x => x.id !== g.id && !related.includes(x) && x.skills.some(s => g.skills.includes(s)) && x.grades.some(gr => g.grades.includes(gr))).slice(0, 3 - related.length) : [];
    const V = [["easier", t.vEasier], ["harder", t.vHarder], ["small", t.vSmall], ["inclusive", t.vInclusive]];
    const list = (a, tag = "ul") => `<${tag}>${a.map(x => `<li>${esc(x)}</li>`).join("")}</${tag}>`;
    const image = `${SITE}games/${g.id}/og.png`;
    const jsonld = [
      {"@context": "https://schema.org", "@type": "LearningResource", name: g.name, alternateName: g.also || undefined, description: g.tagline, url, image,
        inLanguage: lang, learningResourceType: "Game", isAccessibleForFree: true, timeRequired: `PT${g.minutes}M`,
        educationalLevel: g.grades.map(x => `Grades ${lab("grades", x)}`), teaches: g.ican, keywords: [...g.skills.map(s => lab("skills", s)), ...t.kw].join(", "),
        audience: {"@type": "EducationalAudience", educationalRole: "teacher"},
        educationalAlignment: g.standards.map(n => ({"@type": "AlignmentObject", alignmentType: "teaches", educationalFramework: "SHAPE America National Physical Education Standards (2024)", targetName: `Standard ${n}`, targetDescription: std(n)})),
        publisher: {"@type": "Organization", name: t.siteName, url: base}},
      {"@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        {"@type": "ListItem", position: 1, name: t.siteName, item: base},
        {"@type": "ListItem", position: 2, name: g.name, item: url}]}
    ];
    const html = head({t, lang, title: t.pageGameTitle(g), desc: t.pageGameDesc(g), url, image, rel, jsonld, alt: `games/${g.id}/`}) + `
<div class="wrap game" data-id="${g.id}">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${esc(g.name)}</span></nav>
  <header class="game-hero">
    <div>
      <div class="badges">${g.grades.map(x => `<a class="badge g${x}" href="${rel}${PFX}browse/${COLLECTIONS.find(c => c.key === "grades" && c.value === x).slug}/">${t.grades} ${lab("grades", x)}</a>`).join("")}${g.seasons.filter(s => s !== "any").map(s => { const c = COLLECTIONS.find(c => c.key === "seasons" && c.value === s); return `<a class="badge season" href="${rel}${PFX}browse/${c.slug}/">${lab("seasons", s)}</a>`; }).join("")}<span class="badge kind">${g.kind === "classic" ? t.kindClassic : t.kindOriginal}</span></div>
      <h1>${esc(g.name)}</h1>
      <p class="lede">${esc(g.tagline)}</p>
      ${g.also && g.also.length ? `<p class="also"><b>${t.alsoCalled}:</b> ${g.also.map(esc).join(", ")}</p>` : ""}
      ${g.origin ? `<p class="also"><b>${t.origin}:</b> ${esc(g.origin)}</p>` : ""}
      <div class="actions">
        <button type="button" class="btn" id="save" aria-pressed="false" data-on="${t.saved}" data-off="${t.saveGame}">${t.saveGame}</button>
        <a class="btn" href="${rel}cards/?ids=${g.id}">${t.printCard}</a>
        <button type="button" class="btn" id="print">${t.print}</button>
      </div>
      <a class="btn primary teachbtn" href="teach/" title="${esc(t.teachHint)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8 21h8M12 17v4M10 8.5v5l4.5-2.5z" stroke="currentColor" stroke-width="2" fill="currentColor" stroke-linejoin="round"/></svg>${t.teachBtn}</a>
    </div>
    <img class="heroimg" src="${rel}assets/img/${g.guide}.webp" alt="" width="360" height="420">
  </header>
  <div class="facts">
    <div><b>${g.minutes}</b><span>${t.minutes}</span></div>
    <div><b>${t.intensityLabels[g.intensity]}</b><span>${t.intensity}</span></div>
    <div><b>${g.group.map(x => lab("group", x)).join(", ")}</b><span>${esc(g.players)}</span></div>
    <div><b>${g.space.map(x => (x === "small" ? t.vSmall : lab("space", x))).join(", ")}</b><span>${t.space}</span></div>
  </div>
  <section class="block twocol">
    <div><h2>${t.theCourt}</h2><div class="fieldbox">${courtSVG(g)}</div>${legendFor(g, I().legend)}</div>
    <aside class="panel">
      <h3>${t.equipment}</h3><p>${g.equipment.map(e => lab("equipment", e)).join(", ")}</p>
      <h3>${t.skills}</h3><p>${g.skills.map(s => { const c = COLLECTIONS.find(c => c.key === "skills" && c.value === s); return c ? `<a href="${rel}${PFX}browse/${c.slug}/">${lab("skills", s)}</a>` : lab("skills", s); }).join(", ")}</p>
      ${g.whistle ? `<div class="whistlelink"><img src="${rel}assets/img/head.webp" alt="" width="48" height="48"><div><b>${t.seeReal}</b><p>${esc(g.whistle.note)}</p><a href="${WHISTLE_URL}#/${g.whistle.sport}" target="_blank" rel="noopener">${t.openWhistle}</a></div></div>` : ""}
    </aside>
  </section>
  <section class="block goals">
    <h2>${t.goals}</h2>
    <div class="goalgrid">
      <div class="goal eq"><h3>${t.eq}</h3><p>${esc(g.question)}</p></div>
      <div class="goal"><h3>${t.ican}</h3>${list(g.ican)}</div>
      <div class="goal"><h3>${t.standards}</h3><ul class="stds">${g.standards.map(n => `<li><b>${t.standard} ${n}</b> ${std(n)}</li>`).join("")}</ul></div>
    </div>
  </section>
  <section class="block steps">
    <div><h2>${t.setup}</h2>${list(g.setup, "ol")}</div>
    <div><h2>${t.howToPlay}</h2>${list(g.play, "ol")}</div>
  </section>
  <section class="block twocol even">
    <div class="cues"><h2>${t.cues}</h2>${list(g.cues)}</div>
    <div class="safety"><h2>${t.safety}</h2>${list(g.safety)}</div>
  </section>
  <section class="block">
    <h2>${t.fit}</h2>
    <div class="vtabs" role="tablist">${V.map(([k, l], j) => `<button type="button" role="tab" class="vtab" aria-selected="${j === 0}" aria-controls="v-${k}">${l}</button>`).join("")}</div>
    ${V.map(([k, l], j) => `<div class="vpanel" role="tabpanel" id="v-${k}"${j ? " hidden" : ""}><b class="vlabel">${l}:</b> ${esc(g.variations[k])}</div>`).join("")}
  </section>
  <section class="block include" id="include">
    <h2>${t.includeTitle}</h2>
    <p class="lede">${t.includeLede} <a href="${rel}adaptive-pe/">${t.includeGuide}</a></p>
    <div class="inclgrid">${(() => { const n = adaptNotes(g); const tr = x => (I().adaptText || {})[x] || x; return (I().adaptAreas || ADAPT_AREAS).map(([k, label, who]) => `<div class="incl"><h3>${label}</h3><p class="who">${who}</p><ul>${n[k].map(x => `<li>${esc(tr(x))}</li>`).join("")}</ul></div>`).join(""); })()}</div>
    <p class="inclown"><b>${t.includeGame}:</b> ${esc(g.variations.inclusive)}</p>
  </section>
  ${(() => { const us = CUR !== "en" ? [] : UNITS.filter(u => u.weeks.some(w => w.lessons.some(l => l.games.includes(g.id) || l.warm === g.id))); return us.length ? `<section class="block usedin noprint"><h2>${t.usedInUnits}</h2><ul class="unitlinks">${us.map(u => `<li><a href="${rel}units/${u.id}/"><span class="badge g${u.band}">${lab("grades", u.band)}</span> ${esc(u.title)}</a></li>`).join("")}</ul></section>` : ""; })()}
  <section class="block"><h2>${t.lookFor}</h2><ul class="looks">${g.lookfors.map(l => `<li>${esc(l)}</li>`).join("")}</ul></section>
  <section class="block noprint"><h2>${t.tryNext}</h2><div class="grid">${[...related, ...more].map(x => card(x, t, rel)).join("")}</div></section>
  <nav class="pager noprint"><a href="${rel}${PFX}games/${prev.id}/">${t.prev}: ${esc(prev.name)}</a><a href="${rel}${PFX}games/${next.id}/">${t.next}: ${esc(next.name)}</a></nav>
</div>` + foot({t, rel, scripts: ["js/site.js"]});
    write(`${P}games/${g.id}/index.html`, html);
  });

  /* browse index and collections */
  {
    const rel = P ? "../../" : "../";
    const url = `${base}browse/`;
    urls.push(url);
    write(`${P}browse/index.html`, head({t, lang, title: `${t.browseTitleLong} | ${t.siteName}`, desc: t.siteDesc, url, image: SITE + "assets/og.png", rel, alt: "browse/"}) +
      `<div class="wrap browse"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navBrowse}</span></nav><h1>${t.browseTitle}</h1>${browseBlock(t, rel, games)}</div>` + foot({t, rel}));
    for (const c0 of COLLECTIONS) {
      const c = coll(c0);
      const rel2 = P ? "../../../" : "../../";
      const list = games.filter(g => inCollection(g, c));
      const curl = `${base}browse/${c.slug}/`;
      urls.push(curl);
      const jsonld = [{"@context": "https://schema.org", "@type": "CollectionPage", name: c.title, url: curl, description: c.lede,
        mainEntity: {"@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((g, i) => ({"@type": "ListItem", position: i + 1, url: `${base}games/${g.id}/`, name: g.name}))}}];
      write(`${P}browse/${c.slug}/index.html`, head({t, lang, title: t.collTitle(c.title, list.length), desc: t.collDesc(c.lede, list.length), url: curl, image: SITE + "assets/og.png", rel: rel2, jsonld, alt: `browse/${c.slug}/`}) +
        `<div class="wrap browse"><nav class="crumbs"><a href="${rel2}${PFX}">${t.allGames}</a> / <a href="${rel2}${PFX}browse/">${t.navBrowse}</a> / <span>${c.h1}</span></nav>
        <h1>${c.h1}</h1><p class="lede">${c.lede}</p>
        <p class="resultbar"><span>${t.all(list.length)}</span><a class="linkbtn" href="${rel2}cards/?ids=${list.map(g => g.id).join(",")}">${t.printThese}</a></p>
        <div class="grid">${list.map(g => card(g, t, rel2)).join("")}</div></div>` + foot({t, rel: rel2, scripts: ["js/site.js"]}));
    }
  }

  /* unit plans */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}units/`;
    urls.push(url);
    const byId = Object.fromEntries(games.map(g => [g.id, g]));
    const gradeName = b => `${t.grades} ${lab("grades", b)}`;
    const nLessons = u => u.weeks.reduce((n, w) => n + w.lessons.length, 0);
    const unitCard = (u, r) => `<a class="unitcard" href="${r}units/${u.id}/"><span class="badge g${u.band}">${gradeName(u.band)}</span><h3>${esc(u.title)}</h3><p>${esc(u.bigIdea)}</p><span class="meta"><span>${u.weeks.length} ${t.weeks}</span><span>${nLessons(u)} ${t.lessons}</span></span></a>`;
    const jsonld = [{"@context": "https://schema.org", "@type": "CollectionPage", name: t.unitsTitle, url, description: t.unitsLede,
      mainEntity: {"@type": "ItemList", numberOfItems: UNITS.length, itemListElement: UNITS.map((u, i) => ({"@type": "ListItem", position: i + 1, url: `${base}units/${u.id}/`, name: u.title}))}}];
    write(`${P}units/index.html`, head({t, lang, title: `${t.unitsTitle}: Free K-12 PE Unit Plans | ${t.siteName}`, desc: t.unitsLede, url, image: SITE + "assets/og.png", rel, jsonld}) +
      `<div class="wrap units"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navUnits}</span></nav>
      <h1>${t.unitsTitle}</h1><p class="lede">${t.unitsLede}</p>
      ${["k2", "35", "68", "912"].map(b => `<section class="block"><h2>${gradeName(b)}</h2><div class="unitgrid">${UNITS.filter(u => u.band === b).map(u => unitCard(u, rel)).join("")}</div></section>`).join("")}
      </div>` + foot({t, rel, scripts: ["js/site.js"]}));

    for (const u of UNITS) {
      const r = P ? "../../../" : "../../";
      const uurl = `${base}units/${u.id}/`;
      urls.push(uurl);
      const used = [...new Set(u.weeks.flatMap(w => w.lessons.flatMap(l => [l.warm, ...l.games])))];
      const equip = [...new Set(used.flatMap(id => byId[id].equipment))].filter(e => e !== "none").map(e => lab("equipment", e));
      const title = `${gradeName(u.band)} PE Unit: ${u.title}`;
      const gl = (id, cls = "") => { const g = byId[id]; return `<a class="ugame ${cls}" href="${r}${PFX}games/${id}/"><img src="${r}games/${id}/court.svg" alt="" width="1000" height="600" loading="lazy"><span><b>${esc(g.name)}</b><small>${g.minutes} ${t.min} &middot; ${t.intensityLabels[g.intensity]} ${t.intensity}</small></span></a>`; };
      const ujson = [
        {"@context": "https://schema.org", "@type": "LearningResource", name: title, description: u.desc, url: uurl, learningResourceType: "Unit plan", educationalLevel: `Grades ${lab("grades", u.band)}`, inLanguage: lang, isAccessibleForFree: true,
          teaches: u.ican, timeRequired: `P${u.weeks.length}W`,
          educationalAlignment: u.standards.map(n => ({"@type": "AlignmentObject", alignmentType: "teaches", educationalFramework: "SHAPE America National Physical Education Standards (2024)", targetName: `Standard ${n}`, targetDescription: std(n)})),
          hasPart: used.map(id => ({"@type": "LearningResource", name: byId[id].name, url: `${base}games/${id}/`}))},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          {"@type": "ListItem", position: 1, name: t.navUnits, item: url}, {"@type": "ListItem", position: 2, name: u.title, item: uurl}]}
      ];
      let n = 0;
      write(`${P}units/${u.id}/index.html`, head({t, lang, title: `${title} | ${t.siteName}`, desc: u.desc, url: uurl, image: SITE + "assets/og.png", rel: r, jsonld: ujson}) + `
<div class="wrap unit">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}units/">${t.navUnits}</a> / <span>${esc(u.title)}</span></nav>
  <header class="unit-hero">
    <div class="badges"><span class="badge g${u.band}">${gradeName(u.band)}</span><span class="badge kind">${t.unitPlan}</span></div>
    <h1>${esc(u.title)}</h1>
    <p class="lede">${esc(u.desc)}</p>
    <div class="actions noprint"><button type="button" class="btn" data-print>${t.printUnit}</button><a class="btn" href="${r}cards/?ids=${used.join(",")}">${t.printUnitCards}</a></div>
  </header>
  <div class="facts">
    <div><b>${u.weeks.length}</b><span>${t.weeks}</span></div>
    <div><b>${nLessons(u)}</b><span>${t.lessons}</span></div>
    <div><b>${used.length}</b><span>${t.gamesUsed}</span></div>
    <div><b>${u.standards.map(x => "S" + x).join(", ")}</b><span>${t.standards}</span></div>
  </div>
  <section class="block twocol">
    <div>
      <div class="goal"><h3>${t.bigIdea}</h3><p>${esc(u.bigIdea)}</p></div>
      <div class="goal"><h3>${t.essentialQ}</h3><p class="eq">${esc(u.essential)}</p></div>
      <div class="goal"><h3>${t.ican}</h3><ul class="ican">${u.ican.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    </div>
    <aside class="panel">
      <h3>${t.standards}</h3><ul class="stds">${u.standards.map(x => `<li><b>${t.standard} ${x}</b> ${std(x)}</li>`).join("")}</ul>
      <h3>${t.vocab}</h3><p class="vocab">${u.vocab.map(v => `<span>${esc(v)}</span>`).join("")}</p>
      <h3>${t.equipment}</h3><p>${equip.join(", ")}</p>
    </aside>
  </section>
  ${u.weeks.map((w, wi) => `<section class="block week"><h2>${t.week} ${wi + 1}: ${esc(w.theme)}</h2><div class="lessons">${w.lessons.map(l => { n++; return `<article class="lesson">
      <h3><span>${t.lesson} ${n}</span> ${esc(l.focus)}</h3>
      <p class="lrow"><b>${t.warmUp}</b> <a href="${r}${PFX}games/${l.warm}/">${esc(byId[l.warm].name)}</a></p>
      <div class="lrow"><b>${t.mainGames}</b><div class="ugames">${l.games.map(id => gl(id)).join("")}</div></div>
      <p class="lrow close"><b>${t.closing}</b> ${esc(l.close)}</p>
      <p class="lrow noprint"><a class="projlink" href="${r}${PFX}games/${l.games[0]}/teach/">${PROJ_ICON}${t.teachBtn}</a></p>
    </article>`; }).join("")}</div></section>`).join("")}
  <section class="block assess" id="assess">
    <h2>${t.assessment}</h2>
    <p class="noprint"><a href="${r}assessment/checklist/?unit=${u.id}">${t.ckUse}</a> &middot; <a href="${r}assessment/exit-tickets/?unit=${u.id}">${t.xUse}</a></p>
    <table class="checktable"><thead><tr><th>${t.lookFor}</th><th>${t.gotIt}</th><th>${t.gettingThere}</th><th>${t.notYet}</th></tr></thead>
    <tbody>${u.assess.check.map(c => `<tr><td>${esc(c)}</td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>
    <div class="twocol2"><div class="goal"><h3>${t.exitTicket}</h3><p>${esc(u.assess.exit)}</p></div><div class="goal"><h3>${t.summative}</h3><p>${esc(u.assess.summative)}</p></div></div>
  </section>
  <section class="block noprint"><h2>${t.moreUnits}</h2><div class="unitgrid">${[...UNITS.filter(x => x.id !== u.id && x.band === u.band), ...UNITS.filter(x => x.band !== u.band && x.weeks[0].lessons[0].games.some(id => byId[id].grades.includes(u.band)))].slice(0, 3).map(x => unitCard(x, r)).join("")}</div></section>
</div>` + foot({t, rel: r, scripts: ["js/site.js"]}));
    }
  }

  /* assessment: hub, rubrics, checklist, exit tickets */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}assessment/`;
    urls.push(url);
    const bandText = k => k.bands.map(b => lab("grades", b)).join(", ");
    const tool = (href, title, text, cta) => `<a class="toolcard" href="${href}"><h3>${title}</h3><p>${text}</p><span class="btn primary">${cta}</span></a>`;
    write(`${P}assessment/index.html`, head({t, lang, title: `${t.assessTitle}: Free PE Rubrics, Checklists, and Exit Tickets | ${t.siteName}`, desc: t.assessLede, url, image: SITE + "assets/og.png", rel}) + `
<div class="wrap assesshub"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navAssess}</span></nav>
  <h1>${t.assessTitle}</h1><p class="lede">${t.assessLede}</p>
  <div class="toolgrid">
    ${tool(`${rel}assessment/checklist/`, t.ckTitle, t.ckLede, t.ckOpen)}
    ${tool(`${rel}assessment/exit-tickets/`, t.xTitle, t.xLede, t.xOpen)}
    ${tool("#rubrics", t.rubricsTitle, t.rubricsLede, t.rubricsSee)}
  </div>
  <section class="block" id="rubrics"><h2>${t.rubricsTitle}</h2>
    <div class="unitgrid">${SKILLS.map(k => `<a class="unitcard rubriccard" href="${rel}assessment/rubrics/${k.id}/"><img src="${rel}assets/img/${k.art}.webp" alt="" width="80" height="94" loading="lazy"><span class="badge kind">${t.grades} ${bandText(k)}</span><h3>${esc(k.name)}</h3><p>${k.cues.map(esc).join(" &middot; ")}</p></a>`).join("")}</div>
  </section>
  <section class="block"><h2>${t.unitChecklists}</h2><p>${t.unitChecklistsLede}</p><ul class="unitlinks">${UNITS.map(u => `<li><a href="${rel}units/${u.id}/#assess"><span class="badge g${u.band}">${lab("grades", u.band)}</span> ${esc(u.title)}</a></li>`).join("")}</ul></section>
</div>` + foot({t, rel, scripts: ["js/site.js"]}));

    for (const k of SKILLS) {
      const r = P ? "../../../../" : "../../../";
      const kurl = `${base}assessment/rubrics/${k.id}/`;
      urls.push(kurl);
      const practice = games.filter(g => g.skills.includes(k.tag) && g.grades.some(b => k.bands.includes(b))).sort((a, b) => b.skills.indexOf(k.tag) === 0 ? 1 : -1).slice(0, 6);
      const title = `${k.name} Rubric and Skill Cues for PE`;
      const desc = `Free ${k.name.toLowerCase()} rubric for PE, grades ${bandText(k)}: 4 critical cues, a 4 level scoring rubric, common errors, a printable checklist, and games to practice.`;
      const kjson = [{"@context": "https://schema.org", "@type": "LearningResource", name: title, description: desc, url: kurl, learningResourceType: "Rubric", educationalLevel: `Grades ${bandText(k)}`, inLanguage: lang, isAccessibleForFree: true,
        educationalAlignment: [{"@type": "AlignmentObject", alignmentType: "assesses", educationalFramework: "SHAPE America National Physical Education Standards (2024)", targetName: `Standard ${k.standard}`, targetDescription: std(k.standard)}]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{"@type": "ListItem", position: 1, name: t.navAssess, item: url}, {"@type": "ListItem", position: 2, name: k.name, item: kurl}]}];
      write(`${P}assessment/rubrics/${k.id}/index.html`, head({t, lang, title: `${title} | ${t.siteName}`, desc, url: kurl, image: SITE + "assets/og.png", rel: r, jsonld: kjson}) + `
<div class="wrap rubric">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}assessment/">${t.navAssess}</a> / <span>${esc(k.name)}</span></nav>
  <header class="game-hero">
    <div>
      <div class="badges"><span class="badge kind">${t.grades} ${bandText(k)}</span><span class="badge kind">${t.standard} ${k.standard}</span></div>
      <h1>${esc(k.name)} ${t.rubricWord}</h1>
      <p class="lede">${desc}</p>
      <div class="actions noprint"><button type="button" class="btn" data-print>${t.print}</button><a class="btn" href="${r}assessment/checklist/?skill=${k.id}">${t.ckUse}</a><a class="btn" href="${r}assessment/exit-tickets/?skill=${k.id}">${t.xUse}</a><a class="btn" href="${r}posters/${k.id}/">${t.printPoster}</a></div>
    </div>
    <img class="heroimg" src="${r}assets/img/${k.art}.webp" alt="" width="360" height="420">
  </header>
  <section class="block"><h2>${t.criticalCues}</h2>
    <ol class="cuegrid">${k.cues.map((c, i) => `<li><b>${esc(c)}</b><span>${esc(k.detail[i])}</span></li>`).join("")}</ol>
  </section>
  <section class="block"><h2>${t.rubricTable}</h2>
    <table class="rubtable"><thead><tr>${LEVELS.map((l, i) => `<th><span>${i + 1}</span> ${l}</th>`).join("")}</tr></thead><tbody><tr>${k.levels.map(x => `<td>${esc(x)}</td>`).join("")}</tr></tbody></table>
  </section>
  <section class="block twocol2">
    <div class="goal"><h3>${t.commonErrors}</h3><ul>${k.errors.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="goal"><h3>${t.quickCheck}</h3><table class="checktable mini"><thead><tr><th>${t.cue}</th><th>${t.yes}</th><th>${t.notYet}</th></tr></thead><tbody>${k.cues.map(c => `<tr><td>${esc(c)}</td><td></td><td></td></tr>`).join("")}</tbody></table></div>
  </section>
  ${practice.length ? `<section class="block noprint"><h2>${t.practiceGames}</h2><div class="grid">${practice.map(g => card(g, t, r)).join("")}</div></section>` : ""}
</div>` + foot({t, rel: r, scripts: ["js/site.js"]}));
    }

    const r2 = P ? "../../../" : "../../";
    urls.push(`${base}assessment/checklist/`);
    write(`${P}assessment/checklist/index.html`, head({t, lang, title: `${t.ckTitle}: Free PE Skills Assessment Checklist for Tablets | ${t.siteName}`, desc: t.ckLede, url: `${base}assessment/checklist/`, image: SITE + "assets/og.png", rel: r2}) + `
<div class="wrap checklist">
  <nav class="crumbs noprint"><a href="${r2}${PFX}">${t.allGames}</a> / <a href="${r2}assessment/">${t.navAssess}</a> / <span>${t.ckTitle}</span></nav>
  <h1 class="noprint">${t.ckTitle}</h1><p class="lede noprint">${t.ckLede}</p>
  <div class="ckbar noprint">
    <label>${t.ckClass} <select id="ckclass"></select></label>
    <label>${t.ckNew} <span class="inl"><input id="ckname" placeholder="Class 2"><button type="button" class="btn" id="ckadd">${t.ckAdd}</button></span></label>
    <label>${t.ckWhat} <select id="cktool"></select></label>
    <label>${t.ckNum} <input id="cknum" type="number" min="1" max="60" value="24"></label>
    <button type="button" class="linkbtn" id="ckrostertoggle">${t.ckRoster}</button>
  </div>
  <div id="ckrosterwrap" class="noprint" hidden><textarea id="ckroster" rows="5" placeholder="Ana&#10;Ben&#10;Chloe"></textarea><p class="hint">${t.ckRosterHint}</p></div>
  <p class="cklegend noprint"><span class="mk m1">Not yet</span><span class="mk m2">Getting there</span><span class="mk m3">Got it</span> ${t.ckTap}</p>
  <h2 id="cktitle"></h2>
  <div class="ckwrap"><table class="ckgrid" id="ckgrid"></table></div>
  <p id="ckstats" class="noprint"></p>
  <div class="actions noprint"><button type="button" class="btn" id="ckcsv">${t.ckCsv}</button><button type="button" class="btn" id="ckprint">${t.print}</button><button type="button" class="linkbtn" id="ckclear">${t.ckClear}</button></div>
  <p class="hint noprint">${t.ckPrivacy}</p>
</div>` + foot({t, rel: r2, scripts: ["js/skills.js", "js/units.js", "js/assess.js"]}));

    urls.push(`${base}assessment/exit-tickets/`);
    write(`${P}assessment/exit-tickets/index.html`, head({t, lang, title: `${t.xTitle}: Free Printable PE Exit Tickets | ${t.siteName}`, desc: t.xLede, url: `${base}assessment/exit-tickets/`, image: SITE + "assets/og.png", rel: r2}) + `
<div class="wrap exits">
  <nav class="crumbs noprint"><a href="${r2}${PFX}">${t.allGames}</a> / <a href="${r2}assessment/">${t.navAssess}</a> / <span>${t.xTitle}</span></nav>
  <h1 class="noprint">${t.xTitle}</h1><p class="lede noprint">${t.xLede}</p>
  <div class="ckbar noprint">
    <label>${t.xType} <select id="xtype"><option value="skill">${t.xSkill}</option><option value="unit">${t.xUnit}</option><option value="general">${t.xGeneral}</option></select></label>
    <label><span>&nbsp;</span><select id="xsrc"></select><select id="xgen" hidden></select></label>
    <button type="button" class="btn primary" id="xprint">${t.xPrint}</button>
  </div>
  <div class="tickets" id="tickets"></div>
</div>` + foot({t, rel: r2, scripts: ["js/skills.js", "js/units.js", "js/assess.js"]}));
  }

  /* skill cue posters */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}posters/`;
    urls.push(url);
    const all = [...SKILLS, ...POSTER_EXTRAS];
    const bandText = k => k.bands.map(b => lab("grades", b)).join(", ");
    const poster = (k, r) => `<article class="poster" data-id="${k.id}">
      <header><img class="plogo" src="${r}assets/img/head.webp" alt="" width="40" height="40"><span>${t.siteName}</span></header>
      <h2>${esc(k.name)}</h2>
      <div class="pbody"><img class="part" src="${r}assets/img/${k.art}.webp" alt="" width="360" height="420">
      <ol>${k.cues.map((c, i) => `<li><b>${esc(c)}</b><span>${esc(k.detail[i])}</span></li>`).join("")}</ol></div>
      <div class="pfoot">${SKILLS.includes(k) ? t.posterFoot : t.posterFoot2}</div>
    </article>`;
    write(`${P}posters/index.html`, head({t, lang, title: `${t.postersTitle}: Free Printable PE Skill Cue Posters | ${t.siteName}`, desc: t.postersLede, url, image: SITE + "assets/og.png", rel}) + `
<div class="wrap posters"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navPosters}</span></nav>
  <h1>${t.postersTitle}</h1><p class="lede">${t.postersLede}</p>
  <div class="actions"><a class="btn primary" href="${rel}posters/all/">${t.printAllPosters}</a></div>
  <div class="postergrid">${all.map(k => `<a class="posterthumb" href="${rel}posters/${k.id}/"><div class="pscale">${poster(k, rel)}</div><span><b>${esc(k.name)}</b><small>${t.grades} ${bandText(k)}</small></span></a>`).join("")}</div>
</div>` + foot({t, rel, scripts: ["js/site.js"]}));
    for (const k of all) {
      const r = P ? "../../../" : "../../";
      const purl = `${base}posters/${k.id}/`;
      urls.push(purl);
      const isSkill = SKILLS.includes(k);
      const desc = `Free printable ${k.name.toLowerCase()} poster for PE with ${k.cues.length} cues: ${k.cues.join(", ")}. Letter size, color or black and white, with the Whistle referee cat.`;
      write(`${P}posters/${k.id}/index.html`, head({t, lang, title: `${k.name} Poster for PE: ${k.cues.join(", ")} | ${t.siteName}`, desc, url: purl, image: SITE + "assets/og.png", rel: r}) + `
<div class="wrap posterpage">
  <nav class="crumbs noprint"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}posters/">${t.navPosters}</a> / <span>${esc(k.name)}</span></nav>
  <div class="posterbar noprint"><div><h1>${esc(k.name)} ${t.posterWord}</h1><p class="lede">${desc}</p></div>
    <div class="actions"><button type="button" class="btn primary" data-print>${t.printPoster}</button><button type="button" class="btn" id="bw" aria-pressed="false">${t.blackWhite}</button>${isSkill ? `<a class="btn" href="${r}assessment/rubrics/${k.id}/">${t.seeRubric}</a>` : ""}</div></div>
  <div class="posterwrap">${poster(k, r)}</div>
</div>
<script>document.getElementById("bw").onclick = function(){ const on = document.body.classList.toggle("bw"); this.setAttribute("aria-pressed", on); };</script>` + foot({t, rel: r, scripts: ["js/site.js"]}));
    }
    const r3 = P ? "../../../" : "../../";
    write(`${P}posters/all/index.html`, head({t, lang, title: `${t.printAllPosters} | ${t.siteName}`, desc: t.postersLede, url: `${base}posters/all/`, image: SITE + "assets/og.png", rel: r3, noindex: true}) + `
<div class="wrap posterpage"><div class="posterbar noprint"><div><h1>${t.printAllPosters}</h1><p class="lede">${all.length} ${t.posterPages}</p></div><div class="actions"><button type="button" class="btn primary" data-print>${t.printPoster}</button><button type="button" class="btn" id="bw" aria-pressed="false">${t.blackWhite}</button></div></div>
${all.map(k => `<div class="posterwrap">${poster(k, r3)}</div>`).join("")}</div>
<script>document.getElementById("bw").onclick = function(){ const on = document.body.classList.toggle("bw"); this.setAttribute("aria-pressed", on); };</script>` + foot({t, rel: r3, scripts: ["js/site.js"]}));
  }

  /* teacher resources: sub plans, rainy day lessons, parent letters */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}teacher-resources/`;
    urls.push(url);
    const byId = Object.fromEntries(games.map(g => [g.id, g]));
    const gradeName = b => `${t.grades} ${lab("grades", b)}`;
    const gameBlock = (id, r, label, mins) => { const g = byId[id]; return `<article class="subgame"><h3><span>${label}${mins ? ` &middot; ${mins} ${t.min}` : ""}</span> <a href="${r}${PFX}games/${id}/">${esc(g.name)}</a></h3><p class="lede">${esc(g.tagline)}</p>
      <p><b>${t.equipment}:</b> ${g.equipment.map(e => lab("equipment", e)).join(", ")}</p>
      <div class="subcols"><div><h4>${t.setUp}</h4><ol>${g.setup.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div><div><h4>${t.howToPlay}</h4><ol>${g.play.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div></div>
      <p class="safety"><b>${t.safetyWord}:</b> ${g.safety.map(esc).join(" ")}</p></article>`; };
    const card3 = (href, title, text) => `<a class="toolcard" href="${href}"><h3>${title}</h3><p>${text}</p></a>`;
    write(`${P}teacher-resources/index.html`, head({t, lang, title: `${t.resTitle}: PE Sub Plans, Rainy Day Lessons, Parent Letters | ${t.siteName}`, desc: t.resLede, url, image: SITE + "assets/og.png", rel}) + `
<div class="wrap reshub"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navTeachers}</span></nav>
  <h1>${t.resTitle}</h1><p class="lede">${t.resLede}</p>
  <section class="block"><h2>${t.subTitle}</h2><p>${t.subLede}</p><div class="toolgrid four">${SUB_PLANS.map(pl => card3(`${rel}teacher-resources/sub-plans/${pl.band}/`, `${gradeName(pl.band)}`, pl.games.map(id => esc(byId[id].name)).join(", "))).join("")}</div></section>
  <section class="block"><h2>${t.rainyTitle}</h2><p>${t.rainyLede}</p><div class="toolgrid four">${RAINY_DAY.map(pl => card3(`${rel}teacher-resources/rainy-day-pe/#${pl.band}`, `${gradeName(pl.band)}: ${esc(pl.title)}`, pl.games.map(id => esc(byId[id].name)).join(", "))).join("")}</div></section>
  <section class="block"><h2>${t.lettersTitle}</h2><p>${t.lettersLede}</p><div class="toolgrid">${LETTERS.map(l => card3(`${rel}teacher-resources/parent-letters/${l.id}/`, esc(l.title), esc(l.lede))).join("")}</div></section>
  <section class="block"><h2>${t.moreTools}</h2><div class="toolgrid">${card3(`${rel}cards/`, t.navCards, t.cardsLede)}${card3(`${rel}posters/`, t.postersTitle, t.postersLede)}${card3(`${rel}assessment/checklist/`, t.ckTitle, t.ckLede)}</div></section>
</div>` + foot({t, rel, scripts: ["js/site.js"]}));

    for (const pl of SUB_PLANS) {
      const r = P ? "../../../../" : "../../../";
      const surl = `${base}teacher-resources/sub-plans/${pl.band}/`;
      urls.push(surl);
      const title = `Emergency PE Sub Plans for ${gradeName(pl.band)}`;
      const desc = `A free, printable emergency PE sub plan for ${gradeName(pl.band).toLowerCase()}: gym rules for the substitute, a timed lesson with ${pl.games.length} easy games written out in full, and a sub report form. Low equipment, no prep.`;
      const mins = [5, ...pl.games.map(() => 10), 5];
      write(`${P}teacher-resources/sub-plans/${pl.band}/index.html`, head({t, lang, title: `${title} | ${t.siteName}`, desc, url: surl, image: SITE + "assets/og.png", rel: r}) + `
<div class="wrap subplan">
  <nav class="crumbs noprint"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}teacher-resources/">${t.navTeachers}</a> / <span>${title}</span></nav>
  <h1>${title}</h1><p class="lede">${desc}</p>
  <div class="actions noprint"><button type="button" class="btn primary" data-print>${t.printPlan}</button><a class="btn" href="${r}cards/?ids=${[pl.warm, ...pl.games, pl.cool].join(",")}">${t.printPlanCards}</a></div>
  <section class="block"><h2>${t.subInfo}</h2><table class="filltable">${t.subFields.map(f => `<tr><th>${f}</th><td></td></tr>`).join("")}</table></section>
  <section class="block"><h2>${t.gymRules}</h2><ol class="rules">${SUB_RULES.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="note"><b>${t.tipWord}:</b> ${esc(pl.note)}</p></section>
  <section class="block"><h2>${t.lessonPlan}</h2>
    <ol class="timeline">${[[t.warmUp, pl.warm], ...pl.games.map(id => [t.gameWord, id]), [t.coolDown, pl.cool]].map(([lab, id], i) => `<li><b>${mins[i]} ${t.min}</b> ${lab}: ${esc(byId[id].name)}</li>`).join("")}</ol>
    ${gameBlock(pl.warm, r, t.warmUp, 5)}${pl.games.map(id => gameBlock(id, r, t.gameWord, 10)).join("")}${gameBlock(pl.cool, r, t.coolDown, 5)}
  </section>
  <section class="block report"><h2>${t.subReport}</h2><table class="filltable tall">${t.reportFields.map(f => `<tr><th>${f}</th><td></td></tr>`).join("")}</table></section>
  <p class="noprint">${t.otherBands} ${SUB_PLANS.filter(x => x.band !== pl.band).map(x => `<a href="${r}teacher-resources/sub-plans/${x.band}/">${gradeName(x.band)}</a>`).join(" &middot; ")}</p>
</div>` + foot({t, rel: r, scripts: ["js/site.js"]}));
    }

    {
      const r = P ? "../../../" : "../../";
      const rurl = `${base}teacher-resources/rainy-day-pe/`;
      urls.push(rurl);
      write(`${P}teacher-resources/rainy-day-pe/index.html`, head({t, lang, title: `${t.rainyTitle}: Indoor and Classroom PE Lessons for K-12 | ${t.siteName}`, desc: t.rainyLede, url: rurl, image: SITE + "assets/og.png", rel: r}) + `
<div class="wrap rainy">
  <nav class="crumbs noprint"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}teacher-resources/">${t.navTeachers}</a> / <span>${t.rainyTitle}</span></nav>
  <h1>${t.rainyTitle}</h1><p class="lede">${t.rainyLede}</p>
  <div class="actions noprint"><button type="button" class="btn" data-print>${t.print}</button><a class="btn" href="${r}${PFX}browse/small-space/">${t.allSmallSpace}</a></div>
  ${RAINY_DAY.map(pl => `<section class="block rainyplan" id="${pl.band}"><h2>${gradeName(pl.band)}: ${esc(pl.title)}</h2><p class="note"><b>${t.tipWord}:</b> ${esc(pl.tip)}</p>
    ${gameBlock(pl.warm, r, t.warmUp, 5)}${pl.games.map(id => gameBlock(id, r, t.gameWord, 10)).join("")}${gameBlock(pl.cool, r, t.coolDown, 5)}</section>`).join("")}
</div>` + foot({t, rel: r, scripts: ["js/site.js"]}));
    }

    {
      const r = P ? "../../../" : "../../";
      const lurl = `${base}teacher-resources/parent-letters/`;
      urls.push(lurl);
      write(`${P}teacher-resources/parent-letters/index.html`, head({t, lang, title: `${t.lettersTitle}: Free PE Parent Letter Templates | ${t.siteName}`, desc: t.lettersLede, url: lurl, image: SITE + "assets/og.png", rel: r}) + `
<div class="wrap"><nav class="crumbs"><a href="${r}${PFX}">${t.allGames}</a> / <a href="${r}teacher-resources/">${t.navTeachers}</a> / <span>${t.lettersTitle}</span></nav>
  <h1>${t.lettersTitle}</h1><p class="lede">${t.lettersLede}</p>
  <div class="toolgrid">${LETTERS.map(l => card3(`${r}teacher-resources/parent-letters/${l.id}/`, esc(l.title), esc(l.lede))).join("")}</div></div>` + foot({t, rel: r, scripts: ["js/site.js"]}));
      const fmt = body => body.split("\n\n").map(par => {
        const lines = par.split("\n");
        const fill = x => esc(x).replace(/\{(teacher|school|email|date|grade)\}/g, (_, k) => `<span class="fld" data-f="${k}">${t.fieldHints[k]}</span>`).replace(/\[ \]/g, '<span class="box"></span>');
        if (lines.every(x => x.startsWith("- "))) return `<ul>${lines.map(x => `<li>${fill(x.slice(2))}</li>`).join("")}</ul>`;
        if (lines.length > 1 && lines.slice(1).every(x => x.startsWith("- "))) return `<p>${fill(lines[0])}</p><ul>${lines.slice(1).map(x => `<li>${fill(x.slice(2))}</li>`).join("")}</ul>`;
        return `<p>${lines.map(fill).join("<br>")}</p>`;
      }).join("");
      for (const l of LETTERS) {
        const r2 = P ? "../../../../" : "../../../";
        const u2 = `${base}teacher-resources/parent-letters/${l.id}/`;
        urls.push(u2);
        write(`${P}teacher-resources/parent-letters/${l.id}/index.html`, head({t, lang, title: `${l.title}: Free Editable Template | ${t.siteName}`, desc: `${l.lede} Free, editable, and printable. Type your name and school once and every letter fills in.`, url: u2, image: SITE + "assets/og.png", rel: r2}) + `
<div class="wrap letterpage">
  <nav class="crumbs noprint"><a href="${r2}${PFX}">${t.allGames}</a> / <a href="${r2}teacher-resources/">${t.navTeachers}</a> / <a href="${r2}teacher-resources/parent-letters/">${t.lettersTitle}</a> / <span>${esc(l.title)}</span></nav>
  <h1 class="noprint">${esc(l.title)}</h1><p class="lede noprint">${esc(l.lede)}</p>
  <div class="ckbar noprint">${["teacher", "school", "email", "date", "grade"].filter(k => l.body.includes(`{${k}}`)).map(k => `<label>${t.fieldLabels[k]} <input data-in="${k}" placeholder="${t.fieldHints[k]}"></label>`).join("")}<button type="button" class="btn primary" data-print>${t.print}</button></div>
  <p class="hint noprint">${t.letterHint}</p>
  <article class="letter" contenteditable="true" spellcheck="true">${fmt(l.body)}</article>
  <p class="noprint">${t.moreLetters} ${LETTERS.filter(x => x.id !== l.id).map(x => `<a href="${r2}teacher-resources/parent-letters/${x.id}/">${esc(x.title)}</a>`).join(" &middot; ")}</p>
</div>
<script>(function(){
  var KEY = "playbook.teacher", d = {}; try { d = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e){}
  function show(){ document.querySelectorAll(".fld").forEach(function(s){ var v = d[s.dataset.f]; s.textContent = v || s.getAttribute("data-hint"); s.classList.toggle("blank", !v); }); }
  document.querySelectorAll(".fld").forEach(function(s){ s.setAttribute("data-hint", s.textContent); });
  document.querySelectorAll("[data-in]").forEach(function(i){ i.value = d[i.dataset.in] || ""; i.addEventListener("input", function(){ d[i.dataset.in] = i.value; localStorage.setItem(KEY, JSON.stringify(d)); show(); }); });
  show();
})();</script>` + foot({t, rel: r2, scripts: ["js/site.js"]}));
      }
    }
  }

  /* cards */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}cards/`;
    urls.push(url);
    write(`${P}cards/index.html`, head({t, lang, title: `${t.cardsTitle} | ${t.siteName}`, desc: t.cardsLede, url, image: SITE + "assets/og.png", rel}) +
      `<div class="wrap cardspage">
        <div class="cardsbar noprint"><div><h1>${t.cardsTitle}</h1><p class="lede">${t.cardsLede}</p></div>
          <div class="cardsbtns"><a class="btn" href="?all=1">${t.cardsAllBtn}</a><a class="btn" href="?saved=1">${t.cardsSavedBtn}</a><button class="btn primary" type="button" id="doPrint">${t.cardsPrintBtn}</button></div></div>
        <p id="cardsCount" class="noprint"></p>
        <div id="cards"></div>
      </div>` + foot({t, rel, scripts: [...DATA, "js/court.js", "js/cards.js"]}));
  }

  /* adaptive PE guide */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}adaptive-pe/`;
    urls.push(url);
    const coll = slug => COLLECTIONS.find(c => c.slug === slug);
    const counts = k => games.filter(g => g.access.includes(k)).length;
    const jsonld = [{"@context": "https://schema.org", "@type": "Article", headline: "Adaptive PE: How to Include Every Student in PE Games", url, inLanguage: lang, publisher: {"@type": "Organization", name: t.siteName, url: base}, image: SITE + "assets/og.png"}];
    write(`${P}adaptive-pe/index.html`, head({t, lang, title: `Adaptive PE: How to Include Every Student in PE Games | ${t.siteName}`, desc: "A practical adaptive PE guide for K-12 teachers: the STEP method, ideas for students with mobility, vision, hearing, and sensory needs, equipment lists, and games that adapt easily.", url, image: SITE + "assets/og.png", rel, jsonld}) + `
<div class="wrap about adaptive"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navAdaptive}</span></nav>
  <h1>Adaptive PE: including every student</h1>
  <div class="aboutgrid"><div>
    <p class="lede">Every game in the Playbook has an "Including every student" section with ideas for mobility, vision, hearing, and sensory needs. This guide explains the thinking behind those ideas so you can adapt any activity on the spot.</p>
    <h2>Start with the goal, not the rule</h2>
    <p>Ask what the game is really teaching: dodging, sending an object to a target, teamwork, or fitness. Keep that goal for every student and change whatever else gets in the way. A student who rolls a ball down a ramp to a target is still learning aim and force.</p>
    <h2>The STEP method</h2>
    <p>When an activity does not work for a student, change one of four things:</p>
    <ul class="plain">
      <li><b>Space:</b> make the area smaller or larger, shorten distances, add safe zones, or mark boundaries with tape the student can feel.</li>
      <li><b>Task:</b> change how the skill is done, such as rolling instead of throwing, walking instead of running, or more time.</li>
      <li><b>Equipment:</b> use lighter, larger, softer, brighter, or sound-making equipment, ramps, noodles for reach, or chairs for support.</li>
      <li><b>People:</b> change group size, add a partner or peer buddy, or give a role that still affects the outcome.</li>
    </ul>
    <h2>Mobility</h2>
    <ul class="plain">
      <li>Let students choose how to travel. Wheeling, walking, or moving with a partner all count.</li>
      <li>Pool noodles extend reach for tagging and blocking. Ramps and chutes let students send balls and beanbags.</li>
      <li>Give every exercise a seated version, and count effort rather than reps.</li>
      <li>Avoid side jobs like "permanent scorekeeper." If a student keeps score, rotate the role through the class.</li>
    </ul>
    <h2>Vision</h2>
    <ul class="plain">
      <li>Use bell balls, beeping targets, and bright, high-contrast equipment.</li>
      <li>Pair with a sighted guide using a short tether or an offered elbow.</li>
      <li>Walk the space before play, and describe what you show.</li>
      <li>Say the student's name before passing, and use a clap to mark a target.</li>
    </ul>
    <h2>Hearing</h2>
    <ul class="plain">
      <li>Pair every whistle with a visual signal: a raised hand, a flag, or the lights flicking off and on.</li>
      <li>Demonstrate first, face the student when you speak, and post the rules where they can be seen.</li>
      <li>For music games, show the stop with a scarf drop or let students feel the beat through the floor.</li>
    </ul>
    <h2>Sensory and attention</h2>
    <ul class="plain">
      <li>Preview new games, and show the steps on a picture card.</li>
      <li>Say how long an activity lasts and give a warning before changes.</li>
      <li>Offer a calm spot at the edge, noise-reducing headphones, and smaller group versions.</li>
      <li>Short rounds with a clear start and end help every student, not only those with attention needs.</li>
    </ul>
    <h2>Equipment worth having</h2>
    <p>Pool noodles, bell balls, a portable ramp or slide, oversized and foam balls, balloons and beach balls, floor tape, scarves, scooter boards, colored cards, and a light-up or flag signal.</p>
    <h2>Games that adapt easily</h2>
    <ul class="plain">
      <li><a href="${rel}${PFX}browse/${coll("seated-pe-games").slug}/">Seated and wheelchair-friendly games</a> (${counts("seated")})</li>
      <li><a href="${rel}${PFX}browse/${coll("low-stimulation-pe-games").slug}/">Calm and lower stimulation games</a> (${counts("calm")})</li>
      <li><a href="${rel}${PFX}browse/${coll("non-contact-pe-games").slug}/">Non-contact games</a> (${counts("noncontact")})</li>
      <li><a href="${rel}?access=lowvision">Games easy to adapt for low vision</a> (${counts("lowvision")})</li>
    </ul>
    <p class="note">These ideas are general teaching suggestions. Each student's IEP or 504 plan, and their family and therapists, are the best guide to what works for them.</p>
  </div><img class="aboutimg" src="${rel}assets/img/ref/direction.webp" alt="The referee cat pointing the way" width="360" height="420"></div>
</div>` + foot({t, rel}));
  }

  /* about */
  if (lang === "en") {
    const rel = P ? "../../" : "../";
    const url = `${base}about/`;
    urls.push(url);
    const count = k => games.filter(g => g.grades.includes(k)).length;
    const classic = games.filter(g => g.kind === "classic").length;
    write(`${P}about/index.html`, head({t, lang, title: `About | ${t.siteName}`, desc: t.siteDesc, url, image: SITE + "assets/og.png", rel}) + `
<div class="wrap about"><nav class="crumbs"><a href="${rel}${PFX}">${t.allGames}</a> / <span>${t.navAbout}</span></nav>
  <h1>About the Playbook</h1>
  <div class="aboutgrid"><div>
    <p class="lede">Whistle Playbook is a free library of physical education games for K-12 teachers. Every game is written to be taught tomorrow: a court diagram, setup steps, teaching cues, safety notes, and four ready-made adaptations.</p>
    <h2>What's inside</h2>
    <ul class="plain"><li><b>${games.length} games</b>: ${classic} classic games written in our own words, and ${games.length - classic} Playbook originals.</li>${ctx.X.GRADES.map(([k, l]) => `<li><b>Grades ${l}</b>: ${count(k)} games</li>`).join("")}</ul>
    <h2>How the filters work</h2>
    <p>Pick as many options as you like. Within a group, any match counts. Equipment works the other way: choose everything you have, and you will see only games that need nothing else.</p>
    <h2>Printable cards</h2>
    <p>Every game has a printable card with the diagram, rules, and cues. Print one, your saved games, or a whole filtered list from the <a href="${rel}cards/">cards page</a>.</p>
    <h2>Standards</h2>
    <p>Games are tagged to the 2024 SHAPE America National Physical Education Standards:</p>
    <ul class="plain">${Object.entries(STANDARDS).map(([n, s]) => `<li><b>Standard ${n}.</b> ${s.text}</li>`).join("")}</ul>
    <h2>Projector mode</h2>
    <p>Every game has a projector mode for teaching from the big screen: a court diagram that plays the movement, step by step directions, a timer with rotation rounds, random teams, a scoreboard, and a freeze signal with a whistle. Open any game and press Projector mode. Keys: arrows, Space, T, and F.</p>
    <h2>Coming next</h2>
    <ul class="plain"><li><b>Assessment tools</b>, skill cue posters, and teacher resources such as sub plans.</li><li><b>More games</b> and a Spanish version.</li></ul>
    <h2>Sister site</h2>
    <p>Want to explain the real sport behind a game? <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a> covers the rules of 49 sports with a referee cat to explain every call.</p>
  </div><img class="aboutimg" src="${rel}assets/img/ref/point.webp" alt="The referee cat pointing" width="360" height="420"></div>
</div>` + foot({t, rel}));
  }

  /* projector lesson mode, one page per game (not indexed) */
  for (const g of games) {
    const T = t.teach, rel3 = (P ? "../" : "") + "../../../";
    const data = {id: g.id, name: g.name, tagline: g.tagline, minutes: g.minutes, intensity: g.intensity, players: g.players, grades: gradeText(g),
      equipLabels: g.equipment.map(e => lab("equipment", e)), ican: g.ican, setup: g.setup, play: g.play, cues: g.cues, safety: g.safety,
      variations: g.variations, question: g.question, guide: g.guide, diagram: g.diagram};
    write(`${P}games/${g.id}/teach/index.html`, `<!DOCTYPE html>
<html lang="${LANGS[lang].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(g.name)}: ${T.title} | ${t.siteName}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="${rel3}assets/img/head.webp">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${rel3}css/teach.css">
</head>
<body>
<header class="tbar">
  <a class="tback" href="../" aria-label="${T.back}"><img src="${rel3}assets/img/head.webp" alt="" width="40" height="40"><span><b>${esc(g.name)}</b><small>${t.grades} ${gradeText(g)} &middot; ${g.minutes} ${t.minutes}</small></span></a>
  <button type="button" class="tmini" id="tmini" hidden><span>${T.timer}</span><b>0:00</b></button>
  <button type="button" class="smini" id="smini" hidden aria-label="${T.score}"></button>
  <nav class="tools">
    <button type="button" data-open="timer" aria-pressed="false">${T.timer}</button>
    <button type="button" data-open="teams" aria-pressed="false">${T.teams}</button>
    <button type="button" data-open="score" aria-pressed="false">${T.score}</button>
    <button type="button" class="freezebtn" id="freezeBtn">${T.freeze}</button>
  </nav>
</header>
<main class="stage">
  <section class="courtbox">
    <div id="court"></div>
    <div class="cctrl"><button type="button" class="tbtn primary" id="anim" aria-pressed="false">${T.playCourt}</button><button type="button" class="tbtn" id="resetCourt">${T.resetCourt}</button><button type="button" class="tbtn" id="speed">${T.speedNormal}</button></div>
  </section>
  <section class="slides">
    <div class="tabs" id="tabs" role="tablist"></div>
    <div class="slidebody" id="slidebody" aria-live="polite"></div>
    <div class="snav"><button type="button" class="tbtn" id="prev">${T.prev}</button><span id="slidecount"></span><button type="button" class="tbtn primary" id="next">${T.next}</button></div>
  </section>
</main>
<footer class="tfoot">
  <button type="button" class="tlink" id="sound"></button>
  <button type="button" class="tlink" id="fs">${T.full}</button>
  <button type="button" class="tlink" id="help">${T.keysBtn}</button>
  <p id="keys" hidden>${T.keys}</p>
  <a class="tlink" href="../">${T.back}</a>
</footer>
<div class="panels" id="panels" hidden>
  <section class="panel" id="p-timer" hidden aria-label="${T.timer}">
    <button type="button" class="pclose" aria-label="${T.close}">${T.close}</button>
    <p class="tround" id="tround"></p>
    <div class="tbig" id="tbig">0:00</div>
    <div class="trow"><button type="button" class="tbtn primary huge" id="tstart">${T.start}</button><button type="button" class="tbtn huge" id="treset">${T.reset}</button></div>
    <div class="tset">
      <div><span>${T.length}</span><button type="button" class="chipbtn" data-adj="-60">-1 ${T.min}</button><button type="button" class="chipbtn" data-adj="-10">-10</button><b id="tlen"></b><button type="button" class="chipbtn" data-adj="10">+10</button><button type="button" class="chipbtn" data-adj="60">+1 ${T.min}</button></div>
      <div class="presets" id="presets"></div>
      <div><span>${T.rounds}</span><button type="button" class="chipbtn" data-rounds="-1">-</button><b id="trounds"></b><button type="button" class="chipbtn" data-rounds="1">+</button><span>${T.rest}</span><button type="button" class="chipbtn" data-rest="-1">-</button><b id="trest"></b><button type="button" class="chipbtn" data-rest="1">+</button></div>
    </div>
  </section>
  <section class="panel" id="p-teams" hidden aria-label="${T.teams}">
    <button type="button" class="pclose" aria-label="${T.close}">${T.close}</button>
    <h2>${T.teams}</h2>
    <div class="tform">
      <label>${T.students} <input type="number" id="nstudents" min="2" max="60"></label>
      <label>${T.numTeams} <input type="number" id="nteams" min="2" max="8"></label>
      <button type="button" class="tbtn primary" id="maketeams">${T.makeTeams}</button>
      <button type="button" class="tlink" id="rosterToggle">${T.useNames}</button>
    </div>
    <div id="rosterwrap" hidden><textarea id="roster" rows="4" placeholder="Ana&#10;Ben&#10;Chloe"></textarea><p class="hint">${T.namesHint}</p></div>
    <p class="hint">${T.numbersHint}</p>
    <div class="teamsout" id="teamsout"></div>
  </section>
  <section class="panel" id="p-score" hidden aria-label="${T.score}">
    <button type="button" class="pclose" aria-label="${T.close}">${T.close}</button>
    <div class="board" id="board"></div>
    <div class="trow small"><button type="button" class="tlink" id="sremove">${T.removeTeam}</button><button type="button" class="tlink" id="sadd">${T.addTeam}</button><button type="button" class="tlink" id="sreset">${T.reset}</button></div>
  </section>
</div>
<div class="freeze" id="freeze" hidden tabindex="-1" role="alertdialog" aria-label="${T.freezeBig}">
  <img src="${rel3}assets/img/ref/whistle.webp" alt="" width="360" height="420">
  <div><p class="fbig">${T.freezeBig}</p><p class="fsub">${T.freezeSub}</p><p class="ftap">${T.freezeTap}</p></div>
</div>
<script>window.GAME = ${JSON.stringify(data).replace(/</g, "\\u003c")};
window.T = ${JSON.stringify(Object.fromEntries(Object.entries(T)))};</script>
<script src="${rel3}js/court.js"></script>
<script src="${rel3}js/teach.js"></script>
</body>
</html>
`);
  }

  /* thumbnails */
  for (const g of games) {
    const svg = courtSVG(g, {mini: true}).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace("<defs>", `<defs><style>.pn{font:700 20px sans-serif;fill:#fff;text-anchor:middle}</style>`);
    write(`games/${g.id}/court.svg`, svg);
  }
  return urls;
}

function browseBlock(t, rel) {
  const group = key => COLLECTIONS.filter(c => c.key === key || (key === "skills" && ["equipment", "space", "origin", "access", "ids"].includes(c.key)));
  return `<section class="browseblock"><h2>${t.browseTitle}</h2><div class="browsecols">${["grades", "seasons", "skills"].map(k => `
    <div><h3>${t.browseBy[k]}</h3><ul>${group(k).map(c => `<li><a href="${rel}${PFX}browse/${c.slug}/">${coll(c).h1}</a></li>`).join("")}</ul></div>`).join("")}</div></section>`;
}

function footLinks(t, rel) {
  const group = key => COLLECTIONS.filter(c => c.key === key || (key === "skills" && ["equipment", "space", "origin", "access", "ids"].includes(c.key)));
  return `<nav class="footlinks" aria-label="${t.browseTitle}">${["grades", "seasons", "skills"].map(k => `
    <p><span>${t.browseBy[k]}:</span> ${group(k).map(c => `<a href="${rel}${PFX}browse/${c.slug}/">${coll(c).h1}</a>`).join(" &middot; ")}</p>`).join("")}</nav>`;
}

/* ---------- run ---------- */
let urls = [];
for (const lang of Object.keys(LANGS)) urls = urls.concat(buildLang(lang));

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
{
  const t = UI.en;
  write("404.html", head({t, lang: "en", title: `${t.notFound} | ${t.siteName}`, desc: t.siteDesc, url: SITE, image: SITE + "assets/og.png", rel: "/whistle-playbook/", noindex: true}) +
    `<div class="wrap"><h1 class="notfound">${t.notFound}</h1><p><a href="/whistle-playbook/">${t.allGames}</a></p></div>` + foot({t, rel: "/whistle-playbook/"}));
}
/* Remove pages for games that no longer exist. */
for (const d of fs.readdirSync(path.join(ROOT, "games"))) if (!ids.has(d)) fs.rmSync(path.join(ROOT, "games", d), {recursive: true});
console.log(`Built ${GAMES.length} games, ${urls.length} pages.`);
