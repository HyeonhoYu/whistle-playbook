# Whistle Playbook

Original PE games for K-12 teachers. Each game has a court diagram, setup steps, teaching cues, safety notes, 2024 SHAPE America standards, I can statements, an essential question, and four adaptations (easier, harder, small space, inclusive).

Sister site to [Whistle: Rules Made Easy](https://hyeonhoyu.github.io/whistle-sports-rulebook/). The referee cat characters come from Whistle.

Plain HTML, CSS, and JavaScript. No build step. Served by GitHub Pages from `main` at the repository root.

## Folder layout

```
index.html        Page shell
css/style.css     All styles, including print styles for a one-page game sheet
js/taxonomy.js    Shared vocabulary: grade bands, standards, filter options, legend labels
js/games.js       The game library (one object per game)
js/court.js       Draws a game's diagram as SVG on a 1000 x 600 board
js/app.js         Library page, game page, about page, and the router
assets/img/       Character images from Whistle
```

## Add a game

Copy any object in `js/games.js`, give it a new `id`, and fill in the fields. Filter values must be keys from `js/taxonomy.js`. The header comment in `games.js` describes every field.

Diagram elements (x from 0 to 1000, y from 0 to 600):

| Element | Example |
| --- | --- |
| Player | `p("a", 200, 300)` (teams `a`, `b`, `tag`, `help`; optional 4th argument is a short label) |
| Equipment | `cone(x,y)`, `hoop(x,y,"blue")`, `spot(x,y,"red")`, `bag(x,y,"green")`, `ball(x,y)` |
| Areas | `zone(x,y,w,h,"blue","Label")`, `{t:"circle",x,y,r,c,label}`, `line(x1,y1,x2,y2,dashed)` |
| Movement | `arrow([x,y],[x,y],...)` for running, `pass([x,y],[x,y])` for throws and passes |
| Label | `text(x,y,"Words")` |

## Built for what comes next

- **Lesson mode** (projector): reuse `drawEls()` from `court.js` and add an optional `frames` list to a game's `diagram` to animate players.
- **Lesson builder and assessment**: games already carry `standards`, `ican`, `question`, and `lookfors`. Saved games are stored in `localStorage` under `playbook.saved`.

## Support

[Buy Me a Coffee](https://buymeacoffee.com/henryyu)
