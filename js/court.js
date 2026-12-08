/* Court diagram renderer. Draws a game's diagram object as SVG on a 1000 x 600 board.
   Lesson mode (phase 2) can reuse drawEls() and move elements between frames. */

const COLORS = {
  blue: "#2F6FD6", red: "#D64545", yellow: "#F2C230", green: "#3FA35B", orange: "#E8833A",
  purple: "#8A5CD1", white: "#FFFFFF"
};
const TEAM = {a: "#2F6FD6", b: "#D64545", tag: "#F2C230", help: "#8A5CD1"};
const col = c => COLORS[c] || c || "#FFFFFF";

function courtBase(kind){
  if(kind === "field"){
    let s = `<rect width="1000" height="600" fill="#3E8E4F"/>`;
    for(let x = 0; x < 1000; x += 100) s += `<rect x="${x}" y="0" width="50" height="600" fill="#469957" opacity=".55"/>`;
    return s + `<rect x="20" y="20" width="960" height="560" fill="none" stroke="#F4F6F1" stroke-width="4"/>`;
  }
  if(kind === "open") return `<rect width="1000" height="600" fill="#D9A867"/><rect width="1000" height="600" fill="url(#planks)"/>`;
  return `<rect width="1000" height="600" fill="#D9A867"/><rect width="1000" height="600" fill="url(#planks)"/>
    <rect x="20" y="20" width="960" height="560" fill="none" stroke="#F4F6F1" stroke-width="4"/>
    <line x1="500" y1="20" x2="500" y2="580" stroke="#F4F6F1" stroke-width="3" opacity=".7"/>
    <circle cx="500" cy="300" r="70" fill="none" stroke="#F4F6F1" stroke-width="3" opacity=".7"/>`;
}

function pathD(pts){
  if(pts.length === 2) return `M${pts[0][0]} ${pts[0][1]}L${pts[1][0]} ${pts[1][1]}`;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for(let i = 1; i < pts.length - 1; i++){
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0]} ${pts[i][1]} ${i === pts.length - 2 ? pts[i + 1][0] : mx} ${i === pts.length - 2 ? pts[i + 1][1] : my}`;
  }
  return d;
}

function drawEl(e){
  switch(e.t){
    case "zone": return `<g><rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="6" fill="${col(e.c)}" fill-opacity=".22" stroke="${col(e.c)}" stroke-width="3" stroke-dasharray="10 8"/>${e.label ? `<text x="${e.x + e.w / 2}" y="${e.y + 34}" class="dl">${e.label}</text>` : ""}</g>`;
    case "circle": return `<g><circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="${col(e.c)}" fill-opacity="${e.dash ? 0 : .2}" stroke="${col(e.c)}" stroke-width="3" stroke-dasharray="10 8"/>${e.label ? `<text x="${e.x}" y="${e.y - e.r + 34}" class="dl">${e.label}</text>` : ""}</g>`;
    case "oval": return `<ellipse cx="${e.x}" cy="${e.y}" rx="${e.rx}" ry="${e.ry}" fill="none" stroke="#F4F6F1" stroke-width="3" stroke-dasharray="10 8"/>`;
    case "line": return `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="#F4F6F1" stroke-width="5" ${e.dash ? 'stroke-dasharray="14 10"' : ""}/>`;
    case "cone": return `<g transform="translate(${e.x} ${e.y})"><path d="M-13 12L0 -16L13 12Z" fill="#E8833A" stroke="#18221D" stroke-width="2.5" stroke-linejoin="round"/><rect x="-17" y="10" width="34" height="6" rx="2" fill="#E8833A" stroke="#18221D" stroke-width="2.5"/></g>`;
    case "hoop": return `<circle cx="${e.x}" cy="${e.y}" r="36" fill="none" stroke="${col(e.c || "purple")}" stroke-width="8"/>`;
    case "spot": return `<circle cx="${e.x}" cy="${e.y}" r="17" fill="${col(e.c || "blue")}" stroke="#18221D" stroke-width="2.5"/>`;
    case "bag": return `<rect x="${e.x - 11}" y="${e.y - 11}" width="22" height="22" rx="5" fill="${col(e.c || "green")}" stroke="#18221D" stroke-width="2.5" transform="rotate(12 ${e.x} ${e.y})"/>`;
    case "ball": return `<g><circle cx="${e.x}" cy="${e.y}" r="12" fill="#F7F3E6" stroke="#18221D" stroke-width="2.5"/><path d="M${e.x - 12} ${e.y}h24M${e.x} ${e.y - 12}v24" stroke="#18221D" stroke-width="1.5"/></g>`;
    case "disc": return `<ellipse cx="${e.x}" cy="${e.y}" rx="18" ry="9" fill="#F2C230" stroke="#18221D" stroke-width="2.5"/>`;
    case "balloon": return `<g><ellipse cx="${e.x}" cy="${e.y}" rx="16" ry="20" fill="#D64545" stroke="#18221D" stroke-width="2.5"/><path d="M${e.x} ${e.y + 20}q-6 10 2 18" fill="none" stroke="#18221D" stroke-width="2"/></g>`;
    case "scarf": return `<path d="M${e.x - 20} ${e.y - 6}q10 -14 20 0t20 0l-4 14q-10 -12 -18 2t-18 -2z" fill="${col(e.c)}" stroke="#18221D" stroke-width="2"/>`;
    case "rope": return `<ellipse cx="${e.x}" cy="${e.y + 6}" rx="44" ry="54" fill="none" stroke="#F4F6F1" stroke-width="3" stroke-dasharray="6 6"/>`;
    case "basket": return `<g><rect x="${e.x - 6}" y="${e.y - 40}" width="12" height="80" fill="#F4F6F1"/><circle cx="${e.x + (e.x < 500 ? 22 : -22)}" cy="${e.y}" r="16" fill="none" stroke="#E2683A" stroke-width="5"/></g>`;
    case "text": return `<text x="${e.x}" y="${e.y}" class="dl">${e.s}</text>`;
    case "arrow": return `<path d="${pathD(e.d)}" fill="none" stroke="#18221D" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)" opacity=".85"/>`;
    case "pass": return `<path d="${pathD(e.d)}" fill="none" stroke="#F4F6F1" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round" marker-end="url(#ahw)"/>`;
    case "p": return `<g><circle cx="${e.x}" cy="${e.y}" r="20" fill="${TEAM[e.k]}" stroke="#18221D" stroke-width="3"/>${e.n ? `<text x="${e.x}" y="${e.y + 7}" class="pn"${e.k === "tag" ? ' fill="#18221D"' : ""}>${e.n}</text>` : ""}</g>`;
  }
  return "";
}

function drawEls(els){
  /* Areas first, then lines, then equipment, then people, then arrows and labels on top. */
  const layer = e => ({zone: 0, circle: 0, oval: 0, rope: 1, line: 1, p: 3, arrow: 4, pass: 4, text: 5}[e.t] ?? 2);
  return [...els].sort((a, b) => layer(a) - layer(b)).map(drawEl).join("");
}

function courtSVG(game, opts = {}){
  const d = game.diagram;
  return `<svg viewBox="0 0 1000 600" role="img" aria-label="Diagram of ${game.name}" class="court${opts.mini ? " mini" : ""}">
    <defs>
      <pattern id="planks" width="1000" height="60" patternUnits="userSpaceOnUse"><rect width="1000" height="30" fill="#CF9C5A" opacity=".45"/></pattern>
      <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#18221D"/></marker>
      <marker id="ahw" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#F4F6F1"/></marker>
    </defs>
    ${courtBase(d.court)}${drawEls(opts.mini ? d.els.filter(e => e.t !== "text") : d.els)}</svg>`;
}

function legendFor(game, legend){
  legend = Object.assign({}, LEGEND, legend || {});
  const used = new Set();
  game.diagram.els.forEach(e => {
    if(e.t === "p") used.add(e.k);
    else if(["cone", "hoop", "spot", "bag", "ball", "arrow", "pass"].includes(e.t)) used.add(e.t);
  });
  const sw = k => {
    if(TEAM[k]) return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="${TEAM[k]}" stroke="#18221D" stroke-width="2"/></svg>`;
    const m = {cone: {t: "cone", x: 12, y: 13}, hoop: {t: "hoop", x: 12, y: 12}, spot: {t: "spot", x: 12, y: 12}, bag: {t: "bag", x: 12, y: 12}, ball: {t: "ball", x: 12, y: 12}};
    if(k === "arrow") return `<svg viewBox="0 0 24 24"><path d="M2 12H18" stroke="currentColor" stroke-width="3"/><path d="M16 6L23 12L16 18Z" fill="currentColor"/></svg>`;
    if(k === "pass") return `<svg viewBox="0 0 24 24"><path d="M2 12H18" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/><path d="M16 6L23 12L16 18Z" fill="currentColor"/></svg>`;
    return `<svg viewBox="-30 -30 84 84">${drawEl(m[k])}</svg>`;
  };
  return `<ul class="legend">${[...used].map(k => `<li>${sw(k)}<span>${legend[k]}</span></li>`).join("")}</ul>`;
}
