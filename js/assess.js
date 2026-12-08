/* Assessment tools that run in the browser: the tablet checklist and the exit ticket maker.
   Needs js/skills.js and js/units.js loaded first. Checklist data stays on this device in
   localStorage under "playbook.checklist". */
(function(){
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const qs = new URLSearchParams(location.search);
  const toolOptions = () => [
    ...SKILLS.map(s => ({v: "skill:" + s.id, label: s.name, group: "Skills", items: s.cues})),
    ...UNITS.map(u => ({v: "unit:" + u.id, label: u.title, group: "Units", items: u.assess.check}))
  ];
  const fillSelect = (sel, opts, pick) => {
    const groups = [...new Set(opts.map(o => o.group))];
    sel.innerHTML = groups.map(g => `<optgroup label="${g}">${opts.filter(o => o.group === g).map(o => `<option value="${o.v}">${esc(o.label)}</option>`).join("")}</optgroup>`).join("");
    if(pick && opts.some(o => o.v === pick)) sel.value = pick;
  };

  /* ---------- tablet checklist ---------- */
  const grid = $("#ckgrid");
  if(grid){
    const KEY = "playbook.checklist";
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e){ return {}; } };
    let db = load();
    db.classes = db.classes || {"Class 1": {roster: "", marks: {}}};
    db.current = db.current && db.classes[db.current] ? db.current : Object.keys(db.classes)[0];
    const save = () => localStorage.setItem(KEY, JSON.stringify(db));
    const classSel = $("#ckclass"), toolSel = $("#cktool"), roster = $("#ckroster");
    const opts = toolOptions();
    fillSelect(toolSel, opts, qs.get("skill") ? "skill:" + qs.get("skill") : qs.get("unit") ? "unit:" + qs.get("unit") : db.tool);
    const MARKS = ["", "1", "2", "3"], LABEL = {"": "", "1": "Not yet", "2": "Getting there", "3": "Got it"};
    const cls = () => db.classes[db.current];
    function renderClasses(){ classSel.innerHTML = Object.keys(db.classes).map(c => `<option>${esc(c)}</option>`).join(""); classSel.value = db.current; roster.value = cls().roster; }
    function students(){
      const names = cls().roster.split(/\n|,/).map(s => s.trim()).filter(Boolean);
      return names.length ? names : Array.from({length: +($("#cknum").value) || 24}, (_, i) => "Student " + (i + 1));
    }
    function render(){
      const tool = opts.find(o => o.v === toolSel.value);
      db.tool = tool.v; save();
      const marks = cls().marks[tool.v] = cls().marks[tool.v] || {};
      const list = students();
      grid.innerHTML = `<thead><tr><th>Student</th>${tool.items.map(i => `<th>${esc(i)}</th>`).join("")}</tr></thead><tbody>${list.map(st => `<tr><th>${esc(st)}</th>${tool.items.map((_, j) => { const m = (marks[st] || [])[j] || ""; return `<td><button type="button" class="mk m${m}" data-s="${esc(st)}" data-j="${j}" aria-label="${esc(st)}: ${esc(tool.items[j])}">${LABEL[m]}</button></td>`; }).join("")}</tr>`).join("")}</tbody>`;
      const all = list.flatMap(st => tool.items.map((_, j) => (marks[st] || [])[j] || ""));
      const done = all.filter(Boolean).length, got = all.filter(m => m === "3").length;
      $("#ckstats").textContent = `${done} of ${all.length} marked. ${got} Got it.`;
      $("#cktitle").textContent = `${tool.label}: ${db.current}`;
    }
    grid.addEventListener("click", e => {
      const b = e.target.closest(".mk"); if(!b) return;
      const marks = cls().marks[toolSel.value];
      const row = marks[b.dataset.s] = marks[b.dataset.s] || [];
      const cur = row[+b.dataset.j] || "";
      row[+b.dataset.j] = MARKS[(MARKS.indexOf(cur) + 1) % MARKS.length];
      save(); render();
    });
    toolSel.onchange = render;
    classSel.onchange = () => { db.current = classSel.value; save(); renderClasses(); render(); };
    roster.onchange = () => { cls().roster = roster.value; save(); render(); };
    $("#cknum").onchange = render;
    $("#ckadd").onclick = () => { const n = "Class " + (Object.keys(db.classes).length + 1); const name = ($("#ckname").value || n).trim(); if(!db.classes[name]) db.classes[name] = {roster: "", marks: {}}; db.current = name; $("#ckname").value = ""; save(); renderClasses(); render(); };
    $("#ckclear").onclick = () => { if(confirm("Clear every mark for this class and skill?")){ cls().marks[toolSel.value] = {}; save(); render(); } };
    $("#ckcsv").onclick = () => {
      const tool = opts.find(o => o.v === toolSel.value), marks = cls().marks[tool.v] || {};
      const q = s => `"${String(s).replace(/"/g, '""')}"`;
      const rows = [["Student", ...tool.items].map(q).join(","), ...students().map(st => [st, ...tool.items.map((_, j) => LABEL[(marks[st] || [])[j] || ""])].map(q).join(","))];
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([rows.join("\n")], {type: "text/csv"}));
      a.download = `${db.current} ${tool.label}.csv`.replace(/[^\w .-]/g, "");
      a.click();
    };
    $("#ckprint").onclick = () => window.print();
    $("#ckrostertoggle").onclick = () => { const w = $("#ckrosterwrap"); w.hidden = !w.hidden; };
    renderClasses(); render();
  }

  /* ---------- exit tickets ---------- */
  const sheet = $("#tickets");
  if(sheet){
    const typeSel = $("#xtype"), srcSel = $("#xsrc");
    const GENERAL = [
      "What is one thing you learned in PE today?",
      "What was the hardest part of today's lesson? What will you try next time?",
      "How did you help a classmate today?",
      "Rate your effort today from 1 to 4. Why did you choose that number?",
      "Name one safety rule we used today and why it matters.",
      "How could you do today's activity at home or at recess?",
      "Which skill cue helped you the most today?",
      "How did you feel during today's lesson? What made you feel that way?"
    ];
    const faces = `<div class="faces"><span>&#9711; Not yet</span><span>&#9711; Getting there</span><span>&#9711; Got it</span></div>`;
    function render(){
      const type = typeSel.value;
      srcSel.hidden = type === "general";
      if(type === "skill" && !srcSel.dataset.t?.startsWith("s")){ srcSel.innerHTML = SKILLS.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join(""); srcSel.dataset.t = "s"; if(qs.get("skill")) srcSel.value = qs.get("skill"); }
      if(type === "unit" && srcSel.dataset.t !== "u"){ srcSel.innerHTML = UNITS.map(u => `<option value="${u.id}">${esc(u.title)}</option>`).join(""); srcSel.dataset.t = "u"; if(qs.get("unit")) srcSel.value = qs.get("unit"); }
      let one;
      if(type === "skill"){
        const s = SKILLS.find(x => x.id === srcSel.value);
        one = `<h3>${esc(s.name)}: How did I do?</h3><ul class="xlist">${s.cues.map(c => `<li><span class="box"></span>${esc(c)}</li>`).join("")}</ul><p class="xq">One cue I will practice next time:</p><div class="lines"></div>`;
      } else if(type === "unit"){
        const u = UNITS.find(x => x.id === srcSel.value);
        one = `<h3>${esc(u.title)}</h3><p class="xq">${esc(u.assess.exit)}</p><div class="lines tall"></div>${faces}`;
      } else {
        const q = GENERAL[+$("#xgen").value];
        one = `<h3>Exit ticket</h3><p class="xq">${esc(q)}</p><div class="lines tall"></div>${faces}`;
      }
      $("#xgen").hidden = type !== "general";
      const ticket = `<div class="ticket"><p class="xname">Name ______________________ Class ______</p>${one}</div>`;
      sheet.innerHTML = ticket.repeat(4);
    }
    $("#xgen").innerHTML = GENERAL.map((q, i) => `<option value="${i}">${esc(q)}</option>`).join("");
    if(qs.get("skill")) typeSel.value = "skill"; else if(qs.get("unit")) typeSel.value = "unit";
    typeSel.onchange = render; srcSel.onchange = render; $("#xgen").onchange = render;
    $("#xprint").onclick = () => window.print();
    render();
  }
})();
