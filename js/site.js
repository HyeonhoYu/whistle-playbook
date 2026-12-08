/* Small behaviors on the static pages: library filters, saved games, variation tabs, printing.
   Saved games are kept in localStorage under "playbook.saved" (also read by cards.js and later tools). */
(function(){
  /* Old links like #/game/<id> from the first version of the site. */
  const m = location.hash.match(/^#\/game\/([\w-]+)/);
  if(m){ location.replace((document.querySelector(".brand").getAttribute("href") || "") + "games/" + m[1] + "/"); return; }

  const saved = {
    get(){ try { return new Set(JSON.parse(localStorage.getItem("playbook.saved") || "[]")); } catch(e){ return new Set(); } },
    toggle(id){ const s = this.get(); s.has(id) ? s.delete(id) : s.add(id); localStorage.setItem("playbook.saved", JSON.stringify([...s])); return s.has(id); }
  };
  const mine = saved.get();
  document.querySelectorAll(".card[data-id]").forEach(c => { if(mine.has(c.dataset.id)){ const b = c.querySelector(".badge.saved"); if(b) b.hidden = false; } });

  /* Projector mode button inside a card: the card itself is a link, so this one is handled here. */
  document.addEventListener("click", e => { const b = e.target.closest(".projbtn"); if(b){ e.preventDefault(); e.stopPropagation(); location.href = b.dataset.href; } });
  document.addEventListener("keydown", e => { const b = e.target.closest && e.target.closest(".projbtn"); if(b && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); e.stopPropagation(); location.href = b.dataset.href; } });

  document.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => window.print()));

  /* Poster thumbnails: scale the full size poster to the card width. */
  const fitPosters = () => document.querySelectorAll(".pscale").forEach(b => b.style.setProperty("--ps", b.clientWidth / b.firstElementChild.offsetWidth));
  if(document.querySelector(".pscale")){ fitPosters(); addEventListener("resize", fitPosters); }

  /* ---------- library ---------- */
  const grid = document.getElementById("grid");
  if(grid && typeof FILTERS !== "undefined"){
    const cards = [...grid.querySelectorAll(".card")];
    const state = {q: "", savedOnly: false}; FILTERS.forEach(f => state[f.key] = new Set());
    const box = document.getElementById("filtersBox");
    if(matchMedia("(max-width: 759px)").matches) box.open = false;

    const match = c => {
      if(state.savedOnly && !mine.has(c.dataset.id)) return false;
      if(state.q && !state.q.split(/\s+/).every(w => c.dataset.text.includes(w))) return false;
      return FILTERS.every(f => {
        const sel = state[f.key]; if(!sel.size) return true;
        const vals = c.dataset[f.key].split(" ");
        if(f.mode === "subset") return vals.every(v => v === "none" || sel.has(v));
        return vals.some(v => sel.has(v));
      });
    };
    const PAGE = 12; let shown = PAGE;
    const moreBtn = document.getElementById("more");
    const update = (keep) => {
      if(!keep) shown = PAGE;
      let n = 0;
      cards.forEach(c => { const ok = match(c); if(ok) n++; c.hidden = !ok || n > shown; });
      moreBtn.hidden = n <= shown;
      const active = state.q || state.savedOnly || FILTERS.some(f => state[f.key].size);
      document.getElementById("clear").hidden = !active;
      const cEl = document.getElementById("count"); cEl.textContent = (active ? cEl.dataset.some : cEl.dataset.all).replace("{n}", active ? n : cards.length).replace("{t}", cards.length);
      document.getElementById("empty").hidden = n > 0;
      const qs = new URLSearchParams();
      FILTERS.forEach(f => { if(state[f.key].size) qs.set(f.key, [...state[f.key]].join(",")); });
      if(state.q) qs.set("q", state.q);
      history.replaceState(null, "", qs.toString() ? "?" + qs : location.pathname);
    };

    /* Filters can be shared as links: ?grades=k2&seasons=halloween */
    const params = new URLSearchParams(location.search);
    FILTERS.forEach(f => (params.get(f.key) || "").split(",").filter(Boolean).forEach(v => state[f.key].add(v)));
    state.q = (params.get("q") || "").toLowerCase();
    document.getElementById("q").value = state.q;
    document.querySelectorAll("#filters .chip").forEach(b => b.setAttribute("aria-pressed", state[b.dataset.k].has(b.dataset.v)));

    document.getElementById("filters").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if(!b) return;
      const s = state[b.dataset.k];
      s.has(b.dataset.v) ? s.delete(b.dataset.v) : s.add(b.dataset.v);
      b.setAttribute("aria-pressed", s.has(b.dataset.v));
      update();
    });
    document.getElementById("q").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); update(); });
    document.getElementById("savedOnly").addEventListener("click", e => { state.savedOnly = !state.savedOnly; e.currentTarget.setAttribute("aria-pressed", state.savedOnly); update(); });
    document.getElementById("clear").addEventListener("click", () => {
      FILTERS.forEach(f => state[f.key].clear()); state.q = ""; state.savedOnly = false;
      document.getElementById("q").value = "";
      document.querySelectorAll("#filters .chip, #savedOnly").forEach(b => b.setAttribute("aria-pressed", "false"));
      update();
    });
    moreBtn.addEventListener("click", () => { shown += PAGE; update(true); });
    document.getElementById("printThese").addEventListener("click", () => {
      const ids = cards.filter(match).map(c => c.dataset.id);
      location.href = "cards/?ids=" + ids.join(",");
    });
    update();
  }

  /* ---------- game page ---------- */
  const game = document.querySelector(".game[data-id]");
  if(game){
    const id = game.dataset.id, btn = document.getElementById("save");
    const show = on => { btn.setAttribute("aria-pressed", on); btn.textContent = on ? btn.dataset.on : btn.dataset.off; };
    show(mine.has(id));
    btn.addEventListener("click", () => show(saved.toggle(id)));
    document.getElementById("print").addEventListener("click", () => window.print());
    const tabs = [...document.querySelectorAll(".vtab")];
    tabs.forEach(tab => tab.addEventListener("click", () => {
      tabs.forEach(x => { const on = x === tab; x.setAttribute("aria-selected", on); document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
    }));
  }
})();
