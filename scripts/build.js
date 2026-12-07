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
const DATA = ["js/strings.js", "js/taxonomy.js", "js/games.js", "js/games-classic.js", "js/games-classic-2.js"];
[...DATA, "js/court.js"].forEach(load);
for (const f of fs.existsSync(path.join(ROOT, "js/i18n")) ? fs.readdirSync(path.join(ROOT, "js/i18n")) : []) load("js/i18n/" + f);
vm.runInContext("this.X = {LANGS, UI, COLLECTIONS, GRADES, STANDARDS, FILTERS, GAMES, WHISTLE_URL, labelOf, courtSVG, legendFor, GAME_TEXT: typeof GAME_TEXT === 'undefined' ? {} : GAME_TEXT};", ctx);
const {LANGS, UI, COLLECTIONS, STANDARDS, FILTERS, GAMES, WHISTLE_URL, labelOf, courtSVG, legendFor, GAME_TEXT} = ctx.X;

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

/* ---------- helpers ---------- */
function localize(g, lang) {
  const t = (GAME_TEXT[lang] || {})[g.id];
  return Object.assign({}, g, t || {}, {kind: g.kind || "original"});
}
const gradeText = g => g.grades.map(x => labelOf("grades", x)).join(", ");
const filterAttr = g => FILTERS.map(f => `data-${f.key}="${g[f.key].join(" ")}"`).join(" ");

function head({t, lang, title, desc, url, image, rel, jsonld, noindex}) {
  return `<!DOCTYPE html>
<html lang="${LANGS[lang].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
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
  <a class="brand" href="${rel}" aria-label="${t.siteName} home"><img class="avatar" src="${rel}assets/img/head.webp" alt="" width="36" height="36"><span class="brandtext">${t.siteName}<small>${t.siteTag}</small></span></a>
  <nav><a href="${rel}">${t.navGames}</a><a href="${rel}browse/">${t.navBrowse}</a><a href="${rel}cards/">${t.navCards}</a><a href="${rel}about/">${t.navAbout}</a></nav>
</div></header>
<main>`;
}
function foot({t, rel, scripts = []}) {
  return `</main>
<footer><div class="wrap">
  <p>${t.footer}</p>
  <p>${t.sister}: <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a> &middot; <a href="https://buymeacoffee.com/henryyu" target="_blank" rel="noopener">${t.coffee}</a></p>
</div></footer>
${scripts.map(s => `<script src="${rel}${s}"></script>`).join("\n")}
</body>
</html>
`;
}

function card(g, t, rel) {
  return `<a class="card" href="${rel}games/${g.id}/" data-id="${g.id}" ${filterAttr(g)} data-text="${esc([g.name, g.tagline, ...(g.also || []), ...g.skills.map(s => labelOf("skills", s)), ...g.seasons.map(s => labelOf("seasons", s))].join(" ").toLowerCase())}">
    <div class="thumb"><img src="${rel}games/${g.id}/court.svg" alt="" loading="lazy" width="1000" height="600"></div>
    <div class="cardbody">
      <div class="badges">${g.grades.map(x => `<span class="badge g${x}">${labelOf("grades", x)}</span>`).join("")}<span class="badge saved" hidden>${t.saved}</span></div>
      <h3>${esc(g.name)}</h3>
      <p class="blurb">${esc(g.tagline)}</p>
      <div class="meta"><span>${g.minutes} ${t.min}</span><span>${t.intensityLabels[g.intensity]} ${t.intensity}</span><span>${labelOf("skills", g.skills[0])}</span></div>
    </div></a>`;
}

function inCollection(g, c) {
  if (c.key === "equipment") return g.equipment.includes(c.value);
  if (c.key === "origin") return !!g.origin;
  return g[c.key].includes(c.value);
}

/* ---------- pages ---------- */
function buildLang(lang) {
  const t = UI[lang], P = LANGS[lang].path;
  const games = GAMES.map(g => localize(g, lang));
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
    const html = head({t, lang, title: `${t.siteName}: ${games.length} Free PE Games for K-12 Teachers`, desc: t.siteDesc, url, image: SITE + "assets/og.png", rel, jsonld}) + `
<div class="wrap">
  <div class="home-hero">
    <div>
      <p class="kicker">${t.heroKicker} <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a></p>
      <h1>${t.heroTitle}</h1>
      <p class="lede">${t.heroLede(games.length)}</p>
    </div>
    <figure class="ref"><img src="${rel}assets/img/referee.webp" alt="An orange tabby cat in a striped referee shirt, waving and holding a whistle" width="433" height="640">
      <figcaption class="bubble">${t.heroBubble}</figcaption></figure>
  </div>
  <div class="searchrow">
    <label class="search"><span class="sr">${t.search}</span><input id="q" type="search" placeholder="${t.search}"></label>
    <button type="button" class="chip savedchip" id="savedOnly" aria-pressed="false">${t.savedOnly}</button>
  </div>
  <details class="filters" id="filtersBox" open>
    <summary>${t.filters}</summary>
    <div id="filters">${FILTERS.map(f => `
      <div class="fgroup"><h3>${f.label}${f.mode === "subset" ? `<small>${t.subsetHint}</small>` : ""}</h3><div class="chips">
        ${f.options.map(([v, l]) => `<button type="button" class="chip" aria-pressed="false" data-k="${f.key}" data-v="${v}">${l}</button>`).join("")}
      </div></div>`).join("")}</div>
  </details>
  <div class="resultbar"><span id="count" aria-live="polite">${t.all(games.length)}</span><span class="rbtns"><button class="linkbtn" id="printThese" type="button">${t.printThese}</button><button class="linkbtn" id="clear" type="button" hidden>${t.clearAll}</button></span></div>
  <div class="grid" id="grid">${games.map(g => card(g, t, rel)).join("")}</div>
  <p class="empty" id="empty" hidden>${t.empty}</p>
  ${browseBlock(t, rel)}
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
        educationalLevel: g.grades.map(x => `Grades ${labelOf("grades", x)}`), teaches: g.ican, keywords: [...g.skills.map(s => labelOf("skills", s)), "physical education", "PE game"].join(", "),
        audience: {"@type": "EducationalAudience", educationalRole: "teacher"},
        educationalAlignment: g.standards.map(n => ({"@type": "AlignmentObject", alignmentType: "teaches", educationalFramework: "SHAPE America National Physical Education Standards (2024)", targetName: `Standard ${n}`, targetDescription: STANDARDS[n].text})),
        publisher: {"@type": "Organization", name: t.siteName, url: base}},
      {"@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        {"@type": "ListItem", position: 1, name: t.siteName, item: base},
        {"@type": "ListItem", position: 2, name: g.name, item: url}]}
    ];
    const html = head({t, lang, title: t.pageGameTitle(g), desc: t.pageGameDesc(g), url, image, rel, jsonld}) + `
<div class="wrap game" data-id="${g.id}">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${rel}">${t.allGames}</a> / <span>${esc(g.name)}</span></nav>
  <header class="game-hero">
    <div>
      <div class="badges">${g.grades.map(x => `<a class="badge g${x}" href="${rel}browse/${COLLECTIONS.find(c => c.key === "grades" && c.value === x).slug}/">${t.grades} ${labelOf("grades", x)}</a>`).join("")}${g.seasons.filter(s => s !== "any").map(s => { const c = COLLECTIONS.find(c => c.key === "seasons" && c.value === s); return `<a class="badge season" href="${rel}browse/${c.slug}/">${labelOf("seasons", s)}</a>`; }).join("")}<span class="badge kind">${g.kind === "classic" ? t.kindClassic : t.kindOriginal}</span></div>
      <h1>${esc(g.name)}</h1>
      <p class="lede">${esc(g.tagline)}</p>
      ${g.also && g.also.length ? `<p class="also"><b>${t.alsoCalled}:</b> ${g.also.map(esc).join(", ")}</p>` : ""}
      ${g.origin ? `<p class="also"><b>${t.origin}:</b> ${esc(g.origin)}</p>` : ""}
      <div class="actions">
        <button type="button" class="btn" id="save" aria-pressed="false" data-on="${t.saved}" data-off="${t.saveGame}">${t.saveGame}</button>
        <a class="btn" href="${rel}cards/?ids=${g.id}">${t.printCard}</a>
        <button type="button" class="btn" id="print">${t.print}</button>
      </div>
    </div>
    <img class="heroimg" src="${rel}assets/img/${g.guide}.webp" alt="" width="360" height="420">
  </header>
  <div class="facts">
    <div><b>${g.minutes}</b><span>${t.minutes}</span></div>
    <div><b>${t.intensityLabels[g.intensity]}</b><span>${t.intensity}</span></div>
    <div><b>${g.group.map(x => labelOf("group", x)).join(", ")}</b><span>${esc(g.players)}</span></div>
    <div><b>${g.space.map(x => labelOf("space", x).replace("Classroom or small space", "Small space")).join(", ")}</b><span>${t.space}</span></div>
  </div>
  <section class="block twocol">
    <div><h2>${t.theCourt}</h2><div class="fieldbox">${courtSVG(g)}</div>${legendFor(g)}</div>
    <aside class="panel">
      <h3>${t.equipment}</h3><p>${g.equipment.map(e => labelOf("equipment", e)).join(", ")}</p>
      <h3>${t.skills}</h3><p>${g.skills.map(s => { const c = COLLECTIONS.find(c => c.key === "skills" && c.value === s); return c ? `<a href="${rel}browse/${c.slug}/">${labelOf("skills", s)}</a>` : labelOf("skills", s); }).join(", ")}</p>
      ${g.whistle ? `<div class="whistlelink"><img src="${rel}assets/img/head.webp" alt="" width="48" height="48"><div><b>${t.seeReal}</b><p>${esc(g.whistle.note)}</p><a href="${WHISTLE_URL}#/${g.whistle.sport}" target="_blank" rel="noopener">${t.openWhistle}</a></div></div>` : ""}
    </aside>
  </section>
  <section class="block goals">
    <h2>${t.goals}</h2>
    <div class="goalgrid">
      <div class="goal eq"><h3>${t.eq}</h3><p>${esc(g.question)}</p></div>
      <div class="goal"><h3>${t.ican}</h3>${list(g.ican)}</div>
      <div class="goal"><h3>${t.standards}</h3><ul class="stds">${g.standards.map(n => `<li><b>${t.standard} ${n}</b> ${STANDARDS[n].text}</li>`).join("")}</ul></div>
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
  <section class="block"><h2>${t.lookFor}</h2><ul class="looks">${g.lookfors.map(l => `<li>${esc(l)}</li>`).join("")}</ul></section>
  <section class="block noprint"><h2>${t.tryNext}</h2><div class="grid">${[...related, ...more].map(x => card(x, t, rel)).join("")}</div></section>
  <nav class="pager noprint"><a href="${rel}games/${prev.id}/">${t.prev}: ${esc(prev.name)}</a><a href="${rel}games/${next.id}/">${t.next}: ${esc(next.name)}</a></nav>
</div>` + foot({t, rel, scripts: ["js/site.js"]});
    write(`${P}games/${g.id}/index.html`, html);
  });

  /* browse index and collections */
  {
    const rel = P ? "../../" : "../";
    const url = `${base}browse/`;
    urls.push(url);
    write(`${P}browse/index.html`, head({t, lang, title: `${t.browseTitle} by Grade, Skill, and Holiday | ${t.siteName}`, desc: t.siteDesc, url, image: SITE + "assets/og.png", rel}) +
      `<div class="wrap browse"><nav class="crumbs"><a href="${rel}">${t.allGames}</a> / <span>${t.navBrowse}</span></nav><h1>${t.browseTitle}</h1>${browseBlock(t, rel, games)}</div>` + foot({t, rel}));
    for (const c of COLLECTIONS) {
      const rel2 = P ? "../../../" : "../../";
      const list = games.filter(g => inCollection(g, c));
      const curl = `${base}browse/${c.slug}/`;
      urls.push(curl);
      const jsonld = [{"@context": "https://schema.org", "@type": "CollectionPage", name: c.title, url: curl, description: c.lede,
        mainEntity: {"@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((g, i) => ({"@type": "ListItem", position: i + 1, url: `${base}games/${g.id}/`, name: g.name}))}}];
      write(`${P}browse/${c.slug}/index.html`, head({t, lang, title: `${c.title}: ${list.length} Free Games | ${t.siteName}`, desc: `${c.lede} ${list.length} free games with court diagrams, standards, and adaptations.`, url: curl, image: SITE + "assets/og.png", rel: rel2, jsonld}) +
        `<div class="wrap browse"><nav class="crumbs"><a href="${rel2}">${t.allGames}</a> / <a href="${rel2}browse/">${t.navBrowse}</a> / <span>${c.h1}</span></nav>
        <h1>${c.h1}</h1><p class="lede">${c.lede}</p>
        <p class="resultbar"><span>${t.all(list.length)}</span><a class="linkbtn" href="${rel2}cards/?ids=${list.map(g => g.id).join(",")}">${t.printThese}</a></p>
        <div class="grid">${list.map(g => card(g, t, rel2)).join("")}</div>${browseBlock(t, rel2, games)}</div>` + foot({t, rel: rel2, scripts: ["js/site.js"]}));
    }
  }

  /* cards */
  {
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

  /* about */
  {
    const rel = P ? "../../" : "../";
    const url = `${base}about/`;
    urls.push(url);
    const count = k => games.filter(g => g.grades.includes(k)).length;
    const classic = games.filter(g => g.kind === "classic").length;
    write(`${P}about/index.html`, head({t, lang, title: `About | ${t.siteName}`, desc: t.siteDesc, url, image: SITE + "assets/og.png", rel}) + `
<div class="wrap about"><nav class="crumbs"><a href="${rel}">${t.allGames}</a> / <span>${t.navAbout}</span></nav>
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
    <h2>Coming next</h2>
    <ul class="plain"><li><b>Lesson mode</b> for the projector: animated court diagram, timer, random teams, and a scoreboard.</li><li><b>Lesson builder</b> that turns standards and games into a unit plan, plus a tablet checklist for assessment and an exercise card maker.</li><li><b>More games</b> and a Spanish version.</li></ul>
    <h2>Sister site</h2>
    <p>Want to explain the real sport behind a game? <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a> covers the rules of 49 sports with a referee cat to explain every call.</p>
  </div><img class="aboutimg" src="${rel}assets/img/ref/point.webp" alt="The referee cat pointing" width="360" height="420"></div>
</div>` + foot({t, rel}));
  }

  /* thumbnails */
  for (const g of games) {
    const svg = courtSVG(g, {mini: true}).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace("<defs>", `<defs><style>.pn{font:700 20px sans-serif;fill:#fff;text-anchor:middle}</style>`);
    write(`games/${g.id}/court.svg`, svg);
  }
  return urls;
}

function browseBlock(t, rel) {
  const group = key => COLLECTIONS.filter(c => c.key === key || (key === "skills" && ["equipment", "space", "origin"].includes(c.key)));
  return `<section class="browseblock"><h2>${t.browseTitle}</h2><div class="browsecols">${["grades", "seasons", "skills"].map(k => `
    <div><h3>${t.browseBy[k]}</h3><ul>${group(k).map(c => `<li><a href="${rel}browse/${c.slug}/">${c.h1}</a></li>`).join("")}</ul></div>`).join("")}</div></section>`;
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
