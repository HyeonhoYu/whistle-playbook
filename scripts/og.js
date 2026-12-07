/* Makes 1200 x 630 share images: games/<id>/og.png and assets/og.png.
   Needs Playwright:  node scripts/og.js  (set PLAYWRIGHT_PATH if it is installed globally). */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const {chromium} = require(process.env.PLAYWRIGHT_PATH || "playwright");

const ROOT = path.resolve(__dirname, "..");
const ctx = {Math, console}; vm.createContext(ctx);
["js/strings.js", "js/taxonomy.js", "js/games.js", "js/games-classic.js", "js/games-classic-2.js", "js/games-3.js", "js/court.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx));
vm.runInContext("this.X = {GAMES, labelOf, courtSVG};", ctx);
const {GAMES, labelOf, courtSVG} = ctx.X;
const only = process.argv.slice(2);

const css = `body{margin:0;width:1200px;height:630px;font-family:"Barlow Condensed","Arial Narrow",sans-serif;background:#F4F6F1;display:grid;grid-template-columns:470px 1fr;overflow:hidden}
.l{background:#1C4D2C;color:#F4F6F1;padding:44px 40px;display:flex;flex-direction:column;gap:14px;position:relative}
.brand{display:flex;align-items:center;gap:12px;font-size:30px;font-weight:700}
.brand img{width:52px;height:52px;border-radius:50%;border:3px solid #F4F6F1;background:#fff}
h1{font-size:76px;line-height:.95;margin:18px 0 0;font-weight:700}
p{font-family:Barlow,system-ui,sans-serif;font-size:25px;line-height:1.3;margin:0;color:#D6E2D9}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto}
.tags span{background:#F2C230;color:#18221D;font-size:26px;font-weight:700;padding:4px 14px;border-radius:999px}
.r{padding:34px;display:flex;align-items:center;justify-content:center;position:relative}
.r svg{width:100%;height:auto;border-radius:12px;border:6px solid #1C4D2C}
.dl{font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:26px;fill:#18221D;text-anchor:middle;paint-order:stroke;stroke:#F4F6F1;stroke-width:6px}
.pn{font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:20px;fill:#fff;text-anchor:middle}
.cat{position:absolute;right:18px;bottom:6px;width:150px;background:#fff;border:4px solid #1C4D2C;border-radius:20px}`;
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@500&display=swap" rel="stylesheet">`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width: 1200, height: 630}});
  const shot = async (html, out) => {
    fs.writeFileSync(path.join(ROOT, "_og.html"), `<!DOCTYPE html><html><head><meta charset="utf-8">${fonts}<style>${css}</style></head><body>${html}</body></html>`);
    await page.goto("file://" + path.join(ROOT, "_og.html"));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path: path.join(ROOT, out), type: "png"});
  };
  for (const g of GAMES) {
    if (only.length && !only.includes(g.id)) continue;
    const name = g.name.length > 22 ? `<span style="font-size:60px">${g.name}</span>` : g.name;
    await shot(`<div class="l"><div class="brand"><img src="assets/img/head.webp">Whistle Playbook</div><h1>${name}</h1><p>${g.tagline}</p>
      <div class="tags">${g.grades.map(x => `<span>${labelOf("grades", x)}</span>`).join("")}<span>${g.minutes} min</span></div></div>
      <div class="r">${courtSVG(g)}</div>`, `games/${g.id}/og.png`);
  }
  if (!only.length || only.includes("site")) {
    await shot(`<div class="l"><div class="brand"><img src="assets/img/head.webp">Whistle Playbook</div><h1 style="font-size:68px">Free PE games for K&#8209;12</h1><p>${GAMES.length} games with court diagrams, standards, and four ways to adapt each one.</p>
      <div class="tags"><span>K-2</span><span>3-5</span><span>6-8</span><span>9-12</span></div></div>
      <div class="r">${courtSVG(GAMES.find(g => g.id === "capture-the-flag"))}<img class="cat" src="assets/img/referee.webp"></div>`, "assets/og.png");
  }
  fs.unlinkSync(path.join(ROOT, "_og.html"));
  await browser.close();
  console.log("Share images done.");
})();
