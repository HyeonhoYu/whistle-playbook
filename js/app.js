/* Pages and router.
   #/            game library with filters
   #/game/<id>   one game
   #/about       about the site and how to use it
   Saved games live in localStorage under "playbook.saved" so later tools can read the same list. */

const app = document.getElementById("app");
const img = name => `assets/img/${name}.webp`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

const state = {q: "", savedOnly: false};
FILTERS.forEach(f => state[f.key] = new Set());

const saved = {
  get(){ try { return new Set(JSON.parse(localStorage.getItem("playbook.saved") || "[]")); } catch(e){ return new Set(); } },
  toggle(id){ const s = this.get(); s.has(id) ? s.delete(id) : s.add(id); localStorage.setItem("playbook.saved", JSON.stringify([...s])); return s.has(id); }
};

const intensityLabel = n => ["", "Low", "Medium", "High"][n];
const gradeText = g => g.map(x => labelOf("grades", x)).join(", ");

/* ---------- Home ---------- */
function matches(g){
  if(state.savedOnly && !saved.get().has(g.id)) return false;
  if(state.q){
    const hay = [g.name, g.tagline, ...g.skills.map(s => labelOf("skills", s)), ...g.seasons.map(s => labelOf("seasons", s))].join(" ").toLowerCase();
    if(!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return FILTERS.every(f => {
    const sel = state[f.key];
    if(!sel.size) return true;
    if(f.mode === "subset") return g.equipment.every(e => sel.has(e) || e === "none");
    if(f.key === "seasons" && sel.has("any") && g.seasons.includes("any")) return true;
    return g[f.key].some(v => sel.has(v));
  });
}

function renderHome(){
  app.innerHTML = `<div class="wrap">
    <div class="home-hero">
      <div>
        <p class="kicker">A sister site to <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a></p>
        <h1>Games ready for Monday.</h1>
        <p class="lede">${GAMES.length} original PE games for grades K-12, each with a court diagram, standards, I can statements, and four ways to adapt it. Filter by what you teach, what you have, and how much room you've got.</p>
      </div>
      <figure class="ref"><img src="${img("referee")}" alt="An orange tabby cat in a striped referee shirt, waving and holding a whistle">
        <figcaption class="bubble">Tell me what you have. I'll find a game.</figcaption></figure>
    </div>
    <div class="searchrow">
      <label class="search"><span class="sr">Search games</span>
        <input id="q" type="search" placeholder="Search by name, skill, or holiday" value="${esc(state.q)}"></label>
      <button type="button" class="chip savedchip" id="savedOnly" aria-pressed="${state.savedOnly}">My saved games</button>
    </div>
    <details class="filters" id="filtersBox" ${matchMedia("(min-width: 760px)").matches ? "open" : ""}>
      <summary>Filters</summary>
      <div id="filters">${FILTERS.map(f => `
        <div class="fgroup"><h3>${f.label}${f.mode === "subset" ? `<small>Shows games that need only what you pick</small>` : ""}</h3><div class="chips">
          ${f.options.map(([v, l]) => `<button type="button" class="chip" aria-pressed="${state[f.key].has(v)}" data-k="${f.key}" data-v="${v}">${l}</button>`).join("")}
        </div></div>`).join("")}</div>
    </details>
    <div class="resultbar"><span id="count" aria-live="polite"></span><button class="linkbtn" id="clear" type="button">Clear all</button></div>
    <div class="grid" id="grid"></div>
  </div>`;

  app.querySelector("#filters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if(!b) return;
    const s = state[b.dataset.k];
    s.has(b.dataset.v) ? s.delete(b.dataset.v) : s.add(b.dataset.v);
    b.setAttribute("aria-pressed", s.has(b.dataset.v));
    renderGrid();
  });
  app.querySelector("#q").addEventListener("input", e => { state.q = e.target.value.trim(); renderGrid(); });
  app.querySelector("#savedOnly").addEventListener("click", e => {
    state.savedOnly = !state.savedOnly; e.currentTarget.setAttribute("aria-pressed", state.savedOnly); renderGrid();
  });
  app.querySelector("#clear").addEventListener("click", () => {
    FILTERS.forEach(f => state[f.key].clear()); state.q = ""; state.savedOnly = false; renderHome();
  });
  renderGrid();
}

function card(g){
  const s = saved.get().has(g.id);
  return `<a class="card" href="#/game/${g.id}">
    <div class="thumb">${courtSVG(g, {mini: true})}</div>
    <div class="cardbody">
      <div class="badges">${g.grades.map(x => `<span class="badge g${x}">${labelOf("grades", x)}</span>`).join("")}${s ? `<span class="badge saved">Saved</span>` : ""}</div>
      <h3>${g.name}</h3>
      <p class="blurb">${g.tagline}</p>
      <div class="meta"><span>${g.minutes} min</span><span>${intensityLabel(g.intensity)} intensity</span><span>${labelOf("skills", g.skills[0])}</span></div>
    </div></a>`;
}

function renderGrid(){
  const list = GAMES.filter(matches);
  const active = state.q || state.savedOnly || FILTERS.some(f => state[f.key].size);
  document.getElementById("clear").hidden = !active;
  document.getElementById("count").textContent = active ? `Showing ${list.length} of ${GAMES.length} games` : `All ${GAMES.length} games`;
  const grid = document.getElementById("grid");
  grid.innerHTML = list.length ? list.map(card).join("") :
    `<div class="empty"><img src="${img("ref/review")}" alt=""><p>No game matches every filter. Try removing one, or check the small space and inclusive variations on a close match.</p></div>`;
}

/* ---------- Game page ---------- */
function list(items, tag = "ul"){ return `<${tag}>${items.map(i => `<li>${i}</li>`).join("")}</${tag}>`; }

function renderGame(id){
  const g = GAMES.find(x => x.id === id);
  if(!g){ app.innerHTML = `<div class="wrap"><a class="back" href="#/">All games</a><h1 class="notfound">That game is not in the playbook.</h1></div>`; return; }
  const isSaved = saved.get().has(g.id);
  const idx = GAMES.indexOf(g), prev = GAMES[(idx - 1 + GAMES.length) % GAMES.length], next = GAMES[(idx + 1) % GAMES.length];
  const related = GAMES.filter(x => x.id !== g.id && x.skills.some(s => g.skills.includes(s)) && x.grades.some(gr => g.grades.includes(gr))).slice(0, 3);
  const V = [["easier", "Easier"], ["harder", "Harder"], ["small", "Small space"], ["inclusive", "Inclusive"]];

  app.innerHTML = `<div class="wrap game">
    <a class="back" href="#/">All games</a>
    <header class="game-hero">
      <div>
        <div class="badges">${g.grades.map(x => `<span class="badge g${x}">Grades ${labelOf("grades", x)}</span>`).join("")}${g.seasons.filter(s => s !== "any").map(s => `<span class="badge season">${labelOf("seasons", s)}</span>`).join("")}</div>
        <h1>${g.name}</h1>
        <p class="lede">${g.tagline}</p>
        <div class="actions">
          <button type="button" class="btn" id="save" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save game"}</button>
          <button type="button" class="btn" id="print">Print</button>
        </div>
      </div>
      <img class="heroimg" src="${img(g.guide)}" alt="">
    </header>
    <div class="facts">
      <div><b>${g.minutes}</b><span>minutes</span></div>
      <div><b>${intensityLabel(g.intensity)}</b><span>intensity</span></div>
      <div><b>${g.group.map(x => labelOf("group", x)).join(", ")}</b><span>${g.players}</span></div>
      <div><b>${g.space.map(x => labelOf("space", x).replace("Classroom or small space", "Small space")).join(", ")}</b><span>space</span></div>
    </div>

    <section class="block twocol">
      <div>
        <h2>The court</h2>
        <div class="fieldbox">${courtSVG(g)}</div>
        ${legendFor(g)}
      </div>
      <aside class="panel">
        <h3>Equipment</h3>
        <p>${g.equipment.map(e => labelOf("equipment", e)).join(", ")}</p>
        <h3>Skills</h3>
        <p>${g.skills.map(s => labelOf("skills", s)).join(", ")}</p>
        ${g.whistle ? `<div class="whistlelink"><img src="${img("head")}" alt=""><div><b>See the real sport</b><p>${g.whistle.note}</p><a href="${WHISTLE_URL}#/${g.whistle.sport}" target="_blank" rel="noopener">Open on Whistle</a></div></div>` : ""}
      </aside>
    </section>

    <section class="block goals">
      <h2>Learning goals</h2>
      <div class="goalgrid">
        <div class="goal eq"><h3>Essential question</h3><p>${g.question}</p></div>
        <div class="goal"><h3>I can</h3>${list(g.ican)}</div>
        <div class="goal"><h3>National standards</h3><ul class="stds">${g.standards.map(n => `<li><b>Standard ${n}</b> ${STANDARDS[n].text}</li>`).join("")}</ul></div>
      </div>
    </section>

    <section class="block steps">
      <div><h2>Set up</h2>${list(g.setup, "ol")}</div>
      <div><h2>How to play</h2>${list(g.play, "ol")}</div>
    </section>

    <section class="block twocol even">
      <div class="cues"><h2>Teaching cues</h2>${list(g.cues)}</div>
      <div class="safety"><h2>Safety</h2>${list(g.safety)}</div>
    </section>

    <section class="block">
      <h2>Make it fit your class</h2>
      <div class="vtabs" role="tablist">${V.map(([k, l], i) => `<button type="button" role="tab" class="vtab" aria-selected="${i === 0}" data-v="${k}">${l}</button>`).join("")}</div>
      <div class="vpanel" role="tabpanel" id="vpanel">${g.variations.easier}</div>
      <div class="vprint">${V.map(([k, l]) => `<p><b>${l}:</b> ${g.variations[k]}</p>`).join("")}</div>
    </section>

    <section class="block">
      <h2>What to look for</h2>
      <ul class="looks">${g.lookfors.map(l => `<li>${l}</li>`).join("")}</ul>
    </section>

    ${related.length ? `<section class="block noprint"><h2>Try next</h2><div class="grid">${related.map(card).join("")}</div></section>` : ""}
    <nav class="pager noprint"><a href="#/game/${prev.id}">Previous: ${prev.name}</a><a href="#/game/${next.id}">Next: ${next.name}</a></nav>
  </div>`;

  app.querySelector(".vtabs").addEventListener("click", e => {
    const b = e.target.closest(".vtab"); if(!b) return;
    app.querySelectorAll(".vtab").forEach(t => t.setAttribute("aria-selected", t === b));
    app.querySelector("#vpanel").textContent = g.variations[b.dataset.v];
  });
  app.querySelector("#save").addEventListener("click", e => {
    const on = saved.toggle(g.id); e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? "Saved" : "Save game";
  });
  app.querySelector("#print").addEventListener("click", () => window.print());
}

/* ---------- About ---------- */
function renderAbout(){
  const count = k => GAMES.filter(g => g.grades.includes(k)).length;
  app.innerHTML = `<div class="wrap about">
    <a class="back" href="#/">All games</a>
    <h1>About the Playbook</h1>
    <div class="aboutgrid">
      <div>
        <p class="lede">Whistle Playbook is a free library of original physical education games for K-12 teachers. Every game is written to be taught tomorrow: a court diagram, setup steps, teaching cues, safety notes, and four ready-made adaptations.</p>
        <h2>What's inside</h2>
        <ul class="plain">${GRADES.map(([k, l]) => `<li><b>Grades ${l}</b>: ${count(k)} games</li>`).join("")}</ul>
        <h2>How the filters work</h2>
        <p>Pick as many options as you like. Within a group, any match counts. Equipment works the other way: choose everything you have, and you will see only games that need nothing else.</p>
        <h2>Standards</h2>
        <p>Games are tagged to the 2024 SHAPE America National Physical Education Standards:</p>
        <ul class="plain">${Object.entries(STANDARDS).map(([n, s]) => `<li><b>Standard ${n}.</b> ${s.text}</li>`).join("")}</ul>
        <h2>Coming next</h2>
        <ul class="plain">
          <li><b>Lesson mode</b> for the projector: animated court diagram, timer, random teams, and a scoreboard.</li>
          <li><b>Lesson builder</b> that turns standards and games into a unit plan, plus a tablet checklist for assessment and an exercise card maker.</li>
        </ul>
        <h2>Sister site</h2>
        <p>Want to explain the real sport behind a game? <a href="${WHISTLE_URL}" target="_blank" rel="noopener">Whistle: Rules Made Easy</a> covers the rules of 49 sports with a referee cat to explain every call.</p>
      </div>
      <img class="aboutimg" src="${img("ref/point")}" alt="The referee cat pointing">
    </div>
  </div>`;
}

/* ---------- Router ---------- */
let lastHome = 0;
function route(){
  const h = location.hash || "#/";
  if(h.startsWith("#/game/")){
    if(document.title.startsWith("Whistle Playbook")) lastHome = window.scrollY;
    const id = h.slice(7);
    renderGame(id);
    const g = GAMES.find(x => x.id === id);
    document.title = g ? `${g.name} | Whistle Playbook` : "Whistle Playbook";
    window.scrollTo(0, 0);
  } else if(h === "#/about"){
    renderAbout(); document.title = "About | Whistle Playbook"; window.scrollTo(0, 0);
  } else {
    renderHome(); document.title = "Whistle Playbook: PE Games for K-12"; window.scrollTo(0, lastHome);
  }
}
window.addEventListener("hashchange", route);
route();
