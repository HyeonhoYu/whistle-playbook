/* Classic games: traditional and widely played PE games, each written fresh for Whistle Playbook.
   Names are the common names teachers search for. Rules, wording, and diagrams are our own.
   Same fields as js/games.js, plus:
   kind: "classic", also: other names people search for, origin: where the game comes from (optional). */

GAMES.push(

/* ---------- Tag and chase ---------- */
{
  id: "freeze-tag", name: "Freeze Tag", kind: "classic", also: ["Stuck in the Mud", "Frozen tag"],
  tagline: "Tagged players freeze in place until a teammate unfreezes them.",
  grades: ["k2", "35"], skills: ["tag", "locomotor", "coop"], equipment: ["pinnies", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 3, players: "Whole class, 1 tagger per 6 players",
  standards: [1, 3],
  ican: ["I can dodge and change direction to avoid a tagger.", "I can help a frozen classmate get back in the game."],
  question: "Why is helping others just as important as escaping?",
  setup: ["Mark a boundary with cones.", "Choose 2 to 4 taggers and give them pinnies."],
  play: [
    "On the signal, taggers chase everyone else inside the boundary.",
    "A tagged player freezes with feet apart and arms out wide.",
    "A free player unfreezes a frozen player by crawling between their feet, or, in the gym, by giving a high five and saying their name.",
    "Change taggers every 60 to 90 seconds so many students get a turn."
  ],
  cues: ["Eyes up, look for open space.", "Stop, plant, and cut.", "Rescue when the tagger is far away."],
  safety: ["Soft two-finger tags on the back or shoulder.", "Use the high five rescue on hard floors instead of crawling."],
  variations: {
    easier: "Taggers walk, and frozen players unfreeze themselves after 5 jumping jacks.",
    harder: "Frozen players need two different rescuers to unfreeze, or play with a dribbling ball.",
    small: "Slide steps only in a smaller square, with one tagger.",
    inclusive: "Taggers use a pool noodle for reach. Frozen players can be unfrozen with a wave from a student using a mobility device."
  },
  lookfors: ["Changes direction to escape", "Rescues frozen teammates", "Tags safely"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...many("tag", [[380, 220], [640, 380]]), ...many("a", [[220, 140], [520, 120], [800, 200], [260, 440], [520, 480], [820, 460]]),
    p("a", 460, 320, "F"), p("a", 560, 300), arrow([560, 300], [490, 315]), arrow([380, 220], [300, 160]), text(460, 380, "Frozen")
  ]}
},
{
  id: "blob-tag", name: "Blob Tag", kind: "classic", also: ["Chain Tag", "Amoeba Tag"],
  tagline: "The tagger grows into a hand-holding blob that splits when it gets too big.",
  grades: ["35", "68"], skills: ["tag", "coop", "strategy"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any", "halloween"],
  minutes: 8, intensity: 3, players: "Whole class",
  standards: [1, 3],
  ican: ["I can move with a partner without letting go.", "I can plan with my blob to trap runners."],
  question: "How does a group move together better than one person alone?",
  setup: ["Mark a boundary. Choose two students to start as the blob, holding hands."],
  play: [
    "The blob chases runners. Only the free hands on each end of the blob may tag.",
    "A tagged runner joins hands with the blob, making it bigger.",
    "When the blob reaches 4 people, it splits into two blobs of 2.",
    "The last two runners become the next starting blob."
  ],
  cues: ["Talk to your blob: which way?", "Ends do the tagging.", "Runners: use the walls of the blob's blind side."],
  safety: ["A blob that breaks apart may not tag until it joins up again.", "No pulling on arms."],
  variations: {
    easier: "Walking only, and blobs split at 3.",
    harder: "Blobs must stay connected elbow to elbow, and runners skip only.",
    small: "Half the space and slide steps only.",
    inclusive: "A student in a wheelchair can be a blob end, with blob partners holding the chair's side rail instead of a hand."
  },
  lookfors: ["Stays connected with blob", "Communicates a plan", "Dodges with quick cuts"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    p("tag", 420, 300), p("tag", 460, 300), p("tag", 500, 300), line(420, 300, 500, 300),
    ...many("a", [[260, 160], [640, 140], [780, 320], [300, 460], [620, 460], [180, 300]]),
    arrow([500, 300], [600, 210]), text(460, 360, "Blob of 3")
  ]}
},
{
  id: "sharks-and-minnows", name: "Sharks and Minnows", kind: "classic", also: ["Fishy Fishy Cross My Ocean", "Octopus Tag"],
  tagline: "Minnows swim across the ocean, and every tagged minnow becomes seaweed that helps the sharks.",
  grades: ["k2", "35"], skills: ["tag", "locomotor"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 3, players: "Whole class, 1 or 2 sharks",
  standards: [1, 4],
  ican: ["I can run to open space and avoid the taggers.", "I can tag safely while staying in one spot."],
  question: "How do you choose the best path across the ocean?",
  setup: ["Mark two safe shores with cones at each end.", "One or two sharks start in the middle. Minnows line up on one shore."],
  play: [
    "Sharks call 'Fishy fishy, cross my ocean.' Minnows run to the other shore.",
    "A tagged minnow becomes seaweed: they sit or kneel on the spot where they were tagged and may tag minnows who pass within reach.",
    "Minnows who reach the far shore are safe until the next call.",
    "The last three minnows become the next sharks."
  ],
  cues: ["Find the gap between sharks.", "Cut away when a shark comes close.", "Seaweed: reach, do not grab."],
  safety: ["Seaweed may not trip or grab legs; tag the arm or side only.", "Run straight across, no running back the other way."],
  variations: {
    easier: "Walking or skipping crossings, and seaweed waves arms instead of tagging.",
    harder: "Minnows must dribble a ball across. A lost ball counts as a tag.",
    small: "Narrow the ocean to a 10 step lane and use tiptoe steps.",
    inclusive: "Give each minnow a choice of skill. Seaweed can be a standing role for students who prefer not to kneel."
  },
  lookfors: ["Picks an open path", "Changes speed and direction", "Seaweed tags gently"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    zone(20, 20, 150, 560, "blue", "Shore"), zone(830, 20, 150, 560, "blue", "Shore"),
    ...many("tag", [[480, 220], [540, 400]]), p("help", 400, 320, "S"),
    ...many("a", [[90, 120], [90, 220], [90, 320], [90, 420], [90, 520]]),
    arrow([170, 220], [380, 160], [820, 180]), arrow([170, 420], [500, 520], [820, 440])
  ]}
},
{
  id: "rock-paper-scissors-tag", name: "Rock Paper Scissors Tag", kind: "classic", also: ["RPS Tag", "Rock Paper Scissors Chase"],
  tagline: "Throw rock, paper, scissors with a partner. The winner chases, the loser runs for home.",
  grades: ["35", "68", "912"], skills: ["tag", "locomotor"], equipment: ["cones"], group: ["partners", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 3, players: "Pairs across a center line",
  standards: [1, 3],
  ican: ["I can react quickly and sprint from a ready position.", "I can accept a result and play again."],
  question: "How does your ready position help you react faster?",
  setup: ["Mark a center line and a safe line for each team about 10 big steps back.", "Partners face each other across the center line."],
  play: [
    "Partners play rock, paper, scissors.",
    "The winner chases the loser, who runs back to their own safe line.",
    "A tag before the safe line earns the chaser a point. A tie means both do 3 jumping jacks and play again.",
    "Switch partners every few rounds."
  ],
  cues: ["Ready stance: knees bent, weight forward.", "React, turn, and drive your arms.", "Run straight back; do not cross lanes."],
  safety: ["Space pairs at least two arm lengths apart.", "Safe lines well away from walls."],
  variations: {
    easier: "Walk or skip only, and the loser has a head start of one step.",
    harder: "Add a team version: the whole team picks one throw together, then the whole team chases or flees.",
    small: "Partners stand back to back; the winner taps the loser before they take three steps.",
    inclusive: "Use cards with the three symbols for students who prefer pointing. Any locomotor skill is allowed."
  },
  lookfors: ["Reacts quickly", "Sprints with arm drive", "Shows good sportsmanship"],
  whistle: null, guide: "ref/one",
  diagram: {court: "gym", els: [
    line(500, 20, 500, 580, true), line(200, 20, 200, 580), line(800, 20, 800, 580),
    text(110, 300, "Safe"), text(890, 300, "Safe"),
    ...many("a", [[470, 140], [470, 260], [470, 380], [470, 500]]), ...many("b", [[530, 140], [530, 260], [530, 380], [530, 500]]),
    arrow([470, 260], [230, 260]), arrow([530, 270], [300, 270])
  ]}
},
{
  id: "what-time-is-it-mr-fox", name: "What Time Is It, Mr. Fox?", kind: "classic", also: ["Mr. Wolf", "What's the Time, Mr. Wolf"], origin: "A traditional playground game from Britain.",
  tagline: "Creep closer one o'clock at a time, then dash home when the fox calls dinnertime.",
  grades: ["k2"], skills: ["locomotor", "tag"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any", "fall"],
  minutes: 8, intensity: 2, players: "Whole class, 1 fox",
  standards: [1, 2],
  ican: ["I can take the number of steps that is called.", "I can stop quickly and run home safely."],
  question: "How do big steps and small steps change how far you travel?",
  setup: ["The fox stands at one end facing the wall. Everyone else lines up on the home line at the other end."],
  play: [
    "The class asks together: 'What time is it, Mr. Fox?'",
    "The fox answers with a time, like '4 o'clock,' and the class takes 4 steps forward.",
    "The fox can add a step type: '3 o'clock, giant steps,' or '5 o'clock, hops.'",
    "When the fox calls 'Dinnertime!' the fox turns and chases everyone back to the home line.",
    "Tagged players become fox helpers for the next round."
  ],
  cues: ["Count your steps out loud.", "Ready feet, so you can turn fast.", "Run home in a straight line."],
  safety: ["Home line well away from the wall.", "Fox helpers tag shoulders only."],
  variations: {
    easier: "No chasing: on dinnertime, everyone freezes in a fox pose.",
    harder: "Use clock math: 'Half past 4' means 4 steps and a half step.",
    small: "Play in a hallway or a row between desks with tiny steps.",
    inclusive: "Students may wheel, step, or use a pushing turn for each count. Show the number on fingers too."
  },
  lookfors: ["Counts correct steps", "Uses the called step type", "Turns and runs under control"],
  whistle: null, guide: "ref/point",
  diagram: {court: "gym", els: [
    line(120, 20, 120, 580), text(70, 300, "Home"), p("tag", 900, 300, "F"),
    ...many("a", [[300, 120], [330, 220], [280, 320], [340, 420], [300, 500]]),
    arrow([340, 220], [460, 220]), text(700, 120, "What time is it?")
  ]}
},
{
  id: "capture-the-flag", name: "Capture the Flag", kind: "classic", also: ["Steal the Flag", "Flag Raid"],
  tagline: "Sneak into the other half, grab their flag, and carry it home without being tagged.",
  grades: ["35", "68", "912"], skills: ["tag", "strategy", "coop"], equipment: ["cones", "pinnies", "hoops"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 3, players: "Two teams of 8 to 15",
  standards: [1, 2, 3],
  ican: ["I can choose when to attack and when to defend.", "I can help my team make a plan."],
  question: "How does a team balance attack and defense?",
  setup: ["Split the space in half. Each team puts its flag (a pinnie or beanbag) in a hoop at the back of its half.", "Mark a jail zone with cones on each side."],
  play: [
    "Players try to cross into the other half, take the flag, and bring it back across the center line.",
    "A player tagged on the other team's half goes to that team's jail.",
    "Jailed players are freed when a teammate reaches the jail and tags them. Both get a free walk home.",
    "Defenders may not stand within 3 big steps of their own flag.",
    "A team scores when its flag carrier crosses the center line. Reset after each score."
  ],
  cues: ["Plan: who attacks, who defends, who rescues?", "Attack as a group to split defenders.", "Defend space, not just players."],
  safety: ["One-hand tags only, no pushing or holding.", "Jail lines away from walls and doors."],
  variations: {
    easier: "Wider safe zones and two flags per team.",
    harder: "Add multiple flags with different point values, or require the flag to be passed once before crossing.",
    small: "Mini version with 4 per side in a basketball half court.",
    inclusive: "Add safe spots (poly spots) where a player cannot be tagged for 5 seconds. Allow a passing option so any player can move the flag."
  },
  lookfors: ["Picks attack or defense wisely", "Uses teammates as decoys", "Tags safely"],
  whistle: null, guide: "ref/redflag",
  diagram: {court: "gym", els: [
    line(500, 20, 500, 580), hoop(90, 300, "red"), hoop(910, 300, "blue"), bag(90, 300, "red"), bag(910, 300, "blue"),
    zone(400, 20, 90, 110, "yellow", "Jail"), zone(510, 470, 90, 110, "yellow", "Jail"),
    ...many("b", [[200, 200], [260, 380], [380, 280]]), ...many("a", [[800, 220], [740, 400], [620, 300], [420, 420]]),
    arrow([420, 420], [250, 360], [120, 310])
  ]}
},
{
  id: "red-light-green-light", name: "Red Light, Green Light", kind: "classic", also: ["Statues", "Traffic Lights"],
  tagline: "Move on green, freeze on red, and sneak up on the traffic light.",
  grades: ["k2"], skills: ["locomotor", "balance"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor", "small"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Whole class, 1 caller",
  standards: [1, 4],
  ican: ["I can stop my body quickly and hold still.", "I can move with control when the signal changes."],
  question: "What helps your body stop quickly and safely?",
  setup: ["The traffic light stands at one end. Everyone else lines up at the start line."],
  play: [
    "On 'Green light' players move toward the traffic light.",
    "On 'Red light' players freeze. Anyone still moving goes back three steps, not all the way to the start.",
    "Add 'Yellow light': move in slow motion.",
    "The first player to tap the traffic light becomes the next caller."
  ],
  cues: ["Bend your knees to stop.", "Arms out for balance.", "Small steps when you are close to red."],
  safety: ["Walking or skipping only near the caller.", "Spread out across the whole width."],
  variations: {
    easier: "Hold up colored cards with the call so students can see and hear it.",
    harder: "Add more signals: 'Purple light' means hop on one foot, 'Blue light' means move backward.",
    small: "Play in place: green means jog in place, red means freeze, yellow means slow motion.",
    inclusive: "Use visual cards and a drum beat. Any way of moving counts, and frozen can mean hands on head."
  },
  lookfors: ["Stops quickly on red", "Holds still with balance", "Uses the called speed"],
  whistle: null, guide: "ref/red",
  diagram: {court: "gym", els: [
    line(120, 20, 120, 580), p("tag", 900, 300, "L"),
    ...many("a", [[240, 120], [320, 220], [200, 320], [360, 420], [260, 520]]),
    arrow([320, 220], [520, 220]), arrow([360, 420], [560, 400]), text(700, 120, "Green: go. Red: freeze")
  ]}
},
{
  id: "simon-says", name: "Simon Says", kind: "classic", also: ["Teacher Says", "Coach Says"],
  tagline: "Only move when Simon says so. A fast listening and body awareness game.",
  grades: ["k2", "35"], skills: ["balance", "locomotor"], equipment: ["none"], group: ["whole"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 6, intensity: 1, players: "Whole class",
  standards: [1, 2],
  ican: ["I can name and move different body parts.", "I can listen carefully before I move."],
  question: "Why is listening a skill in sports?",
  setup: ["Students spread out in personal space facing the leader."],
  play: [
    "The leader gives commands. Students only follow commands that start with 'Simon says.'",
    "A student who moves without 'Simon says' does a quick fix-it move (3 hops, a spin) and stays in the game. No one sits out.",
    "Use body part, level, and shape commands: 'Simon says touch your shoulders,' 'Simon says make a low, wide shape.'",
    "Let students take turns as Simon."
  ],
  cues: ["Freeze and think before you move.", "Big, clear shapes.", "Listen for the key words."],
  safety: ["Personal space bubbles, arms out to check.", "No jumping commands near walls."],
  variations: {
    easier: "Use only body part commands and move slowly.",
    harder: "Chain commands: 'Simon says touch your knees, then your toes, then jump.' Add exercise vocabulary for older students.",
    small: "Seated version at desks with upper body moves.",
    inclusive: "Show a picture card for each command, and accept any version of the move a student can do."
  },
  lookfors: ["Identifies body parts", "Follows multi-step directions", "Shows clear shapes and levels"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    p("tag", 500, 100, "S"), ...many("a", [[260, 260], [420, 260], [580, 260], [740, 260], [260, 420], [420, 420], [580, 420], [740, 420]]),
    text(500, 540, "Personal space bubbles")
  ]}
},
{
  id: "turkey-tail-tag", name: "Turkey Tail Tag", kind: "classic", also: ["Flag Tag", "Tail Tag", "Thanksgiving tag game"],
  tagline: "Grab a tail, keep your own. Every student is a turkey and a tagger.",
  grades: ["k2", "35", "68"], skills: ["tag", "strategy"], equipment: ["scarves", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["fall"],
  minutes: 8, intensity: 3, players: "Whole class",
  standards: [1, 4],
  ican: ["I can protect my tail by turning my body.", "I can reach for a tail without touching the person."],
  question: "How do you protect something while you chase something else?",
  setup: ["Every student tucks a scarf or flag belt tail into the back of their waistband, with most of it hanging out."],
  play: [
    "On the signal, players try to pull tails from others while protecting their own.",
    "A player who loses a tail does 5 turkey flaps (arm circles), then grabs a new tail from the teacher and rejoins.",
    "Players hold any tails they pull in one hand and count them at the end.",
    "Play 60 second rounds and return all tails between rounds."
  ],
  cues: ["Turn your hips to hide your tail.", "Reach for the tail, not the body.", "Eyes up, keep moving."],
  safety: ["No holding your own tail with your hands.", "No grabbing clothing or pushing."],
  variations: {
    easier: "Walking only, and tails tucked at the side for easy reach.",
    harder: "Team version: pulled tails go into the team hoop, and players must dribble a ball while playing.",
    small: "Half the class plays in a smaller space while the other half cheers, then switch.",
    inclusive: "Tails can hang from a wheelchair back or a shoulder clip. Taggers may use a short noodle to tap instead of pulling."
  },
  lookfors: ["Uses body to protect", "Pulls tails safely", "Keeps moving in open space"],
  whistle: {sport: "american-football", note: "Flag football uses the same idea: pull the flag instead of tackling."}, guide: "cats/american-football",
  diagram: {court: "gym", els: [
    ...many("a", [[220, 160], [420, 120], [640, 180], [800, 300], [300, 340], [520, 320], [700, 460], [260, 500], [480, 480]]),
    {t: "scarf", x: 220, y: 195, c: "orange"}, {t: "scarf", x: 520, y: 355, c: "red"}, {t: "scarf", x: 700, y: 495, c: "yellow"},
    arrow([420, 120], [500, 260]), text(500, 50, "Everyone tags, everyone flees")
  ]}
},

/* ---------- Ball games ---------- */
{
  id: "four-square", name: "Four Square", kind: "classic", also: ["4 Square", "Foursquare"],
  tagline: "Bounce the ball into another square and climb toward the king square.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["balls", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "4 per court plus a short line",
  standards: [1, 3],
  ican: ["I can hit the ball with an open hand after one bounce.", "I can make fair calls and accept others' calls."],
  question: "How do you decide where to send the ball?",
  setup: ["Draw or tape a large square split into four smaller squares, numbered 1 to 4. Square 4 is the server.", "One playground ball per court."],
  play: [
    "The player in square 4 serves by bouncing the ball once and hitting it into another square.",
    "The ball must bounce once in a square before the player there hits it into another square.",
    "A player is out of the square if the ball bounces twice in their square, lands outside, or they catch or hold it.",
    "That player goes to square 1 or the end of the line, and everyone moves up to fill the gap.",
    "Use rotation, not elimination: every 3 minutes, everyone moves one square anyway."
  ],
  cues: ["Open hand, firm wrist, push the ball down and away.", "Ready position, weight on the balls of your feet.", "Watch the ball off the bounce."],
  safety: ["Courts at least 3 big steps apart.", "Chase loose balls only after saying 'ball.'"],
  variations: {
    easier: "Allow a catch and throw, or two bounces.",
    harder: "Add server calls: 'Around the world' (pass in order), 'Lefties' (non-dominant hand only), or 'Volley' (no bounce).",
    small: "Two square on a table-sized court with a balloon.",
    inclusive: "Use a larger, slower ball, allow two bounces for any player, and make one square bigger."
  },
  lookfors: ["Strikes with an open hand", "Places the ball with purpose", "Makes fair calls"],
  whistle: {sport: "volleyball", note: "Like volleyball, you only get one touch and the ball must land in."}, guide: "cats/volleyball",
  diagram: {court: "open", els: [
    {t: "line", x1: 300, y1: 100, x2: 700, y2: 100}, {t: "line", x1: 300, y1: 500, x2: 700, y2: 500}, {t: "line", x1: 300, y1: 100, x2: 300, y2: 500}, {t: "line", x1: 700, y1: 100, x2: 700, y2: 500},
    line(500, 100, 500, 500), line(300, 300, 700, 300),
    text(400, 140, "1"), text(600, 140, "2"), text(600, 470, "3"), text(400, 470, "4"),
    ...many("a", [[260, 60], [740, 60], [740, 540], [260, 540]]), ball(400, 400), pass([400, 400], [520, 260], [600, 200]),
    ...many("help", [[120, 540], [60, 540]])
  ]}
},
{
  id: "steal-the-bacon", name: "Steal the Bacon", kind: "classic", also: ["Snatch the Flag", "Grab the Bacon"],
  tagline: "When your number is called, race to the middle and get the bacon home before you are tagged.",
  grades: ["35", "68"], skills: ["tag", "strategy", "locomotor"], equipment: ["beanbags", "cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Two teams facing each other",
  standards: [1, 2, 3],
  ican: ["I can react to my number and move quickly.", "I can use a fake to trick my opponent."],
  question: "When is it smarter to wait than to grab?",
  setup: ["Two teams line up on opposite lines about 15 steps apart. Number the players on each team so each number appears once per team.", "Place the bacon (a beanbag or ball) in the middle."],
  play: [
    "Call a number. The player with that number from each team runs to the bacon.",
    "A player who grabs the bacon tries to carry it back to their line without being tagged.",
    "A clean return earns 2 points. A tag on the carrier earns the tagger 1 point.",
    "Call two or three numbers at once to involve more players."
  ],
  cues: ["Approach, then fake.", "Grab and go in one motion.", "Defender: wait, then pounce."],
  safety: ["No diving for the bacon.", "Tags are touches only."],
  variations: {
    easier: "No tagging: whoever grabs first earns a point.",
    harder: "Call math problems instead of numbers, or a skill: players must dribble the bacon back with feet.",
    small: "Partners face each other with a beanbag between them and react to 'go.'",
    inclusive: "Give a shorter lane for a student who uses a mobility device, or let them send the bacon with a noodle push."
  },
  lookfors: ["Reacts quickly", "Uses fakes", "Tags safely"],
  whistle: null, guide: "ref/one",
  diagram: {court: "gym", els: [
    line(100, 60, 100, 540), line(900, 60, 900, 540), bag(500, 300, "yellow"),
    ...[1, 2, 3, 4, 5].map((n, i) => p("a", 100, 100 + i * 100, String(n))), ...[5, 4, 3, 2, 1].map((n, i) => p("b", 900, 100 + i * 100, String(n))),
    arrow([120, 300], [470, 300]), arrow([880, 500], [540, 320])
  ]}
},
{
  id: "kickball", name: "Kickball", kind: "classic", also: ["Soccer Baseball", "Kick Baseball"],
  tagline: "Kick, run the bases, and field as a team. Baseball rules with a rolling ball.",
  grades: ["35", "68", "912"], skills: ["kick", "throwcatch", "strategy"], equipment: ["balls", "cones", "spots"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["any", "spring", "endyear"],
  minutes: 25, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can kick a rolling ball with a step and follow through.", "I can decide where to throw the ball to get an out."],
  question: "How do fielders decide where to throw?",
  setup: ["Set four bases in a diamond, about 15 big steps apart.", "One team kicks, the other spreads out in the field. A rubber playground ball works best."],
  play: [
    "The pitcher rolls the ball to home plate. The kicker kicks it into the field and runs the bases.",
    "Outs: a caught fly ball, a fielder touching the base with the ball before the runner arrives, or a ball tagged on a runner below the shoulders.",
    "Three outs or one turn through the batting order, then switch.",
    "Fielders rotate positions every inning."
  ],
  cues: ["Step beside the ball, kick through the middle.", "Run through first base.", "Fielders: call it, catch it, throw it to the lead base."],
  safety: ["No throwing the ball at runners. Tag them with the ball in hand.", "Kicking line behind home, waiting line far from the kicker."],
  variations: {
    easier: "Kick a still ball off the ground, and everyone kicks once per inning with no outs.",
    harder: "Add bunting rules and require a throw to a cut-off player before home.",
    small: "Two bases only (home and one), running back and forth for points.",
    inclusive: "A runner can be assigned a shorter base path or a pinch runner. Kickers may push the ball with a stick or hand."
  },
  lookfors: ["Kicks with plant and follow through", "Throws to the right base", "Calls for the ball"],
  whistle: {sport: "baseball", note: "Kickball borrows the bases, outs, and innings from baseball."}, guide: "cats/baseball",
  diagram: {court: "field", els: [
    spot(500, 520, "white"), spot(700, 330, "white"), spot(500, 140, "white"), spot(300, 330, "white"), line(500, 520, 700, 330, true), line(700, 330, 500, 140, true), line(500, 140, 300, 330, true), line(300, 330, 500, 520, true),
    p("a", 500, 480, "K"), p("b", 500, 370, "P"), ...many("b", [[700, 290], [500, 100], [300, 290], [200, 140], [800, 140], [620, 220]]),
    arrow([500, 480], [690, 340]), pass([500, 380], [500, 470])
  ]}
},
{
  id: "newcomb", name: "Newcomb Ball", kind: "classic", also: ["Newcomb", "Catch Volleyball"], origin: "An American lead-up game to volleyball from the late 1800s.",
  tagline: "Volleyball with catching. Catch, pass to a teammate, and throw it over the net.",
  grades: ["35", "68"], skills: ["throwcatch", "coop", "strategy"], equipment: ["balloons", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Two teams of 6 to 9",
  standards: [1, 2, 3],
  ican: ["I can catch a high ball with my hands in a window shape.", "I can pass to a teammate before sending the ball over."],
  question: "Why do volleyball teams use more than one touch?",
  setup: ["Use a volleyball net at a lower height, or a rope between two posts.", "Use a beach ball or a light volleyball."],
  play: [
    "Serve by throwing the ball over the net from the back line.",
    "The receiving team catches the ball, makes one pass to a teammate, and the second player throws it over.",
    "A point is scored when the ball lands on the other side or the other team throws it out.",
    "Rotate one spot clockwise every time your team wins the serve."
  ],
  cues: ["Hands up early, thumbs together in a window.", "Throw high over the net.", "Call 'mine.'"],
  safety: ["No reaching under the net.", "Stay in your own area."],
  variations: {
    easier: "Throw over directly without a pass, and allow a bounce.",
    harder: "Require three catches before sending it over, or allow the third touch to be a bump or set.",
    small: "Two on two with a balloon over a chair line.",
    inclusive: "Use a slower beach ball and allow one bounce for any player. Seated players can be part of the rotation."
  },
  lookfors: ["Catches with soft hands", "Passes before sending", "Rotates correctly"],
  whistle: {sport: "volleyball", note: "Newcomb was used to teach volleyball. See the real rules."}, guide: "cats/volleyball",
  diagram: {court: "gym", els: [
    line(500, 40, 500, 560), ...many("a", [[250, 150], [350, 300], [250, 450], [150, 300]]), ...many("b", [[750, 150], [650, 300], [750, 450], [850, 300]]),
    {t: "balloon", x: 350, y: 300}, pass([250, 150], [350, 290]), pass([360, 300], [520, 160], [740, 150])
  ]}
},
{
  id: "knockout", name: "Knockout (Everyone Plays Version)", kind: "classic", also: ["Bump", "Lightning", "Basketball knockout"],
  tagline: "The classic free throw line race, rebuilt so knocked-out shooters jump to the next hoop instead of sitting.",
  grades: ["35", "68", "912"], skills: ["strike", "dribble"], equipment: ["basketballs"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Lines of 5 to 7 at each hoop",
  standards: [1, 4],
  ican: ["I can use BEEF (balance, eyes, elbow, follow through) when I shoot.", "I can stay calm under pressure."],
  question: "What helps you shoot well when you feel rushed?",
  setup: ["One line at each basket, behind the free throw line or a closer spot.", "The first two players in each line have balls."],
  play: [
    "The first player shoots. As soon as that ball leaves their hands, the second player may shoot.",
    "If the second player scores before the first, the first player is knocked out.",
    "A knocked-out player does not sit: they jog to the next basket's line and keep playing.",
    "After a make, the shooter passes the ball to the next player in line and goes to the back.",
    "Count how many times each student 'knocks out' someone over the round."
  ],
  cues: ["Balance, eyes on the rim, elbow under the ball, follow through.", "Rebound and put it back up fast.", "Pass to the next player, do not throw it."],
  safety: ["Rebound your own ball only.", "Lines start behind the shooting spot, not under the hoop."],
  variations: {
    easier: "Shoot from a closer spot and use a lower hoop or larger ball.",
    harder: "Only shots from the free throw line count, or require a non-dominant hand layup after a miss.",
    small: "Partners shoot at a hoop on the floor with two balls.",
    inclusive: "Give each student a choice of shooting spot, and allow a bounce shot into a hoop on the floor."
  },
  lookfors: ["Uses BEEF form", "Follows the shot", "Passes safely to the next shooter"],
  whistle: {sport: "basketball", note: "Free throws in real basketball are worth one point. See how fouls lead to them."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300}, line(240, 200, 240, 400), ...many("a", [[260, 300], [300, 300], [340, 300], [380, 300], [420, 300]]),
    ball(260, 300), ball(300, 300), pass([250, 290], [150, 220], [80, 300]), arrow([340, 260], [520, 140], [880, 160]), text(700, 110, "Knocked out: join the next hoop")
  ]}
},
{
  id: "horse", name: "H-O-R-S-E", kind: "classic", also: ["HORSE", "PIG", "Basketball shooting game"],
  tagline: "Make a shot, and the next player has to copy it or earn a letter.",
  grades: ["68", "912"], skills: ["strike", "strategy"], equipment: ["basketballs"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Groups of 3 or 4 per hoop",
  standards: [1, 4],
  ican: ["I can choose shots that match my skill.", "I can shoot from different spots with good form."],
  question: "When is a safe shot smarter than a hard shot?",
  setup: ["Groups of 3 or 4 at each basket with one ball. Decide a shooting order."],
  play: [
    "The first shooter calls a shot (spot and type) and shoots.",
    "If it goes in, each player after must make the same shot or earn a letter.",
    "If it misses, the next player chooses a new shot.",
    "Spell H-O-R-S-E and you become the rebounder and passer for the group, still taking a shot every round.",
    "Use shorter words (P-I-G) when time is short."
  ],
  cues: ["Call it before you shoot.", "Square your feet to the basket.", "Pick shots you practice."],
  safety: ["Wait for the shooter to finish before rebounding.", "Clear the lane after each shot."],
  variations: {
    easier: "Use a lower hoop and shots only inside the paint.",
    harder: "Add a non-dominant hand rule or a bank shot requirement.",
    small: "Shoot crumpled paper into a bin at a set of tape lines.",
    inclusive: "Each player may choose a personal shooting spot that counts as the same shot for them."
  },
  lookfors: ["Consistent shooting form", "Smart shot selection", "Encourages groupmates"],
  whistle: {sport: "basketball", note: "See where the three point line is and how shots are scored."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300}, ...many("a", [[260, 160], [300, 420], [200, 300]]), p("b", 380, 300), ball(260, 160), pass([260, 165], [150, 220], [75, 300]),
    spot(260, 160, "yellow"), spot(300, 420, "yellow"), text(600, 300, "Call it, make it, they copy it")
  ]}
},
{
  id: "around-the-world", name: "Around the World", kind: "classic", also: ["Around the World Basketball", "Shooting Stations"],
  tagline: "Make a shot at each spot to travel around the key. Miss and you choose to stay or risk a second shot.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["basketballs", "spots"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 1, players: "Groups of 3 or 4 per hoop",
  standards: [1, 4],
  ican: ["I can shoot from different angles.", "I can decide when to take a risk."],
  question: "How does the angle change how you aim?",
  setup: ["Place 6 to 8 poly spots in an arc around the basket."],
  play: [
    "Start at the first spot. Make the shot to move to the next spot.",
    "After a miss, choose: stay at that spot for your next turn, or take a 'chance' shot. Make it and keep going; miss it and go back to the start.",
    "Pass to the next player after each turn.",
    "First to go out and back wins, or count how many spots everyone reaches in 8 minutes."
  ],
  cues: ["Feet face the hoop before you shoot.", "Use the backboard square from the sides.", "Same routine every shot."],
  safety: ["Only the shooter on the arc. Others wait behind.", "Roll the ball back, do not throw it."],
  variations: {
    easier: "Spots closer to the hoop and a lower basket.",
    harder: "Every second spot must be a non-dominant hand shot or a bank shot.",
    small: "Toss beanbags into a bucket from spots in an arc.",
    inclusive: "Students choose spot distances that suit them, and each student tracks personal progress."
  },
  lookfors: ["Adjusts aim by angle", "Uses a shooting routine", "Makes risk decisions"],
  whistle: {sport: "basketball", note: "See the shape of a real basketball court and its shooting areas."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300},
    ...[0, 1, 2, 3, 4, 5, 6].map(i => { const a = -Math.PI / 2 + i * Math.PI / 6; return spot(80 + 220 * Math.cos(a), 300 + 220 * Math.sin(a), "yellow"); }),
    p("a", 80, 80), arrow([110, 90], [230, 130], [270, 190]), text(600, 300, "Make it, move on")
  ]}
},
{
  id: "wall-ball", name: "Wall Ball", kind: "classic", also: ["Handball", "Wallball", "American handball"],
  tagline: "Hit the ball against the wall with your hand so your opponent cannot return it.",
  grades: ["35", "68", "912"], skills: ["strike", "strategy"], equipment: ["balls", "cones"], group: ["partners", "small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Pairs or teams of 2",
  standards: [1, 3],
  ican: ["I can strike a ball with an open palm after one bounce.", "I can move to where the ball will come off the wall."],
  question: "How does the angle you hit change where the ball goes?",
  setup: ["Each court uses a section of wall and a floor box marked with cones, about 4 steps wide and 6 steps deep.", "Use a tennis ball or a soft rubber ball."],
  play: [
    "Server drops the ball, lets it bounce, and hits it into the wall so it lands back in the court.",
    "Players alternate hits. The ball may bounce once on the floor before each hit.",
    "A player loses the rally if they miss, hit it out, or let it bounce twice.",
    "Winner of the rally serves. Play to 7, then switch opponents."
  ],
  cues: ["Flat hand, swing low to high.", "Back to center after every hit.", "Watch the ball off the wall."],
  safety: ["Courts spaced apart along the wall.", "Wait for the rally next door to stop before getting a ball."],
  variations: {
    easier: "Use a large playground ball and allow catches.",
    harder: "Non-dominant hand only, or add a fault line that serves must pass.",
    small: "Solo version: count how many wall hits in a row.",
    inclusive: "Allow two bounces or a larger ball, and a paddle option for a student with a limited grip."
  },
  lookfors: ["Open hand strike", "Returns to ready position", "Reads the rebound"],
  whistle: {sport: "squash", note: "Squash is a racket sport played the same way off walls."}, guide: "ref/point",
  diagram: {court: "open", els: [
    {t: "line", x1: 200, y1: 60, x2: 800, y2: 60}, text(500, 45, "Wall"), ...cones([[260, 440], [740, 440]]), line(260, 60, 260, 440, true), line(740, 60, 740, 440, true),
    p("a", 420, 360), p("b", 600, 380), ball(430, 330), pass([430, 330], [520, 70], [600, 360])
  ]}
},
{
  id: "spud", name: "SPUD", kind: "classic", also: ["Spud ball"],
  tagline: "Toss the ball high and call a number. Everyone scatters until the caught ball says SPUD.",
  grades: ["35", "68"], skills: ["throwcatch", "locomotor"], equipment: ["balls"], group: ["small", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Groups of 6 to 10",
  standards: [1, 2],
  ican: ["I can catch a high ball under control.", "I can throw underhand at a target below the shoulders."],
  question: "How do you judge where a high ball will land?",
  setup: ["Each group stands in a tight circle with one soft foam ball. Give each player a number."],
  play: [
    "The thrower tosses the ball straight up and calls a number. Everyone else scatters.",
    "The called player catches the ball and shouts 'SPUD!' Everyone must freeze.",
    "The catcher may take three giant steps toward any player and toss the ball underhand at that player's legs.",
    "A hit earns that player one letter of S-P-U-D; a miss earns the thrower a letter. Letters are just for fun: no one is out.",
    "The player with the ball starts the next round."
  ],
  cues: ["Eyes on the ball, hands up, catch at your chest.", "Underhand toss, aim low.", "Freeze means feet stay still. You may bend and twist to dodge."],
  safety: ["Foam balls only. Aim below the waist.", "Scatter in open space, away from walls."],
  variations: {
    easier: "Allow a bounce before the catch, and play a 'tag the target' version where the catcher rolls the ball.",
    harder: "The catcher has to make a pass to another player, who then makes the throw.",
    small: "A circle version: the caller tosses, the called player catches, and others take one step back only.",
    inclusive: "Use a bell ball or bright ball, allow a bounce catch, and let a student take giant wheel pushes instead of steps."
  },
  lookfors: ["Tracks and catches a high ball", "Underhand throw aimed low", "Freezes on the call"],
  whistle: null, guide: "ref/one",
  diagram: {court: "gym", els: [
    p("a", 500, 300, "3"), ball(500, 240), arrow([500, 260], [500, 160]),
    ...many("b", [[340, 180], [680, 200], [320, 420], [700, 440], [500, 480]]), arrow([340, 180], [220, 120]), arrow([700, 440], [840, 500])
  ]}
},
{
  id: "bowling", name: "Bowling Lanes", kind: "classic", also: ["PE bowling", "Pin bowling", "Gym bowling"],
  tagline: "Roll underhand to knock down pins, then keep score like real bowling.",
  grades: ["k2", "35", "68"], skills: ["throwcatch"], equipment: ["balls", "cones"], group: ["small"], space: ["gym", "small"], seasons: ["any", "winter"],
  minutes: 15, intensity: 1, players: "Groups of 3 or 4 per lane",
  standards: [1, 2, 3],
  ican: ["I can roll a ball with a step and a low release.", "I can keep score for my group."],
  question: "How do aim and speed work together in rolling?",
  setup: ["Make lanes along the gym: a foul line and 6 to 10 pins (or plastic bottles or cones) in a triangle at the far end.", "One player bowls, one resets pins, one keeps score, one waits."],
  play: [
    "The bowler gets two rolls to knock down all pins.",
    "Score one point per pin. All pins on the first roll is a strike, all pins in two rolls is a spare.",
    "After each turn, rotate jobs: bowler to pinsetter, pinsetter to scorer, scorer to waiting, waiting to bowler.",
    "Play 5 frames. Older students use real bowling bonus scoring."
  ],
  cues: ["Step with the opposite foot.", "Swing back like a pendulum, release low.", "Point your hand at the target pin."],
  safety: ["Pinsetters stand to the side until the ball stops.", "Roll only, no bouncing."],
  variations: {
    easier: "Fewer pins and a shorter lane.",
    harder: "Spare challenges: set specific leftover pins and try to clear them.",
    small: "Tabletop bowling with paper cups and a ping pong ball.",
    inclusive: "Use a ramp (a slide or a bent piece of cardboard) to roll the ball, and a wider lane."
  },
  lookfors: ["Opposite foot step", "Low release", "Keeps score correctly"],
  whistle: {sport: "bowling", note: "See how strikes, spares, and bonus scoring work in real bowling."}, guide: "cats/bowling",
  diagram: {court: "gym", els: [
    line(140, 160, 140, 440), line(140, 160, 880, 160, true), line(140, 440, 880, 440, true),
    ...cones([[800, 300], [830, 280], [830, 320], [860, 260], [860, 300], [860, 340]]),
    p("a", 110, 300), ball(160, 300), arrow([170, 300], [780, 300]), p("help", 900, 200), p("b", 110, 400)
  ]}
},
{
  id: "gaga-ball", name: "Gaga Ball", kind: "classic", also: ["Gaga", "Ga-ga", "Octoball"], origin: "A dodgeball-style game that began in Israel.",
  tagline: "Slap the ball along the floor inside the pit. A hit below the knees means you rotate out and right back in.",
  grades: ["35", "68", "912"], skills: ["strike", "balance", "strategy"], equipment: ["balls", "cones"], group: ["small", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 3, players: "8 to 14 per pit",
  standards: [1, 3],
  ican: ["I can strike a ball with an open hand toward a low target.", "I can dodge by jumping and moving my feet."],
  question: "How do you protect yourself while trying to score?",
  setup: ["Make a pit: a ring of folded mats, benches on their sides, or a cone circle about 8 big steps across.", "Use a soft foam or rubber ball."],
  play: [
    "Players start touching the wall of the pit. The teacher bounces the ball in the middle while everyone counts 'Ga, ga, go!'",
    "Players hit the ball with an open hand only. The ball must stay low.",
    "A player hit at or below the knee steps out, does a quick task (5 squats), and rejoins at the wall.",
    "No player may hit the ball twice in a row. A ball that leaves the pit is a reset.",
    "Play in 2 minute rounds."
  ],
  cues: ["Open hand, slap down and across.", "Feet wide, ready to hop.", "Hit and move."],
  safety: ["Hits above the knee do not count, and players who hit high take the rejoin task.", "No holding the pit wall or climbing on it."],
  variations: {
    easier: "Use a beach ball, and hits must be below the ankle.",
    harder: "Add a second ball, or only non-dominant hand strikes.",
    small: "Smaller cone circle and 4 players at a time.",
    inclusive: "Use a larger, slower ball, allow a student to strike with a paddle, and allow seated play with hits below the hip."
  },
  lookfors: ["Open hand strikes", "Keeps the ball low", "Dodges with footwork"],
  whistle: null, guide: "ref/yellow",
  diagram: {court: "gym", els: [
    {t: "circle", x: 500, y: 300, r: 230, c: "white"}, ball(500, 300),
    ...Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return p(i % 2 ? "a" : "b", 500 + 200 * Math.cos(a), 300 + 200 * Math.sin(a)); }),
    pass([510, 300], [640, 380])
  ]}
},
{
  id: "flag-football", name: "Flag Football", kind: "classic", also: ["Flag football lead-up", "Touch football"],
  tagline: "Pass, run, and pull flags instead of tackling, in short plays with every player getting the ball.",
  grades: ["68", "912"], skills: ["throwcatch", "tag", "strategy"], equipment: ["balls", "cones", "scarves"], group: ["small"], space: ["outdoor", "gym"], seasons: ["fall"],
  minutes: 25, intensity: 3, players: "Teams of 5 to 7",
  standards: [1, 2, 3],
  ican: ["I can run a route and catch a pass.", "I can pull a flag without contact."],
  question: "How does a team plan a play so every player has a job?",
  setup: ["Field about 40 by 25 big steps with end zones at both ends. Each player wears two flags or scarves on the hips.", "Use a soft or junior-size football."],
  play: [
    "The offense starts at its own line with 4 downs to score.",
    "The quarterback cannot run past the line. They must pass or hand off.",
    "A play ends when a defender pulls the ball carrier's flag, the pass drops, or the carrier steps out.",
    "Every player must touch the ball as a passer or receiver before anyone scores twice.",
    "Teams huddle for 20 seconds before each play to call a route."
  ],
  cues: ["Receivers: run, cut sharply, hands up.", "Quarterback: point the front shoulder, throw over the top.", "Defense: break down, then pull."],
  safety: ["No blocking, stiff arms, or guarding flags with hands.", "Flags hang free at the side."],
  variations: {
    easier: "No defense for the first pass of each set, and use a foam ball.",
    harder: "Add a rush rule (rusher counts to 5) and a set route sheet.",
    small: "3 on 3 pass and catch in half the field.",
    inclusive: "Add a two-hand-touch option for any player and a no-rush zone for the passer."
  },
  lookfors: ["Runs a clear route", "Throws a spiral or accurate pass", "Pulls flags without contact"],
  whistle: {sport: "american-football", note: "See downs, scoring, and the field in real American football."}, guide: "cats/american-football",
  diagram: {court: "field", els: [
    zone(20, 20, 120, 560, "yellow", "End zone"), zone(860, 20, 120, 560, "yellow", "End zone"), line(500, 20, 500, 580, true),
    p("a", 560, 300, "Q"), ...many("a", [[500, 160], [500, 440], [500, 300]]), ...many("tag", [[420, 170], [420, 430], [360, 300]]),
    arrow([500, 160], [340, 160], [260, 260]), arrow([500, 440], [320, 440]), pass([550, 290], [400, 230], [270, 260])
  ]}
},
{
  id: "ultimate", name: "Ultimate (Flying Disc)", kind: "classic", also: ["Ultimate Frisbee", "Ultimate disc"],
  tagline: "Pass the disc to a teammate in the end zone. No running with the disc and no contact.",
  grades: ["68", "912"], skills: ["throwcatch", "strategy", "coop"], equipment: ["frisbees", "cones", "pinnies"], group: ["small"], space: ["outdoor", "gym"], seasons: ["any", "spring"],
  minutes: 25, intensity: 3, players: "Teams of 5 to 7",
  standards: [1, 2, 3],
  ican: ["I can throw a backhand pass to a moving teammate.", "I can make fair calls and solve disputes calmly."],
  question: "How does spirit of the game help teams play fairly without a referee?",
  setup: ["Field about 50 by 25 big steps with end zones.", "Teams in pinnies, one disc."],
  play: [
    "Pull: one team throws the disc to the other to start.",
    "The thrower cannot walk or run. They pivot on one foot and have 10 seconds to pass.",
    "A drop, an interception, or a disc out of bounds is a turnover at that spot.",
    "A catch in the end zone scores a point.",
    "Players call their own fouls. After a disagreement, replay the throw."
  ],
  cues: ["Cut hard, then cut back.", "Thrower: step out and release flat.", "Defense: stay between your player and the end zone."],
  safety: ["No contact. Defenders stay one disc width from the thrower.", "Look before running for the disc."],
  variations: {
    easier: "Use a soft disc or a foam ball, and no defense on the thrower.",
    harder: "Reduce the stall count to 6, and every player must touch the disc before a score.",
    small: "3 on 3 with small end zones.",
    inclusive: "Allow a bounce catch, a ring disc that is easier to grip, and a safe zone for the thrower."
  },
  lookfors: ["Pivots without traveling", "Cuts to open space", "Makes fair calls"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "field", els: [
    zone(20, 20, 120, 560, "yellow", "End zone"), zone(860, 20, 120, 560, "yellow", "End zone"),
    ...many("a", [[420, 300], [600, 180], [640, 420], [760, 300]]), ...many("tag", [[460, 320], [560, 220], [690, 400]]),
    {t: "disc", x: 420, y: 300}, pass([430, 295], [520, 230], [600, 180]), arrow([760, 300], [900, 260])
  ]}
},
{
  id: "disc-golf", name: "Disc Golf", kind: "classic", also: ["Frisbee golf", "Frolf"],
  tagline: "Throw the disc from tee to target in as few throws as you can.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "strategy"], equipment: ["frisbees", "hoops", "cones"], group: ["small"], space: ["outdoor", "gym"], seasons: ["any", "spring", "endyear"],
  minutes: 20, intensity: 1, players: "Groups of 3 or 4",
  standards: [1, 2, 4],
  ican: ["I can throw a backhand with a step and a flat release.", "I can choose a shot that keeps the disc safe."],
  question: "How is disc golf a lifetime activity you can play anywhere?",
  setup: ["Make a course of 6 to 9 holes: a cone tee and a target (hoop on the ground, cone, or trash can) for each.", "Give each group a scorecard and a disc per player."],
  play: [
    "Groups start at different holes.",
    "Each player throws from the tee. The player farthest from the target throws next.",
    "Throw from where the disc landed until it touches or lands in the target.",
    "Write down throws for each hole. Lowest total wins, or try to beat your own score."
  ],
  cues: ["Reach back, step, and pull across your chest.", "Release flat at chest height.", "Short throws near the target."],
  safety: ["Wait until the group ahead has finished the hole.", "Everyone stands behind the thrower."],
  variations: {
    easier: "Large targets and short holes, with paper plates for K-2 grades.",
    harder: "Add obstacles and par values, and teach forehand throws.",
    small: "Indoor course with hula hoops and soft discs.",
    inclusive: "Use soft ring discs and seated throwing. A partner can retrieve discs."
  },
  lookfors: ["Backhand mechanics", "Smart shot selection", "Follows course etiquette"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "field", els: [
    cone(120, 500), hoop(420, 380, "yellow"), text(120, 460, "Tee 1"), cone(500, 300), hoop(800, 150, "yellow"), text(500, 260, "Tee 2"),
    p("a", 120, 530), {t: "disc", x: 280, y: 440}, pass([140, 500], [220, 420], [280, 440]), pass([290, 440], [380, 390]), arrow([520, 290], [700, 180])
  ]}
},
{
  id: "team-handball", name: "Team Handball", kind: "classic", also: ["Handball", "Olympic handball"],
  tagline: "Pass with three steps and three seconds, then shoot past the keeper. Fast and full of passing.",
  grades: ["68", "912"], skills: ["throwcatch", "dribble", "strategy"], equipment: ["balls", "cones", "pinnies"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 25, intensity: 3, players: "Teams of 5 to 7",
  standards: [1, 2, 3],
  ican: ["I can use three steps and a jump shot.", "I can stay out of the goal area."],
  question: "How do rules about steps and time change the way a team plays?",
  setup: ["Make a goal at each end (cones or a soccer goal) with a semicircle goal area in front, about 6 steps deep.", "Foam handball or a soft volleyball."],
  play: [
    "Players may take three steps holding the ball, dribble, then take three more steps.",
    "Players may hold the ball for three seconds.",
    "Only the goalkeeper may stand in the goal area. Shooters may jump into it if they release before landing.",
    "After a goal, the other team restarts from the center.",
    "Defenders may block shots and passes but never grab or push."
  ],
  cues: ["Catch, three steps, shoot high or low.", "Pass and cut to the goal area line.", "Defense: arms up, stay between player and goal."],
  safety: ["No contact with shooters in the air.", "Goalkeepers use soft balls and may wear a pinnie as a target guide."],
  variations: {
    easier: "No dribbling, five seconds to pass, and larger goals.",
    harder: "Every shot must follow at least 4 passes, and the goalkeeper can start fast breaks.",
    small: "3 on 3 with small goals in a half court.",
    inclusive: "A no-defend zone near the sideline for a student who needs more time. Allow a rolling shot."
  },
  lookfors: ["Follows steps rule", "Moves without the ball", "Shoots with a step"],
  whistle: {sport: "handball", note: "See the real court, goal area, and passive play rules."}, guide: "cats/handball",
  diagram: {court: "gym", els: [
    {t: "circle", x: 20, y: 300, r: 120, c: "blue"}, {t: "circle", x: 980, y: 300, r: 120, c: "blue"},
    p("help", 60, 300, "G"), p("help", 940, 300, "G"),
    ...many("a", [[320, 200], [360, 400], [500, 300], [220, 300]]), ...many("tag", [[180, 220], [180, 380], [280, 300]]),
    ball(500, 300), pass([495, 300], [370, 400]), arrow([360, 400], [240, 420], [160, 380])
  ]}
},
{
  id: "floor-hockey", name: "Floor Hockey", kind: "classic", also: ["Gym hockey", "Floorball"],
  tagline: "Small-sided hockey with sticks below the knees and many quick shifts.",
  grades: ["35", "68", "912"], skills: ["strike", "dribble", "strategy"], equipment: ["sticks", "balls", "cones", "pinnies"], group: ["small"], space: ["gym"], seasons: ["any", "winter"],
  minutes: 25, intensity: 3, players: "Teams of 4 to 6 on the floor",
  standards: [1, 2, 3],
  ican: ["I can dribble the puck with soft taps and my head up.", "I can keep my stick below my knees."],
  question: "How do short shifts help a team play hard?",
  setup: ["Small goals at each end with a crease (hoop or tape circle) in front.", "Plastic sticks and a foam ball or plastic puck."],
  play: [
    "Teams play 4 on 4 with a goalie optional. Change lines every 90 seconds.",
    "Sticks must stay below the knees at all times. A high stick is a turnover.",
    "Only the goalie may enter the crease.",
    "Restart after a goal with a pass from the center."
  ],
  cues: ["Hands apart, blade on the floor.", "Pass to space ahead of your teammate.", "Defense: stick down, body between puck and goal."],
  safety: ["Sticks below knees, no slapshots.", "No body contact or stick lifting."],
  variations: {
    easier: "No goalie, wider goals, and a large ball.",
    harder: "Every goal must follow a pass behind the defense, and add power plays.",
    small: "2 on 2 in a quarter of the gym.",
    inclusive: "Shorter sticks for seated play and a no-check zone around a student using a mobility device."
  },
  lookfors: ["Keeps stick low", "Passes with control", "Shifts on time"],
  whistle: {sport: "ice-hockey", note: "See face-offs, icing, and offside in real ice hockey."}, guide: "cats/ice-hockey",
  diagram: {court: "gym", els: [
    {t: "circle", x: 40, y: 300, r: 70, c: "blue"}, {t: "circle", x: 960, y: 300, r: 70, c: "blue"},
    ...many("a", [[300, 200], [340, 400], [480, 300]]), ...many("b", [[640, 220], [620, 400], [760, 300]]),
    ball(480, 300), pass([490, 300], [630, 220]), arrow([340, 400], [600, 460], [820, 380])
  ]}
},
{
  id: "tchoukball", name: "Tchoukball", kind: "classic", also: ["Tchouk ball"], origin: "A team sport created in Switzerland in the 1970s.",
  tagline: "Bounce the ball off the rebound frame so the other team cannot catch it. No blocking, no contact.",
  grades: ["68", "912"], skills: ["throwcatch", "strategy", "coop"], equipment: ["balls", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Teams of 5 to 7",
  standards: [1, 2, 3],
  ican: ["I can throw at an angle to make the ball land in open space.", "I can catch without interfering with others."],
  question: "How does a no-contact rule change strategy?",
  setup: ["Place a rebound frame (a tchoukball frame, a mini trampoline tilted against a mat, or a wall target) at one or both ends, with a no-go zone of 3 steps in front.", "Use a soft ball."],
  play: [
    "The team with the ball makes up to three passes, then shoots at the frame.",
    "Points are scored if the rebound lands on the floor without being caught by the other team, outside the no-go zone.",
    "The other team scores if the shot misses the frame, the rebound goes out, or it lands in the no-go zone.",
    "Defenders cannot block or intercept passes. They position themselves to catch the rebound.",
    "Players take at most three steps and hold the ball three seconds."
  ],
  cues: ["Throw down at the frame so the rebound goes long.", "Defense: spread out and read the angle.", "Catch with soft hands."],
  safety: ["No contact of any kind.", "Stay out of the no-go zone."],
  variations: {
    easier: "Use a wall target and a large soft ball, with unlimited passes.",
    harder: "Two frames, and players can shoot at either end.",
    small: "2 on 2 at one wall target.",
    inclusive: "Allow a bounce catch to count, and a wider no-go zone to slow play."
  },
  lookfors: ["Aims for open floor", "Reads the rebound", "Plays without contact"],
  whistle: null, guide: "ref/review",
  diagram: {court: "gym", els: [
    {t: "line", x1: 920, y1: 240, x2: 920, y2: 360}, zone(800, 200, 110, 200, "red", "No-go"),
    ...many("a", [[460, 200], [500, 400], [620, 300]]), ...many("b", [[700, 140], [700, 460], [560, 140], [560, 470]]),
    ball(620, 300), pass([630, 300], [915, 300]), pass([915, 300], [720, 230], [600, 200])
  ]}
},
{
  id: "beat-the-ball", name: "Beat the Ball", kind: "classic", also: ["Base Race", "Throw and run"],
  tagline: "Strike the ball, then race around the bases before the fielders get it to home.",
  grades: ["35", "68"], skills: ["strike", "throwcatch", "coop"], equipment: ["balls", "cones", "spots"], group: ["whole"], space: ["outdoor", "gym"], seasons: ["spring", "endyear"],
  minutes: 20, intensity: 2, players: "Two teams of 8 to 12",
  standards: [1, 2, 3],
  ican: ["I can strike a ball off a tee or a toss.", "I can field and pass quickly as a team."],
  question: "How can every fielder help get the ball home faster?",
  setup: ["Bases in a diamond, about 12 steps apart. A tee or a gentle toss at home.", "Use a large soft ball and a wide bat or a hand strike."],
  play: [
    "The batter hits the ball into the field and runs all the way around the bases without stopping.",
    "Fielders get the ball and pass it to every fielder (or to 4 named fielders) before the last pass goes to home.",
    "If the runner beats the ball home, the batting team scores a run.",
    "Everyone on the batting team bats once, then switch."
  ],
  cues: ["Swing level, hit through the ball.", "Fielders: go to the ball, then line up to pass.", "Call the name before passing."],
  safety: ["Drop the bat in the hoop next to home, never throw it.", "Waiting batters stand behind a safety line."],
  variations: {
    easier: "Kick or throw the ball instead of hitting, and fewer passes.",
    harder: "Fielders must use a different throw type each pass, or the runner can stop at a base.",
    small: "Hit off a tee into a net and run a short shuttle.",
    inclusive: "Use a large striking surface and a pinch runner. A student may roll the ball to start."
  },
  lookfors: ["Makes contact", "Moves quickly to field", "Passes accurately"],
  whistle: {sport: "softball", note: "See how runs and outs work in real softball."}, guide: "cats/softball",
  diagram: {court: "field", els: [
    spot(500, 520, "white"), spot(680, 340, "white"), spot(500, 160, "white"), spot(320, 340, "white"),
    p("a", 500, 520, "B"), arrow([520, 510], [680, 360], [520, 170], [330, 330]),
    ...many("b", [[260, 160], [460, 240], [700, 180], [780, 300]]), pass([270, 165], [455, 240]), pass([465, 240], [690, 185])
  ]}
},
{
  id: "cornhole", name: "Cornhole", kind: "classic", also: ["Bean bag toss", "Bags"],
  tagline: "Toss beanbags underhand onto the board. One point on the board, three through the hole.",
  grades: ["k2", "35", "68", "912"], skills: ["throwcatch"], equipment: ["beanbags", "hoops"], group: ["partners", "small"], space: ["gym", "small", "outdoor"], seasons: ["any", "endyear"],
  minutes: 15, intensity: 1, players: "Pairs or doubles",
  standards: [1, 4],
  ican: ["I can toss underhand with a smooth arc.", "I can keep score and play fairly."],
  question: "Why is cornhole a game you can play for your whole life?",
  setup: ["Use cornhole boards or make a target: a hoop on the floor with a smaller hoop or bucket in it.", "Each player has 4 beanbags in their color."],
  play: [
    "Players take turns tossing beanbags from behind the throwing line.",
    "One point for a bag on the board (or inside the hoop), three points for a bag through the hole (or in the center target).",
    "Cancel scoring: subtract the lower score from the higher score each round.",
    "First to 21, or most points in 8 minutes."
  ],
  cues: ["Swing like a pendulum, step with the opposite foot.", "Release at eye level for a soft arc.", "Same routine every toss."],
  safety: ["Wait until all bags are thrown before collecting.", "Stand to the side of the board when it is not your turn."],
  variations: {
    easier: "Move the line closer and use a large target.",
    harder: "Move the line back, add a 'bonus' bag that must slide in, or use non-dominant hand.",
    small: "Desktop version with paper targets and folded sock bags.",
    inclusive: "Toss from a seated position or use a ramp chute. Any toss style counts."
  },
  lookfors: ["Opposite foot step", "Smooth arc", "Correct cancel scoring"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "open", els: [
    line(140, 200, 140, 400), p("a", 110, 300), {t: "zone", x: 700, y: 230, w: 180, h: 140, c: "white"}, hoop(810, 300, "yellow"),
    bag(740, 280, "blue"), bag(760, 330, "blue"), pass([130, 290], [450, 140], [800, 290]), text(790, 410, "3 in, 1 on")
  ]}
},
{
  id: "bocce", name: "Bocce", kind: "classic", also: ["Bocce ball", "Lawn bowling"], origin: "A ball game with roots in ancient Rome and Italy.",
  tagline: "Roll or toss your balls closest to the small target ball. Precision over power.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "strategy"], equipment: ["balls"], group: ["small", "partners"], space: ["outdoor", "gym"], seasons: ["any", "spring"],
  minutes: 15, intensity: 1, players: "Teams of 1 to 4",
  standards: [1, 2, 4],
  ican: ["I can roll a ball with control to a target.", "I can plan a shot to knock away an opponent's ball."],
  question: "How does the surface change how you roll the ball?",
  setup: ["Use a bocce set or two colors of balls (4 per team) plus one small target ball.", "Any open area works."],
  play: [
    "A player tosses the target ball (pallino) to start.",
    "Teams take turns rolling or tossing balls, trying to get closest to the target.",
    "The team farthest from the target keeps rolling until it is closest or out of balls.",
    "After all balls are played, the closest team scores one point for each of its balls closer than the other team's best.",
    "First to 7 points."
  ],
  cues: ["Low swing, release near the ground.", "Pick a spot to roll over, not the target.", "Bump shots need a little more speed."],
  safety: ["Wait until all balls stop before walking out.", "Roll only toward the target, never toward people."],
  variations: {
    easier: "Use beanbags and a hoop target.",
    harder: "Measure distances with a tape measure, and add a 'pointing' and 'hitting' role on each team.",
    small: "Tabletop bocce with marbles or ping pong balls.",
    inclusive: "Use a ramp, as in Paralympic boccia, and allow seated play."
  },
  lookfors: ["Controls roll speed", "Chooses smart shots", "Measures fairly"],
  whistle: {sport: "curling", note: "Curling is the same closest-to-the-target idea on ice."}, guide: "cats/curling",
  diagram: {court: "field", els: [
    {t: "ball", x: 700, y: 300}, {t: "spot", x: 660, y: 280, c: "red"}, {t: "spot", x: 740, y: 330, c: "blue"}, {t: "spot", x: 620, y: 360, c: "red"},
    p("a", 160, 300), arrow([190, 300], [430, 310], [640, 290]), text(700, 240, "Target ball")
  ]}
},

/* ---------- Cooperative, rhythm, fitness ---------- */
{
  id: "parachute-games", name: "Parachute Games", kind: "classic", also: ["Parachute play", "Parachute activities"],
  tagline: "Waves, mushrooms, and popcorn: teamwork with a giant circle of fabric.",
  grades: ["k2", "35"], skills: ["coop", "fitness", "locomotor"], equipment: ["balls"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Whole class around one parachute",
  standards: [1, 3],
  ican: ["I can move at the same time as my class.", "I can follow a series of directions."],
  question: "What happens when everyone works together at the same time?",
  setup: ["Students stand around the parachute holding the edge with an overhand grip.", "Have soft balls or beanbags ready for popcorn."],
  play: [
    "Waves: small, medium, then big waves together.",
    "Mushroom: on 3, lift high, take three steps in, and bring the edge down behind you to sit inside.",
    "Popcorn: put soft balls on top and shake to pop them off. Then try to keep them on.",
    "Number swap: lift the parachute and call a number. Those students run under and switch places.",
    "Merry-go-round: hold with one hand and walk, skip, or gallop in a circle."
  ],
  cues: ["Overhand grip, thumbs on top.", "Lift with your legs.", "Listen for 'one, two, three, lift.'"],
  safety: ["Only called students go under.", "Walk under, do not dive or crawl."],
  variations: {
    easier: "Use only waves and popcorn with lots of repetition.",
    harder: "Roll a ball around the edge in a circle without it falling off, or add a fitness move between each activity.",
    small: "Use a bed sheet or a large towel with groups of 6.",
    inclusive: "Students in wheelchairs can hold the edge at a set height. Use a lighter parachute for students with limited grip."
  },
  lookfors: ["Moves in unison", "Follows directions", "Waits safely for turns"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    {t: "circle", x: 500, y: 300, r: 220, c: "purple"},
    ...Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return p("a", 500 + 240 * Math.cos(a), 300 + 240 * Math.sin(a)); }),
    ball(460, 260), ball(540, 330), ball(500, 290)
  ]}
},
{
  id: "tug-of-war", name: "Tug of War", kind: "classic", also: ["Rope pull", "Tug o war"],
  tagline: "Two teams pull a rope in opposite directions. Teamwork and technique beat size.",
  grades: ["35", "68", "912"], skills: ["fitness", "coop"], equipment: ["ropes", "cones"], group: ["small"], space: ["outdoor", "gym"], seasons: ["endyear", "any"],
  minutes: 12, intensity: 3, players: "Two teams of 5 to 10",
  standards: [2, 3],
  ican: ["I can use a low stance and pull with my legs.", "I can match my pull to my team's rhythm."],
  question: "Why does pulling together matter more than pulling hard?",
  setup: ["Use a thick tug rope with a center marker. Place cones 2 big steps on each side of the center line.", "Even teams by number and size."],
  play: [
    "Teams grip the rope with both hands, palms up, standing on the same side of the rope.",
    "On 'Take the strain,' teams pull the rope tight. On 'Pull,' the contest begins.",
    "A team wins when the center marker crosses its cone.",
    "Teach a team cadence: the anchor calls 'Heave' and the team pulls on the call.",
    "Swap sides and mix teams after each pull."
  ],
  cues: ["Low hips, lean back, heels dug in.", "Pull with your legs, not your arms.", "Pull on the call together."],
  safety: ["Never wrap the rope around hands, waist, or neck.", "Release slowly on 'stop'; do not let go suddenly."],
  variations: {
    easier: "Seated tug with partners and a short rope.",
    harder: "Four-way tug with a rope ring and four objects to reach.",
    small: "Partner towel tug in a small space (pull a towel off a line).",
    inclusive: "Seated or anchored positions, a tug with resistance bands, and a role as the team caller."
  },
  lookfors: ["Low, strong stance", "Pulls on team rhythm", "Follows safety rules"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "field", els: [
    line(140, 300, 860, 300), line(500, 220, 500, 380, true), cone(440, 360), cone(560, 360),
    ...many("a", [[180, 280], [240, 280], [300, 280], [360, 280], [420, 280]]), ...many("b", [[580, 280], [640, 280], [700, 280], [760, 280], [820, 280]]),
    arrow([180, 340], [100, 340]), arrow([820, 340], [900, 340])
  ]}
},
{
  id: "tinikling", name: "Tinikling", kind: "classic", also: ["Bamboo dance", "Philippine bamboo dance"], origin: "A traditional folk dance from the Philippines that imitates the tikling bird stepping between bamboo traps.",
  tagline: "Step in and out of moving bamboo poles to a steady three-count rhythm.",
  grades: ["35", "68", "912"], skills: ["dance", "rope", "coop"], equipment: ["ropes", "music"], group: ["small"], space: ["gym", "small"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Groups of 4: 2 clappers, 2 dancers",
  standards: [1, 2, 3],
  ican: ["I can step to a three-count rhythm.", "I can share respect for the dance's cultural roots."],
  question: "What can a dance teach us about the people who created it?",
  setup: ["Use bamboo poles, PVC pipes, or long jump ropes held taut, two per group.", "Clappers kneel at each end. Play music with a clear 3/4 beat."],
  play: [
    "Clappers learn the pattern: tap the poles on the floor twice apart, then close them once (apart, apart, together).",
    "Dancers practice the basic step on lines: hop outside, then two steps inside, timed to 'apart, apart.'",
    "Add the poles slowly, then speed up with the music.",
    "Rotate roles every 2 minutes.",
    "Groups create an 8 count combination and perform it."
  ],
  cues: ["Light feet, on your toes.", "Say the rhythm: out, in, in.", "Clappers: slide, do not lift high."],
  safety: ["Poles stay on the floor when dancers are learning.", "Clappers watch the dancers' feet."],
  variations: {
    easier: "Use lines on the floor or still ropes, and slow the music.",
    harder: "Add turns, partner steps, or a four-pole cross pattern.",
    small: "Practice the step pattern on tape lines next to desks.",
    inclusive: "A student can be the clapper or the drummer who keeps the beat. Use elastic bands for slower, softer poles."
  },
  lookfors: ["Keeps the rhythm", "Clean step timing", "Rotates roles respectfully"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    line(250, 240, 750, 240), line(250, 360, 750, 360), p("help", 220, 240), p("help", 220, 360), p("help", 780, 240), p("help", 780, 360),
    p("a", 400, 300), p("b", 600, 420), arrow([400, 300], [400, 200]), text(500, 120, "Apart, apart, together")
  ]}
},
{
  id: "limbo", name: "Limbo", kind: "classic", also: ["Limbo dance", "Limbo stick"], origin: "A dance contest from Trinidad and Tobago.",
  tagline: "Lean back and pass under the bar without touching it. How low can you go?",
  grades: ["k2", "35"], skills: ["balance", "dance"], equipment: ["noodles", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["endyear", "any"],
  minutes: 8, intensity: 1, players: "Whole class in 2 or 3 lines",
  standards: [1, 4],
  ican: ["I can lean back and keep my balance.", "I can challenge myself safely."],
  question: "How does your center of gravity change your balance?",
  setup: ["Two helpers hold a noodle or a light stick across. Use several bars so lines move quickly.", "Play upbeat music."],
  play: [
    "Students pass under the bar facing up, leaning back, with feet moving forward.",
    "After everyone passes, lower the bar slightly.",
    "A student who touches the bar chooses: try again or move to a higher bar line. No one is out.",
    "Finish with a class limbo line at each student's favorite height."
  ],
  cues: ["Bend your knees, lean back, chin up.", "Small shuffling steps.", "Arms out for balance."],
  safety: ["No touching the floor with hands unless the class agrees to it as a rule.", "Use soft noodles only."],
  variations: {
    easier: "Allow passing under facing forward.",
    harder: "Add a crab walk under, or carry a beanbag on the stomach.",
    small: "Use a jump rope held by two students in a classroom aisle.",
    inclusive: "Students may wheel under or hold the bar. Students choose their own starting height."
  },
  lookfors: ["Leans back with control", "Keeps balance", "Chooses an appropriate challenge"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    p("help", 400, 200), p("help", 600, 200), line(400, 200, 600, 200), p("a", 500, 260), ...many("a", [[500, 360], [500, 430], [500, 500]]),
    arrow([500, 330], [500, 120]), text(500, 90, "How low can you go?")
  ]}
},
{
  id: "hopscotch", name: "Hopscotch", kind: "classic", also: ["Hop scotch", "Sky and earth"],
  tagline: "Toss your marker, then hop and jump through the squares without stepping on lines.",
  grades: ["k2", "35"], skills: ["locomotor", "balance"], equipment: ["beanbags", "cones"], group: ["small"], space: ["outdoor", "gym", "small"], seasons: ["spring", "any"],
  minutes: 12, intensity: 2, players: "Groups of 3 or 4 per court",
  standards: [1, 2],
  ican: ["I can hop on one foot and land softly.", "I can switch between hopping and jumping."],
  question: "How do your arms help you balance when you hop?",
  setup: ["Draw or tape a hopscotch court with squares numbered 1 to 10.", "Each player has a beanbag marker."],
  play: [
    "Toss the marker into square 1.",
    "Hop over square 1, hopping on single squares and jumping with two feet on side-by-side squares.",
    "At the end, turn around and hop back. Pick up the marker on the way, without putting a second foot down.",
    "Next turn, toss into square 2, and so on.",
    "A missed toss or a step on a line ends the turn; the next player goes."
  ],
  cues: ["Land on the ball of your foot, bend your knee.", "Arms out like airplane wings.", "Eyes on the next square."],
  safety: ["Soft landings.", "Wait in line behind the start."],
  variations: {
    easier: "Jump with two feet in every square, and place the marker by hand.",
    harder: "Hop on the non-dominant foot, or create a new court shape.",
    small: "Tape a mini court and use hops in place.",
    inclusive: "Students may step instead of hop, or use a wheel-through path, and use a larger court."
  },
  lookfors: ["Hops on one foot", "Lands softly", "Switches between hop and jump"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...[[460, 500, "1"], [460, 430, "2"], [420, 360, "3"], [500, 360, "4"], [460, 290, "5"], [420, 220, "6"], [500, 220, "7"], [460, 150, "8"]].flatMap(([x, y, s]) => [zone(x - 40, y - 35, 80, 70, "white"), text(x, y + 9, s)]),
    bag(460, 290, "red"), p("a", 460, 570), arrow([460, 550], [460, 470])
  ]}
},
{
  id: "long-rope-jumping", name: "Long Rope Jumping", kind: "classic", also: ["Double Dutch", "Long rope", "Turning rope"],
  tagline: "Run in, jump the turning rope, and run out. Build up to double dutch.",
  grades: ["35", "68", "912"], skills: ["rope", "coop", "fitness"], equipment: ["ropes"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Groups of 4 to 6",
  standards: [1, 3],
  ican: ["I can enter a turning rope at the right time.", "I can turn the rope at a steady speed for my group."],
  question: "How do turners and jumpers work as a team?",
  setup: ["Each group has a long rope (about 4 to 5 m). Two turners, the rest jumpers in a line."],
  play: [
    "Turners swing the rope at a steady pace, saying 'up, down' with each turn.",
    "Jumpers enter on 'down' when the rope passes the ground away from them.",
    "Jump 5 times and run out the other side.",
    "Add rhymes, or two jumpers at once.",
    "Double dutch: turners use two ropes in alternating circles. Enter when the back rope hits the floor."
  ],
  cues: ["Stand next to a turner, enter after the rope passes your nose.", "Small jumps in the middle.", "Turners: big circles, elbows in."],
  safety: ["Turners stop the rope if a jumper is caught.", "Waiting line far from the rope."],
  variations: {
    easier: "Snake: turners wiggle the rope on the floor. Or swing it like a pendulum (no full turns).",
    harder: "Add tricks inside (turns, touch the floor) or double dutch.",
    small: "Individual rope jumping in place.",
    inclusive: "A student can turn, call the rhythm, or move through a slow pendulum rope."
  },
  lookfors: ["Times entry", "Jumps with rhythm", "Turns steadily"],
  whistle: {sport: "boxing", note: "Boxers use rope jumping for footwork training."}, guide: "cats/boxing",
  diagram: {court: "open", els: [
    p("help", 250, 300), p("help", 750, 300), {t: "oval", x: 500, y: 300, rx: 250, ry: 70}, p("a", 500, 300),
    ...many("a", [[300, 450], [360, 470], [420, 490]]), arrow([440, 470], [490, 330])
  ]}
},
{
  id: "jump-band", name: "Jump Band (Elastics)", kind: "classic", also: ["Chinese jump rope", "French skipping", "Elastics"],
  tagline: "Jump in, out, and on a stretched elastic band in patterns that get harder as the band goes up.",
  grades: ["k2", "35"], skills: ["rope", "locomotor"], equipment: ["ropes"], group: ["small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Groups of 3",
  standards: [1, 3],
  ican: ["I can jump in a pattern: in, out, on.", "I can take turns holding the band."],
  question: "How does raising the band change your jump?",
  setup: ["Tie a long elastic band in a loop. Two students stand inside it with feet apart to stretch it."],
  play: [
    "The jumper does a pattern: jump inside, jump outside, then land on both strands.",
    "Start with the band at ankles. If the jumper finishes the pattern, raise it to calves, then knees.",
    "A missed step means switching roles with a holder.",
    "Students make up a new rhyme and pattern."
  ],
  cues: ["Two-foot jumps, light landings.", "Say the pattern out loud.", "Eyes on the band."],
  safety: ["Holders never let go of a stretched band.", "Bands at knees or lower."],
  variations: {
    easier: "Use a rope on the floor and jump side to side.",
    harder: "Add a crossing jump, or try the pattern with a partner.",
    small: "Tape lines on the floor as the band.",
    inclusive: "Students may step instead of jump, or hold the band seated."
  },
  lookfors: ["Follows the pattern", "Lands with two feet", "Takes turns"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    p("help", 300, 240), p("help", 300, 360), p("help", 700, 240), p("help", 700, 360), line(300, 240, 700, 240), line(300, 360, 700, 360),
    p("a", 500, 300), arrow([500, 300], [500, 200]), text(500, 460, "In, out, on")
  ]}
},
{
  id: "shuttle-relay", name: "Shuttle Relay", kind: "classic", also: ["Relay race", "Shuttle run relay"],
  tagline: "Teammates meet in the middle: run, hand off, and keep the line moving.",
  grades: ["k2", "35", "68", "912"], skills: ["locomotor", "fitness", "coop"], equipment: ["cones", "beanbags"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any", "endyear"],
  minutes: 10, intensity: 3, players: "Teams of 4 to 6",
  standards: [1, 3],
  ican: ["I can sprint and hand off a baton safely.", "I can cheer for teammates in a positive way."],
  question: "How does a good handoff save time?",
  setup: ["Split each team in half; the halves face each other across a lane about 15 steps long.", "Use a beanbag or baton."],
  play: [
    "The first runner travels across the lane and hands the baton to the first player in the other line.",
    "That player runs back across and hands off. Runners join the back of the line they ran to.",
    "Change the skill each round: run, skip, gallop, slide, bear walk.",
    "Instead of racing other teams, time each team and try to beat its own time."
  ],
  cues: ["Reach your hand out early.", "Hand the baton into the palm.", "Run through the line, then go to the back."],
  safety: ["Stay in your own lane.", "Slow down to hand off."],
  variations: {
    easier: "Shorter lane, and walking or animal moves.",
    harder: "Add a ball dribble or a skill task in the middle.",
    small: "Relay in place: jumping jacks count down from teammate to teammate.",
    inclusive: "A shorter lane option, and any movement form counts for every student."
  },
  lookfors: ["Smooth handoff", "Uses the called skill", "Supports teammates"],
  whistle: {sport: "sprinting", note: "See how real relay handoffs work in sprinting."}, guide: "cats/sprinting",
  diagram: {court: "gym", els: [
    cone(200, 200), cone(800, 200), cone(200, 400), cone(800, 400),
    ...many("a", [[160, 200], [120, 200]]), ...many("a", [[840, 200], [880, 200]]), p("a", 500, 200), bag(500, 180, "red"), arrow([520, 200], [790, 200]),
    ...many("b", [[160, 400], [120, 400], [840, 400], [880, 400]]), p("b", 400, 400), arrow([390, 400], [210, 400])
  ]}
},
{
  id: "builders-and-bulldozers", name: "Builders and Bulldozers", kind: "classic", also: ["Cone flip", "Flip the cones"],
  tagline: "One team knocks cones down, the other stands them up. Count when the time is up.",
  grades: ["k2", "35"], skills: ["locomotor", "fitness", "coop"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 3, players: "Two halves of the class",
  standards: [1, 4],
  ican: ["I can move quickly and bend to use my hands.", "I can play by the rules even when no one is watching."],
  question: "How does your body feel after a high-energy minute?",
  setup: ["Scatter 30 to 50 cones, half standing up and half on their sides.", "Split the class into builders and bulldozers."],
  play: [
    "On the signal, bulldozers tip cones over with their hands. Builders stand them back up.",
    "Only hands may touch cones, one cone at a time, and no guarding a cone.",
    "After 60 seconds, everyone freezes. Count standing and down cones.",
    "Switch roles. Add a heart check after each round."
  ],
  cues: ["Bend your knees to reach.", "Keep moving to the next cone.", "Heads up for others."],
  safety: ["Hands only: no kicking cones.", "Walk when cones are close together."],
  variations: {
    easier: "Walk only and fewer cones.",
    harder: "Each player must do a locomotor skill called by the teacher, or a push-up after every 5 cones.",
    small: "Cups on desks instead of cones.",
    inclusive: "Use taller cones or put some on benches for students who use wheelchairs."
  },
  lookfors: ["Keeps moving", "Uses safe bending", "Follows the rules"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...cones([[200, 140], [340, 220], [520, 120], [700, 200], [820, 320], [260, 380], [440, 420], [640, 460], [760, 520], [180, 520], [580, 300]]),
    ...many("a", [[300, 160], [600, 380]]), ...many("b", [[460, 240], [720, 280]]),
    arrow([300, 160], [330, 210]), arrow([460, 240], [520, 140])
  ]}
},
{
  id: "animal-walks", name: "Animal Walk Relay", kind: "classic", also: ["Animal movements", "Animal walks PE"],
  tagline: "Bear crawl, crab walk, frog jump, and more. Move like the animal on the card.",
  grades: ["k2"], skills: ["locomotor", "fitness", "balance"], equipment: ["cones", "cards"], group: ["small", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Groups of 4",
  standards: [1, 2],
  ican: ["I can move like different animals using my arms and legs.", "I can name the muscles that work hardest."],
  question: "Which animal walk makes your arms work hardest?",
  setup: ["Make animal cards: bear crawl, crab walk, frog jump, bunny hop, inchworm, penguin waddle, kangaroo jump.", "Lanes with a start cone and an end cone 10 steps apart."],
  play: [
    "Show a card. One player from each group travels to the end cone and back as that animal.",
    "Next player goes after a high five.",
    "After each round, ask: 'Where did you feel it?'",
    "Final round: each student chooses a favorite animal."
  ],
  cues: ["Bear: hips high, hands flat.", "Crab: tummy up, hips off the floor.", "Frog: squat low, jump and land soft."],
  safety: ["Clean, dry floor for hand walks.", "Short lanes for strength moves."],
  variations: {
    easier: "Shorter lanes and fewer animals.",
    harder: "Combine two animals in one trip, or add a balance hold at the end cone.",
    small: "Animal moves in place for 20 seconds each.",
    inclusive: "Students choose an animal move that suits their body, including seated arm versions."
  },
  lookfors: ["Shows the animal's movement", "Uses arms and legs", "Names working muscles"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    ...[160, 300, 440].flatMap(y => [cone(180, y), cone(780, y)]), ...many("a", [[140, 160], [140, 300], [140, 440]]),
    p("a", 460, 160), arrow([480, 160], [760, 160]), text(500, 540, "Card: bear crawl")
  ]}
},
{
  id: "deck-of-cards-workout", name: "Deck of Cards Workout", kind: "classic", also: ["Card workout", "Playing card fitness"],
  tagline: "Flip a card: the suit picks the exercise and the number picks the reps.",
  grades: ["35", "68", "912"], skills: ["fitness"], equipment: ["cards"], group: ["small", "partners"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Groups of 2 to 4",
  standards: [2, 4],
  ican: ["I can do exercises for different muscle groups.", "I can design a fair workout for my group."],
  question: "How can you turn everyday items into a workout?",
  setup: ["Give each group a deck of playing cards.", "Post a key: hearts squats, diamonds jumping jacks, clubs push-ups, spades sit-ups. Face cards are 10, aces are 11."],
  play: [
    "One player flips the top card. The whole group does that exercise for that many reps.",
    "Pass the deck to the next player and repeat.",
    "Groups track their total reps per suit.",
    "Groups design their own suit key and trade with another group."
  ],
  cues: ["Good form over speed.", "Count reps out loud together.", "Breathe out on the hard part."],
  safety: ["Students may cut reps in half or choose the easier version.", "Mats for floor exercises."],
  variations: {
    easier: "Use only number cards 2 to 6, and simple moves.",
    harder: "Jokers mean a 30 second plank, and use two cards at a time.",
    small: "Classroom key with chair moves and standing moves.",
    inclusive: "Every suit includes a seated or standing version. Groups agree on a fair rep count for each member."
  },
  lookfors: ["Uses correct form", "Counts accurately", "Designs a balanced key"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    zone(420, 240, 160, 120, "white", "Deck"), ...many("a", [[340, 200], [660, 200], [340, 400], [660, 400]]),
    text(500, 120, "Hearts squats, diamonds jacks"), text(500, 500, "Clubs push-ups, spades sit-ups")
  ]}
},
{
  id: "fitness-dice", name: "Fitness Dice", kind: "classic", also: ["Dice workout", "Roll and move"],
  tagline: "Roll one die for the exercise and one for the reps. Every roll is a surprise.",
  grades: ["k2", "35", "68", "912"], skills: ["fitness"], equipment: ["cards"], group: ["small", "partners"], space: ["gym", "small"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Groups of 2 to 4",
  standards: [2, 4],
  ican: ["I can do each exercise with good form.", "I can tell which exercises raise my heart rate."],
  question: "Which exercises make you breathe hardest, and why?",
  setup: ["Each group has two dice (foam dice or printed paper dice) and an exercise chart numbered 1 to 6."],
  play: [
    "Roll both dice. The first die picks the exercise from the chart. The second die picks the reps (multiply by 2 or 5 for older grades).",
    "The group does the exercise together.",
    "Pass the dice and repeat.",
    "Groups write a new chart for another group to try."
  ],
  cues: ["Read the chart, then move.", "Count together.", "Pick the version that fits you."],
  safety: ["Space between groups.", "Water break halfway."],
  variations: {
    easier: "One die and a picture chart.",
    harder: "Roll three dice and add them, or add a cardio burst on doubles.",
    small: "Desk version with arm and leg moves.",
    inclusive: "Each chart line has a seated option, and the roller chooses the version."
  },
  lookfors: ["Follows chart", "Uses good form", "Explains intensity"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    zone(450, 260, 50, 50, "white"), zone(510, 270, 50, 50, "white"), ...many("a", [[360, 200], [640, 200], [360, 400], [640, 400]]), text(500, 120, "Die 1: exercise. Die 2: reps")
  ]}
},
{
  id: "yoga-freeze", name: "Yoga Pose Freeze", kind: "classic", also: ["Yoga freeze dance", "Yoga for kids PE"],
  tagline: "Move to the music, then freeze into the yoga pose on the card and breathe.",
  grades: ["k2", "35", "68", "912"], skills: ["balance", "fitness"], equipment: ["cards", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Whole class",
  standards: [1, 4],
  ican: ["I can hold a balance pose for 5 breaths.", "I can use breathing to calm my body."],
  question: "How can stretching and breathing help you feel calm?",
  setup: ["Make pose cards: tree, warrior, mountain, chair, cat and cow, cobra, child's pose, boat.", "Students find personal space, on mats if available."],
  play: [
    "Play music. Students move freely (walk, sway, march).",
    "Stop the music and show a pose card. Students freeze into the pose and take 5 slow breaths.",
    "Teach one cue per pose (tree: foot on ankle or calf, never on the knee).",
    "End with a 1 minute rest pose and quiet breathing."
  ],
  cues: ["Breathe in through the nose, out slowly.", "Eyes on one spot for balance.", "Stretch until you feel it, never until it hurts."],
  safety: ["Never place the foot on the knee joint.", "No bouncing in stretches."],
  variations: {
    easier: "Use fewer poses and hold for 3 breaths.",
    harder: "Link poses into a flow, or have partners create a pose together.",
    small: "Chair yoga in the classroom.",
    inclusive: "Every card has a chair or wall version. Students choose their level of each pose."
  },
  lookfors: ["Holds pose with control", "Uses slow breathing", "Chooses a safe version"],
  whistle: {sport: "gymnastics", note: "Gymnasts train balance and flexibility the same way."}, guide: "cats/gymnastics",
  diagram: {court: "open", els: [
    ...many("a", [[240, 200], [420, 200], [600, 200], [780, 200], [240, 400], [420, 400], [600, 400], [780, 400]]),
    zone(420, 40, 160, 80, "white", "Pose card")
  ]}
},
{
  id: "hoop-pass", name: "Hula Hoop Pass", kind: "classic", also: ["Hoop circle pass", "Pass the hoop"],
  tagline: "Hold hands in a circle and pass a hoop all the way around without letting go.",
  grades: ["k2", "35", "68", "912"], skills: ["coop", "balance"], equipment: ["hoops"], group: ["whole", "small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 8, intensity: 1, players: "Circles of 8 to 12",
  standards: [3, 4],
  ican: ["I can move my body through a hoop with control.", "I can encourage my group."],
  question: "How does a group stay patient when a task is hard?",
  setup: ["Groups form circles and hold hands. Hang a hoop over one pair of joined hands."],
  play: [
    "The group passes the hoop all the way around the circle without letting go of hands.",
    "Time the first round, then plan and try to beat it.",
    "Add a second hoop going the other way.",
    "Talk: what helped the group get faster?"
  ],
  cues: ["Step in, duck, and wiggle through.", "Help with your arms, not your hands.", "Cheer by name."],
  safety: ["Move slowly through the hoop.", "Never pull a neighbor's arm."],
  variations: {
    easier: "Allow letting go of one hand for a moment.",
    harder: "Silent round, or eyes closed for some players with a guide.",
    small: "Groups of 4 with a large hoop.",
    inclusive: "Use a larger hoop, and allow a student to pass it hand to hand instead of stepping through."
  },
  lookfors: ["Moves through with control", "Encourages others", "Helps plan"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    {t: "circle", x: 500, y: 300, r: 190, c: "white", dash: true},
    ...Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return p("a", 500 + 190 * Math.cos(a), 300 + 190 * Math.sin(a)); }),
    hoop(690, 300, "purple"), arrow([700, 360], [650, 430])
  ]}
},
{
  id: "human-knot", name: "Human Knot", kind: "classic", also: ["Knot game", "Tangle"],
  tagline: "Grab two different hands across the circle, then untangle into one big ring without letting go.",
  grades: ["35", "68", "912"], skills: ["coop", "strategy"], equipment: ["none"], group: ["small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Groups of 6 to 10",
  standards: [3, 4],
  ican: ["I can give clear directions to my group.", "I can stay patient while solving a problem."],
  question: "What makes a good leader in a group problem?",
  setup: ["Groups stand in a tight circle, shoulder to shoulder."],
  play: [
    "Each player reaches across and holds hands with two different people, not next to them.",
    "The group untangles into a circle by stepping over, ducking under, and turning, without letting go.",
    "Hands may rotate in a grip but not let go.",
    "If stuck after 5 minutes, the group can choose one 'unlock' to release and re-grab one pair of hands."
  ],
  cues: ["One person talks at a time.", "Slow moves.", "Ask before you step over."],
  safety: ["Loose grips that turn.", "No pulling or twisting arms."],
  variations: {
    easier: "Groups of 4 or 5.",
    harder: "Silent knot, or groups of 12.",
    small: "Partner rope knot: untangle two ropes tied to wrists.",
    inclusive: "Use short scarves between hands to give more room, and let a student be the director outside the knot."
  },
  lookfors: ["Communicates clearly", "Listens to ideas", "Moves safely"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return p("a", 500 + 120 * Math.cos(a), 300 + 120 * Math.sin(a)); }),
    line(620, 300, 415, 215), line(500, 420, 415, 385), line(585, 215, 380, 300), line(500, 180, 585, 385)
  ]}
},
{
  id: "snowball-throw-over", name: "Snowball Throw Over", kind: "classic", also: ["Clean Your Backyard", "Clear the yard", "Snowball fight PE"],
  tagline: "Throw yarn snowballs to the other side and keep your side clear when the whistle blows.",
  grades: ["k2", "35"], skills: ["throwcatch", "fitness"], equipment: ["balls", "cones"], group: ["whole"], space: ["gym"], seasons: ["winter"],
  minutes: 8, intensity: 3, players: "Two halves of the class",
  standards: [1, 2],
  ican: ["I can throw overhand with a step.", "I can bend and reach to pick up objects quickly."],
  question: "Which throw sends a snowball farthest?",
  setup: ["Split the gym with a center line of cones. Scatter many yarn balls or foam balls on both sides."],
  play: [
    "On the signal, players throw snowballs over the line to the other side.",
    "Only one snowball in hand at a time. Throw overhand or underhand toward the open floor, never at people.",
    "When the whistle blows, everyone freezes. Count snowballs on each side.",
    "Switch to a new throw style each round."
  ],
  cues: ["Side to target, step, and throw.", "Look for the open floor.", "Bend your knees to pick up."],
  safety: ["Soft balls only, and throw at the floor or open spaces.", "No crossing the center line."],
  variations: {
    easier: "Underhand throws only.",
    harder: "Add a target zone (hoops) that counts 3 points for snowballs that land in it.",
    small: "Paper snowballs over a row of chairs.",
    inclusive: "Allow rolling snowballs over the line, and a ramp option."
  },
  lookfors: ["Overhand mechanics", "Bends to pick up", "Follows safety rules"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...cones([[500, 80], [500, 190], [500, 300], [500, 410], [500, 520]]),
    ...[[200, 150], [300, 260], [360, 420], [240, 500], [700, 200], [780, 340], [640, 460]].map(([x, y]) => ball(x, y)),
    ...many("a", [[260, 200], [380, 340]]), ...many("b", [[680, 280], [760, 440]]), pass([270, 190], [520, 120], [700, 180])
  ]}
}
);
