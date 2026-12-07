/* Printable game cards: /cards/?ids=a,b,c  or  ?saved=1  or  ?all=1
   Two cards fit on one US Letter page. */
(function(){
  const t = UI.en;
  const params = new URLSearchParams(location.search);
  let ids = [];
  if(params.get("all")) ids = GAMES.map(g => g.id);
  else if(params.get("saved")){ try { ids = JSON.parse(localStorage.getItem("playbook.saved") || "[]"); } catch(e){} }
  else ids = (params.get("ids") || "").split(",").filter(Boolean);
  const games = ids.map(id => GAMES.find(g => g.id === id)).filter(Boolean);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

  document.getElementById("cardsCount").textContent = games.length ? `${games.length} card${games.length > 1 ? "s" : ""}, ${Math.ceil(games.length / 2)} page${games.length > 2 ? "s" : ""}` : t.cardsNone;
  document.getElementById("doPrint").addEventListener("click", () => window.print());

  document.getElementById("cards").innerHTML = games.map(g => `
    <article class="pcard">
      <header>
        <h2>${esc(g.name)}</h2>
        <div class="pmeta">${t.grades} ${g.grades.map(x => labelOf("grades", x)).join(", ")} &middot; ${g.minutes} ${t.min} &middot; ${g.group.map(x => labelOf("group", x)).join(", ")}</div>
      </header>
      <div class="pbody">
        <div class="pleft">
          <div class="pcourt">${courtSVG(g)}</div>
          <p><b>${t.equipment}:</b> ${g.equipment.map(e => labelOf("equipment", e)).join(", ")}</p>
          <p><b>${t.ican}:</b> ${esc(g.ican[0])}</p>
          <p class="pq"><b>${t.eq}:</b> ${esc(g.question)}</p>
        </div>
        <div class="pright">
          <h3>${t.howToPlay}</h3>
          <ol>${g.play.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
          <h3>${t.cues}</h3>
          <p>${g.cues.map(esc).join(" ")}</p>
          <div class="pvars"><p><b>${t.vEasier}:</b> ${esc(g.variations.easier)}</p><p><b>${t.vHarder}:</b> ${esc(g.variations.harder)}</p></div>
        </div>
      </div>
      <footer>Whistle Playbook &middot; hyeonhoyu.github.io/whistle-playbook/games/${g.id}/</footer>
    </article>`).join("");
})();
