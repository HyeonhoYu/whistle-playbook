/* Game library. Every game is an original design for Whistle Playbook.

   One game = one object. Fields:
   id, name, tagline          identity and the one-line pitch shown on cards
   grades, skills, equipment, group, space, seasons   filter keys from js/taxonomy.js
   minutes, intensity (1 low, 2 medium, 3 high), players  quick facts
   standards                  2024 SHAPE America standard numbers (1 to 4)
   ican, question             student-facing I can statements and an essential question
   setup, play, cues, safety  teacher steps
   variations                 {easier, harder, small, inclusive}
   lookfors                   what to watch for; later used by the assessment checklist
   whistle                    {sport, note} link to the matching Whistle rules page, or null
   guide                      character image: "cats/<sport>" or "ref/<pose>"
   diagram                    {court:"gym"|"field"|"open", els:[...]} on a 1000 x 600 board.
                              Lesson mode will add optional "frames" to animate the same elements. */

const p = (k, x, y, n) => ({t: "p", k, x, y, n});
const many = (k, pts) => pts.map(([x, y]) => p(k, x, y));
const cone = (x, y) => ({t: "cone", x, y});
const cones = pts => pts.map(([x, y]) => cone(x, y));
const hoop = (x, y, c) => ({t: "hoop", x, y, c});
const spot = (x, y, c) => ({t: "spot", x, y, c});
const bag = (x, y, c) => ({t: "bag", x, y, c});
const ball = (x, y) => ({t: "ball", x, y});
const zone = (x, y, w, h, c, label) => ({t: "zone", x, y, w, h, c, label});
const line = (x1, y1, x2, y2, dash) => ({t: "line", x1, y1, x2, y2, dash});
const arrow = (...d) => ({t: "arrow", d});
const pass = (...d) => ({t: "pass", d});
const text = (x, y, s) => ({t: "text", x, y, s});

const GAMES = [

/* ---------- Tag and fleeing ---------- */
{
  id: "lighthouse-keepers", name: "Lighthouse Keepers",
  tagline: "Ships cross the bay on the weather call while keepers guard from their lighthouses.",
  grades: ["k2", "35"], skills: ["locomotor", "tag"], equipment: ["cones", "hoops"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 3, players: "Whole class, 3 to 4 keepers",
  standards: [1, 4],
  ican: ["I can change my locomotor skill when the weather call changes.", "I can dodge a tagger by changing direction."],
  question: "How does changing speed and direction help you stay safe in a busy space?",
  setup: ["Mark two harbors with cones at opposite ends of the gym.", "Put 3 or 4 hoops (lighthouses) in a line across the middle, with a keeper standing in each.", "All other students are ships and start in one harbor."],
  play: [
    "Call a weather word. Calm sea means walk, breezy means skip, windy means gallop, storm means run.",
    "Ships cross to the other harbor using that movement.",
    "Keepers must keep one foot inside their lighthouse while they reach out to tag.",
    "A tagged ship picks up a spare hoop, places it anywhere in the bay, and becomes a new keeper.",
    "Play until only a few ships are left, then pick new keepers and start over."
  ],
  cues: ["Eyes up, find the open water.", "Stop, plant, and cut away from the tagger.", "Soft two-finger tags only."],
  safety: ["Spread lighthouses at least two giant steps apart.", "Ships may not push past or crawl under a keeper."],
  variations: {
    easier: "Keepers must keep both feet in the hoop, and use only walk and skip calls.",
    harder: "Add a fog call: ships cross walking backward with a partner guiding them.",
    small: "Shrink the bay to a 10 by 10 step square and use only walk, tiptoe, and slide calls.",
    inclusive: "A student using a wheelchair or walker can be a lighthouse with a noodle extender for reach, or a ship with a buddy who uses the same pathway."
  },
  lookfors: ["Matches movement to the call", "Changes direction to avoid a tag", "Uses safe, soft tags"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    zone(20, 20, 140, 560, "blue", "Harbor"), zone(840, 20, 140, 560, "blue", "Harbor"),
    hoop(500, 140, "yellow"), hoop(500, 300, "yellow"), hoop(500, 460, "yellow"),
    p("tag", 500, 140), p("tag", 500, 300), p("tag", 500, 460),
    ...many("a", [[90, 100], [90, 200], [90, 300], [90, 400], [90, 500], [130, 150], [130, 350], [130, 450]]),
    arrow([160, 200], [420, 230], [820, 200]), arrow([160, 420], [600, 390], [820, 430]),
    hoop(660, 230, "white"), text(660, 275, "New lighthouse")
  ]}
},
{
  id: "battery-recharge", name: "Battery Recharge",
  tagline: "Tagged players run low on power and recharge with a quick fitness burst.",
  grades: ["35", "68"], skills: ["tag", "fitness"], equipment: ["noodles", "hoops", "pinnies"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 3, players: "Whole class, 1 tagger per 6 players",
  standards: [1, 2, 4],
  ican: ["I can use fakes and quick cuts to escape a tagger.", "I can name which exercise raised my heart rate the most."],
  question: "How does your body feel different after a fast burst of exercise?",
  setup: ["Put 4 hoops in the corners as charging stations. In each hoop place a card with one exercise (10 jumping jacks, 5 squats, 10 mountain climbers, 20 second plank).", "Give taggers a short foam noodle and a pinnie."],
  play: [
    "On the whistle, taggers chase. Runners move anywhere inside the boundary.",
    "A tagged runner jogs to the nearest charging station and completes the exercise on the card.",
    "When finished, the runner is fully charged and rejoins the game.",
    "Every 90 seconds, taggers hand their noodle to a runner who has not tagged yet."
  ],
  cues: ["Fake one way, go the other.", "Count your reps out loud so you know you are done.", "Taggers, tag below the shoulders."],
  safety: ["Noodle tags land between the shoulders and knees.", "Charging stations are safe zones: no tagging within one step of a hoop."],
  variations: {
    easier: "Walking only for taggers, and stations ask for 5 reps instead of 10.",
    harder: "Runners must dribble a ball while they flee. A lost ball counts as a tag.",
    small: "Use a quarter of the gym, slide steps only, and one station in the center.",
    inclusive: "Offer seated versions of each exercise card (arm circles, seated punches). Taggers in wheelchairs use a longer noodle."
  },
  lookfors: ["Uses fakes and changes speed", "Completes exercises with good form", "Names heart rate change"],
  whistle: {sport: "sprinting", note: "Short, explosive bursts are the same energy system sprinters train."}, guide: "cats/sprinting",
  diagram: {court: "gym", els: [
    hoop(90, 90, "green"), hoop(910, 90, "green"), hoop(90, 510, "green"), hoop(910, 510, "green"),
    text(90, 145, "Charge"), text(910, 145, "Charge"),
    p("tag", 420, 260), p("tag", 600, 380),
    ...many("a", [[300, 160], [520, 150], [700, 220], [260, 420], [480, 470], [760, 430], [380, 330], [660, 300]]),
    arrow([420, 260], [470, 290], [480, 330]), arrow([380, 330], [250, 420], [120, 490])
  ]}
},
{
  id: "shadow-patrol", name: "Shadow Patrol",
  tagline: "Follow your partner like a shadow, then race to tag before the five-count ends.",
  grades: ["k2", "35", "68", "912"], skills: ["tag", "locomotor", "balance"], equipment: ["none"], group: ["partners"], space: ["gym", "outdoor", "small"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Pairs",
  standards: [1, 3],
  ican: ["I can stay close to a moving partner by watching their hips.", "I can stop under control on a signal."],
  question: "What clues tell you which way someone is about to move?",
  setup: ["Pairs spread out in personal space. One partner is the leader, the other is the shadow, standing one step behind."],
  play: [
    "The leader moves slowly around the space. The shadow copies every move and stays one step behind.",
    "On the whistle, the leader tries to break away. The shadow counts to five and tries to tag the leader before reaching five.",
    "On the second whistle, everyone freezes. Switch roles.",
    "Older students: the leader may use a fake before the whistle to build space."
  ],
  cues: ["Watch the belly button, not the feet.", "Stay low and light on your toes.", "Freeze means frozen in one step."],
  safety: ["Leaders move at walking pace until the whistle.", "Scan for other pairs before you break away."],
  variations: {
    easier: "Walking only. The shadow taps a shoulder instead of chasing.",
    harder: "Leaders dribble a ball. Shadows try to tip the ball away instead of tagging.",
    small: "Stay on a line of tape or floor lines only.",
    inclusive: "Use a short scarf held between partners so the shadow can feel direction changes. Works well for students with low vision."
  },
  lookfors: ["Keeps close spacing", "Reacts quickly to the signal", "Stops under control"],
  whistle: {sport: "rugby", note: "Rugby players read hips the same way to make a tackle or a side-step."}, guide: "cats/rugby",
  diagram: {court: "open", els: [
    p("a", 300, 220, "L"), p("tag", 240, 250, "S"), arrow([300, 220], [420, 180], [520, 240]),
    p("a", 650, 380, "L"), p("tag", 590, 400, "S"), arrow([650, 380], [760, 320]),
    p("a", 380, 450, "L"), p("tag", 330, 490, "S"), arrow([380, 450], [470, 470], [540, 420]),
    text(500, 80, "Shadows stay one step behind until the whistle")
  ]}
},
{
  id: "pumpkin-patch-rescue", name: "Pumpkin Patch Rescue",
  tagline: "Farmers carry pumpkins home one at a time while scarecrows guard the patch.",
  grades: ["k2", "35"], skills: ["tag", "locomotor", "coop"], equipment: ["beanbags", "hoops", "pinnies"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["halloween", "fall"],
  minutes: 12, intensity: 3, players: "Whole class in 4 farm teams, 3 scarecrows",
  standards: [1, 3],
  ican: ["I can dodge in a crowded space while carrying an object.", "I can cheer for my team in a kind way."],
  question: "How can a team share a job so everyone gets a turn?",
  setup: ["Spread orange beanbags (pumpkins) inside a large center circle, the patch.", "Each farm team has a hoop barn in one corner.", "Three scarecrows wear pinnies and stay inside the patch."],
  play: [
    "Farmers enter the patch, grab one pumpkin, and carry it home to their barn.",
    "Scarecrows may tag only inside the patch. A tagged farmer drops the pumpkin, strikes a scarecrow pose for 5 seconds, then goes home empty-handed.",
    "Farmers can only take one pumpkin per trip and must walk inside their own barn to drop it.",
    "After 3 minutes, count pumpkins together, return them, and pick new scarecrows."
  ],
  cues: ["Grab low, bend your knees.", "Look for the gap, then go.", "Carry close to your body."],
  safety: ["No sliding or diving for pumpkins.", "One farmer in the barn at a time."],
  variations: {
    easier: "Scarecrows stand on poly spots and may pivot but not step.",
    harder: "Pumpkins must be carried on a body part other than hands (shoulder, elbow crook).",
    small: "Make the patch a hoop in the middle of a circle of students. Players step in one at a time on their name.",
    inclusive: "Add a rescue lane where farmers can roll or push pumpkins with a noodle from the edge of the patch."
  },
  lookfors: ["Dodges while carrying", "Takes turns in the barn", "Encourages teammates"],
  whistle: {sport: "american-football", note: "Ball carriers protect the ball and look for running lanes the same way."}, guide: "cats/american-football",
  diagram: {court: "gym", els: [
    {t: "circle", x: 500, y: 300, r: 170, c: "orange", label: "Patch"},
    bag(450, 260, "orange"), bag(540, 240, "orange"), bag(500, 330, "orange"), bag(430, 360, "orange"), bag(570, 350, "orange"), bag(520, 280, "orange"),
    p("tag", 470, 210), p("tag", 600, 300), p("tag", 450, 400),
    hoop(90, 90, "blue"), hoop(910, 90, "red"), hoop(90, 510, "green"), hoop(910, 510, "purple"),
    p("a", 160, 140), p("a", 840, 140), p("a", 160, 460), p("a", 840, 460),
    arrow([160, 140], [380, 240]), arrow([400, 360], [180, 470]), text(500, 520, "Scarecrows stay inside the patch")
  ]}
},

/* ---------- Locomotor, body awareness ---------- */
{
  id: "number-islands", name: "Number Islands",
  tagline: "Travel the sea to music, then build an island crew of exactly the right size.",
  grades: ["k2"], skills: ["locomotor", "coop"], equipment: ["hoops", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class",
  standards: [1, 3],
  ican: ["I can travel in general space without bumping others.", "I can include a classmate who needs a group."],
  question: "What can you say to invite someone into your group?",
  setup: ["Scatter about one hoop for every three students."],
  play: [
    "Play music and call a locomotor skill. Students travel around the islands without touching them.",
    "Stop the music and call a number and a body part, such as 'Three people, two feet each.'",
    "Students form groups of that size inside one island, touching the floor with only the called body parts.",
    "No one is out. Groups that end up short or long solve it together by inviting or moving.",
    "Remove one island each round so the crews get creative."
  ],
  cues: ["Heads up, find the empty spaces.", "Count out loud with your crew.", "Invite before you hide."],
  safety: ["Walk to an island, never dive.", "Only a few people per hoop: when it gets crowded, share two hoops side by side."],
  variations: {
    easier: "Call only the number, not the body part.",
    harder: "Use simple math: 'Two plus two people' or 'Half of eight.'",
    small: "Use carpet squares or paper plates at desks as islands and travel with tiptoe steps.",
    inclusive: "Show the number on a big card as well as saying it. Allow students to form groups by pointing and waving instead of moving fast."
  },
  lookfors: ["Moves without collisions", "Forms correct group size", "Invites others"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "gym", els: [
    hoop(220, 150), hoop(450, 120), hoop(720, 160), hoop(300, 330), hoop(580, 300), hoop(820, 360), hoop(200, 480), hoop(480, 470), hoop(740, 500),
    ...many("a", [[340, 210], [600, 200], [160, 290], [420, 400], [680, 420], [880, 250], [360, 520], [600, 540], [520, 220]]),
    arrow([340, 210], [380, 260], [440, 230]), arrow([680, 420], [620, 380], [590, 330]),
    text(500, 40, "Music on: travel. Music off: build a crew")
  ]}
},
{
  id: "pathway-painters", name: "Pathway Painters",
  tagline: "Paint invisible straight, curvy, and zigzag lines on the floor with your feet.",
  grades: ["k2"], skills: ["locomotor", "balance"], equipment: ["cards", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class",
  standards: [1, 2],
  ican: ["I can travel in a straight, curved, or zigzag pathway.", "I can change levels while I move."],
  question: "Where do you see straight, curved, and zigzag pathways in sports?",
  setup: ["Print three large pathway cards (straight, curvy, zigzag) and three level cards (high, middle, low).", "Students start in personal space holding an imaginary paintbrush."],
  play: [
    "Hold up a pathway card and call a skill: 'Zigzag, gallop.' Students paint that pathway as they travel.",
    "Add a level card: 'Curvy, low, slide.'",
    "On the stop signal, students freeze and look back to trace the pathway they painted with their finger.",
    "Partner round: one partner paints, the other guesses the pathway."
  ],
  cues: ["Sharp corners for zigzag.", "Smooth like a river for curvy.", "Low level, bend your knees, not your back."],
  safety: ["Low level means crouch, not crawl, unless the floor is clean and clear.", "Everyone travels the same direction for straight pathways."],
  variations: {
    easier: "Teacher leads one pathway at a time with the class following like a train.",
    harder: "Students draw a pathway map on a whiteboard and their partner travels it.",
    small: "Paint pathways in the air with an arm, then with a foot in place, then in a small square.",
    inclusive: "Lay down tape pathways on the floor for students who benefit from a visual guide."
  },
  lookfors: ["Shows the called pathway clearly", "Changes level on cue", "Uses the named skill"],
  whistle: {sport: "figure-skating", note: "Skaters trace curves and edges on the ice, and judges score the pathways."}, guide: "cats/figure-skating",
  diagram: {court: "open", els: [
    arrow([100, 150], [400, 150]), text(250, 120, "Straight"),
    arrow([100, 320], [200, 260], [300, 380], [400, 300]), text(250, 230, "Curvy"),
    arrow([100, 500], [170, 430], [240, 500], [310, 430], [380, 500]), text(240, 400, "Zigzag"),
    p("a", 560, 200), p("a", 700, 320), p("a", 600, 460), p("a", 840, 220), p("a", 820, 460),
    arrow([560, 200], [620, 150], [680, 230]), arrow([600, 460], [660, 400], [720, 460], [780, 400])
  ]}
},
{
  id: "echo-partners", name: "Echo Partners",
  tagline: "One partner moves, the other echoes it back like a mirror.",
  grades: ["k2", "35"], skills: ["balance", "coop"], equipment: ["none"], group: ["partners"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 6, intensity: 1, players: "Pairs",
  standards: [1, 3],
  ican: ["I can hold a balance for 5 seconds.", "I can move slowly so my partner can follow."],
  question: "How does being a good leader make it easier for others to follow?",
  setup: ["Partners face each other, an arm's length apart."],
  play: [
    "The leader makes a slow movement or balance. The echo copies it as a mirror image.",
    "Call out a challenge: 'Balance on three body parts,' 'Make a wide shape,' 'Low level twist.'",
    "After 30 seconds, switch leaders.",
    "Finish with a group echo: the teacher leads and the whole class mirrors."
  ],
  cues: ["Slow motion, like moving through honey.", "Eyes on your partner's eyes.", "Tight belly for strong balances."],
  safety: ["Balances stay on the floor, no partner lifting."],
  variations: {
    easier: "Echo only arm movements while standing.",
    harder: "Echo a three-move sequence after the leader finishes.",
    small: "Do it seated at desks with upper body movements.",
    inclusive: "Seated pairs work as well as standing. Leaders can describe the move in words for a partner with low vision."
  },
  lookfors: ["Holds balance with control", "Matches partner's move", "Leads at a followable pace"],
  whistle: {sport: "gymnastics", note: "Gymnastics judges reward the same control and held positions."}, guide: "cats/gymnastics",
  diagram: {court: "open", els: [
    p("a", 380, 200, "L"), p("b", 620, 200, "E"), line(500, 140, 500, 260, true),
    p("a", 380, 420, "L"), p("b", 620, 420, "E"), line(500, 360, 500, 480, true),
    text(500, 80, "Mirror line between partners")
  ]}
},
{
  id: "canyon-crossing", name: "Canyon Crossing",
  tagline: "Get the whole team across using only a few stepping stones, and keep every stone touched.",
  grades: ["35", "68", "912"], skills: ["coop", "balance", "strategy"], equipment: ["spots", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Groups of 5 to 7",
  standards: [3, 4],
  ican: ["I can share an idea and listen to others' ideas.", "I can keep my balance on a small base."],
  question: "What does a team need to do before it starts moving?",
  setup: ["Mark a canyon about 12 big steps wide with two cone lines for each group.", "Give each group one poly spot per person minus one."],
  play: [
    "The whole group must cross the canyon touching only the spots.",
    "A spot that no one is touching is lost to the canyon: the teacher takes it.",
    "If anyone touches the floor, the group returns to start and plans again.",
    "Give a 1 minute planning time before each attempt."
  ],
  cues: ["Plan first, then move.", "Ask: who has not shared an idea yet?", "Hold a hand for balance, not a shirt."],
  safety: ["No carrying or lifting teammates.", "Spots must lie flat on a dry floor."],
  variations: {
    easier: "Give one spot per person and allow one floor touch per crossing.",
    harder: "Silent challenge: no talking after the planning minute. Or blindfold one teammate who is guided by voice.",
    small: "Shorten the canyon to 6 steps and use carpet squares.",
    inclusive: "Let a student who cannot balance on spots be the canyon guide who calls moves and keeps track of the stones."
  },
  lookfors: ["Contributes an idea", "Listens and builds on others", "Keeps balance on a spot"],
  whistle: null, guide: "ref/review",
  diagram: {court: "gym", els: [
    zone(320, 20, 360, 560, "orange", "Canyon"),
    spot(380, 300, "blue"), spot(460, 260, "blue"), spot(540, 320, "blue"), spot(620, 280, "blue"),
    ...many("a", [[200, 240], [200, 300], [250, 360], [250, 260]]), p("a", 380, 300), p("a", 460, 260),
    arrow([460, 260], [540, 320], [620, 280], [760, 280]), text(820, 230, "Safe side")
  ]}
},

/* ---------- Throw and catch ---------- */
{
  id: "color-splash-targets", name: "Color Splash Targets",
  tagline: "Underhand toss to splash the colors, with farther colors worth more.",
  grades: ["k2", "35"], skills: ["throwcatch"], equipment: ["beanbags", "hoops", "spots"], group: ["partners", "small"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Pairs or groups of 3",
  standards: [1, 2],
  ican: ["I can step with my opposite foot when I toss underhand.", "I can choose a target that is a good challenge for me."],
  question: "How does your follow-through change where the beanbag lands?",
  setup: ["For each group, line up hoops at 2, 4, and 6 big steps from a poly spot throwing line.", "Each hoop has a color and point value: yellow 1, blue 2, red 3."],
  play: [
    "One partner tosses three beanbags underhand, choosing any target.",
    "The other partner counts points and returns the beanbags with an underhand toss.",
    "Switch after every three tosses. Keep a running total for 4 minutes.",
    "Final round: everyone tries to beat their own best, not each other."
  ],
  cues: ["Tick, tock, toss: swing back, swing forward, let go.", "Step with the opposite foot.", "Point your hand at the target after you let go."],
  safety: ["Wait until all beanbags are thrown before collecting.", "Throw only in the direction of your lane."],
  variations: {
    easier: "Use bigger targets (two hoops side by side) and a 1 step closer line.",
    harder: "Call a target color before the toss. Points count only if you hit the called target.",
    small: "Use paper plates on the floor between desks and toss rolled-up socks.",
    inclusive: "Seated tossing from a chair or wheelchair counts the same. Use a ramp or chute to roll beanbags if gripping is hard."
  },
  lookfors: ["Steps with opposite foot", "Arm swings back to front", "Follows through to target"],
  whistle: {sport: "archery", note: "Archers also aim at colored rings where the center is worth more."}, guide: "cats/archery",
  diagram: {court: "open", els: [
    spot(150, 300, "white"), p("a", 110, 300), p("help", 110, 380),
    hoop(330, 300, "yellow"), hoop(530, 300, "blue"), hoop(730, 300, "red"),
    text(330, 360, "1"), text(530, 360, "2"), text(730, 360, "3"),
    pass([130, 290], [430, 180], [720, 290]), bag(730, 300, "green")
  ]}
},
{
  id: "orbit-catch", name: "Orbit Catch",
  tagline: "Every clean catch moves you out to the next orbit.",
  grades: ["35", "68"], skills: ["throwcatch"], equipment: ["balls", "spots"], group: ["partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Pairs",
  standards: [1, 4],
  ican: ["I can make a target with my hands before the ball arrives.", "I can throw overhand with a step and a turn."],
  question: "When should you move back, and when should you stay at a distance you can win?",
  setup: ["Make a ladder of poly spots for each pair: five orbits, about two steps apart.", "Partners start on orbit 1 facing each other."],
  play: [
    "Partners throw back and forth. After 3 clean catches in a row, both step back one orbit.",
    "A drop means both stay at the same orbit and start the count again.",
    "After 5 minutes, partners record the highest orbit they reached.",
    "Switch to a different object (foam ball, small ball, beanbag) and try again."
  ],
  cues: ["Pinkies together for low catches, thumbs together for high.", "Side to target, step, and throw.", "Give with the ball, soft hands."],
  safety: ["Throw only to your own partner in your own lane.", "Wait for eye contact before every throw."],
  variations: {
    easier: "Use scarves or a large foam ball and only 2 clean catches to move.",
    harder: "Catch with the non-dominant hand only, or add a clap before each catch.",
    small: "Seated catching across a table with a soft ball or balled-up socks.",
    inclusive: "Use a bell ball or a bright colored ball for students with low vision, and a bounce pass option."
  },
  lookfors: ["Hands ready before release", "Side to target on overhand throw", "Absorbs the catch"],
  whistle: {sport: "softball", note: "See how fielders throw and catch in a real game."}, guide: "cats/softball",
  diagram: {court: "open", els: [
    ...[0, 1, 2, 3, 4].map(i => spot(420 - i * 70, 300, "blue")), ...[0, 1, 2, 3, 4].map(i => spot(580 + i * 70, 300, "blue")),
    p("a", 280, 300), p("b", 720, 300), pass([300, 290], [500, 220], [700, 290]),
    text(500, 380, "3 clean catches: both step back one orbit")
  ]}
},
{
  id: "five-pass-harbor", name: "Five Pass Harbor",
  tagline: "Complete five passes in a row to bring the ship into harbor and score.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "strategy", "coop"], equipment: ["balls", "pinnies", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 3, players: "Teams of 4 to 6",
  standards: [1, 2, 3],
  ican: ["I can move to open space to get free for a pass.", "I can pass to a teammate who has not touched the ball yet."],
  question: "What makes a player open, and how do you get open on purpose?",
  setup: ["Make a rectangle about the size of a basketball court with cones.", "Two teams in pinnies, one foam ball."],
  play: [
    "The team with the ball tries to complete 5 passes in a row. The fifth pass earns a point.",
    "Players may not run with the ball: three seconds and two steps at most.",
    "Defenders may block or intercept passes but never touch the passer.",
    "After a point, a dropped ball, or an interception, the other team takes over at that spot.",
    "Every player must receive at least one pass in a scoring chain."
  ],
  cues: ["Pass and move.", "Make a triangle with two teammates.", "Call a name before you pass."],
  safety: ["Arm's length space from the passer.", "No stripping the ball from hands."],
  variations: {
    easier: "Three passes score, and defenders must keep hands behind their back.",
    harder: "Add a scoring hoop on each end line: after 5 passes, the team can score a bonus point by landing the ball in the hoop.",
    small: "Play 3 on 2 in a grid of 10 by 10 steps.",
    inclusive: "Give one player a safe zone where they cannot be defended. Passes to and from that player count double."
  },
  lookfors: ["Moves to open space", "Passes accurately to a moving target", "Communicates by name"],
  whistle: {sport: "handball", note: "Handball uses the same steps and seconds limits on the ball carrier."}, guide: "cats/handball",
  diagram: {court: "gym", els: [
    ...many("a", [[260, 200], [420, 380], [560, 160], [700, 330]]), ...many("tag", [[340, 280], [500, 250], [640, 240], [560, 420]]),
    ball(260, 200), pass([270, 205], [410, 370]), pass([425, 370], [555, 170]), arrow([700, 330], [780, 240])
  ]}
},
{
  id: "falling-leaves", name: "Falling Leaves",
  tagline: "Toss your scarf leaf up and catch it with a new body part on every gust.",
  grades: ["k2"], skills: ["throwcatch", "balance"], equipment: ["scarves", "music"], group: ["whole"], space: ["gym", "small", "outdoor"], seasons: ["fall"],
  minutes: 8, intensity: 1, players: "Whole class",
  standards: [1, 2],
  ican: ["I can toss a scarf above my head and watch it fall.", "I can catch with different body parts."],
  question: "Why does a scarf fall more slowly than a ball?",
  setup: ["Give every student one fall-colored scarf. Students find personal space."],
  play: [
    "Call 'Gentle breeze': toss the scarf and catch it with two hands.",
    "Call 'Gusty wind': toss and catch with one hand, then the other.",
    "Call 'Leaf landing': let the scarf land on a body part (elbow, knee, head, back of the hand).",
    "Call 'Leaf pile': everyone walks to the center, places scarves in a pile, and jumps in place around it."
  ],
  cues: ["Toss up, not forward.", "Eyes track the leaf all the way down.", "Claw hand to catch."],
  safety: ["Stay in your own space bubble.", "No running to chase a scarf that drifts."],
  variations: {
    easier: "Hold the scarf at the corner and drop it, then catch.",
    harder: "Juggle two scarves, or toss, clap, turn around, and catch.",
    small: "Seated version at desks with tosses no higher than the head.",
    inclusive: "Use a lighter tissue scarf for slower falls or a beanbag for students who prefer a heavier object."
  },
  lookfors: ["Tosses straight up", "Tracks with eyes", "Catches with control"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    ...many("a", [[200, 200], [400, 160], [620, 200], [820, 170], [260, 420], [500, 440], [740, 410]]),
    {t: "scarf", x: 200, y: 110, c: "orange"}, {t: "scarf", x: 400, y: 80, c: "red"}, {t: "scarf", x: 620, y: 110, c: "yellow"},
    arrow([500, 410], [500, 330]), text(500, 300, "Toss up, track, catch")
  ]}
},

/* ---------- Dribbling ---------- */
{
  id: "dribble-driving-school", name: "Dribble Driving School",
  tagline: "Your ball is the engine. Follow the road signs to earn your driver's license.",
  grades: ["k2"], skills: ["dribble", "locomotor"], equipment: ["basketballs", "cards"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Whole class, one ball each",
  standards: [1, 4],
  ican: ["I can dribble with my finger pads, not my palm.", "I can keep my eyes up while I dribble."],
  question: "Why do good dribblers keep their eyes up?",
  setup: ["Make road sign cards: green circle, yellow circle, red octagon, a left and right arrow, and a reverse sign.", "Each student has a ball in personal space."],
  play: [
    "Green: dribble while walking around the gym.",
    "Yellow: dribble in place, low and slow.",
    "Red: park the car, hold the ball on your hip.",
    "Arrows: switch to that hand. Reverse: dribble walking backward for 3 steps (grades 1 and 2).",
    "Students earn a license sticker when they can follow 5 signs in a row without losing the engine."
  ],
  cues: ["Finger pads, push like a spring.", "Ball no higher than your belly button.", "Eyes on the road, not the engine."],
  safety: ["Drive in the same direction around the gym.", "Lost engines: walk to get it, hold it up, then rejoin."],
  variations: {
    easier: "Use a larger, softer ball and allow a catch between each bounce.",
    harder: "Add a 'roundabout' sign: dribble in a circle around a cone without stopping.",
    small: "Dribble in place with only yellow, red, and arrow signs.",
    inclusive: "Students can dribble from a seated position or use a ball with a bell. A student can be the traffic officer who flips the signs."
  },
  lookfors: ["Uses finger pads", "Ball at waist height or lower", "Eyes up most of the time"],
  whistle: {sport: "basketball", note: "Learn what traveling and double dribble mean in a real game."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "circle", x: 500, y: 300, r: 200, c: "white", dash: true},
    ...many("a", [[300, 300], [380, 160], [560, 110], [700, 230], [690, 400], [500, 500], [330, 430]]),
    ball(300, 300), ball(380, 160), ball(560, 110), ball(700, 230),
    arrow([560, 110], [640, 140], [700, 200]), text(500, 300, "Road sign")
  ]}
},
{
  id: "dragon-hoard-dribble", name: "Dragon Hoard Dribble",
  tagline: "Sneak gold from the hoard while you dribble. Dragons tip balls, never hands.",
  grades: ["35", "68"], skills: ["dribble", "strategy"], equipment: ["basketballs", "beanbags", "hoops", "pinnies"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 12, intensity: 3, players: "Whole class, 3 dragons",
  standards: [1, 2],
  ican: ["I can protect the ball with my body and off arm.", "I can change speed and hands to get past a defender."],
  question: "When should you dribble fast, and when should you protect the ball?",
  setup: ["Put a pile of beanbags (gold) in a center hoop, and give each team a hoop vault near the walls.", "Three dragons wear pinnies and dribble too."],
  play: [
    "Players dribble to the hoard, pick up one piece of gold with their free hand, and dribble back to their vault.",
    "Dragons dribble their own ball and try to tip away an opponent's ball.",
    "A player who loses the ball returns the gold to the hoard and restarts from their vault.",
    "Dragons may not stand still or block the hoard with their body.",
    "Swap dragons every 2 minutes and count gold."
  ],
  cues: ["Body between the dragon and the ball.", "Arm bar up, not out.", "Speed dribble in open space, control dribble in traffic."],
  safety: ["Tip the ball only; no reaching across bodies.", "Stay on your feet."],
  variations: {
    easier: "Dragons walk and carry their ball instead of dribbling.",
    harder: "Gold must be picked up and carried with the non-dribbling hand only, and players must switch hands on the way back.",
    small: "Half court, two vaults, one dragon.",
    inclusive: "Students with mobility devices dribble a larger ball beside their chair or push it with a stick, and dragons may only tip that ball with a noodle."
  },
  lookfors: ["Protects with body and off arm", "Changes speed", "Eyes up in traffic"],
  whistle: {sport: "basketball", note: "Defenders can poke at the ball but cannot reach in on the arm. See how fouls work."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    hoop(500, 300, "yellow"), bag(490, 295, "yellow"), bag(510, 310, "yellow"),
    hoop(80, 120, "blue"), hoop(80, 480, "green"), hoop(920, 120, "red"), hoop(920, 480, "purple"),
    p("tag", 420, 220), p("tag", 600, 380), p("tag", 560, 180),
    ...many("a", [[200, 160], [200, 440], [800, 160], [800, 440], [380, 360]]),
    ball(200, 160), ball(380, 360),
    arrow([200, 160], [330, 230], [470, 290]), arrow([380, 360], [240, 430], [110, 470])
  ]}
},
{
  id: "wave-break", name: "Wave Break",
  tagline: "Continuous 3 on 2 waves that flip into 2 on 1 the other way.",
  grades: ["68", "912"], skills: ["dribble", "strategy", "throwcatch"], equipment: ["basketballs", "pinnies"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 15, intensity: 3, players: "Groups of 5 per basket, extras wait in lines",
  standards: [1, 2, 3],
  ican: ["I can fill an open lane in a fast break.", "I can make the defense commit before I pass."],
  question: "How do attackers create an extra open player?",
  setup: ["Three attackers start at half court. Two defenders wait in tandem in front of the basket.", "Extra players line up on the sidelines at half court."],
  play: [
    "Three attackers push the ball toward the basket against two defenders.",
    "When the defense gets the ball (rebound, steal, or score), the two defenders attack the other way against one attacker who stays back.",
    "The other two attackers leave the court and two new players enter from the sideline lines.",
    "The new players become the defenders at the far end for the next wave.",
    "Count baskets scored by each wave. Teams try to beat the class record."
  ],
  cues: ["Wide lanes, sprint wide.", "Draw the defender, then pass.", "Defense: stop the ball first, then the pass."],
  safety: ["Players entering check that the lane is clear.", "No undercutting a player in the air."],
  variations: {
    easier: "No dribbling for attackers, only passing, and defenders stay in the paint.",
    harder: "Add a 5 second shot clock, or require a bounce pass before any shot.",
    small: "Half court only: 2 on 1 to the same basket, reset after each possession.",
    inclusive: "Lower baskets or use a hoop on the floor. A player who uses a wheelchair can be the passing hub at the top who cannot be defended."
  },
  lookfors: ["Fills a wide lane", "Draws a defender before passing", "Transitions quickly"],
  whistle: {sport: "basketball", note: "A fast break is where most basketball scoring runs happen. See how the court is laid out."}, guide: "cats/basketball",
  diagram: {court: "gym", els: [
    {t: "basket", x: 50, y: 300}, {t: "basket", x: 950, y: 300},
    p("a", 520, 160), p("a", 520, 300), p("a", 520, 440), ball(520, 300),
    p("tag", 200, 260), p("tag", 130, 340),
    arrow([520, 160], [300, 160], [180, 200]), arrow([520, 440], [300, 440], [180, 400]), arrow([520, 300], [320, 300]),
    pass([320, 300], [190, 210]), text(760, 300, "Next: 2 on 1 this way")
  ]}
},

/* ---------- Kicking ---------- */
{
  id: "tower-topple", name: "Tower Topple",
  tagline: "Pass along the ground to topple the other team's cone towers while guarding your own.",
  grades: ["35", "68"], skills: ["kick", "strategy"], equipment: ["soccerballs", "cones"], group: ["small", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Two teams of 5 to 10",
  standards: [1, 2, 3],
  ican: ["I can pass with the inside of my foot so the ball stays on the ground.", "I can position myself between the ball and my tower."],
  question: "How do you decide between attacking and defending?",
  setup: ["Each team stands on its half. Place 5 tall cones (towers) along each back line.", "Use 3 or 4 soft soccer balls."],
  play: [
    "Players pass or kick balls along the ground to knock over the other team's towers.",
    "Players may block with feet and legs but not hands.",
    "No one may cross the center line. Players cannot stand within one big step of their own tower.",
    "A toppled tower is set aside. The team that topples all five first wins the round."
  ],
  cues: ["Plant beside the ball, toe up, kick with the inside.", "Follow through to your target.", "Defenders: ready stance, feet wide."],
  safety: ["All kicks stay below the knees. A high kick sends the ball to the other team.", "Use soft or underinflated balls indoors."],
  variations: {
    easier: "Players roll the ball with hands, or use big gator balls.",
    harder: "Towers become a guarded zone: each team has one goalie who may use hands inside a hoop around one tower.",
    small: "Two players per team, 3 cones each, in a 10 by 6 step lane.",
    inclusive: "Students can push the ball with a hockey stick or a ramp. Add an extra tower for a team to balance skill levels."
  },
  lookfors: ["Inside-of-foot pass", "Ball stays on the ground", "Positions to defend"],
  whistle: {sport: "soccer", note: "See the field, the offside rule, and how fouls are called in real soccer."}, guide: "cats/soccer",
  diagram: {court: "gym", els: [
    ...cones([[50, 120], [50, 210], [50, 300], [50, 390], [50, 480]]), ...cones([[950, 120], [950, 210], [950, 300], [950, 390], [950, 480]]),
    ...many("a", [[200, 150], [240, 300], [200, 450], [380, 230], [380, 380]]), ...many("b", [[800, 150], [760, 300], [800, 450], [620, 230], [620, 380]]),
    ball(380, 230), pass([390, 235], [940, 210]), ball(620, 380)
  ]}
},
{
  id: "gate-rush", name: "Gate Rush",
  tagline: "Score by passing through any cone gate to a teammate on the other side. No goalies, many goals.",
  grades: ["68", "912"], skills: ["kick", "strategy", "coop"], equipment: ["soccerballs", "cones", "pinnies"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 3, players: "Teams of 4 to 6",
  standards: [1, 2, 3],
  ican: ["I can scan the field to find an open gate.", "I can switch the point of attack with a long pass."],
  question: "Why is it smart to attack the gate the defense is not guarding?",
  setup: ["Scatter 6 to 8 cone gates (two cones, two steps apart) across the field.", "Two teams in pinnies, one ball."],
  play: [
    "A team scores a point by passing the ball through any gate to a teammate who controls it on the other side.",
    "The same gate cannot be used twice in a row by the same team.",
    "Defenders may not stand in a gate. They must stay one step away.",
    "After a point, the scoring team keeps the ball and must attack a different gate.",
    "Play 4 minute halves. Teams get a 30 second huddle at half to change strategy."
  ],
  cues: ["Scan before the ball arrives.", "Receive across your body, take the touch away from pressure.", "Overload one side, then switch."],
  safety: ["No slide tackles.", "Shots stay below the waist."],
  variations: {
    easier: "Bigger gates and a 3 second free zone around the player receiving.",
    harder: "Gates are worth 1, 2, or 3 points based on their distance from the center, and only one-touch passes count.",
    small: "Three gates in a 15 by 15 step grid, 2 on 2.",
    inclusive: "Add a neutral player who always plays with the team in possession. That role suits a student who is building confidence or uses a mobility device."
  },
  lookfors: ["Scans before receiving", "Chooses an open gate", "Controls with the first touch"],
  whistle: {sport: "soccer", note: "Pros attack spaces the same way. See how a real soccer field is set up."}, guide: "cats/soccer",
  diagram: {court: "field", els: [
    ...cones([[230, 140], [230, 200], [480, 90], [540, 90], [760, 160], [760, 220], [300, 420], [360, 420], [620, 380], [620, 440], [840, 470], [880, 470]]),
    ...many("a", [[160, 250], [420, 260], [680, 300], [840, 220]]), ...many("tag", [[300, 280], [560, 240], [720, 360]]),
    ball(420, 260), pass([430, 255], [610, 410], [680, 300]), text(500, 560, "Pass through a gate to a teammate")
  ]}
},

/* ---------- Striking ---------- */
{
  id: "cloud-keepers", name: "Cloud Keepers",
  tagline: "Keep the cloud floating as a team, and every player must take a turn.",
  grades: ["k2", "35"], skills: ["strike", "coop"], equipment: ["balloons"], group: ["small"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Groups of 4 or 5",
  standards: [1, 3],
  ican: ["I can strike a balloon upward with a flat hand.", "I can make sure everyone in my group gets a turn."],
  question: "How does a team make sure everyone is included?",
  setup: ["Each group gets one balloon (cloud) and forms a circle in its own space."],
  play: [
    "The group keeps the cloud in the air by striking it upward.",
    "No one may hit it twice in a row. Count hits out loud as a group.",
    "If the cloud touches the floor, the group starts the count again.",
    "Call body part changes: hands only, then elbows, then knees, then heads."
  ],
  cues: ["Flat hand, like a pancake.", "Hit under the cloud to send it up.", "Call 'mine' before you strike."],
  safety: ["Use balloons only with no latex allergies in the class; otherwise use beach balls.", "Watch the space around your circle."],
  variations: {
    easier: "Allow two hits in a row by the same person.",
    harder: "Strike with a short-handled paddle or noodle, or add a second cloud.",
    small: "Seated version at grouped desks.",
    inclusive: "Use a beach ball for slower floating, or a balloon with a bell inside. Seated players are part of the circle."
  },
  lookfors: ["Strikes with a flat surface", "Sends the balloon upward", "Takes turns"],
  whistle: {sport: "volleyball", note: "Volleyball teams also share touches, and no player may hit twice in a row."}, guide: "cats/volleyball",
  diagram: {court: "open", els: [
    ...many("a", [[300, 200], [420, 160], [440, 290], [320, 320]]), {t: "balloon", x: 370, y: 230},
    ...many("b", [[640, 360], [760, 330], [780, 460], [650, 480]]), {t: "balloon", x: 710, y: 400},
    arrow([440, 290], [400, 250])
  ]}
},
{
  id: "paddle-ladder", name: "Paddle Ladder",
  tagline: "Rally over the line, then climb the ladder one rung at a time.",
  grades: ["35", "68", "912"], skills: ["strike"], equipment: ["paddles", "balls", "spots"], group: ["partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Pairs",
  standards: [1, 4],
  ican: ["I can keep a rally going with a flat paddle face.", "I can set a goal and track my progress."],
  question: "What changes when you move farther from your partner?",
  setup: ["Each pair has two paddles, one foam or wiffle ball, and a center line (tape or a noodle on the floor).", "Mark three rungs with spots on each side: 2, 4, and 6 steps from the line."],
  play: [
    "Partners start on rung 1 and rally over the line, letting the ball bounce once on each side.",
    "Five hits in a row moves the pair up a rung.",
    "Pairs record their highest rung and longest rally.",
    "Bonus rung: rally using only backhands."
  ],
  cues: ["Shake hands with the paddle.", "Ready position, paddle up in front.", "Short swing, push through the ball."],
  safety: ["Paddles stay below the shoulder.", "Spacing between pairs at least four big steps."],
  variations: {
    easier: "Use a balloon or a large foam ball and allow catches between hits.",
    harder: "No bounce: volley only, or move the line up to a low net.",
    small: "Self-rally upward in place: count consecutive bumps.",
    inclusive: "Use a short-handled paddle or a larger racket face. A partner can feed the ball by tossing."
  },
  lookfors: ["Handshake grip", "Flat paddle face at contact", "Ready position between hits"],
  whistle: {sport: "pickleball", note: "See how the kitchen and the two-bounce rule work in real pickleball."}, guide: "cats/pickleball",
  diagram: {court: "open", els: [
    line(500, 120, 500, 480), spot(430, 300, "yellow"), spot(330, 300, "blue"), spot(230, 300, "red"),
    spot(570, 300, "yellow"), spot(670, 300, "blue"), spot(770, 300, "red"),
    p("a", 430, 300), p("b", 570, 300), pass([440, 290], [500, 230], [560, 290]),
    text(330, 360, "Rung 2"), text(230, 360, "Rung 3"), text(430, 360, "Rung 1")
  ]}
},
{
  id: "court-climb", name: "Court Climb",
  tagline: "Doubles teams move up a court with a win and down with a loss, until everyone finds an even match.",
  grades: ["68", "912"], skills: ["strike", "strategy"], equipment: ["paddles", "balls", "cones"], group: ["partners", "small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Doubles teams, 4 to 6 courts",
  standards: [1, 3, 4],
  ican: ["I can serve to start a rally.", "I can call the score and shake hands win or lose."],
  question: "Why is a close game more fun than a blowout for both sides?",
  setup: ["Set up 4 to 6 small courts (pickleball, badminton, or tennis-style). Number them from 1 (top) to the last court.", "Pairs start on any court."],
  play: [
    "Play 4 minute games or first to 7 points.",
    "At the signal, winners move up one court and losers move down one court.",
    "Top court winners stay; bottom court losers stay.",
    "Partners split after each game: the player who moves up pairs with the player who moves down, so teams keep mixing.",
    "At the end, students reflect on their best rally, not their final court."
  ],
  cues: ["Serve low to high.", "Ready, split step as the opponent hits.", "Call the score before every serve."],
  safety: ["Wait for courts to clear before walking behind them.", "Balls that roll onto another court: call 'ball' and pause."],
  variations: {
    easier: "Cooperative climb: pairs move up by reaching a target rally count together with the other pair.",
    harder: "Add a serve target zone that must be hit for the point to count.",
    small: "Use two courts and play singles with short rallies.",
    inclusive: "Allow two bounces or a larger ball on any court. Mix devices so a student with a larger paddle can play on any court."
  },
  lookfors: ["Legal serve", "Calls the score", "Shows sportsmanship after every game"],
  whistle: {sport: "pickleball", note: "Scoring and serving rules for real doubles pickleball."}, guide: "cats/pickleball",
  diagram: {court: "gym", els: [
    zone(60, 60, 260, 200, "blue", "Court 1"), zone(370, 60, 260, 200, "blue", "Court 2"), zone(680, 60, 260, 200, "blue", "Court 3"),
    zone(60, 340, 260, 200, "blue", "Court 4"), zone(370, 340, 260, 200, "blue", "Court 5"), zone(680, 340, 260, 200, "blue", "Court 6"),
    p("a", 500, 470), p("a", 450, 420), arrow([500, 470], [500, 290], [500, 200]), text(560, 300, "Win: move up")
  ]}
},
{
  id: "puck-parking", name: "Puck Parking",
  tagline: "Steer your puck into the colored garages without letting it get away.",
  grades: ["k2", "35"], skills: ["strike", "dribble"], equipment: ["sticks", "balls", "cones"], group: ["partners", "small"], space: ["gym"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Pairs or groups of 3",
  standards: [1, 2],
  ican: ["I can keep the puck close to my stick with small taps.", "I can pass the puck to a target using soft and hard force."],
  question: "When should you tap softly and when should you push harder?",
  setup: ["Build garages: pairs of cones around the gym, each with a colored spot inside.", "Each player has a stick and a foam ball or puck."],
  play: [
    "Players dribble their puck with small taps around the gym.",
    "Call a color. Players steer to a garage of that color and park the puck so it stops inside.",
    "Parking counts only if the puck stops without the stick holding it.",
    "Partner round: one player passes into the garage, the other is the garage attendant who stops it."
  ],
  cues: ["Hands apart on the stick, stick blade on the floor.", "Tap, tap, tap: small touches.", "Soft push to park."],
  safety: ["Stick blade stays below the knees.", "No swinging: push and tap only."],
  variations: {
    easier: "Use larger balls and wide garages.",
    harder: "Garages have a goalie with a stick, or must be entered backward.",
    small: "Use straws and cotton balls on a table for a classroom version.",
    inclusive: "Shorter sticks for seated players, and wide garages near the wall."
  },
  lookfors: ["Stick blade stays low", "Small controlled taps", "Adjusts force to stop the puck"],
  whistle: {sport: "field-hockey", note: "Field hockey players control the ball with the flat side of the stick."}, guide: "cats/field-hockey",
  diagram: {court: "gym", els: [
    ...cones([[150, 100], [210, 100]]), spot(180, 140, "blue"), ...cones([[790, 100], [850, 100]]), spot(820, 140, "red"),
    ...cones([[150, 500], [210, 500]]), spot(180, 460, "green"), ...cones([[790, 500], [850, 500]]), spot(820, 460, "yellow"),
    ...many("a", [[400, 250], [580, 330], [480, 420]]), ball(420, 260), arrow([420, 260], [600, 200], [800, 150])
  ]}
},
{
  id: "sky-serve-scramble", name: "Sky Serve Scramble",
  tagline: "Bump and set a beach ball over the line into the target hoops.",
  grades: ["35", "68"], skills: ["strike", "coop"], equipment: ["balloons", "hoops", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["endyear", "spring"],
  minutes: 12, intensity: 2, players: "Groups of 4, two per side",
  standards: [1, 3],
  ican: ["I can bump a ball with a flat platform.", "I can use three touches with my team."],
  question: "Why do teams use three touches instead of sending it straight back?",
  setup: ["Mark a line of cones as the net between two sides.", "Each side has 3 hoops on the floor as targets.", "Use one beach ball per court."],
  play: [
    "One player starts with an underhand serve over the line.",
    "The receiving side gets up to three touches, and a different player must make each touch.",
    "A ball that lands in a target hoop on the other side is worth 2 points. Any other landing on the other side is 1 point.",
    "Rotate after every point so everyone serves."
  ],
  cues: ["Platform: thumbs together, flat arms.", "Bend your knees, lift with your legs.", "Call 'mine' loudly."],
  safety: ["Only one ball per court.", "Stay on your own side of the line."],
  variations: {
    easier: "Allow a catch and toss on the first touch.",
    harder: "Raise the net with a rope at head height, and score only through targets.",
    small: "Balloons over a line of chairs.",
    inclusive: "Seated volleyball: everyone sits and the net is lowered. Use a lightweight beach ball."
  },
  lookfors: ["Forms a flat platform", "Uses legs to lift", "Communicates with teammates"],
  whistle: {sport: "volleyball", note: "See the real rotation and the three-touch rule."}, guide: "cats/volleyball",
  diagram: {court: "gym", els: [
    ...cones([[500, 80], [500, 190], [500, 300], [500, 410], [500, 520]]), line(500, 60, 500, 540, true),
    hoop(700, 150, "yellow"), hoop(820, 300, "yellow"), hoop(700, 450, "yellow"),
    hoop(300, 150, "yellow"), hoop(180, 300, "yellow"), hoop(300, 450, "yellow"),
    ...many("a", [[260, 220], [360, 380]]), ...many("b", [[640, 220], [740, 380]]),
    {t: "balloon", x: 360, y: 380}, pass([370, 370], [520, 200], [690, 150])
  ]}
},

/* ---------- Fitness ---------- */
{
  id: "heart-pump-hustle", name: "Heart Pump Hustle",
  tagline: "Flip a heart card, do the move, then feel how fast your heart is pumping.",
  grades: ["35", "68", "912"], skills: ["fitness"], equipment: ["cards", "cones"], group: ["partners"], space: ["gym", "small"], seasons: ["valentines"],
  minutes: 12, intensity: 2, players: "Pairs",
  standards: [2, 4],
  ican: ["I can find my pulse at my wrist or neck.", "I can tell which activities make my heart beat faster."],
  question: "Why does your heart beat faster when you exercise?",
  setup: ["Place heart cards face down at 8 cones. Each card has an exercise and time (30 seconds of skipping, wall sit, high knees, arm circles, and so on).", "Each pair gets a heart meter sheet with three columns: slow, medium, fast."],
  play: [
    "Pairs go to a cone, flip a heart card, and do the exercise together.",
    "Afterward, each partner finds their pulse and counts for 10 seconds.",
    "The pair marks the exercise on their heart meter as slow, medium, or fast.",
    "Rotate clockwise when the music changes.",
    "Cool down: compare meters as a class and sort exercises by how hard the heart worked."
  ],
  cues: ["Two fingers, not your thumb.", "Count in your head, not out loud.", "Breathe in through your nose, out through your mouth."],
  safety: ["Water break halfway through.", "Students may choose the low-impact version of any card."],
  variations: {
    easier: "Use a hand on the chest instead of a pulse count, and simple describe-it words (calm, busy, racing).",
    harder: "Calculate beats per minute (count 10 seconds, multiply by 6) and graph results. High school: compare to target heart rate zones.",
    small: "Classroom cards with in-place moves only.",
    inclusive: "Every card has a seated version on the back. Students may use a heart rate monitor or watch if available."
  },
  lookfors: ["Finds a pulse", "Sorts activities by intensity", "Works safely with a partner"],
  whistle: {sport: "marathon", note: "Marathon runners train by heart rate zones too."}, guide: "cats/marathon",
  diagram: {court: "gym", els: [
    ...cones([[150, 120], [400, 90], [650, 90], [880, 140], [880, 450], [650, 510], [400, 510], [150, 470]]),
    ...many("a", [[190, 160], [440, 130], [690, 130], [840, 180]]), ...many("b", [[210, 140], [460, 110], [710, 110], [860, 200]]),
    arrow([280, 70], [560, 40], [820, 80]), text(500, 300, "Flip, move, check your pulse, rotate")
  ]}
},
{
  id: "countdown-circuit", name: "Countdown Circuit",
  tagline: "Ten stations count down from ten reps to one. Finish the circuit and the summer starts.",
  grades: ["k2", "35", "68", "912"], skills: ["fitness"], equipment: ["cones", "cards"], group: ["small"], space: ["gym", "outdoor"], seasons: ["endyear"],
  minutes: 20, intensity: 2, players: "Groups of 2 or 3 at 10 stations",
  standards: [2, 4],
  ican: ["I can do each exercise with good form.", "I can name one exercise I could do at home this summer."],
  question: "How can you stay active when school is out?",
  setup: ["Set 10 stations in a circle. Station 10 asks for 10 reps, station 9 asks for 9, down to station 1.", "Include balance, strength, cardio, and flexibility (frog jumps, push-ups, star jumps, toe touches, crab walk steps)."],
  play: [
    "Each group starts at a different station.",
    "Complete the reps on the card, then jog to the next lower number. After station 1, go to station 10.",
    "When a group completes all 10 stations, they choose a summer move to add to a class list.",
    "Finish with a group stretch and share summer move ideas."
  ],
  cues: ["Quality before speed.", "Count every rep out loud.", "Breathe through the hard ones."],
  safety: ["Jog between stations, no racing.", "Use mats for floor exercises."],
  variations: {
    easier: "Half the reps, and picture cards for K-2.",
    harder: "Double the reps, or add a 30 second plank between every station for 9-12.",
    small: "Classroom: 5 stations around the room, chair-based exercises.",
    inclusive: "Each card shows an alternative (seated, standing, or assisted). Groups move at their own pace with no timer."
  },
  lookfors: ["Uses good form", "Completes the circuit", "Names a home activity"],
  whistle: {sport: "marathon", note: "Distance runners also build stamina one checkpoint at a time."}, guide: "ref/one",
  diagram: {court: "gym", els: [
    ...Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5; return cone(500 + 340 * Math.cos(a), 300 + 220 * Math.sin(a)); }),
    ...Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5; return text(500 + 390 * Math.cos(a), 305 + 260 * Math.sin(a), String(10 - i)); }),
    p("a", 500, 120), p("a", 740, 190), arrow([560, 90], [720, 130]), text(500, 300, "10 reps down to 1 rep")
  ]}
},
{
  id: "zone-pacer", name: "Zone Pacer",
  tagline: "Run, jog, and walk to keep your heart in the target zone, using the talk test as your guide.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["cones", "music"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Whole class",
  standards: [2, 4],
  ican: ["I can use the talk test to tell my effort level.", "I can adjust my pace to stay in my target zone."],
  question: "How do you know if you are working hard enough to improve your fitness?",
  setup: ["Make a large oval with cones, split into three lanes: inside walk, middle jog, outside run.", "Teach the talk test: can sing (easy), can talk in short sentences (target), cannot talk (hard)."],
  play: [
    "Students move in the lane that matches their effort level.",
    "Every 2 minutes, pause and do the talk test with a partner. Move lanes to stay in the target zone.",
    "Older students check heart rate and compare it to their target zone range.",
    "At the end, students write down how many lane changes they made and why."
  ],
  cues: ["Short sentences means just right.", "Pass on the outside.", "Relaxed shoulders, light feet."],
  safety: ["Lane changes only toward the outside after checking behind.", "Water available at all times."],
  variations: {
    easier: "Use only two lanes (walk and jog) and color cards instead of the talk test.",
    harder: "Students design a 12 minute interval plan before the run and follow it.",
    small: "Marching in place with tempo music and a talk test check.",
    inclusive: "Any lane can be completed by wheeling, walking with a guide, or using a stationary bike if available."
  },
  lookfors: ["Uses talk test correctly", "Adjusts pace", "Explains target zone"],
  whistle: {sport: "marathon", note: "See how marathon runners pace a race."}, guide: "cats/marathon",
  diagram: {court: "gym", els: [
    {t: "oval", x: 500, y: 300, rx: 400, ry: 230}, {t: "oval", x: 500, y: 300, rx: 330, ry: 170}, {t: "oval", x: 500, y: 300, rx: 260, ry: 110},
    text(500, 85, "Run"), text(500, 145, "Jog"), text(500, 205, "Walk"),
    p("a", 160, 300), p("a", 260, 330), p("a", 330, 300), arrow([160, 300], [200, 180], [320, 100])
  ]}
},
{
  id: "workout-draft", name: "Workout Draft",
  tagline: "Teams draft exercise cards to build a balanced workout, then trade and test each other's plans.",
  grades: ["68", "912"], skills: ["fitness", "coop"], equipment: ["cards"], group: ["small"], space: ["gym", "small"], seasons: ["any"],
  minutes: 25, intensity: 2, players: "Groups of 3 or 4",
  standards: [2, 3, 4],
  ican: ["I can include all fitness components in a workout.", "I can give useful feedback on another team's plan."],
  question: "What makes a workout balanced, and why does it matter?",
  setup: ["Print a deck of exercise cards, each labeled with a component: cardio, muscular strength, muscular endurance, flexibility.", "Spread cards face up on a table."],
  play: [
    "Teams take turns drafting one card at a time, 8 cards per team.",
    "A balanced plan needs at least one card of every component plus a warm-up and cool-down.",
    "Teams order their cards and write reps or time for each.",
    "Teams trade plans and perform another team's workout.",
    "Each team gives one glow (what worked) and one grow (what to change)."
  ],
  cues: ["Warm-up first, stretch last.", "Mix upper and lower body.", "Choose reps you can do with good form."],
  safety: ["Teacher approves every plan before it is performed.", "Students may substitute an easier version of any card."],
  variations: {
    easier: "Use only cardio and strength categories with picture cards.",
    harder: "Add a time budget (10 minutes total) and a FITT label on each card.",
    small: "Draft and plan at desks, then perform a 3 minute sample.",
    inclusive: "Include seated and band-based cards. Teams must include at least one adapted option in every plan."
  },
  lookfors: ["Plan covers every component", "Performs with good form", "Gives specific feedback"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    zone(380, 220, 240, 160, "white", "Card table"),
    ...many("a", [[300, 200], [300, 300]]), ...many("b", [[700, 200], [700, 300]]), ...many("help", [[420, 450], [580, 450]]),
    arrow([320, 250], [400, 290]), arrow([680, 250], [600, 290]), text(500, 120, "Draft one card per turn")
  ]}
},
{
  id: "rope-recipe", name: "Rope Recipe",
  tagline: "Mix jump rope ingredients into your own recipe and serve it to a partner.",
  grades: ["35", "68"], skills: ["rope", "fitness"], equipment: ["ropes", "cards"], group: ["small", "partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Pairs or small groups, one rope each",
  standards: [1, 2, 4],
  ican: ["I can jump with a steady rhythm.", "I can combine three skills into a routine."],
  question: "How does rhythm help you jump longer?",
  setup: ["Ingredient cards: basic bounce, skier, bell, side swing, criss-cross, one foot hops, backward.", "Each student has a rope sized to their height."],
  play: [
    "Practice each ingredient for 30 seconds.",
    "Each student builds a recipe of 3 ingredients with a count for each (for example 8 bounce, 4 skier, 8 bell).",
    "Students serve the recipe: perform it for a partner who checks if every ingredient is there.",
    "Partners trade recipes and try each other's."
  ],
  cues: ["Wrists turn the rope, not your arms.", "Small jumps on the balls of your feet.", "Elbows close to your sides."],
  safety: ["Space: a rope length plus one step from everyone.", "Ropes on the floor when not jumping."],
  variations: {
    easier: "Jump over a still rope on the floor, side to side and front to back.",
    harder: "Recipes of 5 ingredients set to music, or with a long rope and partners.",
    small: "Imaginary ropes: jump in place with the arm motion.",
    inclusive: "Students can turn a rope for others, swing a rope side to side while seated, or use a split rope."
  },
  lookfors: ["Steady rhythm", "Turns with wrists", "Combines skills smoothly"],
  whistle: {sport: "boxing", note: "Boxers jump rope to build footwork and stamina."}, guide: "cats/boxing",
  diagram: {court: "open", els: [
    ...many("a", [[220, 200], [480, 200], [740, 200], [220, 420], [480, 420], [740, 420]]),
    ...[[220, 200], [480, 200], [740, 200], [220, 420], [480, 420], [740, 420]].map(([x, y]) => ({t: "rope", x, y})),
    text(500, 80, "A rope length plus one step between jumpers")
  ]}
},
{
  id: "map-dash", name: "Map Dash",
  tagline: "Read a map, find the numbered controls, and punch your card before time runs out.",
  grades: ["35", "68", "912"], skills: ["fitness", "strategy", "coop"], equipment: ["cones", "cards"], group: ["partners", "small"], space: ["gym", "outdoor"], seasons: ["spring", "fall"],
  minutes: 20, intensity: 2, players: "Pairs or groups of 3",
  standards: [2, 3, 4],
  ican: ["I can turn a map to match the space in front of me.", "I can plan a route with my partner."],
  question: "How does a good plan save time and energy?",
  setup: ["Hide 10 numbered controls (cones with a letter card under each) around the gym or field.", "Draw a simple map with the control locations. Each pair gets a map and an answer card."],
  play: [
    "Pairs plan a route, then find each control and write the letter on their card.",
    "Partners must stay together, within arm's reach, the whole time.",
    "Check letters at the finish. Every correct letter is a point.",
    "Round 2: a score-O version where far controls are worth more points and the time limit is 8 minutes."
  ],
  cues: ["Turn the map so it faces the way you are facing.", "Thumb on the map where you are.", "Plan, then go."],
  safety: ["Stay inside the boundary cones.", "Walk on hard surfaces near buildings."],
  variations: {
    easier: "Use picture maps and only 5 controls in the gym.",
    harder: "Use a compass and bearings, or a school-wide map outdoors.",
    small: "Classroom map dash with controls taped under desks.",
    inclusive: "Use a route on accessible paths only, and allow one partner to be the navigator while the other moves."
  },
  lookfors: ["Orients the map", "Plans an efficient route", "Works with a partner"],
  whistle: null, guide: "ref/direction",
  diagram: {court: "field", els: [
    ...cones([[120, 100], [380, 150], [700, 90], [880, 220], [600, 300], [260, 330], [130, 500], [450, 480], [760, 470], [900, 520]]),
    ...[[120, 100, "1"], [380, 150, "2"], [700, 90, "3"], [880, 220, "4"], [600, 300, "5"], [260, 330, "6"], [130, 500, "7"], [450, 480, "8"], [760, 470, "9"], [900, 520, "10"]].map(([x, y, s]) => text(x, y - 30, s)),
    p("a", 500, 560), p("a", 540, 560), arrow([500, 540], [450, 490]), arrow([460, 470], [270, 340])
  ]}
},
{
  id: "zone-disc", name: "Three Zone Disc",
  tagline: "Move the disc through three zones with players who cannot leave their zone. Teamwork scores.",
  grades: ["68", "912"], skills: ["throwcatch", "strategy", "coop"], equipment: ["frisbees", "cones", "pinnies"], group: ["small", "whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Two teams of 6 to 9",
  standards: [1, 2, 3],
  ican: ["I can throw a backhand to a teammate in the next zone.", "I can move to an open passing lane within my zone."],
  question: "How do players with limited space still create options?",
  setup: ["Divide the field into three equal zones with cones, plus an end zone at each end.", "Each team places 2 or 3 players in each zone. Players stay in their zone."],
  play: [
    "Play starts in the back zone. A team scores when a front zone player catches the disc and then steps into the end zone without dropping it.",
    "The disc must touch every zone in order; skipping a zone is a turnover.",
    "No running with the disc. The thrower has 6 seconds.",
    "A dropped or intercepted disc goes to the other team where it landed.",
    "Rotate zones after each score so every player plays each role."
  ],
  cues: ["Backhand: side to target, flat disc, snap the wrist.", "Make a big target with two hands.", "Move to open lanes, not toward the thrower."],
  safety: ["Defenders stay one disc length from the thrower.", "No contact going for the disc."],
  variations: {
    easier: "Use a foam ball or a soft disc and allow 10 seconds.",
    harder: "Add a stall count out loud by the defender, and only forehands in the middle zone.",
    small: "Two zones and no end zone: three passes in a row score.",
    inclusive: "Allow a bounce pass or roll to count as a catch, and place a student with a mobility device in a zone with extra space."
  },
  lookfors: ["Accurate backhand throw", "Two-hand catch", "Finds open lanes in zone"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "field", els: [
    zone(20, 20, 120, 560, "yellow", "End"), zone(860, 20, 120, 560, "yellow", "End"),
    line(380, 20, 380, 580, true), line(620, 20, 620, 580, true),
    text(260, 50, "Back"), text(500, 50, "Middle"), text(740, 50, "Front"),
    ...many("a", [[220, 200], [300, 420], [460, 160], [540, 400], [700, 220], [780, 420]]),
    ...many("tag", [[280, 300], [500, 280], [740, 320]]),
    {t: "disc", x: 220, y: 200}, pass([230, 200], [460, 160]), pass([470, 165], [700, 220]), arrow([780, 420], [900, 400])
  ]}
},

/* ---------- Seasonal and holiday ---------- */
{
  id: "snow-plow-crew", name: "Snow Plow Crew",
  tagline: "The storm crew scatters snow while the plow crew clears it. Then switch jobs.",
  grades: ["k2", "35"], skills: ["locomotor", "coop", "fitness"], equipment: ["beanbags", "hoops"], group: ["whole"], space: ["gym"], seasons: ["winter"],
  minutes: 10, intensity: 3, players: "Two halves of the class",
  standards: [1, 3],
  ican: ["I can bend my knees to pick up objects safely.", "I can work with my crew toward one goal."],
  question: "How does a crew share a big job?",
  setup: ["Put 4 or 5 hoops (snow banks) around the edge, each filled with white beanbags or yarn balls.", "Split the class into the storm crew and the plow crew."],
  play: [
    "For 60 seconds, the storm crew takes snow from the banks and places it anywhere on the floor, one piece at a time.",
    "At the same time, the plow crew picks snow up off the floor and returns it to the banks, one piece at a time.",
    "At the whistle, everyone freezes. Count the snow left on the floor.",
    "Switch crews and compare. Then try a round where both crews work together to clear all the snow as fast as possible."
  ],
  cues: ["Squat to scoop, back flat.", "One flake per trip.", "Place, never throw."],
  safety: ["Walk around the banks, not through them.", "Heads up for others bending down."],
  variations: {
    easier: "Walk-only round with bigger, soft objects.",
    harder: "Assign a locomotor skill per round (gallop, skip, slide, bear walk for 3-5).",
    small: "Use a single snow bank in the middle and paper snowballs.",
    inclusive: "A student can use a grabber tool or a noodle to push snow, and banks can be placed on a bench for a higher reach."
  },
  lookfors: ["Bends knees to pick up", "Follows one-at-a-time rule", "Helps the crew"],
  whistle: {sport: "curling", note: "Curlers also sweep ice as a crew. See how sweeping changes a stone's path."}, guide: "cats/curling",
  diagram: {court: "gym", els: [
    hoop(80, 100, "white"), hoop(920, 100, "white"), hoop(80, 500, "white"), hoop(920, 500, "white"), hoop(500, 560, "white"),
    bag(300, 200, "white"), bag(460, 260, "white"), bag(620, 220, "white"), bag(380, 380, "white"), bag(700, 400, "white"),
    ...many("a", [[200, 150], [760, 160], [240, 440]]), ...many("b", [[420, 300], [600, 360], [560, 180]]),
    arrow([200, 150], [280, 190]), arrow([600, 360], [780, 450], [880, 490]), text(500, 50, "Storm crew: blue. Plow crew: red")
  ]}
},
{
  id: "penguin-egg-pass", name: "Penguin Egg Pass",
  tagline: "Waddle the egg across the ice on your feet and pass it to your partner, no hands.",
  grades: ["k2", "35"], skills: ["balance", "coop", "kick"], equipment: ["balls", "cones"], group: ["partners", "small"], space: ["gym", "small"], seasons: ["winter"],
  minutes: 8, intensity: 1, players: "Pairs or groups of 4",
  standards: [1, 3],
  ican: ["I can balance while I move an object with my feet.", "I can pass gently so my partner can receive it."],
  question: "Why do penguins work together to protect their eggs?",
  setup: ["Partners stand at cones about 8 steps apart. Each pair has one playground ball (the egg)."],
  play: [
    "The first penguin holds the egg between their ankles or on top of their feet and waddles toward the partner.",
    "Halfway, the penguin stops and passes the egg to the partner with feet only (roll, tap, or a gentle foot pass).",
    "The partner traps the egg with their feet and waddles back.",
    "Count how many safe trips the pair can make in 2 minutes."
  ],
  cues: ["Small steps, knees together.", "Gentle tap to pass.", "Trap with the sole of your foot."],
  safety: ["No hopping with the ball between feet.", "Use soft, underinflated balls."],
  variations: {
    easier: "Carry the egg with knees, or dribble it with feet like a soccer ball.",
    harder: "Relay with 4 penguins: the egg must touch every penguin's feet without hands.",
    small: "Seated version: pass the egg foot to foot in a circle.",
    inclusive: "Students may push the egg with a noodle or the side of a wheelchair wheel guard. Use a lighter ball."
  },
  lookfors: ["Keeps balance", "Controls the ball with feet", "Passes gently"],
  whistle: {sport: "speed-skating", note: "Skaters keep low, small strides on the ice for balance."}, guide: "cats/speed-skating",
  diagram: {court: "open", els: [
    cone(200, 300), cone(800, 300), p("a", 380, 300), ball(380, 330), p("b", 760, 300),
    arrow([200, 300], [370, 300]), pass([400, 330], [740, 330]), text(500, 240, "Feet only")
  ]}
},
{
  id: "flower-power-relay", name: "Flower Power Relay",
  tagline: "Teams travel to collect petals one at a time and build a flower in their garden.",
  grades: ["k2"], skills: ["locomotor", "coop"], equipment: ["spots", "hoops", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["spring"],
  minutes: 10, intensity: 2, players: "Groups of 4 or 5",
  standards: [1, 3],
  ican: ["I can travel with the skill on the card.", "I can wait for my turn and cheer for my team."],
  question: "How does each person help the team garden grow?",
  setup: ["Each group has a hoop garden at one end and a cone with a stack of colored spots (petals) at the other end.", "Place a locomotor card at each cone."],
  play: [
    "One player at a time travels to the cone with the skill on the card, picks up one petal, and travels back.",
    "Petals go around the hoop to build a flower. The next player goes after a high five.",
    "When a team finishes its flower, it plants a new card: the team chooses a new locomotor skill for the next round.",
    "No winners: every team grows a full garden, then visits other gardens."
  ],
  cues: ["Use the skill all the way there and back.", "High five means go.", "Place the petal, do not drop it."],
  safety: ["Travel in your own lane.", "Return lane on the right side."],
  variations: {
    easier: "Walk or march only, and pictures on the skill cards.",
    harder: "Each petal needs a different skill, or carry the petal balanced on the head.",
    small: "Petals are paper circles on desks, and students tiptoe to collect them.",
    inclusive: "Shorter lanes for students who need them, and a buddy option for the trip."
  },
  lookfors: ["Uses the called skill", "Takes turns", "Encourages teammates"],
  whistle: null, guide: "ref/goal",
  diagram: {court: "gym", els: [
    ...[120, 250, 380].map(y => hoop(120, y + 30, "green")),
    ...[120, 250, 380].map(y => cone(820, y + 30)),
    ...[120, 250, 380].map(y => spot(860, y + 30, "purple")),
    ...many("a", [[200, 150], [200, 280], [200, 410]]), p("a", 600, 280),
    arrow([210, 280], [800, 280]), arrow([800, 320], [210, 320]), text(500, 520, "One petal per trip")
  ]}
}
];
