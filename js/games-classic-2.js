/* Classic games, batch 2. Traditional, sport lead-up, and world games, written fresh for Whistle Playbook.
   Same fields as js/games-classic.js. */

GAMES.push(

/* ---------- Tag and chase ---------- */
{
  id: "everyones-it-tag", name: "Everyone's It Tag", kind: "classic", also: ["Everybody's It", "All Tag"],
  tagline: "Everyone is a tagger and everyone is a runner. Tagged players do a quick task and jump back in.",
  grades: ["k2", "35", "68"], skills: ["tag", "fitness"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 6, intensity: 3, players: "Whole class",
  standards: [1, 4],
  ican: ["I can dodge and tag at the same time.", "I can play honestly and do my task when tagged."],
  question: "How do you watch for danger and opportunity at the same time?",
  setup: ["Mark a boundary with cones. Everyone starts in personal space."],
  play: [
    "On the signal, everyone tries to tag anyone else.",
    "A tagged player kneels or squats and does 5 squats or 5 jumping jacks, then returns.",
    "If two players tag each other at the same moment, both do the task.",
    "Play 45 second rounds with a short rest between."
  ],
  cues: ["Eyes up, head on a swivel.", "Quick feet, short steps.", "Two-finger tags."],
  safety: ["Tag the back, shoulder, or arm only.", "Walking pace for the first round."],
  variations: {
    easier: "Walk only, and tag with a pool noodle tap on the arm.",
    harder: "Tag with the non-dominant hand only, or while dribbling a ball.",
    small: "Half the class plays while the other half does the task station, then switch.",
    inclusive: "Students may choose any task (arm circles, seated punches). Use a noodle for extra reach."
  },
  lookfors: ["Changes direction quickly", "Tags safely", "Completes the task honestly"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...many("a", [[200, 150], [380, 120], [600, 180], [800, 140], [260, 330], [480, 300], [720, 340], [300, 490], [560, 470], [820, 480]]),
    arrow([380, 120], [460, 260]), arrow([720, 340], [640, 440]), text(500, 50, "Everyone tags, everyone flees")
  ]}
},
{
  id: "hospital-tag", name: "Hospital Tag", kind: "classic", also: ["Bandage Tag", "Band-Aid Tag"],
  tagline: "Each tag means a bandage: hold the spot where you were tagged. After three tags, visit the hospital.",
  grades: ["k2", "35"], skills: ["tag", "locomotor"], equipment: ["hoops", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 3, players: "Whole class",
  standards: [1, 4],
  ican: ["I can keep moving while holding a body part.", "I can follow the rules of the game honestly."],
  question: "How does your body change how you move when one hand is busy?",
  setup: ["Mark a boundary. Put 2 hoops on the side as hospitals."],
  play: [
    "Everyone is a tagger.",
    "First tag: hold that spot with one hand. Second tag: hold that spot with the other hand.",
    "Third tag: go to a hospital hoop and do 10 jumping jacks to heal, then rejoin with no bandages.",
    "Players with both hands on bandages can still tag with an elbow touch."
  ],
  cues: ["Keep moving, protect your open side.", "Tag gently below the shoulders.", "Heal fast and return."],
  safety: ["No tags on the head or face.", "Hospital hoops are safe zones."],
  variations: {
    easier: "Only 2 bandages before the hospital.",
    harder: "Hospital task is a partner task: two healed players must high five 10 times.",
    small: "Slide steps only in a smaller square.",
    inclusive: "Students who use a wheelchair can hold the bandage spot with a sticker instead of a hand."
  },
  lookfors: ["Moves with control", "Follows bandage rules", "Tags safely"],
  whistle: null, guide: "ref/yellow",
  diagram: {court: "gym", els: [
    hoop(80, 120, "red"), hoop(80, 480, "red"), text(80, 180, "Hospital"),
    ...many("a", [[260, 160], [460, 140], [680, 200], [300, 360], [520, 320], [740, 420], [420, 480]]),
    arrow([460, 140], [520, 280]), arrow([300, 360], [120, 450])
  ]}
},
{
  id: "elbow-tag", name: "Elbow Tag", kind: "classic", also: ["Link Tag", "Partner Link Tag"],
  tagline: "Pairs stand linked at the elbow. A runner who links on bumps the far partner out to run.",
  grades: ["35", "68"], skills: ["tag", "strategy"], equipment: ["none"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Whole class in linked pairs, plus 1 chaser and 1 runner",
  standards: [1, 3],
  ican: ["I can react quickly when roles change.", "I can make a fast decision about where to go."],
  question: "Why do quick decisions matter in games?",
  setup: ["Pairs link elbows and spread out, standing still. Choose one chaser and one runner."],
  play: [
    "The chaser tries to tag the runner.",
    "To be safe, the runner links elbows with any pair.",
    "The partner on the far side of that pair unlinks and becomes the new runner.",
    "If the chaser tags the runner, they switch roles right away."
  ],
  cues: ["Link and shout 'go' so the new runner knows.", "Runners: stay near pairs.", "Chaser: cut off angles."],
  safety: ["Gentle linking, no yanking arms.", "Pairs stay still and well spread."],
  variations: {
    easier: "Walk-only round, and pairs hold a hoop instead of linking.",
    harder: "Two chasers and two runners at once.",
    small: "Pairs sit on spots in a small area and runners tap a shoulder to swap.",
    inclusive: "Pairs can link by holding a short scarf, and any pair may include a student using a wheelchair."
  },
  lookfors: ["Reacts to role changes", "Makes quick choices", "Links gently"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    ...[[220, 160], [480, 140], [740, 180], [300, 380], [600, 360], [820, 440], [420, 500]].flatMap(([x, y]) => [p("b", x, y), p("b", x + 40, y)]),
    p("a", 380, 260, "R"), p("tag", 300, 230, "C"), arrow([380, 260], [470, 170])
  ]}
},
{
  id: "line-tag", name: "Line Tag", kind: "classic", also: ["Lines Only Tag", "Court Line Tag"],
  tagline: "Everyone must stay on the painted court lines while they chase and escape.",
  grades: ["35", "68"], skills: ["tag", "balance", "strategy"], equipment: ["pinnies"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class, 2 or 3 taggers",
  standards: [1, 2],
  ican: ["I can move with control on a narrow line.", "I can plan an escape route using the lines."],
  question: "How does a narrow path change your strategy?",
  setup: ["Use the gym's court lines. Taggers wear pinnies. Everyone starts on a line."],
  play: [
    "All players walk or speed-walk on lines only.",
    "Players cannot jump from one line to another, and cannot pass another player on the same line.",
    "A tagged player sits on the spot and becomes a roadblock that no one can pass.",
    "Swap taggers every 90 seconds."
  ],
  cues: ["Eyes ahead, plan two turns ahead.", "Small, balanced steps.", "Use intersections to switch paths."],
  safety: ["Fast walking only.", "Roadblocks sit with legs crossed, not stretched across a line."],
  variations: {
    easier: "Allow one jump to a nearby line per round.",
    harder: "Players must move sideways (slide steps) only.",
    small: "Tape a grid in a classroom and play with 4 players at a time.",
    inclusive: "Use wide tape lines, and allow a student in a wheelchair to straddle a line."
  },
  lookfors: ["Stays on lines", "Plans routes", "Moves with balance"],
  whistle: {sport: "basketball", note: "These are the same lines as a basketball court. See what each one means."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    line(500, 20, 500, 580), line(20, 300, 980, 300, true), line(250, 20, 250, 580, true), line(750, 20, 750, 580, true),
    p("tag", 500, 200), ...many("a", [[250, 120], [750, 420], [400, 300], [620, 300], [250, 480]]), arrow([500, 200], [500, 280])
  ]}
},
{
  id: "ship-shore-captain", name: "Ship, Shore, Captain", kind: "classic", also: ["Captain's Coming", "Ship to Shore"],
  tagline: "Race to the ship side, the shore side, or salute the captain. Crew commands keep everyone moving.",
  grades: ["k2", "35"], skills: ["locomotor", "coop"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class",
  standards: [1, 2],
  ican: ["I can listen and react quickly to a command.", "I can form a group of the right size."],
  question: "What helps you react quickly and safely?",
  setup: ["Name one wall the ship and the opposite wall the shore. Everyone starts in the middle."],
  play: [
    "'Ship': run to the ship wall. 'Shore': run to the shore wall.",
    "'Captain's coming': stand still and salute.",
    "'Man the lifeboats': sit in groups of three and row.",
    "'Scrub the deck': on hands and knees, scrub the floor. 'Hit the deck': lie on your tummy.",
    "No one is out. The last players to finish do one fun move before the next call."
  ],
  cues: ["Listen first, then go.", "Stop before the wall.", "Find a group fast and include others."],
  safety: ["Stop at a line before the wall.", "Run in your own lane."],
  variations: {
    easier: "Use only 3 commands with picture cards.",
    harder: "Add new commands invented by students, and call two in a row.",
    small: "Use the four corners of a classroom instead of walls.",
    inclusive: "Show commands with cards and allow any form of travel."
  },
  lookfors: ["Reacts to the correct command", "Forms groups", "Moves safely"],
  whistle: null, guide: "ref/point",
  diagram: {court: "gym", els: [
    zone(20, 20, 140, 560, "blue", "Ship"), zone(840, 20, 140, 560, "green", "Shore"),
    ...many("a", [[420, 160], [520, 220], [460, 320], [560, 400], [400, 460]]), arrow([420, 160], [180, 160]), arrow([560, 400], [820, 400])
  ]}
},
{
  id: "fox-and-geese", name: "Fox and Geese", kind: "classic", also: ["Wheel Tag", "Pie Tag"], origin: "A traditional tag game, often played on a wheel path stamped in fresh snow.",
  tagline: "Run the spokes of a giant wheel. The fox must stay on the paths, and the hub is safe.",
  grades: ["k2", "35"], skills: ["tag", "locomotor", "strategy"], equipment: ["cones"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["winter"],
  minutes: 10, intensity: 3, players: "Whole class, 1 or 2 foxes",
  standards: [1, 2],
  ican: ["I can run and turn on a curved path.", "I can choose a path that keeps me away from the fox."],
  question: "How do paths and rules change how you escape?",
  setup: ["Stamp a big wheel in the snow, or lay out ropes or tape: an outer circle, 4 spokes, and a center hub.", "Choose one fox."],
  play: [
    "Everyone must stay on the paths.",
    "The fox chases the geese along the paths.",
    "The hub in the center is safe for up to 3 geese at a time for 5 seconds.",
    "A tagged goose becomes a fox. Play until 4 foxes, then restart."
  ],
  cues: ["Short steps on curves.", "Look ahead at the next spoke.", "Fox: cut across spokes."],
  safety: ["Walking pace on icy ground.", "No pushing on narrow paths."],
  variations: {
    easier: "Wider paths and walking only.",
    harder: "No hub, and add a second wheel connected by a path.",
    small: "Draw a small wheel and move with tiptoe steps.",
    inclusive: "Use wide paths and allow a student in a wheelchair to be safe anywhere on the outer circle."
  },
  lookfors: ["Stays on paths", "Turns with control", "Chooses escape routes"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "field", els: [
    {t: "circle", x: 500, y: 300, r: 240, c: "white"}, line(260, 300, 740, 300), line(500, 60, 500, 540), {t: "circle", x: 500, y: 300, r: 40, c: "white"},
    p("tag", 330, 300, "F"), ...many("a", [[500, 140], [660, 300], [500, 470], [500, 300]]), arrow([330, 300], [430, 300])
  ]}
},
{
  id: "ninja", name: "Ninja", kind: "classic", also: ["Ninja Game", "Hand Slap Ninja"],
  tagline: "One move per turn: strike at a neighbor's hand, and dodge with one move when it's your turn to defend.",
  grades: ["35", "68", "912"], skills: ["balance", "strategy"], equipment: ["none"], group: ["small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Circles of 5 to 8",
  standards: [1, 3],
  ican: ["I can freeze in a balanced pose after one move.", "I can respect the rules and others' turns."],
  question: "Why does balance matter after a quick move?",
  setup: ["Groups stand in a circle, hands together in the middle."],
  play: [
    "Everyone shouts 'Ninja!' and jumps back into a frozen ninja pose.",
    "Going around the circle, each player gets one move to try to tap another player's hand.",
    "The defender may make one move to dodge, then freeze.",
    "A tapped hand goes behind the back. With both hands out, the player becomes a coach for the circle, then the circle restarts.",
    "Restart often so everyone keeps playing."
  ],
  cues: ["One smooth move, then freeze.", "Low, wide base.", "Taps are light."],
  safety: ["Hand taps only, never slaps on arms or faces.", "Space circles apart."],
  variations: {
    easier: "Tap the shoulder area instead of hands, and allow two moves.",
    harder: "Players must hold balances on one foot after every move.",
    small: "Seated ninja at desks with arm moves only.",
    inclusive: "Allow seated play with moves of the arms only, and lower stakes: each player has 3 lives."
  },
  lookfors: ["Holds frozen balance", "One move rule", "Light taps"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...Array.from({length: 7}, (_, i) => { const a = i * 2 * Math.PI / 7; return p("a", 500 + 150 * Math.cos(a), 300 + 150 * Math.sin(a)); }),
    arrow([650, 300], [600, 380]), text(500, 520, "One move, then freeze")
  ]}
},
{
  id: "four-corners", name: "Four Corners", kind: "classic", also: ["4 Corners", "Corners"],
  tagline: "Move to a corner before the count ends. The caller picks a corner, and that group does a fitness move.",
  grades: ["k2", "35"], skills: ["locomotor", "fitness"], equipment: ["cones", "cards"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class",
  standards: [1, 2],
  ican: ["I can travel using the skill on the card.", "I can do each exercise with good form."],
  question: "How do different exercises feel in your body?",
  setup: ["Number the four corners with cones and cards. Each corner has a color and an exercise."],
  play: [
    "The caller closes their eyes and counts down from 10 while everyone travels to a corner using the called skill.",
    "The caller names a corner. That corner's group does its exercise for 20 seconds, while everyone else does a balance pose.",
    "No one is out. Change the caller each round.",
    "Older students: name two corners, and the caller chooses an exercise for each."
  ],
  cues: ["Use the skill all the way to the corner.", "Do every rep with good form.", "Spread out in the corner."],
  safety: ["Travel without running into others.", "Corners stay one step away from the wall."],
  variations: {
    easier: "Picture cards in each corner, and walk only.",
    harder: "Add a fifth spot in the center with a challenge exercise.",
    small: "Corners of a classroom with desk exercises.",
    inclusive: "Each corner card has a seated version."
  },
  lookfors: ["Uses called skill", "Good exercise form", "Moves safely"],
  whistle: null, guide: "ref/point",
  diagram: {court: "gym", els: [
    cone(70, 70), cone(930, 70), cone(70, 530), cone(930, 530), text(130, 110, "1"), text(870, 110, "2"), text(130, 510, "3"), text(870, 510, "4"),
    p("tag", 500, 300, "C"), ...many("a", [[300, 200], [700, 240], [320, 420], [660, 430]]), arrow([300, 200], [130, 100]), arrow([660, 430], [870, 500])
  ]}
},
{
  id: "duck-duck-goose", name: "Duck, Duck, Goose (Active Version)", kind: "classic", also: ["Duck Duck Goose", "Duck Duck Grey Duck"],
  tagline: "The circle classic, with every duck moving while they wait and two geese chasing at once.",
  grades: ["k2"], skills: ["tag", "locomotor"], equipment: ["none"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Circles of 6 to 8",
  standards: [1, 3],
  ican: ["I can run around a circle and stop safely.", "I can wait for my turn and cheer."],
  question: "How can a waiting game still keep everyone moving?",
  setup: ["Make several small circles so turns come quickly. Players sit or stand facing in."],
  play: [
    "The picker walks around tapping heads: 'duck, duck...' then says 'goose!'",
    "The goose chases the picker around the circle. The picker tries to reach the goose's empty spot.",
    "While the chase happens, everyone in the circle does a called move (marching, arm circles, small jumps).",
    "The player left standing is the next picker. Everyone must be picked once before anyone is picked twice."
  ],
  cues: ["Run around the outside, not through.", "Light, soft taps.", "Slow down to sit."],
  safety: ["Gentle head taps, or shoulder taps.", "Circles spaced far apart."],
  variations: {
    easier: "Walk or skip only.",
    harder: "Use a different locomotor skill each round (gallop, slide).",
    small: "Classroom version standing behind chairs.",
    inclusive: "Larger circle with a wider running lane. A student may pick with a scarf drop instead of a tap."
  },
  lookfors: ["Runs on the outside", "Stops under control", "Supports classmates"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return p("a", 500 + 160 * Math.cos(a), 300 + 160 * Math.sin(a)); }),
    p("tag", 500, 100), p("b", 640, 140, "G"), arrow([500, 100], [340, 130], [290, 230])
  ]}
},
{
  id: "hot-potato", name: "Hot Potato", kind: "classic", also: ["Pass the Potato", "Hot Potato Pass"],
  tagline: "Pass the ball quickly around the circle while the music plays. When it stops, the holder picks the next challenge.",
  grades: ["k2", "35"], skills: ["throwcatch", "coop"], equipment: ["balls", "music"], group: ["small", "whole"], space: ["gym", "small", "outdoor"], seasons: ["any", "fall"],
  minutes: 6, intensity: 1, players: "Circles of 6 to 10",
  standards: [1, 3],
  ican: ["I can pass and catch with soft hands.", "I can pass to a classmate in a kind way."],
  question: "How does passing quickly change your catching?",
  setup: ["Circles of 6 to 10, one soft ball each."],
  play: [
    "Play music. Players pass the potato around the circle as quickly as they can.",
    "When the music stops, the player holding it picks a challenge for the whole circle (5 jumps, a balance pose).",
    "No one is out.",
    "Add more potatoes, or change the pass: bounce pass, chest pass, behind the back."
  ],
  cues: ["Hands ready before it arrives.", "Pass to the hands, not the face.", "Fast hands, soft catch."],
  safety: ["Soft balls only.", "Pass, never throw hard."],
  variations: {
    easier: "Hand the ball instead of tossing, and use a beanbag.",
    harder: "Two potatoes going opposite directions.",
    small: "Seated at desks passing a beanbag.",
    inclusive: "Use a larger ball or a beanbag, and allow rolling passes along the floor."
  },
  lookfors: ["Soft catch", "Accurate short passes", "Includes everyone"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return p("a", 500 + 170 * Math.cos(a), 300 + 170 * Math.sin(a)); }),
    ball(670, 300), pass([665, 310], [620, 420])
  ]}
},

/* ---------- Seasonal and holiday ---------- */
{
  id: "zombie-tag", name: "Zombie Tag", kind: "classic", also: ["Zombie Walk Tag", "Halloween tag game"],
  tagline: "Zombies shuffle slowly with arms out, but every tag adds to the horde. Humans can cure friends with a high five.",
  grades: ["k2", "35", "68"], skills: ["tag", "locomotor"], equipment: ["pinnies", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["halloween"],
  minutes: 8, intensity: 2, players: "Whole class, 2 zombies",
  standards: [1, 3],
  ican: ["I can move at the speed my role allows.", "I can help a classmate rejoin the game."],
  question: "How does moving at different speeds change a game?",
  setup: ["Mark a boundary. Two zombies wear pinnies."],
  play: [
    "Zombies walk heel to toe with arms forward. Humans may only power walk.",
    "A tagged human becomes a zombie.",
    "Humans can cure a zombie with a double high five, but only if no other zombie is within a giant step.",
    "Round ends at 90 seconds. Count zombies and humans."
  ],
  cues: ["Humans: stay in open space.", "Zombies: work together to trap.", "Cure fast, then move away."],
  safety: ["No running, power walk only.", "Gentle tags."],
  variations: {
    easier: "No cures, and short rounds.",
    harder: "Humans dribble a ball, and zombies can tag the ball.",
    small: "Tiptoe zombies in a small square.",
    inclusive: "Any pace that is a walk counts. Zombies can use noodles for reach."
  },
  lookfors: ["Keeps the right speed", "Helps others", "Tags gently"],
  whistle: null, guide: "ref/yellow",
  diagram: {court: "gym", els: [
    ...many("tag", [[400, 280], [560, 320]]), ...many("a", [[200, 140], [460, 120], [720, 160], [260, 460], [520, 480], [780, 420]]),
    arrow([400, 280], [300, 400]), text(480, 230, "Zombies walk")
  ]}
},
{
  id: "freeze-dance", name: "Freeze Dance", kind: "classic", also: ["Musical Statues", "Dance Freeze"],
  tagline: "Dance while the music plays and freeze in a shape the moment it stops.",
  grades: ["k2", "35"], skills: ["dance", "balance"], equipment: ["music"], group: ["whole"], space: ["gym", "small"], seasons: ["any", "halloween", "winter"],
  minutes: 6, intensity: 2, players: "Whole class",
  standards: [1, 4],
  ican: ["I can move to the beat of the music.", "I can freeze in a balanced shape."],
  question: "How does music change the way you move?",
  setup: ["Students spread out in personal space. Prepare music with a clear beat."],
  play: [
    "Play music. Students dance however they like.",
    "Stop the music. Everyone freezes in a shape.",
    "Call a shape theme before each round: wide, tall, twisted, a monster, a snowflake.",
    "No one is out. Point out creative freezes."
  ],
  cues: ["Feel the beat in your feet.", "Freeze like a statue.", "Use high, middle, and low levels."],
  safety: ["Dance in your own space.", "No spinning near others."],
  variations: {
    easier: "Copy the leader's dance moves.",
    harder: "Freeze in a balance on one or three body parts, or dance in pairs.",
    small: "Seated dance with arm moves.",
    inclusive: "Any movement counts as dancing, including head and arm moves. Use visual signals for stop."
  },
  lookfors: ["Moves to the beat", "Freezes quickly", "Shows levels and shapes"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    ...many("a", [[220, 200], [400, 160], [600, 220], [780, 180], [300, 420], [500, 400], [700, 440]]), text(500, 80, "Music on: dance. Music off: freeze")
  ]}
},
{
  id: "cupids-arrows", name: "Cupid's Arrows", kind: "classic", also: ["Valentine tag", "Heart tag"],
  tagline: "Cupids tag with soft noodle arrows. Tagged players hold a heart pose until a friend shares a heart.",
  grades: ["k2", "35"], skills: ["tag", "coop"], equipment: ["noodles", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["valentines"],
  minutes: 8, intensity: 3, players: "Whole class, 3 cupids",
  standards: [1, 3],
  ican: ["I can dodge and change speed.", "I can help a classmate with a kind action."],
  question: "How does helping others make a game better for everyone?",
  setup: ["Give 3 cupids a short noodle arrow. Mark the boundary."],
  play: [
    "Cupids tag with a noodle tap below the shoulders.",
    "Tagged players freeze and make a heart shape with their arms over their head.",
    "A free player unfreezes them by making a heart with hands and saying something kind.",
    "Swap cupids every minute."
  ],
  cues: ["Eyes up, find space.", "Rescue when the cupid is far.", "Tap softly with the arrow."],
  safety: ["Noodle taps below the shoulders.", "Walk if the space is crowded."],
  variations: {
    easier: "Cupids walk only.",
    harder: "Frozen players need rescues from two different people.",
    small: "Slide steps in a smaller area.",
    inclusive: "Rescue with a wave or a sign for students who prefer not to touch."
  },
  lookfors: ["Dodges", "Rescues others", "Tags safely"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...many("tag", [[340, 220], [620, 260], [480, 420]]), ...many("a", [[200, 120], [500, 120], [800, 160], [240, 400], [760, 420], [560, 520]]),
    arrow([340, 220], [240, 140])
  ]}
},
{
  id: "leprechaun-gold", name: "Leprechaun Gold Hunt", kind: "classic", also: ["St. Patrick's Day PE game", "Gold coin relay"],
  tagline: "Teams travel the rainbow path to collect gold, but a leprechaun hides some coins each round.",
  grades: ["k2", "35"], skills: ["locomotor", "coop"], equipment: ["beanbags", "hoops", "spots"], group: ["small"], space: ["gym", "outdoor"], seasons: ["spring"],
  minutes: 10, intensity: 2, players: "Groups of 4 or 5",
  standards: [1, 3],
  ican: ["I can travel with the skill on the rainbow color.", "I can take turns with my team."],
  question: "How does a team keep everyone involved?",
  setup: ["Each team has a pot (hoop) at one end. Lay a rainbow path of colored spots to a center pile of yellow beanbags (gold).", "Each spot color is a skill: red skip, orange hop, yellow gallop, green slide, blue jump, purple walk backward."],
  play: [
    "One player at a time travels the rainbow, using the skill of each color they pass, and brings back one gold.",
    "Each round, the leprechaun (teacher) hides a few coins around the gym. Teams that find a hidden coin earn a bonus.",
    "Tag the next teammate to go.",
    "Count gold after 4 minutes, then mix teams."
  ],
  cues: ["Change skill at each color.", "Carry one coin at a time.", "Cheer for your team."],
  safety: ["Travel in your own path.", "Walk back to the line."],
  variations: {
    easier: "Use one skill for the whole path.",
    harder: "Carry gold on the back of the hand, or balance it on the head.",
    small: "A rainbow of paper spots in the classroom.",
    inclusive: "Any way of moving fits each color, and paths can be wider."
  },
  lookfors: ["Changes skills on cue", "Takes turns", "Supports teammates"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "gym", els: [
    hoop(110, 300, "green"), spot(250, 300, "red"), spot(350, 300, "orange"), spot(450, 300, "yellow"), spot(550, 300, "green"), spot(650, 300, "blue"), spot(750, 300, "purple"),
    bag(860, 280, "yellow"), bag(880, 310, "yellow"), bag(850, 330, "yellow"), p("a", 400, 260), arrow([420, 260], [700, 260]), ...many("a", [[110, 220], [110, 380]])
  ]}
},
{
  id: "recycling-relay", name: "Recycling Relay", kind: "classic", also: ["Earth Day PE game", "Sort it relay"],
  tagline: "Collect the scattered litter and sort it into the right bin as a team.",
  grades: ["k2", "35"], skills: ["locomotor", "coop", "fitness"], equipment: ["beanbags", "hoops", "balls"], group: ["small"], space: ["gym", "outdoor"], seasons: ["spring"],
  minutes: 10, intensity: 2, players: "Groups of 4",
  standards: [1, 3, 4],
  ican: ["I can bend and lift safely.", "I can work with my team to sort quickly."],
  question: "How does staying active connect to taking care of our planet?",
  setup: ["Scatter litter (beanbags, balls, scarves in three colors) across the gym.", "Each team has three hoop bins at its line: blue for paper, green for compost, yellow for plastic."],
  play: [
    "One player at a time collects one item and brings it to the team's bins.",
    "Items go in the bin of the matching color.",
    "When all litter is collected, teams check their bins together.",
    "Talk about one thing each student can recycle at home."
  ],
  cues: ["Squat to pick up, back flat.", "One item per trip.", "Check the color before you drop."],
  safety: ["Heads up when bending.", "Walk near the bins."],
  variations: {
    easier: "Two bins only, and walk.",
    harder: "Items carry a picture card that must be read and sorted correctly.",
    small: "Paper scraps in a classroom.",
    inclusive: "Use a grabber tool or wide bins on benches."
  },
  lookfors: ["Bends safely", "Sorts correctly", "Takes turns"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "gym", els: [
    hoop(100, 180, "blue"), hoop(100, 300, "green"), hoop(100, 420, "yellow"),
    bag(400, 160, "blue"), bag(560, 260, "green"), bag(700, 420, "yellow"), bag(480, 460, "blue"), ball(800, 200), ball(640, 140),
    p("a", 460, 300), arrow([460, 300], [140, 300]), ...many("a", [[200, 240], [200, 360]])
  ]}
},
{
  id: "paper-plate-skating", name: "Paper Plate Skating", kind: "classic", also: ["Gym skating", "Indoor ice skating"],
  tagline: "Stand on two paper plates and glide around the gym like an ice skater.",
  grades: ["k2", "35"], skills: ["balance", "locomotor", "fitness"], equipment: ["spots", "music"], group: ["whole"], space: ["gym"], seasons: ["winter"],
  minutes: 10, intensity: 2, players: "Whole class",
  standards: [1, 4],
  ican: ["I can push and glide with balance.", "I can skate in the same direction as everyone else."],
  question: "Which muscles work hardest when you glide?",
  setup: ["Each student stands on two paper plates (or furniture sliders) on a smooth gym floor.", "Mark an oval rink with cones."],
  play: [
    "Skate counterclockwise around the rink: push with one foot, glide, then push with the other.",
    "Call skills: glide on one foot, skate backward, spin slowly, crouch low.",
    "Partner skate: hold hands and skate together.",
    "Finish with a slow cool-down skate."
  ],
  cues: ["Bend your knees.", "Push to the side, not backward.", "Arms out for balance."],
  safety: ["Everyone skates the same direction.", "No racing. Smooth floors only."],
  variations: {
    easier: "Shuffle without gliding, and hold a partner's hand.",
    harder: "Figure eights around cones, or a short routine to music.",
    small: "Skate in place on plates for leg strength.",
    inclusive: "Use sliders under wheelchair-safe spots, or arm skate motions while seated."
  },
  lookfors: ["Pushes and glides", "Keeps balance", "Skates safely"],
  whistle: {sport: "speed-skating", note: "Real speed skaters push sideways the same way."}, guide: "cats/figure-skating",
  diagram: {court: "gym", els: [
    {t: "oval", x: 500, y: 300, rx: 380, ry: 210}, ...many("a", [[160, 300], [500, 92], [840, 300], [500, 508], [270, 160]]),
    arrow([500, 92], [320, 120], [200, 220]), text(500, 300, "Skate counterclockwise")
  ]}
},

/* ---------- Ball sports and lead-ups ---------- */
{
  id: "king-of-the-court", name: "Queen and King of the Court", kind: "classic", also: ["King of the Court", "Volleyball King of the Court"],
  tagline: "Small teams rotate onto the winners' side. Win the rally and stay on, lose and rotate off.",
  grades: ["68", "912"], skills: ["strike", "strategy", "coop"], equipment: ["balloons", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Teams of 2 or 3, 4 to 6 teams per court",
  standards: [1, 3],
  ican: ["I can pass, set, and hit in a rally.", "I can rotate quickly and keep the game moving."],
  question: "How do quick rotations keep a game exciting?",
  setup: ["One volleyball net. The winners' side is the court side. Challenger teams line up on the other side.", "Use a light volleyball or beach ball."],
  play: [
    "A challenger team serves to the court-side team.",
    "If the challengers win the rally, they run under to the court side. The court team goes to the back of the challenger line.",
    "If the court team wins, they stay and score a point. Only the court side scores.",
    "First team to 5 points, or most points in 10 minutes."
  ],
  cues: ["Bump, set, hit.", "Call 'mine' early.", "Rotate fast."],
  safety: ["Wait for the rally to end before rotating under the net.", "One ball per court."],
  variations: {
    easier: "Allow a catch on the first touch.",
    harder: "Require three touches on the court side.",
    small: "Balloon version over a rope between chairs.",
    inclusive: "Allow one bounce, and use seated volleyball rules on one court."
  },
  lookfors: ["Uses multiple touches", "Communicates", "Rotates efficiently"],
  whistle: {sport: "volleyball", note: "See rotation and the three-touch rule in real volleyball."}, guide: "cats/volleyball",
  diagram: {court: "gym", els: [
    line(500, 40, 500, 560), zone(520, 40, 440, 520, "yellow", "Court side"),
    ...many("a", [[650, 200], [650, 400]]), ...many("b", [[350, 220], [350, 380]]), ...many("help", [[150, 300], [100, 300], [150, 360], [100, 360]]),
    {t: "balloon", x: 350, y: 220}, pass([360, 215], [520, 120], [640, 190])
  ]}
},
{
  id: "twenty-one", name: "Twenty-One", kind: "classic", also: ["21 Basketball", "Basketball 21"],
  tagline: "Shoot from long and short range to race to exactly 21 points.",
  grades: ["68", "912"], skills: ["strike", "dribble"], equipment: ["basketballs"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Groups of 3 or 4 per hoop",
  standards: [1, 4],
  ican: ["I can shoot a set shot and a layup.", "I can follow my shot to rebound."],
  question: "Why do players follow their shots?",
  setup: ["Groups at each basket with one ball. Mark a long-shot line (free throw line)."],
  play: [
    "Each player takes a long shot worth 2 points.",
    "Make or miss, the shooter rebounds and takes a short shot from where they caught it, worth 1 point.",
    "Pass to the next player.",
    "First to exactly 21 wins. Going over drops the score back to 15."
  ],
  cues: ["Square up and use your legs.", "Follow your shot.", "Short shot: use the backboard."],
  safety: ["Only the shooter rebounds.", "Others wait outside the key."],
  variations: {
    easier: "Play to 11 from closer spots.",
    harder: "Long shots from the three point line count 3.",
    small: "Paper ball shots into a bin.",
    inclusive: "Choose a personal long-shot spot and lower hoop."
  },
  lookfors: ["Shooting form", "Follows the shot", "Keeps score"],
  whistle: {sport: "basketball", note: "See how two and three point shots work."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300}, line(240, 200, 240, 400), p("a", 260, 300), pass([250, 295], [150, 230], [75, 300]), arrow([260, 300], [130, 330]), ...many("b", [[320, 160], [320, 440]])
  ]}
},
{
  id: "three-on-three-basketball", name: "3 on 3 Basketball", kind: "classic", also: ["3v3 basketball", "Half court basketball"],
  tagline: "Half court, small teams, every player touches the ball. Make it, take it, or switch.",
  grades: ["35", "68", "912"], skills: ["dribble", "throwcatch", "strategy"], equipment: ["basketballs", "pinnies"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 3, players: "Teams of 3",
  standards: [1, 2, 3],
  ican: ["I can pass and cut to get open.", "I can play defense without fouling."],
  question: "How does give-and-go create open shots?",
  setup: ["Two teams of three per basket, half court."],
  play: [
    "Check the ball at the top of the key to start.",
    "After a defensive rebound or steal, the ball must be taken back behind the three point line (or a cone line) before shooting.",
    "Shots count 1 point, longer shots 2.",
    "Every player must touch the ball before a shot.",
    "First to 7, then rotate opponents."
  ],
  cues: ["Pass and cut to the basket.", "Space the floor: make a triangle.", "Defense: stay between player and basket."],
  safety: ["Call your own fouls.", "No reaching across the body."],
  variations: {
    easier: "No dribbling, passing only, and lower hoops.",
    harder: "Add a 10 second shot clock.",
    small: "2 on 2 in a quarter court.",
    inclusive: "A free-pass rule for a player who needs more time, and a wider spacing line."
  },
  lookfors: ["Moves without the ball", "Shares the ball", "Defends fairly"],
  whistle: {sport: "basketball", note: "3x3 basketball is now an Olympic event. See the full rules."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300}, ...many("a", [[360, 300], [260, 160], [260, 440]]), ...many("tag", [[300, 300], [200, 200], [200, 400]]),
    ball(360, 300), pass([355, 300], [265, 170]), arrow([260, 440], [120, 360])
  ]}
},
{
  id: "world-cup-soccer", name: "World Cup Soccer", kind: "classic", also: ["World Cup", "Soccer World Cup game"],
  tagline: "Pairs represent countries and try to score in one big goal. Score and advance to the next round.",
  grades: ["35", "68"], skills: ["kick", "strategy", "coop"], equipment: ["soccerballs", "cones"], group: ["partners"], space: ["outdoor", "gym"], seasons: ["any", "spring"],
  minutes: 15, intensity: 3, players: "Pairs, one goalie",
  standards: [1, 2, 3],
  ican: ["I can pass with a partner to set up a shot.", "I can shield the ball from opponents."],
  question: "How does working with a partner create better scoring chances?",
  setup: ["One goal with a goalie. Pairs pick a country name. One ball in play (or two for big groups)."],
  play: [
    "The teacher plays the ball in. All pairs try to score.",
    "A pair that scores goes behind the goal and is through to the next round.",
    "When only one pair is left, the round ends and every pair plays again. No one waits long.",
    "Rotate goalies each round."
  ],
  cues: ["Pass to your partner, then move.", "Shield with your body.", "Shoot with your laces for power, inside for aim."],
  safety: ["Shots below the waist.", "No slide tackles."],
  variations: {
    easier: "Two balls in play and a big goal.",
    harder: "Goals only count after a pass between partners.",
    small: "Hockey or hand version with a soft ball.",
    inclusive: "Partners may include a ball pusher using a stick or wheelchair, and a protected lane."
  },
  lookfors: ["Partner passing", "Shielding", "Shooting accuracy"],
  whistle: {sport: "soccer", note: "See the field and the rules of real soccer."}, guide: "cats/soccer",
  diagram: {court: "field", els: [
    {t: "line", x1: 420, y1: 40, x2: 580, y2: 40}, p("help", 500, 70, "G"),
    ...[[300, 250], [700, 260], [420, 400], [600, 420]].flatMap(([x, y]) => [p("a", x, y), p("a", x + 50, y + 30)]), ball(420, 400),
    pass([425, 395], [470, 430]), arrow([470, 430], [490, 120])
  ]}
},
{
  id: "crab-soccer", name: "Crab Soccer", kind: "classic", also: ["Crab ball", "Crab walk soccer"],
  tagline: "Play soccer in crab position with a giant soft ball. Strength and laughter guaranteed.",
  grades: ["k2", "35", "68"], skills: ["kick", "fitness", "coop"], equipment: ["balls", "cones"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Two teams",
  standards: [1, 2],
  ican: ["I can hold a crab position and move.", "I can kick a ball while balancing on hands and feet."],
  question: "Which muscles help you hold the crab position?",
  setup: ["Use a large soft ball. Goals are the end walls or wide cone goals."],
  play: [
    "Everyone moves in crab position: hands and feet on the floor, tummy up.",
    "Kick the ball toward the other team's goal. No hands.",
    "Players who get tired may sit for 5 seconds, then return to crab.",
    "Play 3 minute halves with rest."
  ],
  cues: ["Hips up.", "Kick with your heels and soles.", "Small crab steps."],
  safety: ["No standing up during play.", "Large, soft ball only."],
  variations: {
    easier: "Seated soccer (scooting on bottoms).",
    harder: "Two balls in play and smaller goals.",
    small: "Partner crab passing.",
    inclusive: "Seated or kneeling players allowed, and a ball pusher with a noodle."
  },
  lookfors: ["Holds crab position", "Kicks with control", "Plays fairly"],
  whistle: {sport: "soccer", note: "Real soccer has the same no-hands rule."}, guide: "cats/soccer",
  diagram: {court: "gym", els: [
    zone(20, 180, 40, 240, "blue", ""), zone(940, 180, 40, 240, "red", ""),
    ...many("a", [[260, 200], [320, 380], [420, 280]]), ...many("b", [[600, 240], [680, 400], [740, 280]]), {t: "ball", x: 500, y: 300},
    arrow([440, 290], [490, 300])
  ]}
},
{
  id: "sideline-soccer", name: "Sideline Soccer", kind: "classic", also: ["Line Soccer", "Sideline support soccer"],
  tagline: "A few players on the field, the rest on the sidelines as live passers. Everyone gets touches.",
  grades: ["35", "68", "912"], skills: ["kick", "strategy", "coop"], equipment: ["soccerballs", "cones", "pinnies"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can pass to a sideline teammate and get it back.", "I can find open space to receive."],
  question: "How do support players help the team keep the ball?",
  setup: ["Each team splits: half along one sideline, half along its end line. Three players from each team enter the field."],
  play: [
    "Field players try to score in small goals.",
    "Sideline players may pass the ball back in but cannot enter the field.",
    "Every 2 minutes, field players switch with sideline players.",
    "A goal counts double if a sideline pass set it up."
  ],
  cues: ["Use your sideline teammates.", "Pass and move.", "Sideline: stay ready and call for it."],
  safety: ["Sideline players stay on their line.", "Shots below the waist."],
  variations: {
    easier: "4 on 4 with large goals.",
    harder: "Two touch limit for field players.",
    small: "Hockey version with sticks.",
    inclusive: "A student may play the whole game as a sideline passer, and that player's passes count double."
  },
  lookfors: ["Uses support players", "Moves to space", "Passes accurately"],
  whistle: {sport: "soccer", note: "See the throw-in rule that brings the ball back from the sideline."}, guide: "cats/soccer",
  diagram: {court: "gym", els: [
    ...many("a", [[200, 30], [360, 30], [520, 30], [680, 30]]), ...many("b", [[300, 570], [460, 570], [620, 570], [780, 570]]),
    ...many("a", [[340, 260], [460, 360], [560, 200]]), ...many("b", [[420, 180], [600, 340], [700, 260]]),
    ball(340, 260), pass([345, 255], [360, 45]), pass([360, 45], [550, 195])
  ]}
},
{
  id: "speedball", name: "Speedball", kind: "classic", also: ["Speed ball"], origin: "An American game invented in the 1920s that mixes soccer, basketball, and football.",
  tagline: "A ball on the ground is played with feet, and a ball in the air is played with hands.",
  grades: ["68", "912"], skills: ["kick", "throwcatch", "strategy"], equipment: ["soccerballs", "cones", "pinnies"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["any"],
  minutes: 25, intensity: 3, players: "Two teams of 7 to 11",
  standards: [1, 2],
  ican: ["I can switch between foot and hand skills.", "I can lift the ball to myself with my feet."],
  question: "How do changing rules change your decisions?",
  setup: ["Field with goals at each end and an end zone behind each goal."],
  play: [
    "A ground ball must be played with feet only.",
    "A ball kicked into the air may be caught and then thrown or passed like football or handball. No running with it.",
    "Score 2 points by kicking through the goal, 1 point by catching a pass in the end zone.",
    "A dropped ball becomes a ground ball again."
  ],
  cues: ["Lift with your foot, catch with both hands.", "Ground ball: feet only.", "Pass and cut."],
  safety: ["No contact on catches.", "Kicks below the waist when players are close."],
  variations: {
    easier: "Allow picking up the ball after one bounce.",
    harder: "Only one-touch passes on the ground.",
    small: "5 on 5 in half the field.",
    inclusive: "Allow a student to use hands at any time."
  },
  lookfors: ["Applies ground and air rules", "Lifts and catches", "Uses space"],
  whistle: null, guide: "ref/review",
  diagram: {court: "field", els: [
    zone(20, 20, 100, 560, "yellow", "End"), zone(880, 20, 100, 560, "yellow", "End"),
    ...many("a", [[300, 200], [420, 380], [560, 260]]), ...many("b", [[380, 280], [520, 160], [640, 380]]),
    ball(300, 200), pass([305, 200], [420, 120], [550, 250]), text(500, 540, "Ground: feet. Air: hands")
  ]}
},
{
  id: "short-cricket", name: "Short Cricket", kind: "classic", also: ["Kids cricket", "Soft ball cricket", "Cricket lead-up"],
  tagline: "Bowl at the wicket, hit and run between the creases. A soft-ball introduction to cricket.",
  grades: ["35", "68"], skills: ["strike", "throwcatch", "strategy"], equipment: ["paddles", "balls", "cones"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["spring", "any"],
  minutes: 25, intensity: 2, players: "Two teams of 6 to 10",
  standards: [1, 2, 3],
  ican: ["I can hit a bouncing ball with a flat bat.", "I can bowl underarm at a target."],
  question: "How is cricket like and unlike baseball?",
  setup: ["Two wickets (stacked cones) about 12 steps apart, with a batter at each.", "Use a plastic bat or wide paddle and a soft ball."],
  play: [
    "The bowler bowls underarm (or overarm for older students) with one bounce toward the wicket.",
    "The batter hits and may run to the other wicket while the other batter runs the opposite way. Each crossing is one run.",
    "Out: the wicket is knocked down, a fly ball is caught, or the fielders hit a wicket before the runner arrives.",
    "Each batter faces 6 balls (an over) or until out, then rotates."
  ],
  cues: ["Bat down, wait for the bounce.", "Run with the bat, touch it over the crease.", "Fielders: back up throws."],
  safety: ["Fielders stay outside a cone circle near the batter.", "Soft ball only."],
  variations: {
    easier: "Hit off a tee, and every hit is a run.",
    harder: "Overarm bowling and boundaries worth 4 and 6.",
    small: "Partner bat and bowl with a wall wicket.",
    inclusive: "Larger bat, a rolled ball, and a runner for any batter."
  },
  lookfors: ["Hits the bouncing ball", "Runs and grounds the bat", "Fields and backs up"],
  whistle: {sport: "cricket", note: "See overs, wickets, and the field in real cricket."}, guide: "cats/cricket",
  diagram: {court: "field", els: [
    cone(320, 300), cone(680, 300), line(320, 300, 680, 300, true), p("a", 290, 300, "B"), p("a", 710, 300, "B"), p("b", 600, 270, "W"),
    ...many("b", [[200, 140], [800, 140], [200, 460], [800, 460], [500, 520]]), pass([590, 270], [450, 260], [330, 300])
  ]}
},
{
  id: "matball", name: "Matball", kind: "classic", also: ["Mat ball", "Mat kickball"],
  tagline: "Kickball with gym mats as bases, and many runners can share a mat at once.",
  grades: ["35", "68"], skills: ["kick", "throwcatch", "strategy"], equipment: ["balls", "mats"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 25, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can kick into open space.", "I can decide when to stay and when to run."],
  question: "When is it smart to stay on a base?",
  setup: ["Use four large folded mats as bases. Home is a line, not a mat."],
  play: [
    "Pitcher rolls, kicker kicks, and runs to any mat.",
    "Any number of runners can share one mat. Runners may stay as long as they like.",
    "Outs: caught fly ball, or a runner tagged with the ball (held, not thrown) between mats.",
    "A runner scores by reaching home. A kick that lands past the far wall without bouncing is a home run for everyone on base.",
    "Switch after 3 outs or once through the order."
  ],
  cues: ["Kick to the open spaces.", "Run on the kick.", "Fielders: throw to the mat the runners are heading to."],
  safety: ["No throwing at runners.", "Do not dive onto mats."],
  variations: {
    easier: "Kick a still ball and no outs.",
    harder: "Only 3 runners per mat.",
    small: "Two mats only.",
    inclusive: "Shorter path to first mat and a pinch runner option."
  },
  lookfors: ["Kicks with purpose", "Makes base running choices", "Fields as a team"],
  whistle: {sport: "baseball", note: "See bases and outs in real baseball."}, guide: "cats/baseball",
  diagram: {court: "gym", els: [
    line(80, 240, 80, 360), zone(300, 460, 120, 80, "blue", "1"), zone(700, 400, 120, 80, "blue", "2"), zone(700, 120, 120, 80, "blue", "3"), zone(300, 60, 120, 80, "blue", "4"),
    p("a", 100, 300, "K"), ...many("a", [[340, 500], [380, 500]]), arrow([110, 320], [300, 480]), ...many("b", [[520, 300], [600, 220], [600, 380]])
  ]}
},
{
  id: "pin-guard", name: "Pin Guard", kind: "classic", also: ["Pin Ball", "Guard the Pin", "Bowling pin guard"],
  tagline: "Roll or throw to knock down the other team's pins while guards protect them.",
  grades: ["35", "68"], skills: ["throwcatch", "strategy"], equipment: ["balls", "cones", "hoops"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can roll or throw at a low target.", "I can block a ball with my body and hands."],
  question: "How do you decide whether to attack or defend?",
  setup: ["Each team has 5 pins (or tall cones) in hoops scattered on its half, plus one guard per pin who must stay outside the hoop.", "Several soft balls."],
  play: [
    "Players stay on their own half and roll or throw balls low to knock over the other team's pins.",
    "Guards block with hands, feet, or bodies, but cannot step in the hoop.",
    "A knocked down pin stays down. Its guard joins the throwers.",
    "First team to knock down all pins wins. Reset and change guards."
  ],
  cues: ["Step and roll low.", "Guards: ready stance, hands low.", "Move the ball fast to find open pins."],
  safety: ["Throws below the waist.", "Soft balls only."],
  variations: {
    easier: "Rolls only, and bigger pins.",
    harder: "Add a center zone where a free player from each side can intercept.",
    small: "One pin per team in a small lane.",
    inclusive: "Pins near the center line for a student who throws shorter distances, and a ramp option."
  },
  lookfors: ["Low accurate throws", "Blocks well", "Communicates"],
  whistle: {sport: "bowling", note: "See how pins are knocked down and scored in real bowling."}, guide: "cats/bowling",
  diagram: {court: "gym", els: [
    line(500, 20, 500, 580), ...[[150, 150], [250, 330], [150, 480], [350, 160], [330, 460]].flatMap(([x, y]) => [hoop(x, y, "red"), cone(x, y)]),
    ...[[850, 150], [750, 330], [850, 480], [650, 160], [670, 460]].flatMap(([x, y]) => [hoop(x, y, "blue"), cone(x, y)]),
    p("a", 440, 300), ball(450, 310), pass([450, 310], [700, 450])
  ]}
},
{
  id: "around-the-table", name: "Around the Table", kind: "classic", also: ["Round the World Ping Pong", "Table tennis round robin"],
  tagline: "A whole group circles the ping pong table, each player hitting once and moving to the other side.",
  grades: ["35", "68", "912"], skills: ["strike", "locomotor"], equipment: ["paddles", "balls"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Groups of 6 to 10 per table",
  standards: [1, 3],
  ican: ["I can hit a ping pong ball over the net with control.", "I can move quickly after I hit."],
  question: "How does moving after you hit help you play better?",
  setup: ["Half the group lines up at each end of the table. Each player has a paddle."],
  play: [
    "The first player serves, puts the paddle down or keeps it, and walks counterclockwise to the back of the other line.",
    "The next player on the other side returns it, then moves the same way.",
    "A player who misses does a fun task (2 squats) and rejoins the line. No one is out.",
    "Count the group's longest rally."
  ],
  cues: ["Short swing, paddle face open.", "Hit and go.", "Ready before your turn."],
  safety: ["Walk, do not run, around the table.", "Paddles down when moving if space is tight."],
  variations: {
    easier: "Allow a catch and re-serve, or use a larger ball.",
    harder: "Backhand only, or two balls.",
    small: "Table-top cup rally on a desk.",
    inclusive: "Larger paddles, a lowered table, and a seated hitting spot."
  },
  lookfors: ["Controlled hit", "Moves after hitting", "Keeps the line moving"],
  whistle: {sport: "table-tennis", note: "See serving and scoring rules in real table tennis."}, guide: "cats/table-tennis",
  diagram: {court: "open", els: [
    zone(380, 220, 240, 160, "blue", ""), line(500, 220, 500, 380), ...many("a", [[340, 300], [290, 300], [240, 300]]), ...many("b", [[660, 300], [710, 300], [760, 300]]),
    arrow([340, 260], [400, 170], [640, 170], [700, 260]), ball(380, 300)
  ]}
},
{
  id: "rounders", name: "Rounders", kind: "classic", also: ["Rounders game"], origin: "A traditional bat and ball game from England and Ireland.",
  tagline: "Hit and run around the four posts. A full rounder in one go scores the most.",
  grades: ["35", "68", "912"], skills: ["strike", "throwcatch", "strategy"], equipment: ["paddles", "balls", "cones"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["spring", "endyear"],
  minutes: 25, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can hit with a short bat and run.", "I can field and throw to a post."],
  question: "How does rounders compare to baseball?",
  setup: ["Four posts (cones) in a pentagon shape with the batting square. Use a rounders bat or short bat and a soft ball."],
  play: [
    "The bowler throws underarm. Every hit or miss on a good ball means the batter must run.",
    "Batters may stop at any post but must keep touching it with the bat or hand.",
    "Out: caught ball, or the ball reaching the next post before the runner.",
    "Score a rounder for running all the way round on one hit, half a rounder otherwise.",
    "Switch after every batter has gone once."
  ],
  cues: ["Swing level, short backswing.", "Run on contact.", "Fielders: throw to the post ahead of the runner."],
  safety: ["Drop the bat, never throw it.", "Waiting batters behind a line."],
  variations: {
    easier: "Hit off a tee, and no outs on the first post.",
    harder: "No stopping between the second and third post.",
    small: "Two posts only.",
    inclusive: "Larger bat, closer posts, and a runner option."
  },
  lookfors: ["Hits with control", "Runs smartly", "Throws to the right post"],
  whistle: {sport: "baseball", note: "Baseball grew from bat and ball games like rounders."}, guide: "cats/baseball",
  diagram: {court: "field", els: [
    zone(470, 480, 60, 60, "white", ""), cone(700, 400), cone(720, 200), cone(500, 100), cone(280, 220),
    p("a", 500, 510), arrow([520, 490], [690, 400], [710, 210]), ...many("b", [[500, 330], [400, 160], [620, 160], [820, 300], [180, 360]])
  ]}
},
{
  id: "pickleball-doubles", name: "Pickleball Doubles", kind: "classic", also: ["Pickleball", "Intro to pickleball"],
  tagline: "Learn the two bounce rule and the kitchen with friendly doubles games.",
  grades: ["68", "912"], skills: ["strike", "strategy", "coop"], equipment: ["paddles", "balls", "cones"], group: ["partners", "small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 25, intensity: 2, players: "Doubles, 4 per court",
  standards: [1, 2, 4],
  ican: ["I can serve underhand diagonally into the box.", "I can follow the two bounce and kitchen rules."],
  question: "Why do lifetime sports like pickleball matter?",
  setup: ["Badminton-size courts with a low net and a no-volley zone (kitchen) marked 7 feet from the net.", "Paddles and plastic perforated balls."],
  play: [
    "Serve underhand, diagonally, past the kitchen.",
    "The return must bounce, and the serving team's next hit must bounce too (two bounce rule).",
    "After that, players may volley, but not while standing in the kitchen.",
    "Only the serving team scores. Play to 11, win by 2.",
    "Rotate opponents after each game."
  ],
  cues: ["Paddle up, ready position.", "Soft dinks near the kitchen.", "Call the score before you serve."],
  safety: ["Call 'ball on' if a ball rolls onto another court.", "Wait between courts until the point ends."],
  variations: {
    easier: "Allow two bounces at any time, and serve from closer.",
    harder: "Play rally scoring to 15, or add a dink-only game.",
    small: "Dinking rallies over a line on the floor.",
    inclusive: "Larger balls, two-bounce play for any player, and a lower net."
  },
  lookfors: ["Legal serve", "Follows the two bounce rule", "Calls the score"],
  whistle: {sport: "pickleball", note: "See the full kitchen and scoring rules."}, guide: "cats/pickleball",
  diagram: {court: "gym", els: [
    {t: "line", x1: 200, y1: 120, x2: 800, y2: 120}, {t: "line", x1: 200, y1: 480, x2: 800, y2: 480}, line(200, 120, 200, 480), line(800, 120, 800, 480), line(500, 100, 500, 500),
    zone(420, 120, 80, 360, "yellow", ""), zone(500, 120, 80, 360, "yellow", ""), text(500, 90, "Kitchen"),
    ...many("a", [[260, 200], [260, 400]]), ...many("b", [[740, 200], [740, 400]]), pass([270, 400], [500, 330], [720, 220])
  ]}
},
{
  id: "badminton-rally", name: "Badminton Rally Game", kind: "classic", also: ["Badminton", "Intro to badminton"],
  tagline: "Rally the shuttle with a partner, then play short games with high clears and drop shots.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["paddles", "shuttles", "cones"], group: ["partners"], space: ["gym"], seasons: ["any", "winter"],
  minutes: 20, intensity: 2, players: "Pairs or doubles",
  standards: [1, 4],
  ican: ["I can hit an underhand and overhead clear.", "I can move back to center after each hit."],
  question: "When should you hit high and deep, and when short?",
  setup: ["Courts with nets or ropes. Each player has a racket, each pair a shuttle."],
  play: [
    "Warm up with cooperative rallies: count hits in a row.",
    "Then play games: serve underhand diagonally, play to 11.",
    "Bonus point for winning a rally with a drop shot that lands in the front area.",
    "Rotate opponents after each game."
  ],
  cues: ["Racket up early.", "Hit high and deep to push them back.", "Return to center."],
  safety: ["Space courts apart.", "Do not swing at shuttles on another court."],
  variations: {
    easier: "Balloons with paddles, and catch then serve.",
    harder: "Doubles rotation rules and a smash target zone.",
    small: "Self-rally upward in place.",
    inclusive: "Shorter rackets, a balloon or slower shuttle, and seated play."
  },
  lookfors: ["Grip and swing", "Returns to center", "Shot choice"],
  whistle: {sport: "badminton", note: "See real badminton scoring and court lines."}, guide: "cats/badminton",
  diagram: {court: "gym", els: [
    line(500, 120, 500, 480), {t: "line", x1: 220, y1: 120, x2: 780, y2: 120}, {t: "line", x1: 220, y1: 480, x2: 780, y2: 480}, line(220, 120, 220, 480), line(780, 120, 780, 480),
    p("a", 320, 300), p("b", 680, 300), pass([330, 290], [500, 140], [680, 290])
  ]}
},
{
  id: "roundnet", name: "Roundnet", kind: "classic", also: ["Round net", "Spikeball-style game"],
  tagline: "Hit the ball down onto the small round net so the other pair cannot return it. No sides, all angles.",
  grades: ["68", "912"], skills: ["strike", "coop", "strategy"], equipment: ["balls"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any", "endyear"],
  minutes: 20, intensity: 3, players: "Teams of 2, 4 per net",
  standards: [1, 3],
  ican: ["I can hit a ball down onto a small target.", "I can use up to three touches with my partner."],
  question: "How does a game with no sides change positioning?",
  setup: ["A small round trampoline net on the floor (or a hoop on the ground as a target). Two teams stand around it."],
  play: [
    "The server hits the ball down onto the net toward the receiver.",
    "The receiving team gets up to three touches between them, then hits it onto the net.",
    "After the serve, players may move anywhere around the net.",
    "A point is lost when a team misses the net, hits the rim, or lets the ball touch the ground.",
    "Rally scoring to 11."
  ],
  cues: ["Soft first touch up to your partner.", "Hit down, not hard.", "Move as soon as the ball leaves the net."],
  safety: ["Give the hitter room.", "Call 'mine.'"],
  variations: {
    easier: "Allow a catch and throw, and use a larger ball.",
    harder: "Only two touches per team.",
    small: "Hit a beach ball into a hoop target.",
    inclusive: "Larger ball, a raised target on a bench, and a bounce allowed."
  },
  lookfors: ["Controls first touch", "Hits down to target", "Communicates"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "open", els: [
    {t: "circle", x: 500, y: 300, r: 50, c: "yellow"}, ...many("a", [[340, 200], [340, 400]]), ...many("b", [[660, 200], [660, 400]]),
    ball(360, 230), pass([370, 235], [490, 300]), pass([510, 300], [640, 230])
  ]}
},
{
  id: "mini-golf", name: "Mini Golf Course", kind: "classic", also: ["PE golf", "Putting course"],
  tagline: "Students putt through a course of hoops, cones, and ramps built across the gym.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["sticks", "balls", "hoops", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["spring", "endyear"],
  minutes: 25, intensity: 1, players: "Groups of 3 or 4",
  standards: [1, 2, 4],
  ican: ["I can use a pendulum swing to putt.", "I can track and add my scores."],
  question: "How does controlling force help you score?",
  setup: ["Build 6 to 9 holes: a start spot and a hoop target, with cones, benches, or mats as obstacles.", "Use golf putters or hockey sticks and foam or tennis balls. Each group has a scorecard."],
  play: [
    "Groups start at different holes.",
    "Each player putts until the ball stops in the hoop.",
    "Count strokes for each hole. Maximum 6 strokes per hole.",
    "Groups design one new hole at the end and try each other's."
  ],
  cues: ["Shoulders rock, wrists still.", "Look at the ball, then the target.", "Small swing for short putts."],
  safety: ["Club below the knees.", "Wait until the group ahead finishes."],
  variations: {
    easier: "Larger targets and shorter holes.",
    harder: "Add par for each hole and banking shots off walls.",
    small: "Tabletop golf with pencils and paper balls.",
    inclusive: "Shorter sticks, a ramp to roll the ball, and a seated putting stance."
  },
  lookfors: ["Pendulum swing", "Force control", "Accurate scoring"],
  whistle: {sport: "golf", note: "See how scoring and par work in real golf."}, guide: "cats/golf",
  diagram: {court: "gym", els: [
    spot(120, 480, "white"), hoop(380, 400, "yellow"), cone(250, 440), spot(500, 200, "white"), hoop(820, 120, "yellow"), cone(660, 160), cone(680, 220),
    p("a", 100, 520), ball(140, 470), arrow([150, 470], [260, 400], [370, 400]), text(120, 450, "Hole 1"), text(500, 170, "Hole 2")
  ]}
},
{
  id: "shuffleboard", name: "Floor Shuffleboard", kind: "classic", also: ["Shuffleboard", "Gym shuffleboard"],
  tagline: "Slide your disc into the scoring zones and knock your opponent's discs out.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["sticks", "frisbees", "cones"], group: ["partners"], space: ["gym", "small"], seasons: ["any", "winter"],
  minutes: 15, intensity: 1, players: "Pairs",
  standards: [1, 2],
  ican: ["I can push an object with the right force to stop in a zone.", "I can plan a shot to knock away a disc."],
  question: "How does practicing force control help in other sports?",
  setup: ["Tape a triangle of scoring zones (10, 8, 7) at the end of a long lane. Use hockey sticks and plastic lids or discs."],
  play: [
    "Players take turns pushing 4 discs each.",
    "Discs fully inside a zone score its value. Discs touching a line do not score.",
    "Players may knock opponent discs out.",
    "Play to 50, or for 10 minutes."
  ],
  cues: ["Smooth push, follow through.", "Watch where it stops last time.", "Aim to stop, or aim to bump."],
  safety: ["Wait until all discs stop before walking down.", "Push, never swing."],
  variations: {
    easier: "Shorter lane and larger zones.",
    harder: "Add a minus 10 zone at the back.",
    small: "Tabletop version with coins.",
    inclusive: "Seated pushing, and a shorter lane."
  },
  lookfors: ["Controls force", "Plans shots", "Keeps score"],
  whistle: {sport: "curling", note: "Curling uses the same idea on ice."}, guide: "cats/curling",
  diagram: {court: "open", els: [
    line(120, 220, 880, 220, true), line(120, 380, 880, 380, true), zone(700, 230, 160, 140, "yellow", ""), text(740, 270, "10"), text(780, 310, "8"), text(820, 350, "7"),
    p("a", 100, 300), {t: "disc", x: 150, y: 300}, arrow([170, 300], [740, 290])
  ]}
},
{
  id: "scarf-juggling", name: "Scarf Juggling", kind: "classic", also: ["Juggling scarves", "Learn to juggle"],
  tagline: "Learn to juggle one, two, then three scarves with a simple step-by-step ladder.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "balance"], equipment: ["scarves"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Whole class, 3 scarves each",
  standards: [1, 4],
  ican: ["I can toss and catch in a crossing pattern.", "I can keep practicing a hard skill."],
  question: "How does practice change what is hard?",
  setup: ["Give each student 3 scarves. Spread out."],
  play: [
    "Level 1: one scarf, toss with one hand, catch with the other in a claw grab.",
    "Level 2: two scarves, toss one, and when it peaks toss the other: 'toss, toss, catch, catch.'",
    "Level 3: three scarves, the cascade: toss right, left, right, always tossing when the last scarf peaks.",
    "Students record their highest level and longest run."
  ],
  cues: ["Toss across your body to the other shoulder.", "Claw down to catch.", "Say the rhythm out loud."],
  safety: ["Space to turn without bumping."],
  variations: {
    easier: "Toss and catch with the same hand.",
    harder: "Juggle balls or beanbags, or juggle with a partner.",
    small: "Seated juggling.",
    inclusive: "One-handed juggling or partner juggling where each partner uses one hand."
  },
  lookfors: ["Crossing toss", "Claw catch", "Keeps rhythm"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    p("a", 500, 380), {t: "scarf", x: 420, y: 200, c: "red"}, {t: "scarf", x: 580, y: 160, c: "blue"}, {t: "scarf", x: 500, y: 260, c: "yellow"},
    arrow([460, 350], [500, 220], [560, 180]), text(500, 520, "Toss, toss, catch, catch")
  ]}
},
{
  id: "footbag-circle", name: "Footbag Circle", kind: "classic", also: ["Hacky sack", "Hackysack"],
  tagline: "Keep a beanbag in the air with feet, knees, and thighs. The circle counts every touch.",
  grades: ["35", "68", "912"], skills: ["kick", "balance", "coop"], equipment: ["beanbags"], group: ["small"], space: ["gym", "outdoor", "small"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Circles of 4 to 6",
  standards: [1, 3],
  ican: ["I can tap a beanbag up with the inside of my foot.", "I can pass gently to a classmate."],
  question: "How does a gentle touch help the whole circle?",
  setup: ["Circles of 4 to 6 with a footbag or a soft beanbag."],
  play: [
    "Serve with a gentle toss to someone's feet.",
    "Players keep it up with any body part except hands and arms.",
    "Count group touches. Start over when it drops.",
    "Everyone must touch it before anyone touches it twice in a row."
  ],
  cues: ["Inside of the foot, like a soccer pass.", "Small taps upward.", "Knees bent, ready."],
  safety: ["Spread circles apart."],
  variations: {
    easier: "Allow one bounce and a catch.",
    harder: "Count only foot touches, or add tricks.",
    small: "Solo counting in place.",
    inclusive: "Allow hand taps for any player, and use a balloon."
  },
  lookfors: ["Inside foot touch", "Gentle passing", "Includes everyone"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...Array.from({length: 5}, (_, i) => { const a = i * 2 * Math.PI / 5; return p("a", 500 + 140 * Math.cos(a), 300 + 140 * Math.sin(a)); }),
    bag(560, 250, "red"), pass([630, 300], [570, 240]), pass([560, 250], [440, 200])
  ]}
},
{
  id: "jegichagi", name: "Jegichagi", kind: "classic", also: ["Korean shuttlecock kicking", "Jegi chagi", "Jianzi"], origin: "A traditional Korean game, often played around the Lunar New Year, related to Chinese jianzi.",
  tagline: "Kick a feathered jegi up with the inside of your foot. How many in a row can you get?",
  grades: ["35", "68", "912"], skills: ["kick", "balance"], equipment: ["shuttles"], group: ["small", "partners"], space: ["gym", "outdoor", "small"], seasons: ["winter", "any"],
  minutes: 12, intensity: 1, players: "Groups of 3 or 4",
  standards: [1, 2, 4],
  ican: ["I can kick an object up with the inside of my foot.", "I can describe a game from another culture."],
  question: "What can traditional games tell us about a culture?",
  setup: ["Each student has a jegi (a weighted shuttlecock), or makes one from a coin wrapped in tissue paper.", "Share where the game comes from and when it is played."],
  play: [
    "Drop the jegi and kick it up with the inside of the foot. Count consecutive kicks.",
    "Try the three styles: same foot each kick, alternating feet, and kicking without the kicking foot touching the ground.",
    "Group game: each player takes a turn, and the group adds up its kicks.",
    "Partner game: kick it back and forth."
  ],
  cues: ["Inside of the foot, ankle firm.", "Small, soft kicks.", "Stand on the balls of the standing foot."],
  safety: ["Space to kick without hitting others."],
  variations: {
    easier: "Allow a catch between kicks, or use a balloon.",
    harder: "Kick with the non-dominant foot or behind the back.",
    small: "Seated knee kicks.",
    inclusive: "Toss and catch the jegi with hands, or tap it with a paddle."
  },
  lookfors: ["Inside foot contact", "Balance on standing leg", "Explains the game's origin"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "open", els: [
    p("a", 500, 380), {t: "disc", x: 500, y: 220}, arrow([510, 360], [500, 250]), ...many("b", [[300, 300], [700, 300]]), text(500, 520, "Count your kicks")
  ]}
},
{
  id: "kho-kho", name: "Kho Kho", kind: "classic", also: ["Kho-kho"], origin: "A traditional tag game from India.",
  tagline: "Chasers sit in a row facing alternate ways. Only the active chaser runs, and they tag in teammates with a 'kho.'",
  grades: ["35", "68", "912"], skills: ["tag", "strategy", "coop"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 3, players: "Two teams of 9 to 12",
  standards: [1, 2, 3],
  ican: ["I can pass the chase to a teammate at the right moment.", "I can describe a game from another culture."],
  question: "How does teamwork help the chasers?",
  setup: ["Mark a long rectangle with a center lane and a post (cone) at each end.", "The chasing team kneels in a line down the center lane, facing alternate directions. The defending team sends in 3 runners."],
  play: [
    "One chaser is active and tries to tag the runners. Runners may cross the center lane.",
    "The active chaser cannot cross the center lane or change direction after starting. They can pass the chase by tapping a kneeling teammate on the back and saying 'kho.'",
    "The kneeling teammate becomes the active chaser and the first one kneels in their spot.",
    "Tagged runners leave, and the next 3 enter. Switch roles after 5 minutes. Count tags."
  ],
  cues: ["Plan the kho before the runner escapes.", "Runners: cross the lane to change direction.", "Chasers: watch the ends."],
  safety: ["Kneelers keep feet tucked so no one trips.", "Gentle tags."],
  variations: {
    easier: "Fewer kneelers and walking only.",
    harder: "Runners must stay on one side for 3 seconds before crossing.",
    small: "Mini court with 5 chasers.",
    inclusive: "Kneelers can sit on chairs, and any player can be a runner with a buddy."
  },
  lookfors: ["Times the kho", "Uses lane crossing", "Works as a team"],
  whistle: null, guide: "ref/review",
  diagram: {court: "gym", els: [
    cone(80, 300), cone(920, 300), line(80, 300, 920, 300, true),
    ...[180, 280, 380, 480, 580, 680, 780].map((x, i) => p("tag", x, 300, i % 2 ? "v" : "^")),
    ...many("a", [[300, 160], [560, 450], [720, 180]]), p("tag", 450, 200, "C"), arrow([450, 200], [330, 170])
  ]}
},
{
  id: "ampe", name: "Ampe", kind: "classic", also: ["Ampe game"], origin: "A traditional jumping and clapping game from Ghana.",
  tagline: "Jump, clap, and land with one foot forward. Match your opponent's foot or not to score.",
  grades: ["k2", "35", "68"], skills: ["locomotor", "dance", "strategy"], equipment: ["none"], group: ["partners", "small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Pairs or groups of 6 to 10",
  standards: [1, 3],
  ican: ["I can jump and land with one foot forward to a rhythm.", "I can describe a game from another culture."],
  question: "How do rhythm and quick choices work together?",
  setup: ["Partners face each other. The class practices the rhythm: clap, clap, jump, land."],
  play: [
    "On the beat, both players jump, clap, and land with either the left or right foot forward.",
    "The leader scores if the feet match (both lefts or both rights). The partner scores if they do not.",
    "Group version: the leader moves down a line of players, jumping with each. A point for each player matched, then the next leader.",
    "Play to 5, then switch roles."
  ],
  cues: ["Jump straight up, clap at the top.", "Land soft with knees bent.", "Keep the beat steady."],
  safety: ["Land on the balls of the feet.", "Space between pairs."],
  variations: {
    easier: "Slow beat and no clapping.",
    harder: "Faster beat, or add a hand position that must also match.",
    small: "Seated version using hands instead of feet.",
    inclusive: "Seated players use hands forward or arms crossed instead of feet."
  },
  lookfors: ["Keeps the rhythm", "Soft landings", "Explains the game's origin"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    p("a", 420, 300, "L"), p("b", 580, 300), arrow([420, 300], [420, 220]), arrow([580, 300], [580, 220]), ...many("b", [[580, 180], [580, 420]]), text(500, 520, "Clap, clap, jump, land")
  ]}
},

/* ---------- Fitness ---------- */
{
  id: "tabata-intervals", name: "Tabata Intervals", kind: "classic", also: ["Tabata", "HIIT for PE", "Interval training"],
  tagline: "Twenty seconds of work, ten seconds of rest, eight rounds. Short, hard, and done in four minutes.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["music", "cards"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 12, intensity: 3, players: "Whole class",
  standards: [2, 4],
  ican: ["I can push hard during work and recover during rest.", "I can explain how intervals improve fitness."],
  question: "Why can short intense workouts improve fitness?",
  setup: ["Use an interval timer or music with 20/10 cues. Post 4 exercise cards (2 rounds each)."],
  play: [
    "Warm up for 3 minutes.",
    "Work for 20 seconds on the first exercise, rest 10 seconds. Repeat for 8 rounds, switching exercises every 2 rounds.",
    "Students rate effort from 1 to 10 after the set.",
    "Cool down and stretch. Older students design their own Tabata."
  ],
  cues: ["Work at your own hard pace.", "Rest means rest.", "Form first, speed second."],
  safety: ["Low-impact options on every card.", "Water available."],
  variations: {
    easier: "20 seconds work, 20 seconds rest, 4 rounds.",
    harder: "Two Tabatas back to back with 1 minute rest.",
    small: "Classroom moves at desks.",
    inclusive: "Each card has seated and standing versions."
  },
  lookfors: ["Works hard during intervals", "Uses safe form", "Explains intervals"],
  whistle: {sport: "sprinting", note: "Sprinters train with intervals too."}, guide: "cats/sprinting",
  diagram: {court: "open", els: [
    ...many("a", [[220, 220], [400, 220], [580, 220], [760, 220], [310, 400], [490, 400], [670, 400]]), text(500, 90, "20 seconds work, 10 seconds rest")
  ]}
},
{
  id: "fitness-bingo", name: "Fitness Bingo", kind: "classic", also: ["Exercise bingo", "PE bingo"],
  tagline: "Complete the exercise in each square to mark it. Five in a row is bingo.",
  grades: ["35", "68", "912"], skills: ["fitness"], equipment: ["cards"], group: ["partners"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Pairs",
  standards: [2, 4],
  ican: ["I can do exercises for each part of fitness.", "I can choose exercises to reach a goal."],
  question: "How can you make exercise into a game at home?",
  setup: ["Give each pair a 5 by 5 bingo card filled with exercises (10 squats, 30 second wall sit, 20 jumping jacks) and a free center square."],
  play: [
    "Partners choose a square, both do the exercise, and mark it.",
    "Work toward five in a row in any direction.",
    "After bingo, keep going for a blackout card.",
    "Teacher calls 'Bonus square': everyone does that exercise for an extra mark."
  ],
  cues: ["Plan your path to bingo.", "Count reps together.", "Pick strength and cardio squares."],
  safety: ["Mats for floor exercises.", "Choose easier versions when needed."],
  variations: {
    easier: "3 by 3 cards with pictures.",
    harder: "Label each square with a fitness component and require one of each in the bingo line.",
    small: "Desk-friendly cards.",
    inclusive: "Cards with seated options in every square."
  },
  lookfors: ["Completes exercises", "Plans choices", "Names fitness components"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...[0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3, 4].map(c => zone(300 + c * 80, 100 + r * 80, 76, 76, (r + c) % 2 ? "white" : "yellow", ""))),
    ...many("a", [[180, 300], [820, 300]])
  ]}
},
{
  id: "plank-challenge", name: "Plank Challenge", kind: "classic", also: ["Plank game", "Partner plank"],
  tagline: "Hold a plank and play partner games: high fives, tic-tac-toe, and beanbag passes, all while holding strong.",
  grades: ["35", "68", "912"], skills: ["fitness", "balance", "coop"], equipment: ["beanbags", "hoops"], group: ["partners"], space: ["gym", "small"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Pairs",
  standards: [2, 3, 4],
  ican: ["I can hold a plank with a straight body.", "I can encourage my partner."],
  question: "Why is core strength important for every sport?",
  setup: ["Partners face each other in plank position about an arm's length apart. Optional: a 3 by 3 grid of hoops between them for tic-tac-toe."],
  play: [
    "Plank high fives: alternate hands for 30 seconds.",
    "Plank tic-tac-toe: each partner places a beanbag in the grid on their turn, while staying in plank.",
    "Plank pass: slide a beanbag back and forth.",
    "Rest 30 seconds between games."
  ],
  cues: ["Straight line from head to heels.", "Squeeze your belly.", "Hands under shoulders."],
  safety: ["Drop to knees when form breaks.", "Rest when needed."],
  variations: {
    easier: "Knee plank or forearm wall plank.",
    harder: "Side plank versions, or one-leg plank.",
    small: "Wall planks in a hallway.",
    inclusive: "Seated core holds or wall push positions."
  },
  lookfors: ["Straight body line", "Holds for the set time", "Encourages partner"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    p("a", 300, 300), p("b", 700, 300), ...[0, 1, 2].flatMap(r => [0, 1, 2].map(c => hoop(420 + c * 80, 220 + r * 80, "white"))), bag(420, 220, "red"), bag(500, 300, "blue")
  ]}
},
{
  id: "progressive-shuttle-run", name: "Progressive Shuttle Run", kind: "classic", also: ["Beep test", "Shuttle run test", "Multistage fitness test"],
  tagline: "Run between two lines on the beep. The beeps get faster each level. A classic way to track endurance.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["cones", "music"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 3, players: "Whole class",
  standards: [2, 4],
  ican: ["I can pace myself to the beep.", "I can set a personal goal and track progress."],
  question: "How can you measure improvement in your own fitness?",
  setup: ["Mark two lines 20 m apart (or 15 m in a small gym). Use a free progressive shuttle audio track."],
  play: [
    "Students run to the other line before the beep.",
    "Each level the time between beeps gets shorter.",
    "A student who misses the line twice finishes and records their level.",
    "Students compare to their own last score, not to others."
  ],
  cues: ["Start slow, it gets faster.", "Turn on the line with one foot.", "Breathe in rhythm."],
  safety: ["Warm up first.", "Students may stop at any time if unwell."],
  variations: {
    easier: "Walk or jog version, or shorter distance.",
    harder: "Add a goal level from the previous test.",
    small: "In-place step test with a beat.",
    inclusive: "Wheelchair users can use a measured distance appropriate for them, and any pace counts."
  },
  lookfors: ["Paces to the beep", "Sets a goal", "Recovers safely"],
  whistle: {sport: "marathon", note: "Distance runners also test endurance by pace."}, guide: "cats/marathon",
  diagram: {court: "gym", els: [
    line(150, 20, 150, 580), line(850, 20, 850, 580), text(500, 50, "20 m"), ...many("a", [[170, 140], [500, 220], [830, 300], [400, 380], [700, 460]]),
    arrow([500, 220], [820, 220]), arrow([400, 380], [170, 380])
  ]}
},
{
  id: "obstacle-course", name: "Obstacle Course", kind: "classic", also: ["PE obstacle course", "Ninja course"],
  tagline: "Crawl, jump, balance, and climb through a loop of stations built from gym equipment.",
  grades: ["k2", "35", "68"], skills: ["locomotor", "balance", "fitness"], equipment: ["cones", "hoops", "mats", "spots"], group: ["small"], space: ["gym"], seasons: ["any", "endyear"],
  minutes: 20, intensity: 2, players: "Groups of 3 to 5 at stations",
  standards: [1, 4],
  ican: ["I can move over, under, around, and through obstacles.", "I can try a challenge more than once."],
  question: "Which station challenged you most, and how did you get through it?",
  setup: ["Build a loop: hoops to jump in, a balance beam or tape line, mats to roll on, cones to zigzag, a tunnel or table to crawl under."],
  play: [
    "Students go through one at a time with a space of two stations between them.",
    "Each station has a card with an easy and a hard way.",
    "Do 3 loops, choosing the harder way when ready.",
    "Groups design one new station at the end."
  ],
  cues: ["Look ahead to the next station.", "Soft landings.", "Choose the challenge that fits you."],
  safety: ["One student per station at a time.", "Mats under any jumping or rolling."],
  variations: {
    easier: "Fewer stations and picture cards.",
    harder: "Time each loop and try to beat your own time.",
    small: "Classroom course using chairs and tape.",
    inclusive: "Every station has an accessible path and option."
  },
  lookfors: ["Moves through all stations", "Chooses challenges", "Uses safe landings"],
  whistle: {sport: "gymnastics", note: "Gymnasts use the same balance and landing skills."}, guide: "cats/gymnastics",
  diagram: {court: "gym", els: [
    hoop(150, 150, "blue"), hoop(230, 150, "blue"), hoop(310, 150, "blue"), line(420, 150, 640, 150), zone(720, 110, 180, 90, "blue", "Mats"),
    ...cones([[820, 330], [740, 400], [820, 470]]), zone(380, 420, 200, 90, "white", "Crawl under"), ...[[260, 470], [180, 400]].map(([x, y]) => spot(x, y, "yellow")),
    p("a", 120, 230), arrow([150, 210], [400, 190], [700, 180]), arrow([840, 220], [840, 300]), arrow([700, 480], [600, 470]), arrow([360, 470], [180, 380], [130, 260])
  ]}
},
{
  id: "scooter-relay", name: "Scooter Board Relay", kind: "classic", also: ["Scooter board games", "Scooter races"],
  tagline: "Ride the scooter board seated or on your tummy, using hands and feet to pull and push.",
  grades: ["k2", "35"], skills: ["locomotor", "fitness", "coop"], equipment: ["scooters", "cones"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Groups of 4",
  standards: [1, 3],
  ican: ["I can move a scooter board with my arms or legs.", "I can follow safety rules with equipment."],
  question: "Which muscles move the scooter best?",
  setup: ["One scooter board per group. Lanes with a turnaround cone."],
  play: [
    "Ride seated, using feet to pull, around the cone and back.",
    "Next round, ride on tummy, using hands.",
    "Partner round: one rides, one gently pushes at the shoulders.",
    "Time each group and try to beat your own time."
  ],
  cues: ["Hands on the handles when not pulling.", "Fingers away from wheels.", "Steer with your body."],
  safety: ["Never stand on a scooter.", "Hair and fingers away from wheels."],
  variations: {
    easier: "Shorter lanes.",
    harder: "Scooter basketball or scooter tag in a small area.",
    small: "Seated scooter balance in place.",
    inclusive: "Large scooters or a partner push for students who need it."
  },
  lookfors: ["Controls the scooter", "Follows safety rules", "Takes turns"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...[160, 300, 440].flatMap(y => [cone(160, y), cone(800, y)]), ...many("a", [[120, 160], [120, 300], [120, 440]]),
    zone(440, 270, 60, 60, "blue", ""), p("a", 470, 300), arrow([500, 300], [780, 300])
  ]}
},

/* ---------- Cooperative ---------- */
{
  id: "minefield", name: "Minefield", kind: "classic", also: ["Blindfold walk", "Trust walk"],
  tagline: "Guide a partner who has their eyes closed through a field of objects using only your voice.",
  grades: ["35", "68", "912"], skills: ["coop", "balance"], equipment: ["cones", "spots", "scarves"], group: ["partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Pairs",
  standards: [3, 4],
  ican: ["I can give clear directions.", "I can trust and listen to my partner."],
  question: "What makes directions clear and easy to follow?",
  setup: ["Scatter cones, spots, and soft objects across a rectangle.", "Pairs start at one end. The walker closes eyes or wears a scarf as a blindfold."],
  play: [
    "The guide stays outside the field and gives verbal directions only.",
    "The walker crosses without touching any object.",
    "Touching an object means returning to start, or adding 5 seconds.",
    "Switch roles. Then try with several pairs at once to practice listening."
  ],
  cues: ["Short, clear words: two steps forward, stop.", "Use left and right from your partner's view.", "Walker: small steps."],
  safety: ["Walkers move slowly with hands up in front.", "Use soft objects only."],
  variations: {
    easier: "Fewer objects and the guide walks alongside.",
    harder: "Guides may only use claps or code words.",
    small: "Classroom version with paper plates.",
    inclusive: "Students with low vision may already be experts at this: invite them to teach strategies."
  },
  lookfors: ["Gives clear directions", "Listens carefully", "Moves safely"],
  whistle: null, guide: "ref/review",
  diagram: {court: "gym", els: [
    ...cones([[300, 160], [480, 260], [620, 140], [380, 420], [560, 380], [720, 300], [680, 480]]), ...[[420, 180], [520, 480], [760, 180]].map(([x, y]) => spot(x, y, "red")),
    p("a", 160, 300), p("help", 160, 520), arrow([180, 300], [340, 300], [460, 340])
  ]}
},
{
  id: "group-juggle", name: "Group Juggle", kind: "classic", also: ["Name juggle", "Circle toss pattern"],
  tagline: "Build a throwing pattern around the circle, then add more balls without breaking it.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "coop"], equipment: ["balls", "beanbags"], group: ["small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Circles of 8 to 12",
  standards: [1, 3],
  ican: ["I can toss underhand to a named target.", "I can remember and follow a pattern."],
  question: "Why does saying names help a group?",
  setup: ["Groups stand in a circle with several soft balls or beanbags."],
  play: [
    "The first player says a name and tosses to that person. That player tosses to someone new, until everyone has caught once and it returns to the first player.",
    "Repeat the same pattern to learn it.",
    "Add a second ball, then a third, in the same pattern.",
    "Challenge: reverse the pattern, or time how fast the group completes it."
  ],
  cues: ["Name, eyes, toss.", "Underhand, soft arc.", "Hands ready."],
  safety: ["Soft objects only.", "Toss, do not throw hard."],
  variations: {
    easier: "Hand the ball instead of tossing.",
    harder: "Add objects of different sizes, or a rubber chicken.",
    small: "Seated version with beanbags.",
    inclusive: "Rolling passes and larger balls are allowed."
  },
  lookfors: ["Underhand toss", "Remembers pattern", "Communicates"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return p("a", 500 + 170 * Math.cos(a), 300 + 170 * Math.sin(a)); }),
    pass([670, 300], [380, 180]), pass([380, 180], [500, 470]), pass([500, 470], [620, 180])
  ]}
},
{
  id: "birthday-line-up", name: "Birthday Line Up", kind: "classic", also: ["Silent line up", "Line up challenge"],
  tagline: "Line up in birthday order without talking. Hand signals only.",
  grades: ["35", "68", "912"], skills: ["coop", "balance"], equipment: ["spots", "mats"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 1, players: "Whole class or groups of 10",
  standards: [3],
  ican: ["I can communicate without words.", "I can help my group reach a goal."],
  question: "How do people communicate without talking?",
  setup: ["Students stand on a line of poly spots or a bench."],
  play: [
    "Without talking, the group lines up in birthday order (January to December).",
    "Harder version: everyone must stay on the spots or bench while swapping.",
    "Check by saying birthdays out loud at the end.",
    "Try other orders: height, first name, shoe size."
  ],
  cues: ["Use fingers for months and days.", "Help, do not rush.", "Hold hands for balance when swapping."],
  safety: ["Low bench only.", "Step off if you lose balance."],
  variations: {
    easier: "Talking allowed.",
    harder: "Stay on a bench without touching the floor.",
    small: "Groups of 5.",
    inclusive: "Allow a student to be the organizer who directs with gestures."
  },
  lookfors: ["Nonverbal communication", "Helps others", "Stays calm"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => spot(220 + i * 80, 300, "blue")), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => p("a", 220 + i * 80, 300)),
    arrow([300, 250], [380, 220], [460, 250]), text(500, 420, "January to December, no talking")
  ]}
},
{
  id: "magic-carpet", name: "Magic Carpet", kind: "classic", also: ["Tarp Flip", "Flip the tarp"],
  tagline: "The whole group stands on a tarp and must flip it over without anyone stepping off.",
  grades: ["35", "68", "912"], skills: ["coop", "balance", "strategy"], equipment: ["mats"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Groups of 6 to 10",
  standards: [3, 4],
  ican: ["I can share ideas and try them with my group.", "I can keep my balance on a small surface."],
  question: "What should a group do when the first plan does not work?",
  setup: ["Each group has a tarp or blanket just large enough for everyone to stand on."],
  play: [
    "Everyone stands on the tarp.",
    "The group flips the tarp completely over without anyone touching the floor.",
    "A touch means a reset, or adding 10 seconds.",
    "Debrief: what was the turning point?"
  ],
  cues: ["Plan before you move.", "Start flipping from one corner.", "Hold hands for balance."],
  safety: ["No lifting people.", "Use only on a non-slip floor."],
  variations: {
    easier: "A bigger tarp, and one touch allowed.",
    harder: "Fold the tarp in half first, or no talking.",
    small: "Partner towel flip.",
    inclusive: "Students may sit on the tarp, and any student can be the planner."
  },
  lookfors: ["Shares ideas", "Keeps balance", "Adjusts plan"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    zone(380, 200, 240, 200, "blue", "Tarp"), ...many("a", [[420, 260], [480, 280], [540, 260], [580, 320], [440, 340], [520, 350]]), arrow([600, 380], [640, 420])
  ]}
},
{
  id: "rhythm-sticks", name: "Rhythm Sticks", kind: "classic", also: ["Lummi sticks", "Stick passing game", "Ti rakau"], origin: "Stick games like ti rakau come from the Maori of New Zealand.",
  tagline: "Tap, flip, and pass sticks to a steady beat, alone and then with a partner.",
  grades: ["k2", "35", "68"], skills: ["dance", "throwcatch", "coop"], equipment: ["rhythmsticks", "music"], group: ["partners"], space: ["gym", "small"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Pairs, 2 sticks each",
  standards: [1, 3],
  ican: ["I can keep a steady beat with sticks.", "I can pass a stick to a partner on the beat."],
  question: "How do people around the world use rhythm in games?",
  setup: ["Partners sit facing each other, about one step apart, holding 2 sticks each. Use music with a slow steady beat."],
  play: [
    "Learn solo patterns: tap the floor, tap the sticks together, tap the partner's sticks.",
    "Build an 8 count: floor, together, right pass, together, floor, together, left pass, together.",
    "Pass a stick to the partner's hand on the beat (toss upright, catch in the middle).",
    "Speed up as pairs get confident. Groups of four can pass in a square."
  ],
  cues: ["Say the counts out loud.", "Toss upright, catch in the middle.", "Stay on the beat, even after a drop."],
  safety: ["Sticks stay low, no swinging.", "Toss gently."],
  variations: {
    easier: "Solo tapping only.",
    harder: "Two sticks passed at once, or create a new 16 count.",
    small: "Use pencils at desks.",
    inclusive: "One stick only, and tapping on a lap or table."
  },
  lookfors: ["Keeps beat", "Passes on time", "Works with a partner"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    p("a", 400, 300), p("b", 600, 300), line(440, 270, 440, 330), line(560, 270, 560, 330), pass([450, 260], [500, 220], [550, 260]), text(500, 440, "Floor, together, pass, together")
  ]}
},
{
  id: "follow-the-leader", name: "Follow the Leader", kind: "classic", also: ["Copy the leader", "Leader game"],
  tagline: "Line up behind the leader and copy every move, pathway, and level as you travel.",
  grades: ["k2"], skills: ["locomotor", "balance"], equipment: ["none"], group: ["small"], space: ["gym", "outdoor", "small"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Lines of 4 to 6",
  standards: [1, 3],
  ican: ["I can copy a movement I see.", "I can lead others safely."],
  question: "What makes someone a good leader?",
  setup: ["Small lines of 4 to 6. The first student is the leader."],
  play: [
    "The leader travels using a skill, pathway, and level. The line copies.",
    "On the signal, the leader goes to the back and the next student leads.",
    "Add challenges: 'Use a zigzag pathway,' 'Show a low level.'"
  ],
  cues: ["Leaders: go slow enough to follow.", "Followers: keep a big step between you.", "Watch the whole body."],
  safety: ["Lines avoid each other.", "Walk-speed skills near walls."],
  variations: {
    easier: "Teacher leads the whole class.",
    harder: "Leaders must combine two skills.",
    small: "Upper body follow the leader at desks.",
    inclusive: "Any version of the move counts, and leaders can describe the move in words."
  },
  lookfors: ["Copies movements", "Leads safely", "Keeps spacing"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    p("tag", 500, 200, "L"), ...many("a", [[420, 230], [350, 270], [290, 320], [250, 380]]), arrow([520, 200], [620, 160], [720, 220]),
    p("tag", 600, 440, "L"), ...many("b", [[530, 470], [460, 490], [390, 500]]), arrow([620, 440], [740, 440])
  ]}
}
);
