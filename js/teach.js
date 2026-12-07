/* Projector lesson mode. Each game has a page at games/<id>/teach/ that sets window.GAME and
   window.T (interface text) and then loads js/court.js and this file.
   Everything runs in the browser with no network calls, so a loaded page keeps working offline.
   Settings (roster, score, timer length) are kept in localStorage under "playbook.teach". */
(function(){
  const G = window.GAME, T = window.T;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const store = {
    get(){ try { return JSON.parse(localStorage.getItem("playbook.teach") || "{}"); } catch(e){ return {}; } },
    set(k, v){ const s = this.get(); s[k] = v; localStorage.setItem("playbook.teach", JSON.stringify(s)); }
  };
  const saved = store.get();
  const TEAMCOLORS = [["Blue", "#2F6FD6"], ["Red", "#D64545"], ["Yellow", "#F2C230"], ["Green", "#3FA35B"], ["Orange", "#E8833A"], ["Purple", "#8A5CD1"], ["Pink", "#E05FA0"], ["Teal", "#1F9E9A"]];

  /* ---------- sound (made in the browser, no files) ---------- */
  let ac = null;
  const audio = () => { if(!ac){ try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} } if(ac && ac.state === "suspended") ac.resume(); return ac; };
  function whistle(blasts = 1, len = .55){
    const a = audio(); if(!a) return;
    for(let i = 0; i < blasts; i++){
      const t0 = a.currentTime + i * (len + .15);
      const o = a.createOscillator(), lfo = a.createOscillator(), lg = a.createGain(), g = a.createGain();
      o.type = "sine"; o.frequency.value = 2900; lfo.frequency.value = 38; lg.gain.value = 160;
      lfo.connect(lg); lg.connect(o.frequency); o.connect(g); g.connect(a.destination);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.22, t0 + .03); g.gain.setValueAtTime(.22, t0 + len - .06); g.gain.linearRampToValueAtTime(0, t0 + len);
      o.start(t0); lfo.start(t0); o.stop(t0 + len + .02); lfo.stop(t0 + len + .02);
    }
  }
  function tick(){
    const a = audio(); if(!a) return;
    const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime;
    o.frequency.value = 880; o.connect(g); g.connect(a.destination);
    g.gain.setValueAtTime(.18, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + .15); o.start(t0); o.stop(t0 + .16);
  }
  let soundOn = saved.sound !== false;

  /* ---------- animated court ---------- */
  const court = $("#court");
  const els = G.diagram.els;
  const statics = els.filter(e => !["p", "arrow", "pass"].includes(e.t));
  const players = els.filter(e => e.t === "p");
  const arrows = els.filter(e => e.t === "arrow");
  const passes = els.filter(e => e.t === "pass");
  court.innerHTML = courtSVG({name: G.name, diagram: {court: G.diagram.court, els: statics}}).replace("</svg>",
    `<g id="paths">${arrows.map(drawEl).join("")}${passes.map(drawEl).join("")}</g><g id="movers">${players.map((p, i) => `<g class="mv" data-i="${i}">${drawEl(p)}</g>`).join("")}${passes.map((p, i) => `<g class="ballmv" data-i="${i}" opacity="0">${drawEl({t: "ball", x: 0, y: 0})}</g>`).join("")}</g></svg>`);
  const svg = court.querySelector("svg");
  const pathEls = [...svg.querySelectorAll("#paths path")];
  const arrowPaths = pathEls.slice(0, arrows.length), passPaths = pathEls.slice(arrows.length);
  const moverEls = [...svg.querySelectorAll(".mv")], ballEls = [...svg.querySelectorAll(".ballmv")];

  /* Each arrow moves the player standing at its start. Players with no arrow drift a little;
     taggers drift toward the nearest runner so the picture reads as a chase. */
  const plan = players.map(() => ({path: null})), ghosts = [];
  arrows.forEach((a, i) => {
    let best = -1, bd = 90;
    /* Taggers usually stand still in a zone, so a runner near the arrow start wins a close call. */
    players.forEach((p, j) => { const d = Math.hypot(p.x - a.d[0][0], p.y - a.d[0][1]) + (p.k === "tag" ? 40 : 0); if(d < bd && !plan[j].path){ bd = d; best = j; } });
    const mv = {path: arrowPaths[i], len: arrowPaths[i].getTotalLength(), sx: a.d[0][0], sy: a.d[0][1], phase: (i * .37) % 1};
    if(best >= 0) plan[best] = mv; else ghosts.push(mv);
  });
  players.forEach((p, j) => {
    if(plan[j].path) return;
    const pl = plan[j]; pl.seed = j * 1.7 + 1; pl.r = G.intensity === 1 ? 6 : 14;
    if(p.k === "tag"){
      const runners = players.filter(q => q.k !== "tag");
      let near = null, nd = 1e9;
      runners.forEach(q => { const d = Math.hypot(q.x - p.x, q.y - p.y); if(d < nd){ nd = d; near = q; } });
      if(near && nd < 400){ pl.chase = {dx: (near.x - p.x) * .45, dy: (near.y - p.y) * .45}; }
    }
  });
  /* An arrow with nobody at its start gets a ghost runner that appears only while the court plays. */
  const ghostG = document.createElementNS("http://www.w3.org/2000/svg", "g");
  ghostG.innerHTML = ghosts.map(g => `<g class="ghost" opacity="0">${drawEl({t: "p", k: "a", x: g.sx, y: g.sy})}</g>`).join("");
  svg.querySelector("#movers").prepend(ghostG);
  const ghostEls = [...ghostG.children];
  const passPlan = passPaths.map((pp, i) => ({len: pp.getTotalLength(), phase: (i * .29) % 1}));

  let playing = false, speed = saved.speed || 1, clock = 0, last = 0;
  const CYCLE = 4.2;
  const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  function frame(now){
    if(!playing){ last = 0; return; }
    if(last) clock += (now - last) / 1000 * speed;
    last = now;
    drawAt(clock);
    requestAnimationFrame(frame);
  }
  function drawAt(tsec){
    plan.forEach((pl, j) => {
      let dx = 0, dy = 0;
      if(pl.path){
        const u = ((tsec / CYCLE) + pl.phase) % 1;
        const k = u < .45 ? ease(u / .45) : u < .55 ? 1 : 1 - ease((u - .55) / .45);
        const pt = pl.path.getPointAtLength(k * pl.len);
        dx = pt.x - pl.sx; dy = pt.y - pl.sy;
      } else if(pl.chase){
        const u = (tsec / CYCLE + pl.seed) % 1, k = Math.sin(u * Math.PI);
        dx = pl.chase.dx * k; dy = pl.chase.dy * k;
      } else {
        dx = Math.sin(tsec * 1.3 + pl.seed) * pl.r; dy = Math.cos(tsec * 1.1 + pl.seed * 2) * pl.r;
      }
      moverEls[j].setAttribute("transform", `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
    });
    ghosts.forEach((pl, i) => {
      const u = ((tsec / CYCLE) + pl.phase) % 1, k = Math.min(u / .7, 1);
      const pt = pl.path.getPointAtLength(ease(k) * pl.len);
      ghostEls[i].setAttribute("transform", `translate(${(pt.x - pl.sx).toFixed(1)} ${(pt.y - pl.sy).toFixed(1)})`);
      ghostEls[i].setAttribute("opacity", u < .08 ? u / .08 : u > .8 ? Math.max(0, 1 - (u - .8) / .1) : 1);
    });
    passPlan.forEach((pp, i) => {
      const u = ((tsec / (CYCLE * .6)) + pp.phase) % 1;
      const pt = passPaths[i].getPointAtLength(Math.min(u / .8, 1) * pp.len);
      ballEls[i].setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      ballEls[i].setAttribute("opacity", u < .8 ? 1 : 0);
    });
  }
  const animBtn = $("#anim");
  function setPlaying(on){
    playing = on;
    animBtn.textContent = on ? T.pause : T.playCourt;
    animBtn.setAttribute("aria-pressed", on);
    svg.classList.toggle("moving", on);
    if(on) requestAnimationFrame(frame);
    else if(!clock){ moverEls.forEach(m => m.removeAttribute("transform")); ballEls.forEach(b => b.setAttribute("opacity", 0)); ghostEls.forEach(b => b.setAttribute("opacity", 0)); }
  }
  animBtn.onclick = () => setPlaying(!playing);
  $("#resetCourt").onclick = () => { clock = 0; setPlaying(false); moverEls.forEach(m => m.removeAttribute("transform")); ballEls.forEach(b => b.setAttribute("opacity", 0)); ghostEls.forEach(b => b.setAttribute("opacity", 0)); };
  const speedBtn = $("#speed");
  const showSpeed = () => speedBtn.textContent = speed === 1 ? T.speedNormal : T.speedSlow;
  speedBtn.onclick = () => { speed = speed === 1 ? .5 : 1; store.set("speed", speed); showSpeed(); };
  showSpeed();
  if(!arrows.length && !passes.length && !players.length){ animBtn.hidden = true; $("#resetCourt").hidden = true; speedBtn.hidden = true; }

  /* ---------- slides ---------- */
  const list = (a, cls = "") => `<ol class="${cls}">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  const slides = [
    {k: "goal", h: T.sGoal, html: () => `<p class="big">${esc(G.tagline)}</p><h3>${T.ican}</h3><ul class="ican">${G.ican.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`},
    {k: "setup", h: T.sSetup, html: () => `${list(G.setup)}<p class="equip"><b>${T.equipment}:</b> ${esc(G.equipLabels.join(", "))}</p><p class="equip"><b>${T.players}:</b> ${esc(G.players)}</p>`},
    {k: "play", h: T.sPlay, steps: G.play.length, html: s => `<ol class="steps">${G.play.map((x, i) => `<li class="${i === s ? "on" : i < s ? "done" : ""}">${esc(x)}</li>`).join("")}</ol>`},
    {k: "cues", h: T.sCues, html: () => `<ul class="cues">${G.cues.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`},
    {k: "safety", h: T.sSafety, html: () => `<ul class="safe">${G.safety.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`},
    {k: "fit", h: T.sFit, html: () => `<div class="fit">${["easier", "harder", "small", "inclusive"].map(k => `<div><h3>${T.vars[k]}</h3><p>${esc(G.variations[k])}</p></div>`).join("")}</div>`},
    {k: "wrap", h: T.sWrap, html: () => `<p class="kicker">${T.thinkAbout}</p><p class="big q">${esc(G.question)}</p>`}
  ];
  let cur = 0, sub = 0;
  const tabs = $("#tabs"), body = $("#slidebody"), count = $("#slidecount");
  tabs.innerHTML = slides.map((s, i) => `<button type="button" role="tab" data-i="${i}">${s.h}</button>`).join("");
  function showSlide(){
    const s = slides[cur];
    body.innerHTML = `<h2>${s.h}</h2>${s.html(sub)}`;
    body.dataset.k = s.k;
    [...tabs.children].forEach((b, i) => b.setAttribute("aria-selected", i === cur));
    count.textContent = s.steps ? `${T.step} ${sub + 1} / ${s.steps}` : `${cur + 1} / ${slides.length}`;
    $("#prev").disabled = cur === 0 && sub === 0;
    $("#next").disabled = cur === slides.length - 1;
  }
  function next(){ const s = slides[cur]; if(s.steps && sub < s.steps - 1) sub++; else if(cur < slides.length - 1){ cur++; sub = 0; } showSlide(); }
  function prev(){ const s = slides[cur]; if(s.steps && sub > 0) sub--; else if(cur > 0){ cur--; sub = slides[cur].steps ? slides[cur].steps - 1 : 0; } showSlide(); }
  tabs.onclick = e => { const b = e.target.closest("button"); if(b){ cur = +b.dataset.i; sub = 0; showSlide(); } };
  $("#next").onclick = next; $("#prev").onclick = prev;
  showSlide();

  /* ---------- panels (they cover the stage but leave the top bar in view) ---------- */
  const setBar = () => document.documentElement.style.setProperty("--tbar", $(".tbar").offsetHeight + "px");
  setBar(); addEventListener("resize", setBar);
  const panels = ["timer", "teams", "score"];
  function openPanel(name){
    panels.forEach(p => { $("#p-" + p).hidden = p !== name; $(`[data-open="${p}"]`).setAttribute("aria-pressed", p === name); });
    $("#panels").hidden = !name;
    if(name === "score") renderScore();
  }
  document.querySelectorAll("[data-open]").forEach(b => b.onclick = () => openPanel($("#p-" + b.dataset.open).hidden ? b.dataset.open : null));
  document.querySelectorAll(".pclose").forEach(b => b.onclick = () => openPanel(null));

  /* ---------- timer ---------- */
  const tm = {len: saved.timerLen || Math.min(G.minutes, 10) * 60, left: 0, run: false, end: 0, rounds: saved.rounds || 1, round: 1, rest: saved.rest ?? 15, phase: "work"};
  tm.left = tm.len;
  const fmt = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const big = $("#tbig"), mini = $("#tmini"), roundTxt = $("#tround");
  let lastTick = -1, tmTimer = null;
  function renderTimer(){
    const txt = fmt(tm.left);
    big.textContent = txt; mini.querySelector("b").textContent = txt;
    const warn = tm.left <= 10 && tm.left > 0 && tm.phase === "work";
    big.classList.toggle("warn", warn); mini.classList.toggle("warn", warn);
    document.body.classList.toggle("resting", tm.phase === "rest");
    roundTxt.textContent = tm.phase === "rest" ? T.rotateNow : tm.rounds > 1 ? `${T.round} ${tm.round} / ${tm.rounds}` : "";
    mini.querySelector("span").textContent = tm.phase === "rest" ? T.rotate : tm.rounds > 1 ? `${T.round} ${tm.round}` : T.timer;
    $("#tstart").textContent = tm.run ? T.pause : (tm.left < (tm.phase === "rest" ? tm.rest : tm.len) ? T.resume : T.start);
    mini.hidden = !tm.run && tm.left === tm.len && tm.round === 1 && tm.phase === "work";
    $("#tlen").textContent = fmt(tm.len);
    $("#trounds").textContent = tm.rounds; $("#trest").textContent = tm.rest + "s";
  }
  function loop(){
    if(!tm.run) return;
    tm.left = (tm.end - Date.now()) / 1000;
    const whole = Math.ceil(tm.left);
    if(tm.phase === "work" && whole <= 3 && whole > 0 && whole !== lastTick){ lastTick = whole; if(soundOn) tick(); }
    if(tm.left <= 0) phaseDone();
    renderTimer();
  }
  function startTimer(){ if(tm.run) return; audio(); tm.run = true; tm.end = Date.now() + tm.left * 1000; clearInterval(tmTimer); tmTimer = setInterval(loop, 100); renderTimer(); }
  function pauseTimer(){ if(!tm.run) return; loop(); tm.run = false; clearInterval(tmTimer); renderTimer(); }
  function resetTimer(){ tm.run = false; clearInterval(tmTimer); tm.phase = "work"; tm.round = 1; tm.left = tm.len; lastTick = -1; renderTimer(); }
  function phaseDone(){
    if(tm.phase === "work"){
      if(soundOn) whistle(tm.round < tm.rounds ? 2 : 3);
      flash();
      if(tm.round < tm.rounds && tm.rest > 0){ tm.phase = "rest"; tm.left = tm.rest; tm.end = Date.now() + tm.rest * 1000; return; }
      if(tm.round < tm.rounds){ tm.round++; tm.left = tm.len; tm.end = Date.now() + tm.len * 1000; lastTick = -1; return; }
      tm.run = false; clearInterval(tmTimer); tm.left = 0; renderTimer(); return;
    }
    if(soundOn) whistle(1, .35);
    tm.phase = "work"; tm.round++; tm.left = tm.len; tm.end = Date.now() + tm.len * 1000; lastTick = -1;
  }
  function flash(){ document.body.classList.remove("flash"); void document.body.offsetWidth; document.body.classList.add("flash"); }
  function setLen(s){ tm.len = Math.max(10, Math.min(60 * 60, s)); store.set("timerLen", tm.len); if(!tm.run){ tm.phase = "work"; tm.round = 1; tm.left = tm.len; } renderTimer(); }
  $("#tstart").onclick = () => tm.run ? pauseTimer() : startTimer();
  $("#treset").onclick = resetTimer;
  $("#presets").innerHTML = [30, 60, 120, 180, 300, 600].map(s => `<button type="button" class="chipbtn" data-s="${s}">${s < 60 ? s + " " + T.sec : s / 60 + " " + T.min}</button>`).join("");
  $("#presets").onclick = e => { const b = e.target.closest("button"); if(b) setLen(+b.dataset.s); };
  document.querySelectorAll("[data-adj]").forEach(b => b.onclick = () => setLen(tm.len + +b.dataset.adj));
  document.querySelectorAll("[data-rounds]").forEach(b => b.onclick = () => { tm.rounds = Math.max(1, Math.min(12, tm.rounds + +b.dataset.rounds)); store.set("rounds", tm.rounds); renderTimer(); });
  document.querySelectorAll("[data-rest]").forEach(b => b.onclick = () => { const opts = [0, 10, 15, 30, 60]; let i = opts.indexOf(tm.rest) + +b.dataset.rest; tm.rest = opts[Math.max(0, Math.min(opts.length - 1, i))]; store.set("rest", tm.rest); renderTimer(); });
  mini.onclick = () => openPanel("timer");
  renderTimer();

  /* ---------- teams ---------- */
  const roster = $("#roster"), nStu = $("#nstudents"), nTeams = $("#nteams"), out = $("#teamsout");
  roster.value = saved.roster || ""; nStu.value = saved.nstudents || 24; nTeams.value = saved.nteams || 2;
  function shuffle(a){ for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function makeTeams(){
    const names = roster.value.split(/\n|,/).map(s => s.trim()).filter(Boolean);
    const k = Math.max(2, Math.min(8, +nTeams.value || 2));
    const people = names.length ? names : Array.from({length: Math.max(k, Math.min(60, +nStu.value || 24))}, (_, i) => String(i + 1));
    store.set("roster", roster.value); store.set("nstudents", +nStu.value); store.set("nteams", k);
    const teams = Array.from({length: k}, () => []);
    shuffle([...people]).forEach((p, i) => teams[i % k].push(p));
    if(!names.length) teams.forEach(t => t.sort((a, b) => a - b));
    out.innerHTML = teams.map((t, i) => `<div class="team" style="--c:${TEAMCOLORS[i][1]}"><h3>${T.team} ${TEAMCOLORS[i][0]} <small>${t.length}</small></h3><p>${t.map(esc).join(names.length ? "<br>" : ", ")}</p></div>`).join("");
    out.dataset.n = k;
    out.classList.toggle("numbers", !names.length);
    score.teams = TEAMCOLORS.slice(0, k).map((c, i) => ({name: c[0], c: c[1], pts: 0}));
    store.set("score", score.teams);
  }
  $("#maketeams").onclick = makeTeams;
  $("#rosterToggle").onclick = () => { const w = $("#rosterwrap"); w.hidden = !w.hidden; };
  if(saved.roster) $("#rosterwrap").hidden = false;

  /* ---------- score ---------- */
  const score = {teams: saved.score || TEAMCOLORS.slice(0, 2).map(c => ({name: c[0], c: c[1], pts: 0}))};
  const board = $("#board");
  function renderScore(){
    board.dataset.n = score.teams.length;
    board.innerHTML = score.teams.map((t, i) => `<div class="tile" style="--c:${t.c}"><h3>${T.team} ${t.name}</h3><b>${t.pts}</b><div class="tbtns"><button type="button" class="minus" data-i="${i}" data-d="-1" aria-label="${T.minusOne} ${t.name}">-1</button><button type="button" class="plus" data-i="${i}" data-d="1" aria-label="${T.plusOne} ${t.name}">+1</button></div></div>`).join("");
    const top = Math.max(...score.teams.map(t => t.pts));
    $("#smini").innerHTML = score.teams.map(t => `<span style="--c:${t.c}">${t.pts}</span>`).join("");
    $("#smini").hidden = top === 0 && score.teams.every(t => t.pts === 0);
    store.set("score", score.teams);
  }
  board.onclick = e => { const b = e.target.closest("button[data-i]"); if(!b) return; const t = score.teams[+b.dataset.i]; t.pts = Math.max(0, t.pts + +b.dataset.d); renderScore(); };
  $("#sreset").onclick = () => { score.teams.forEach(t => t.pts = 0); renderScore(); };
  $("#sadd").onclick = () => { if(score.teams.length < 8){ const c = TEAMCOLORS[score.teams.length]; score.teams.push({name: c[0], c: c[1], pts: 0}); renderScore(); } };
  $("#sremove").onclick = () => { if(score.teams.length > 2){ score.teams.pop(); renderScore(); } };
  $("#smini").onclick = () => openPanel("score");
  renderScore();

  /* ---------- freeze ---------- */
  const fz = $("#freeze");
  let resumeAfter = false;
  function freeze(on){
    fz.hidden = !on;
    if(on){ resumeAfter = tm.run; pauseTimer(); if(playing) setPlaying(false); if(soundOn) whistle(1, .8); fz.focus(); }
    else if(resumeAfter){ startTimer(); }
  }
  $("#freezeBtn").onclick = () => freeze(true);
  fz.onclick = () => freeze(false);

  /* ---------- sound, fullscreen, keys ---------- */
  const sBtn = $("#sound");
  const showSound = () => { sBtn.textContent = soundOn ? T.soundOn : T.soundOff; sBtn.setAttribute("aria-pressed", soundOn); };
  sBtn.onclick = () => { soundOn = !soundOn; store.set("sound", soundOn); showSound(); if(soundOn) tick(); };
  showSound();
  const fsBtn = $("#fs");
  if(!document.documentElement.requestFullscreen) fsBtn.hidden = true;
  fsBtn.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
  document.addEventListener("fullscreenchange", () => fsBtn.textContent = document.fullscreenElement ? T.exitFull : T.full);

  document.addEventListener("keydown", e => {
    if(e.target.matches("input, textarea")) return;
    if(!fz.hidden){ if(["Escape", "f", "F", " ", "Enter"].includes(e.key)){ e.preventDefault(); freeze(false); } return; }
    const k = e.key;
    if(k === "ArrowRight" || k === "PageDown"){ e.preventDefault(); next(); }
    else if(k === "ArrowLeft" || k === "PageUp"){ e.preventDefault(); prev(); }
    else if(k === " "){ e.preventDefault(); setPlaying(!playing); }
    else if(k === "f" || k === "F"){ freeze(true); }
    else if(k === "t" || k === "T"){ tm.run ? pauseTimer() : startTimer(); }
    else if(k === "1"){ openPanel("timer"); }
    else if(k === "2"){ openPanel("teams"); }
    else if(k === "3"){ openPanel("score"); }
    else if(k === "Escape"){ openPanel(null); }
  });
  $("#help").onclick = () => { const h = $("#keys"); h.hidden = !h.hidden; };
})();
