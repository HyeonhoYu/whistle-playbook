# Whistle Playbook

Original PE games for K-12 teachers. Each game has a court diagram, setup steps, teaching cues, safety notes, 2024 SHAPE America standards, I can statements, an essential question, and four adaptations (easier, harder, small space, inclusive).

Sister site to [Whistle: Rules Made Easy](https://hyeonhoyu.github.io/whistle-sports-rulebook/). The referee cat characters come from Whistle.

Plain HTML, CSS, and JavaScript, served by GitHub Pages from `main` at the repository root. Every game has its own static page so search engines can find it.

## Build

The pages are generated from the data files and committed. After changing any game or text:

```
node scripts/build.js                 # all HTML pages, court thumbnails, sitemap.xml, robots.txt
node scripts/og.js [game-id ...]      # 1200 x 630 share images (needs Playwright)
```

## Folder layout

```
js/strings.js          Interface text per language, and the /browse/ landing pages
js/taxonomy.js         Grade bands, standards, filter options, legend labels
js/games.js            Playbook originals (one object per game)
js/games-classic.js    Classic games written in our own words (batch 1)
js/games-3.js          Batch 3: classroom, warm-ups, rope, dance, strength basics
js/adapt.js            Inclusion notes and access filter tags, generated per game
js/games-classic-2.js  Classic and world games (batch 2). New batches: add a file and list it in DATA in scripts/build.js and the list in scripts/og.js
js/court.js            Draws a game's diagram as SVG on a 1000 x 600 board
js/site.js             Library filters, saved games, variation tabs
js/cards.js            Printable cards (/cards/?ids=a,b  ?saved=1  ?all=1)
scripts/               build.js and og.js
css/style.css          All styles, including print styles for game pages and cards
index.html, games/, browse/, cards/, about/, sitemap.xml, robots.txt   generated, do not edit by hand
assets/img/            Character images from Whistle
```

## Adding a language

1. Add the language to `LANGS` in `js/strings.js` (for example `es: {name: "Espanol", path: "es/", htmlLang: "es"}`) and copy the `en` block in `UI` to `es`.
2. Create `js/i18n/games.es.js` with `var GAME_TEXT = GAME_TEXT || {}; GAME_TEXT.es = { "four-square": {name, tagline, setup, play, ...} };` Only text fields are needed; the build falls back to English for anything missing.
3. Run the build. Pages appear under `/es/`.

## Add a game

Copy any object in `js/games.js` or `js/games-classic.js`, give it a new `id`, and fill in the fields. Then run the build. Filter values must be keys from `js/taxonomy.js`. The header comment in `games.js` describes every field.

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

## Projector mode

`games/<id>/teach/` is built for every game (noindex, not in the sitemap). The page holds the game's data inline and loads `js/court.js`, `js/teach.js` and `css/teach.css`, so it works with no network once loaded. Interface text is in `UI.en.teach` in `js/strings.js`. Roster, score and timer settings stay in the browser under the localStorage key `playbook.teach`.
