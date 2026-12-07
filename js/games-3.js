/* Batch 3: classroom and small-space games, warm-ups, jump rope and juggling, dance and rhythm,
   and fitness and strength basics for older students. Written fresh for Whistle Playbook.
   Same fields as js/games-classic.js. Optional "adapt" overrides the generated inclusion notes. */

GAMES.push(

/* ---------- Classroom and small space ---------- */
{
  id: "silent-ball", name: "Silent Ball", kind: "classic", also: ["Quiet Ball", "Silent catch"],
  tagline: "Toss a soft ball around the room without a sound. Talk, drop it, or make a bad toss and you do a quick move.",
  grades: ["k2", "35", "68"], skills: ["throwcatch"], equipment: ["balls"], group: ["whole"], space: ["small", "gym"], seasons: ["any"],
  minutes: 8, intensity: 1, players: "Whole class",
  standards: [1, 4],
  ican: ["I can make an easy toss to a classmate.", "I can control my voice and body."],
  question: "How does a good toss help your partner succeed?",
  setup: ["Students sit or stand at desks or in a circle. One soft ball."],
  play: [
    "The ball is tossed from player to player in silence.",
    "A player who talks, drops an easy catch, or makes a toss that cannot be caught does 5 seated jumping jacks or stands up and stretches, then rejoins.",
    "No one sits out for the rest of the game.",
    "Add rules: toss only with your non-dominant hand, or catch with one hand."
  ],
  cues: ["Eye contact before the toss.", "Soft underhand arc.", "Hands ready like a basket."],
  safety: ["Soft ball only.", "No tosses toward faces or computers."],
  variations: {
    easier: "Allow two-hand catches and short tosses only.",
    harder: "Add a second ball, or require a clap before every catch.",
    small: "It is already a classroom game. In a tiny space, roll the ball across desks.",
    inclusive: "Allow rolling tosses and a larger, slower ball. Students may signal with a wave before a toss."
  },
  lookfors: ["Accurate tosses", "Soft catches", "Self-control"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...[[220, 180], [400, 180], [580, 180], [760, 180], [220, 400], [400, 400], [580, 400], [760, 400]].map(([x, y]) => zone(x - 50, y - 25, 100, 50, "white", "")),
    ...many("a", [[220, 220], [400, 220], [580, 220], [760, 220], [220, 440], [400, 440], [580, 440], [760, 440]]),
    ball(400, 220), pass([405, 215], [500, 320], [575, 435])
  ]}
},
{
  id: "paper-ball-toss", name: "Paper Ball Target Toss", kind: "classic", also: ["Classroom trash can basketball", "Paper basketball"],
  tagline: "Crumple scrap paper into balls and toss them into bins from lines worth different points.",
  grades: ["k2", "35", "68"], skills: ["throwcatch"], equipment: ["none"], group: ["small", "whole"], space: ["small"], seasons: ["any"],
  minutes: 8, intensity: 1, players: "Small groups or teams",
  standards: [1, 2],
  ican: ["I can use an underhand or overhand toss to hit a target.", "I can adjust my force to the distance."],
  question: "How does distance change how hard you throw?",
  setup: ["Place a bin at the front of the room. Tape lines at 1, 2, and 3 big steps away worth 1, 2, and 3 points.", "Each student crumples one paper ball."],
  play: [
    "Teams take turns tossing from any line.",
    "Count points for each team.",
    "Quiz version: answer a review question, then earn a toss.",
    "Students recycle the paper at the end."
  ],
  cues: ["Eyes on the target.", "Step with the opposite foot.", "Follow through to the bin."],
  safety: ["Toss only toward the bin.", "Wait for your turn behind the line."],
  variations: {
    easier: "Bigger bin, closer lines.",
    harder: "Toss with the non-dominant hand, or bank off a wall.",
    small: "It already fits a classroom.",
    inclusive: "Students may toss seated or slide the ball down a ramp into the bin."
  },
  lookfors: ["Opposite foot step", "Adjusts force", "Waits for turn"],
  whistle: {sport: "basketball", note: "See how shots are scored in real basketball."}, guide: "cats/basketball",
  diagram: {court: "open", els: [
    zone(470, 80, 60, 60, "white", ""), line(380, 220, 620, 220, true), line(340, 320, 660, 320, true), line(300, 420, 700, 420, true),
    text(660, 230, "1"), text(700, 330, "2"), text(740, 430, "3"), p("a", 500, 450), pass([500, 430], [480, 250], [500, 120])
  ]}
},
{
  id: "would-you-rather-move", name: "Would You Rather Move", kind: "classic", also: ["This or That", "Would you rather brain break"],
  tagline: "Read a would you rather question. Each answer comes with its own exercise.",
  grades: ["k2", "35", "68", "912"], skills: ["fitness", "locomotor"], equipment: ["cards"], group: ["whole"], space: ["small", "gym"], seasons: ["any"],
  minutes: 5, intensity: 2, players: "Whole class",
  standards: [2, 4],
  ican: ["I can do an exercise with good form for 20 seconds.", "I can choose activities I enjoy."],
  question: "Which kinds of movement do you enjoy most?",
  setup: ["Prepare slides or cards: 'Would you rather be a bird or a fish? Bird: flap arms. Fish: swim arms.'"],
  play: [
    "Show the question. Students choose and do that answer's movement for 20 to 30 seconds.",
    "Ask 2 or 3 students to share why they chose.",
    "Run 5 to 8 questions as a brain break.",
    "Older students write questions for the class."
  ],
  cues: ["Choose quickly, then move.", "Big movements, good form.", "Respect other answers."],
  safety: ["Personal space at desks.", "Low-impact choices offered."],
  variations: {
    easier: "Picture questions and simple moves.",
    harder: "Use fitness vocabulary (cardio or strength) in the answers.",
    small: "Designed for classrooms.",
    inclusive: "Every movement has a seated version."
  },
  lookfors: ["Moves the whole time", "Good form", "Shares choices"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    zone(380, 60, 240, 100, "white", "Question"), ...many("a", [[260, 280], [400, 300], [540, 280], [680, 300], [330, 440], [600, 440]]), text(500, 560, "Each answer has a move")
  ]}
},
{
  id: "chair-fitness", name: "Chair Fitness Circuit", kind: "classic", also: ["Desk workout", "Seated exercise"],
  tagline: "Eight exercises using only a chair. Works in any classroom and for seated students.",
  grades: ["35", "68", "912"], skills: ["fitness"], equipment: ["none"], group: ["whole"], space: ["small"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Whole class",
  standards: [2, 4],
  ican: ["I can do strength exercises using a chair.", "I can name a muscle each exercise works."],
  question: "How can you stay active during a long day of sitting?",
  setup: ["Check chairs are stable and pushed against a desk or wall."],
  play: [
    "Do each exercise for 30 seconds with 15 seconds rest: sit to stand, seated knee lifts, chair push-ups (hands on seat), seated punches, calf raises holding the chair, seated twists, leg extensions, seated reach and hold.",
    "Name the muscle after each one.",
    "Repeat the circuit if time allows."
  ],
  cues: ["Sit tall.", "Slow and controlled.", "Breathe out on effort."],
  safety: ["Stable chairs without wheels.", "No standing on chairs."],
  variations: {
    easier: "20 seconds each.",
    harder: "Two rounds, or add a 45 second final round.",
    small: "Built for classrooms.",
    inclusive: "All exercises work from a wheelchair except sit to stand, which becomes seated push-ups on the armrests."
  },
  lookfors: ["Controlled form", "Names muscles", "Steady effort"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...[[260, 200], [500, 200], [740, 200], [260, 420], [500, 420], [740, 420]].flatMap(([x, y]) => [zone(x - 30, y - 30, 60, 60, "white", ""), p("a", x, y)]), text(500, 80, "30 seconds on, 15 off")
  ]}
},
{
  id: "spell-your-name", name: "Spell Your Name Workout", kind: "classic", also: ["Alphabet workout", "Name workout"],
  tagline: "Each letter is an exercise. Spell your name, a spelling word, or the word of the day.",
  grades: ["k2", "35", "68"], skills: ["fitness"], equipment: ["cards"], group: ["whole", "partners"], space: ["small", "gym"], seasons: ["any"],
  minutes: 8, intensity: 2, players: "Whole class or pairs",
  standards: [2, 4],
  ican: ["I can do each exercise with good form.", "I can connect learning words with moving."],
  question: "How can moving help you learn?",
  setup: ["Post an alphabet chart: A 10 jumping jacks, B 5 squats, C 20 second plank, and so on."],
  play: [
    "Students spell their first name and do each letter's exercise.",
    "Next, spell a spelling word or the word of the day.",
    "Pairs spell each other's names."
  ],
  cues: ["Check the chart, then move.", "Quality reps.", "Count out loud."],
  safety: ["Space around each student.", "Choose easier versions when needed."],
  variations: {
    easier: "Use only first initials, or picture exercises.",
    harder: "Spell your full name, or a vocabulary word from science.",
    small: "Classroom-friendly exercises only.",
    inclusive: "Chart includes a seated version for each letter."
  },
  lookfors: ["Follows chart", "Good form", "Completes the word"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    zone(320, 60, 360, 120, "white", "A B C D E F G"), ...many("a", [[300, 320], [500, 320], [700, 320], [400, 460], [600, 460]])
  ]}
},
{
  id: "rps-champion", name: "Rock Paper Scissors Champion", kind: "classic", also: ["RPS Cheerleader", "Rock Paper Scissors Train"],
  tagline: "Lose a game and you become the winner's loudest fan. The final two have the whole class cheering.",
  grades: ["k2", "35", "68", "912"], skills: ["coop", "locomotor"], equipment: ["none"], group: ["whole"], space: ["small", "gym", "outdoor"], seasons: ["any"],
  minutes: 5, intensity: 1, players: "Whole class",
  standards: [3],
  ican: ["I can win and lose kindly.", "I can cheer for a classmate."],
  question: "How does it feel to have others cheering for you?",
  setup: ["Students find a partner anywhere in the room."],
  play: [
    "Partners play rock, paper, scissors.",
    "The loser becomes the winner's fan and follows behind them, cheering their name.",
    "Winners find another winner. The loser of that game and all their fans join the new winner.",
    "The final two face off with half the class cheering for each."
  ],
  cues: ["Shake hands before and after.", "Cheer by name.", "Find a new partner fast."],
  safety: ["Walk to find partners.", "Cheer, do not scream in ears."],
  variations: {
    easier: "Play in small groups.",
    harder: "Add a movement: winners must skip, fans must gallop.",
    small: "Classroom version passing down rows.",
    inclusive: "Use cards with symbols. Fans may wave instead of cheering out loud."
  },
  lookfors: ["Good sportsmanship", "Cheers others", "Moves safely"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    p("a", 420, 300), p("b", 580, 300), ...many("a", [[360, 300], [300, 300]]), ...many("b", [[640, 300], [700, 300], [760, 300]]), text(500, 220, "Final")
  ]}
},
{
  id: "true-false-moves", name: "True or False Moves", kind: "classic", also: ["Stand Up Sit Down quiz", "Fact or fiction movement"],
  tagline: "Read a statement. Jump for true, squat for false. Review any subject while moving.",
  grades: ["k2", "35", "68", "912"], skills: ["fitness", "locomotor"], equipment: ["cards"], group: ["whole"], space: ["small", "gym"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Whole class",
  standards: [2],
  ican: ["I can show what I know with my body.", "I can name healthy habits."],
  question: "How can you check what you know while moving?",
  setup: ["Prepare 10 true or false statements about health, fitness, or any class subject."],
  play: [
    "Read a statement.",
    "True: jump up with arms high. False: squat down low.",
    "Reveal the answer and explain it in one sentence.",
    "Add a third option: not sure, march in place."
  ],
  cues: ["Think, then move.", "Soft landings.", "Commit to your answer."],
  safety: ["Personal space.", "Squat, do not drop to knees."],
  variations: {
    easier: "Picture statements.",
    harder: "Students write the statements for each other.",
    small: "Desk version: stand for true, sit for false.",
    inclusive: "Thumbs up or down, or arm raises for students who stay seated."
  },
  lookfors: ["Answers correctly", "Moves with control", "Explains answers"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    zone(380, 60, 240, 100, "white", "True or false?"), ...many("a", [[300, 300], [500, 300], [700, 300], [400, 450], [600, 450]]),
    arrow([300, 300], [300, 230]), arrow([700, 300], [700, 360])
  ]}
},
{
  id: "beanbag-balance", name: "Beanbag Balance Challenge", kind: "classic", also: ["Beanbag balance", "Balance the beanbag"],
  tagline: "Balance a beanbag on different body parts while you walk, turn, and change levels.",
  grades: ["k2", "35"], skills: ["balance", "locomotor"], equipment: ["beanbags"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 8, intensity: 1, players: "Whole class, one beanbag each",
  standards: [1, 2],
  ican: ["I can balance an object while I move.", "I can name body parts."],
  question: "How does moving slowly help your balance?",
  setup: ["Each student has a beanbag in personal space."],
  play: [
    "Balance it on the head and walk. Then on a shoulder, the back of a hand, an elbow, a knee while standing on one leg.",
    "Call challenges: walk backward, sit down and stand up, turn around.",
    "If it falls, pick it up and keep going. Count how many challenges you finish.",
    "Partner round: pass the beanbag from your head to your partner's hand without using your own hands."
  ],
  cues: ["Head still, eyes forward.", "Slow, smooth steps.", "Tall posture."],
  safety: ["Move slowly.", "Spread out."],
  variations: {
    easier: "Stay in place.",
    harder: "Two beanbags at once, or balance while doing a lunge.",
    small: "Seated balances at desks.",
    inclusive: "Seated or wheeling balances, and a lighter scarf as a balance object."
  },
  lookfors: ["Keeps balance", "Names body parts", "Moves with control"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    ...many("a", [[240, 220], [440, 200], [640, 240], [800, 200], [320, 420], [560, 420], [760, 440]]), bag(240, 195, "red"), bag(440, 175, "blue"), bag(640, 215, "green")
  ]}
},

/* ---------- Warm-ups and instant activities ---------- */
{
  id: "dynamic-warm-up", name: "Dynamic Warm-Up Lines", kind: "classic", also: ["Dynamic stretching", "Warm-up drills"],
  tagline: "Travel across the gym with high knees, butt kicks, lunges, and skips to get every body ready.",
  grades: ["35", "68", "912"], skills: ["locomotor", "fitness"], equipment: ["cones"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Whole class in 4 to 6 lines",
  standards: [1, 2],
  ican: ["I can perform dynamic stretches with good form.", "I can explain why we warm up."],
  question: "Why do athletes warm up by moving instead of only holding stretches?",
  setup: ["Lines on one baseline. Cones at the other side."],
  play: [
    "Each row travels across and jogs back on the outside.",
    "Sequence: jog, high knees, butt kicks, skips with arm swings, walking lunges, side shuffles, carioca, backpedal.",
    "Students lead the next row once they know the sequence."
  ],
  cues: ["Tall posture.", "Arms move with legs.", "Controlled, not fast."],
  safety: ["Space between rows.", "Return on the outside lanes."],
  variations: {
    easier: "Shorter distance and fewer moves.",
    harder: "Add A-skips, power skips, and inchworms.",
    small: "In-place versions of each move.",
    inclusive: "Arm-focused versions and a shorter lane."
  },
  lookfors: ["Correct form", "Full range of motion", "Explains warm-up purpose"],
  whistle: {sport: "sprinting", note: "Sprinters use the same drills before races."}, guide: "cats/sprinting",
  diagram: {court: "gym", els: [
    ...many("a", [[100, 120], [100, 220], [100, 320], [100, 420]]), ...cones([[880, 120], [880, 220], [880, 320], [880, 420]]),
    arrow([130, 220], [860, 220]), arrow([880, 470], [120, 520])
  ]}
},
{
  id: "toe-tag", name: "Partner Toe Tag", kind: "classic", also: ["Toe tap", "Toe tag warm-up"],
  tagline: "Partners try to tap the top of each other's feet while protecting their own. A fast footwork warm-up.",
  grades: ["35", "68", "912"], skills: ["balance", "tag"], equipment: ["none"], group: ["partners"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 4, intensity: 2, players: "Pairs",
  standards: [1, 3],
  ican: ["I can move my feet quickly and stay balanced.", "I can play with gentle contact."],
  question: "How does footwork help in every sport?",
  setup: ["Partners face each other holding hands or shoulders."],
  play: [
    "Partners try to lightly tap the top of the other's foot with their own foot.",
    "Count taps for 30 seconds, then switch partners.",
    "Version 2: knee tag, tapping the partner's knee with a hand."
  ],
  cues: ["Quick feet.", "Light taps, not stomps.", "Stay on the balls of your feet."],
  safety: ["Taps only, no stomping.", "Soft-soled shoes."],
  variations: {
    easier: "Hold a partner's hands for balance and play slowly.",
    harder: "Hands behind the back.",
    small: "Already fits small spaces.",
    inclusive: "Hand tag version: tap the back of the partner's hand."
  },
  lookfors: ["Quick footwork", "Balance", "Gentle contact"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "open", els: [p("a", 450, 300), p("b", 550, 300), p("a", 450, 450), p("b", 550, 450), text(500, 200, "Light taps on toes")]}
},
{
  id: "high-five-hustle", name: "High Five Hustle", kind: "classic", also: ["Partner hustle", "Find a partner warm-up"],
  tagline: "Jog to music. When it stops, find a partner, high five, and do the called partner exercise.",
  grades: ["k2", "35", "68", "912"], skills: ["fitness", "coop", "locomotor"], equipment: ["music"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Whole class",
  standards: [2, 3],
  ican: ["I can find a new partner quickly and kindly.", "I can do partner exercises safely."],
  question: "How can you make a classmate feel welcome?",
  setup: ["Students spread out. Music ready."],
  play: [
    "Music plays: jog, skip, or gallop.",
    "Music stops: find the nearest person without a partner, high five, and do the called exercise (10 mirror squats, 5 partner push-up claps, a 20 second wall-sit back to back).",
    "Never pick the same partner twice."
  ],
  cues: ["Look for someone without a partner.", "High five and smile.", "Count reps together."],
  safety: ["Gentle high fives.", "Move in open space."],
  variations: {
    easier: "Exercises with no contact.",
    harder: "Add a group of 3 or 4 exercise.",
    small: "Pairs stay at desks, swap with the next row.",
    inclusive: "Fist bumps, elbow taps, or waves instead of high fives."
  },
  lookfors: ["Finds new partners", "Completes exercises", "Kindness"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [
    ...many("a", [[240, 180], [460, 160], [700, 200], [300, 420], [560, 400], [780, 440]]), arrow([460, 160], [540, 260]), text(500, 540, "Music off: find a partner")
  ]}
},
{
  id: "snake-in-the-grass", name: "Snake in the Grass", kind: "classic", also: ["Snakes and Mongoose", "Snake tag"],
  tagline: "Snakes slither on their bellies or knees and tag ankles. Tagged players become snakes too.",
  grades: ["k2", "35"], skills: ["tag", "locomotor"], equipment: ["cones"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 6, intensity: 2, players: "Whole class",
  standards: [1, 4],
  ican: ["I can dodge low and high.", "I can move along the floor safely."],
  question: "How does a tagger near the floor change how you move?",
  setup: ["One or two snakes start in the middle lying on their tummies. Everyone else stands near the snakes."],
  play: [
    "On 'go,' runners move around the snakes inside the boundary.",
    "Snakes slither or crawl and tag below the knee.",
    "Tagged runners become snakes.",
    "Last three runners start as snakes next round."
  ],
  cues: ["Runners: stay light, change direction.", "Snakes: work together.", "Tag ankles gently."],
  safety: ["Runners walk or jog, no jumping over snakes.", "Clean, dry floor."],
  variations: {
    easier: "Snakes on knees.",
    harder: "Runners must stay inside a smaller area.",
    small: "Small circle with one snake.",
    inclusive: "Snakes may tag with a noodle from a seated spot."
  },
  lookfors: ["Dodges", "Safe tags", "Plays by rules"],
  whistle: null, guide: "ref/yellow",
  diagram: {court: "gym", els: [
    p("tag", 460, 300, "S"), p("tag", 560, 280, "S"), ...many("a", [[340, 200], [640, 180], [700, 380], [380, 420], [520, 460]]), arrow([460, 300], [400, 400])
  ]}
},
{
  id: "agility-ladder", name: "Agility Ladder Drills", kind: "classic", also: ["Speed ladder", "Ladder footwork"],
  tagline: "Quick feet through a ladder on the floor. In-in-out-out, hopscotch, and lateral shuffle.",
  grades: ["35", "68", "912"], skills: ["locomotor", "fitness", "balance"], equipment: ["ladder", "cones"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 10, intensity: 2, players: "Groups of 4 to 6 per ladder",
  standards: [1, 2],
  ican: ["I can move my feet quickly in a pattern.", "I can explain what agility means."],
  question: "Which sports need quick feet?",
  setup: ["Lay agility ladders or tape ladders on the floor. A cone at the end of each."],
  play: [
    "Students go through one at a time with one square of space between them.",
    "Patterns: one foot per square, two feet per square, in-in-out-out, lateral shuffle, hopscotch, icky shuffle.",
    "Jog back on the outside.",
    "Older students time a pattern and try to improve."
  ],
  cues: ["Light, quick feet.", "Arms drive.", "Eyes forward."],
  safety: ["Wait for the person ahead to reach the third square.", "Tape ladders down firmly."],
  variations: {
    easier: "Walk the patterns first.",
    harder: "Add a ball catch at the end of each pattern.",
    small: "Draw ladders with chalk or tape near desks.",
    inclusive: "Wheel through cones in a zigzag, or step patterns at the side of the ladder."
  },
  lookfors: ["Correct pattern", "Quick feet", "Balance"],
  whistle: {sport: "soccer", note: "Soccer players train agility with ladders."}, guide: "cats/soccer",
  diagram: {court: "gym", els: [
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => zone(250 + i * 60, 270, 60, 60, "white", "")), cone(780, 300), p("a", 220, 300), p("a", 370, 300), arrow([400, 300], [760, 300])
  ]}
},
{
  id: "reaction-drop", name: "Reaction Ball Drop", kind: "classic", also: ["Reaction catch", "Drop and catch"],
  tagline: "A partner drops a ball or beanbag without warning. Catch it before the second bounce.",
  grades: ["35", "68", "912"], skills: ["throwcatch", "balance"], equipment: ["balls", "beanbags"], group: ["partners"], space: ["gym", "small"], seasons: ["any"],
  minutes: 6, intensity: 1, players: "Pairs",
  standards: [1, 2],
  ican: ["I can react quickly and move my hands to a catch.", "I can explain reaction time."],
  question: "How can you improve your reaction time?",
  setup: ["Partners face each other. One holds a ball in each hand at shoulder height."],
  play: [
    "The dropper lets go of one ball without warning.",
    "The catcher reacts and catches before the second bounce (or before it lands, for beanbags).",
    "10 drops, then switch.",
    "Ruler version: catch a dropped ruler and measure reaction distance."
  ],
  cues: ["Ready position, hands low.", "Eyes on both hands.", "Move feet, not just hands."],
  safety: ["Soft balls.", "Enough space between pairs."],
  variations: {
    easier: "Allow two bounces.",
    harder: "Catch with one hand, or turn around on 'go' then catch.",
    small: "Seated version with beanbags dropped on a desk.",
    inclusive: "Bell ball, larger ball, or rolling version on a table."
  },
  lookfors: ["Quick reaction", "Ready position", "Explains reaction time"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [p("a", 420, 300), p("b", 580, 300), ball(560, 260), ball(600, 260), arrow([560, 270], [520, 340])]}
},
{
  id: "stretch-circle", name: "Stretch and Hold Circle", kind: "classic", also: ["Cool-down stretches", "Static stretch circle"],
  tagline: "A student-led cool-down circle. Each leader picks a stretch and the circle holds it for 15 seconds.",
  grades: ["k2", "35", "68", "912"], skills: ["balance", "fitness"], equipment: ["cards"], group: ["whole"], space: ["gym", "small", "outdoor"], seasons: ["any"],
  minutes: 5, intensity: 1, players: "Whole class",
  standards: [2, 4],
  ican: ["I can hold a stretch without bouncing.", "I can name the muscle being stretched."],
  question: "Why do we stretch after exercise?",
  setup: ["Class sits or stands in a circle. Stretch cards in the middle."],
  play: [
    "A leader picks a card and leads the stretch.",
    "Hold for 15 seconds while the class counts slowly.",
    "The leader names the muscle being stretched.",
    "The next leader is the student to the right."
  ],
  cues: ["Stretch to tension, not pain.", "Breathe slowly.", "No bouncing."],
  safety: ["Gentle holds only."],
  variations: {
    easier: "Teacher leads with pictures.",
    harder: "Students explain why each stretch helps a sport.",
    small: "Chair stretches.",
    inclusive: "Seated versions of each card."
  },
  lookfors: ["Holds without bouncing", "Names muscles", "Leads clearly"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [
    ...Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return p("a", 500 + 200 * Math.cos(a), 300 + 200 * Math.sin(a)); }), zone(450, 260, 100, 80, "white", "Cards")
  ]}
},

/* ---------- Jump rope and juggling ---------- */
{
  id: "rope-skill-ladder", name: "Jump Rope Skill Ladder", kind: "classic", also: ["Jump rope levels", "Jump rope challenges"],
  tagline: "Climb a ladder of jump rope skills from basic bounce to double unders, at your own pace.",
  grades: ["35", "68", "912"], skills: ["rope", "fitness"], equipment: ["ropes", "cards"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Whole class, one rope each",
  standards: [1, 4],
  ican: ["I can do 10 jumps in a row of a skill.", "I can set a goal and work toward it."],
  question: "How do you get better at a hard skill?",
  setup: ["Post a skill ladder: basic bounce, alternate foot, skier, bell, side swing, criss-cross, backward, double under.", "Each student has a rope and a checklist."],
  play: [
    "Practice a skill until you can do 10 in a row, then check it off.",
    "Move to the next rung.",
    "Every 4 minutes, stop for a 1 minute show-a-friend.",
    "Track progress across lessons."
  ],
  cues: ["Wrists turn the rope.", "Small jumps.", "Elbows in."],
  safety: ["A rope length plus one step of space.", "Ropes down when not jumping."],
  variations: {
    easier: "Jump over a rope on the floor.",
    harder: "Add 30 second speed counts.",
    small: "Imaginary rope skills.",
    inclusive: "Swing the rope beside the body, or use a split rope."
  },
  lookfors: ["Rhythm", "Wrist turning", "Progress on ladder"],
  whistle: {sport: "boxing", note: "Boxers use rope skills for footwork."}, guide: "cats/boxing",
  diagram: {court: "open", els: [
    ...[[240, 220], [440, 220], [640, 220], [840, 220], [340, 420], [540, 420], [740, 420]].flatMap(([x, y]) => [p("a", x, y), {t: "rope", x, y}])
  ]}
},
{
  id: "partner-rope", name: "Partner Rope Jumping", kind: "classic", also: ["Two in a rope", "Buddy jumping"],
  tagline: "Two jumpers share one rope: side by side, face to face, or one turning for both.",
  grades: ["35", "68", "912"], skills: ["rope", "coop"], equipment: ["ropes"], group: ["partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Pairs",
  standards: [1, 3],
  ican: ["I can match my partner's rhythm.", "I can communicate a count."],
  question: "How do partners stay in rhythm?",
  setup: ["Pairs with one longer rope."],
  play: [
    "Face to face: one turns, both jump.",
    "Side by side: each holds one handle and turns with the outside hand.",
    "Jump in: the partner enters the turning rope from the front.",
    "Create a 4 move partner routine."
  ],
  cues: ["Count out loud together.", "Small jumps.", "Stay close."],
  safety: ["Space between pairs.", "Stop the rope if someone trips."],
  variations: {
    easier: "Swing the rope slowly as a pendulum.",
    harder: "Add turns or switch places while jumping.",
    small: "Partner clapping patterns as a rhythm drill.",
    inclusive: "One partner turns while the other jumps or taps the rope."
  },
  lookfors: ["Shared rhythm", "Communication", "Creative routine"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [p("a", 470, 300), p("b", 530, 300), {t: "oval", x: 500, y: 300, rx: 90, ry: 80}, text(500, 450, "Count together")]}
},
{
  id: "jump-the-creek", name: "Jump the Creek", kind: "classic", also: ["Jump the River", "Creek jump"],
  tagline: "Jump across the creek between two ropes. Each round the creek gets a little wider.",
  grades: ["k2"], skills: ["locomotor", "rope"], equipment: ["ropes"], group: ["small"], space: ["gym", "outdoor"], seasons: ["any", "spring"],
  minutes: 8, intensity: 2, players: "Groups of 4 to 6",
  standards: [1, 4],
  ican: ["I can jump and land on two feet.", "I can choose a creek width that challenges me."],
  question: "How do your arms help you jump farther?",
  setup: ["Lay two ropes in a V shape so the creek is narrow at one end and wide at the other."],
  play: [
    "Students jump across at the narrow end.",
    "Each successful jump, move one step toward the wider end.",
    "Landing in the creek is fine: try again at the same spot.",
    "Try different jumps: hop, leap, jump and turn."
  ],
  cues: ["Swing your arms back, then forward.", "Bend your knees to land.", "Land on two feet."],
  safety: ["Soft landings.", "One jumper at a time per spot."],
  variations: {
    easier: "Narrow creek only.",
    harder: "Standing long jump measurement.",
    small: "Jump over a line of tape.",
    inclusive: "Step across, or wheel through a gap of cones."
  },
  lookfors: ["Arm swing", "Two foot landing", "Chooses challenge"],
  whistle: {sport: "high-jump", note: "See how jumpers take off and land in track and field."}, guide: "cats/high-jump",
  diagram: {court: "open", els: [line(200, 260, 800, 180), line(200, 340, 800, 420), p("a", 260, 230), arrow([260, 240], [260, 360]), p("a", 600, 180), text(500, 300, "Creek")]}
},
{
  id: "rope-routine", name: "Jump Rope Routine Showcase", kind: "classic", also: ["Jump rope to music", "Rope routine"],
  tagline: "Groups combine rope skills into a short routine to music and perform it for the class.",
  grades: ["35", "68", "912"], skills: ["rope", "dance", "coop"], equipment: ["ropes", "music"], group: ["small"], space: ["gym"], seasons: ["any", "endyear"],
  minutes: 25, intensity: 2, players: "Groups of 3 or 4",
  standards: [1, 3, 4],
  ican: ["I can link rope skills in time with music.", "I can give and take feedback."],
  question: "What makes a performance fun to watch?",
  setup: ["Each group has ropes and a 32 count plan sheet."],
  play: [
    "Groups pick 4 to 6 skills and order them across 32 counts.",
    "Include a start pose, a group moment, and an end pose.",
    "Practice with music for 10 minutes.",
    "Perform. Audience gives one glow and one grow."
  ],
  cues: ["Count the music in eights.", "Same skill, same time.", "Smile and finish strong."],
  safety: ["Space between groups."],
  variations: {
    easier: "16 counts and two skills.",
    harder: "Include a long rope section.",
    small: "Rope-free routine with arm patterns.",
    inclusive: "Roles: performer, counter, or music director."
  },
  lookfors: ["Skills on the beat", "Group unison", "Feedback quality"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    ...[[360, 280], [500, 280], [640, 280]].flatMap(([x, y]) => [p("a", x, y), {t: "rope", x, y}]), ...many("help", [[300, 500], [400, 500], [500, 500], [600, 500], [700, 500]]), text(500, 120, "Perform")
  ]}
},
{
  id: "beanbag-juggling", name: "Beanbag Juggling Ladder", kind: "classic", also: ["Learn to juggle balls", "Three ball juggling"],
  tagline: "After scarves, move to beanbags: one, two, then a three-bag cascade.",
  grades: ["68", "912"], skills: ["throwcatch"], equipment: ["beanbags"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 15, intensity: 1, players: "Whole class, 3 beanbags each",
  standards: [1, 4],
  ican: ["I can toss in an arc from hand to hand.", "I can keep practicing a hard skill."],
  question: "How does breaking a skill into steps help?",
  setup: ["Each student has 3 beanbags. Stand facing a wall for a backstop."],
  play: [
    "Step 1: one bag, arc from hand to hand at eye height.",
    "Step 2: two bags, toss, toss, catch, catch.",
    "Step 3: three bags, start with two in one hand, toss when each bag peaks.",
    "Record your best count."
  ],
  cues: ["Arc peaks at eye level.", "Toss on the peak.", "Elbows at your sides."],
  safety: ["Space to step forward."],
  variations: {
    easier: "Scarves first.",
    harder: "Juggling tricks: reverse cascade, under the leg.",
    small: "Seated juggling.",
    inclusive: "One-hand two-bag juggling, or partner juggling."
  },
  lookfors: ["Consistent arc", "Timing", "Persistence"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [p("a", 500, 380), bag(420, 220, "red"), bag(580, 200, "blue"), bag(500, 280, "green"), arrow([440, 340], [500, 200], [560, 330])]}
},
{
  id: "wall-bounce-juggle", name: "Wall Bounce Juggle", kind: "classic", also: ["Ball bounce juggling", "Wall ball juggling"],
  tagline: "Juggle tennis balls off a wall: bounce, catch, and keep the rhythm going.",
  grades: ["35", "68", "912"], skills: ["throwcatch"], equipment: ["balls"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Whole class along a wall",
  standards: [1, 4],
  ican: ["I can throw and catch off a wall with rhythm.", "I can track a ball with my eyes."],
  question: "How does rhythm help hand-eye coordination?",
  setup: ["Students face a wall from 2 big steps with 1 or 2 tennis balls."],
  play: [
    "One ball: throw underhand at the wall, catch with the same hand. Then the other hand.",
    "Cross: throw with the right, catch with the left.",
    "Two balls: throw one, then the second as the first returns.",
    "Count longest streak."
  ],
  cues: ["Same height every throw.", "Watch the ball into your hand.", "Soft hands."],
  safety: ["Space between students along the wall."],
  variations: {
    easier: "Allow a floor bounce.",
    harder: "Three balls, or alternate hands each throw.",
    small: "Table bounce version.",
    inclusive: "Larger ball, closer to the wall, and a floor bounce."
  },
  lookfors: ["Consistent throws", "Tracking", "Two-ball rhythm"],
  whistle: {sport: "squash", note: "Squash players read balls off walls."}, guide: "ref/point",
  diagram: {court: "open", els: [{t: "line", x1: 200, y1: 80, x2: 800, y2: 80}, ...many("a", [[300, 300], [500, 300], [700, 300]]), pass([500, 290], [500, 90]), pass([510, 90], [520, 290])]}
},

/* ---------- Dance and rhythm ---------- */
{
  id: "cup-rhythms", name: "Cup Rhythm Game", kind: "classic", also: ["Cup game", "Cup rhythm pass"],
  tagline: "Tap, clap, and pass a plastic cup in a rhythm pattern around the circle.",
  grades: ["35", "68", "912"], skills: ["dance", "coop"], equipment: ["cups"], group: ["small", "whole"], space: ["small", "gym"], seasons: ["any"],
  minutes: 12, intensity: 1, players: "Circles of 6 to 10, one cup each",
  standards: [1, 3],
  ican: ["I can keep a steady beat with my hands.", "I can pass on time with my group."],
  question: "How does a group stay together on the beat?",
  setup: ["Students sit in a circle on the floor or at tables, each with a plastic cup upside down."],
  play: [
    "Teach a 12 count pattern: clap, clap, tap the cup top 3 times, clap, lift the cup, tap it down, clap, pick it up, tap the opening on the other hand, place it down to the right.",
    "Learn it slowly with counting.",
    "When ready, everyone passes to the right on the last beat.",
    "Speed up gradually, then try a group-created pattern."
  ],
  cues: ["Say the counts.", "Pass on the last beat.", "Keep going after a mistake."],
  safety: ["Plastic cups only."],
  variations: {
    easier: "Clap and tap only, no passing.",
    harder: "Two patterns at once, half the circle each.",
    small: "Built for classrooms.",
    inclusive: "Tap and clap without passing, or tap on a drum."
  },
  lookfors: ["Steady beat", "Pattern accuracy", "Group timing"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return p("a", 500 + 180 * Math.cos(a), 300 + 180 * Math.sin(a)); }),
    ...Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return {t: "spot", x: 500 + 130 * Math.cos(a), y: 300 + 130 * Math.sin(a), c: "red"}; }),
    arrow([630, 300], [590, 390])
  ]}
},
{
  id: "line-dance-basics", name: "Line Dance Basics", kind: "classic", also: ["Line dancing PE", "Grapevine dance"],
  tagline: "Learn the grapevine, step touch, kick ball change, and a quarter turn, then link them into a 32 count dance.",
  grades: ["35", "68", "912"], skills: ["dance"], equipment: ["music"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Whole class in lines",
  standards: [1, 4],
  ican: ["I can perform basic line dance steps on the beat.", "I can link steps into a pattern."],
  question: "Why do people around the world dance in groups?",
  setup: ["Students stand in staggered lines facing the front. Music at about 110 to 120 beats per minute."],
  play: [
    "Teach steps one at a time: step touch (4 counts), grapevine right and left (8 counts), kick ball change (2 counts), walk forward and back (8 counts), quarter turn.",
    "Link into 32 counts and repeat facing each wall.",
    "Groups create their own 16 count addition."
  ],
  cues: ["Count 5, 6, 7, 8 to start.", "Small steps.", "Eyes up, not on your feet."],
  safety: ["Space to step side to side."],
  variations: {
    easier: "Only step touch and walks.",
    harder: "Add a pivot turn and a jazz box.",
    small: "In-place arm and step patterns.",
    inclusive: "Seated arm versions of every step."
  },
  lookfors: ["On the beat", "Correct steps", "Smooth transitions"],
  whistle: null, guide: "ref/point",
  diagram: {court: "gym", els: [
    ...[200, 330, 460].flatMap(y => [250, 400, 550, 700].map(x => p("a", x + (y === 330 ? 70 : 0), y))), arrow([250, 200], [340, 200]), text(500, 560, "Grapevine right, grapevine left")
  ]}
},
{
  id: "square-dance-basics", name: "Square Dance Basics", kind: "classic", also: ["Square dancing", "Square dance calls"],
  tagline: "Four couples in a square learn the classic calls: honor your partner, do-si-do, promenade, and swing.",
  grades: ["35", "68", "912"], skills: ["dance", "coop"], equipment: ["music"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 25, intensity: 2, players: "Squares of 8",
  standards: [1, 3],
  ican: ["I can respond to a call with the right move.", "I can dance respectfully with any partner."],
  question: "How does a dance help people connect?",
  setup: ["Squares of 4 couples facing the center. Use instrumental music with a steady beat."],
  play: [
    "Teach calls: honor your partner (bow), honor your corner, circle left and right, do-si-do (pass back to back), allemande left (turn your corner by the left hand), promenade (walk with partner around the square), swing your partner (elbow turn).",
    "The caller strings calls together. Start slow.",
    "Students take turns as the caller."
  ],
  cues: ["Listen to the caller.", "Small steps, stay in the square.", "Return home after each figure."],
  safety: ["Elbow turns, no spinning fast.", "Hold hands gently."],
  variations: {
    easier: "Use only 4 calls.",
    harder: "Students write and call a new figure.",
    small: "Partner calls in place.",
    inclusive: "Elbow or scarf connections, and seated dancers in a square with arm calls."
  },
  lookfors: ["Responds to calls", "Returns home", "Respects partners"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    p("a", 460, 160), p("b", 540, 160), p("a", 640, 260), p("b", 640, 340), p("a", 540, 440), p("b", 460, 440), p("a", 360, 340), p("b", 360, 260),
    arrow([460, 180], [420, 240], [380, 320])
  ]}
},
{
  id: "virginia-reel", name: "Virginia Reel", kind: "classic", also: ["Reel dance", "Contra dance for kids"], origin: "An American folk dance with roots in English and Scottish country dances.",
  tagline: "Two lines face each other. The head couple sashays down the middle while everyone does the figures.",
  grades: ["35", "68"], skills: ["dance", "coop"], equipment: ["music"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Lines of 5 or 6 couples",
  standards: [1, 3],
  ican: ["I can perform a sequence of folk dance figures.", "I can describe where a dance comes from."],
  question: "What do folk dances tell us about history?",
  setup: ["Two lines facing each other, partners across. The couple nearest the music is the head couple."],
  play: [
    "Forward and back (8 counts), right hand turn, left hand turn, two hand turn, do-si-do.",
    "Head couple sashays down the middle and back.",
    "Reel: head couple turns each person down the line.",
    "Cast off: lines follow the leaders around, the head couple forms an arch at the bottom, and everyone passes under. A new head couple begins."
  ],
  cues: ["Count the eights.", "Small slides.", "Help new head couples."],
  safety: ["Gentle hand turns.", "Duck low through the arch."],
  variations: {
    easier: "Skip the reel figure.",
    harder: "Faster music and full reel figures.",
    small: "Hand figures seated across a table.",
    inclusive: "Scarf connections and a route that avoids the arch for wheelchair users."
  },
  lookfors: ["Figures in order", "On the beat", "Explains origin"],
  whistle: null, guide: "ref/point",
  diagram: {court: "gym", els: [...[220, 340, 460, 580, 700].map(x => p("a", x, 220)), ...[220, 340, 460, 580, 700].map(x => p("b", x, 380)), arrow([240, 270], [680, 270]), text(160, 300, "Head")]}
},
{
  id: "hora", name: "Hora", kind: "classic", also: ["Hora circle dance", "Horah"], origin: "A circle dance found across the Balkans and in Israeli and Jewish celebrations.",
  tagline: "Join hands in a circle and move together with a simple side step and kick pattern.",
  grades: ["k2", "35", "68"], skills: ["dance", "coop"], equipment: ["music"], group: ["whole"], space: ["gym"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Whole class in one or two circles",
  standards: [1, 3],
  ican: ["I can do a repeating step pattern in a circle.", "I can describe where a dance comes from."],
  question: "Why do many cultures dance in circles?",
  setup: ["Students form a circle holding hands or shoulders."],
  play: [
    "Basic step moving to the right: step right, cross left behind, step right, hop or kick left, step left, kick right.",
    "Repeat slowly with counting, then with music.",
    "Add moving into the center with arms up and back out.",
    "Talk about celebrations where the dance is done."
  ],
  cues: ["Step, behind, step, kick.", "Small steps keep the circle round.", "Smile and look at each other."],
  safety: ["Light hand holds.", "Slow tempo first."],
  variations: {
    easier: "Walk to the right with a kick every fourth beat.",
    harder: "Faster tempo and a second circle moving the opposite way.",
    small: "Seated arm and tap version.",
    inclusive: "Students may hold a scarf link, and the circle travels at a wheelchair-friendly pace."
  },
  lookfors: ["Pattern correct", "Circle stays together", "Explains origin"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [
    ...Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return p("a", 500 + 200 * Math.cos(a), 300 + 200 * Math.sin(a)); }), {t: "circle", x: 500, y: 300, r: 200, c: "white", dash: true}, arrow([700, 300], [660, 420])
  ]}
},
{
  id: "jarabe-tapatio", name: "Mexican Hat Dance (Jarabe Tapatio)", kind: "classic", also: ["Jarabe Tapatio", "Hat dance"], origin: "A folk dance from Jalisco, Mexico, often called the national dance of Mexico.",
  tagline: "Heel-toe stamping steps around a hat, then a partner turn. A joyful folk dance with a fast beat.",
  grades: ["k2", "35", "68"], skills: ["dance"], equipment: ["music"], group: ["partners", "whole"], space: ["gym"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Pairs in a circle",
  standards: [1, 3],
  ican: ["I can do heel taps on the beat.", "I can describe where a dance comes from."],
  question: "How can dance celebrate a culture?",
  setup: ["Pairs face each other in a large circle. A hat or hoop between each pair (optional)."],
  play: [
    "Part A: heel taps, right, left, right, then clap twice. Repeat.",
    "Part B: hook right elbows and skip around, then switch to left elbows.",
    "Repeat A and B, then move to a new partner.",
    "Share where the dance comes from."
  ],
  cues: ["Hop and tap heels.", "Clap on 'olé.'", "Light skips."],
  safety: ["Gentle elbow hooks."],
  variations: {
    easier: "Toe taps in place.",
    harder: "Dance around the hat with partners in a circle formation.",
    small: "Seated heel taps and claps.",
    inclusive: "Tap with hands on knees, and partners may connect with a scarf."
  },
  lookfors: ["Heel taps on beat", "Partner turns", "Explains origin"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [p("a", 420, 300), p("b", 580, 300), hoop(500, 300, "red"), p("a", 420, 460), p("b", 580, 460), hoop(500, 460, "red")]}
},
{
  id: "create-a-dance", name: "Create-a-Dance", kind: "classic", also: ["Choreography project", "Make up a dance"],
  tagline: "Groups build an original 32 count dance using movement concepts: levels, pathways, and speed.",
  grades: ["35", "68", "912"], skills: ["dance", "coop"], equipment: ["music", "cards"], group: ["small"], space: ["gym"], seasons: ["any", "endyear"],
  minutes: 30, intensity: 2, players: "Groups of 4 or 5",
  standards: [1, 3, 4],
  ican: ["I can use levels, pathways, and speeds in a dance.", "I can contribute ideas to my group."],
  question: "How do movement concepts make a dance interesting?",
  setup: ["Each group draws 3 concept cards (high level, curved pathway, slow motion) and picks a song."],
  play: [
    "Groups create 32 counts that include all 3 concept cards.",
    "Every member creates at least one 8 count.",
    "Rehearse with music.",
    "Perform. The audience names the concepts they saw."
  ],
  cues: ["Use all levels.", "Start and end with a pose.", "Count in eights."],
  safety: ["Space between groups.", "No lifts."],
  variations: {
    easier: "16 counts and 1 card.",
    harder: "Add canon (one after another) and unison sections.",
    small: "Upper body dance at desks.",
    inclusive: "Movement choices can be arms, head, or wheelchair pathways."
  },
  lookfors: ["Uses concepts", "Every member contributes", "Performs with confidence"],
  whistle: null, guide: "ref/point",
  diagram: {court: "open", els: [...many("a", [[360, 260], [460, 220], [560, 260], [660, 220]]), arrow([360, 260], [420, 340], [500, 300]), text(500, 460, "Levels, pathways, speed")]}
},
{
  id: "bucket-drumming", name: "Bucket Drumming Fitness", kind: "classic", also: ["Drum fitness", "Cardio drumming", "Pool noodle drumming"],
  tagline: "Drum on buckets or exercise balls with pool noodle sticks, mixing rhythm patterns with squats and lunges.",
  grades: ["k2", "35", "68", "912"], skills: ["dance", "fitness"], equipment: ["drums", "noodles", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Whole class, one drum each",
  standards: [1, 2],
  ican: ["I can keep a steady beat while moving.", "I can raise my heart rate through rhythm."],
  question: "How does music help us exercise longer?",
  setup: ["Each student has an upside-down bucket (or an exercise ball in a laundry basket) and two cut pool noodles."],
  play: [
    "Teach patterns: 4 hits center, 4 hits on the side, tap the sticks together, drum above the head.",
    "Add body moves: squat and hit, step out and hit, march while drumming.",
    "Follow the leader to music, then student leaders.",
    "Groups create an 8 count pattern."
  ],
  cues: ["Feel the beat.", "Big arms, soft hits.", "Squat with chest up."],
  safety: ["Space so sticks do not hit others."],
  variations: {
    easier: "Only center hits and claps.",
    harder: "Longer patterns and faster music.",
    small: "Drum on desks with pencils.",
    inclusive: "Fully seated drumming works for everyone."
  },
  lookfors: ["Steady beat", "Moves with rhythm", "Leads patterns"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "open", els: [...[[260, 240], [440, 240], [620, 240], [800, 240], [350, 420], [530, 420], [710, 420]].flatMap(([x, y]) => [zone(x - 25, y + 20, 50, 40, "white", ""), p("a", x, y)])]}
},

/* ---------- Fitness and strength basics ---------- */
{
  id: "squat-form-stations", name: "Squat Form Stations", kind: "classic", also: ["How to squat", "Squat technique"],
  tagline: "Learn safe squat form through stations: box squats, goblet squats, wall sits, and partner checks.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["weights", "cards"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Groups of 3 or 4",
  standards: [2, 4],
  ican: ["I can perform a squat with safe form.", "I can give a partner a form cue."],
  question: "Why does form matter more than weight?",
  setup: ["Four stations with cue cards: box squat to a bench, goblet squat with a light weight, wall sit, partner form check."],
  play: [
    "Rotate every 4 minutes.",
    "At each station do 2 sets of 8 to 10 reps (or a 30 second wall sit).",
    "Partners check: feet shoulder width, knees over toes, chest up, hips back.",
    "Record one personal cue to remember."
  ],
  cues: ["Sit back like into a chair.", "Chest up, eyes forward.", "Push through the heels."],
  safety: ["Light weights only.", "Stop if anything hurts."],
  variations: {
    easier: "Bodyweight box squats only.",
    harder: "Tempo squats (3 seconds down) and split squats.",
    small: "Chair sit to stands.",
    inclusive: "Seated leg press with a band, or chair-supported squats."
  },
  lookfors: ["Safe form", "Gives cues", "Controlled reps"],
  whistle: {sport: "weightlifting", note: "See how weightlifters squat in competition."}, guide: "cats/weightlifting",
  diagram: {court: "gym", els: [
    zone(80, 80, 380, 200, "blue", "Box squat"), zone(540, 80, 380, 200, "blue", "Goblet squat"), zone(80, 320, 380, 200, "blue", "Wall sit"), zone(540, 320, 380, 200, "blue", "Partner check"),
    ...many("a", [[220, 200], [300, 200], [680, 200], [760, 200], [220, 440], [680, 440], [760, 440]]), arrow([460, 180], [540, 180])
  ]}
},
{
  id: "pushup-progression", name: "Push-Up Progressions", kind: "classic", also: ["Push-up levels", "How to do a push-up"],
  tagline: "From wall push-ups to full push-ups: find your level and climb as you get stronger.",
  grades: ["35", "68", "912"], skills: ["fitness"], equipment: ["mats", "cards"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Whole class",
  standards: [2, 4],
  ican: ["I can do a push-up with a straight body at my level.", "I can track my progress."],
  question: "How does starting at the right level help you improve?",
  setup: ["Post a ladder: wall push-up, incline on a bench, knee push-up, full push-up, push-up with a pause."],
  play: [
    "Students test which level they can do 8 good reps at.",
    "Do 3 sets at that level, resting 45 seconds.",
    "When 12 good reps are easy, try the next level.",
    "Log level and reps each week."
  ],
  cues: ["Straight line head to heels.", "Hands under shoulders.", "Chest to fist height."],
  safety: ["Stop when form breaks.", "Mats for knees."],
  variations: {
    easier: "Wall push-ups only.",
    harder: "Decline push-ups or clap push-ups.",
    small: "Wall or desk push-ups.",
    inclusive: "Seated chest press with a band or wheelchair push-ups on armrests."
  },
  lookfors: ["Body line", "Range of motion", "Logs progress"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [...["Wall", "Incline", "Knee", "Full"].map((s, i) => zone(140 + i * 190, 220, 160, 140, "white", s)), ...many("a", [[220, 320], [410, 320], [600, 320], [790, 320]])]}
},
{
  id: "band-circuit", name: "Resistance Band Circuit", kind: "classic", also: ["Band workout", "Resistance band exercises"],
  tagline: "Rows, presses, and leg work with resistance bands. Strength training that fits any space.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["bands", "cards"], group: ["whole", "partners"], space: ["gym", "small"], seasons: ["any"],
  minutes: 20, intensity: 2, players: "Whole class or pairs",
  standards: [2, 4],
  ican: ["I can perform band exercises with control.", "I can name the main muscle worked."],
  question: "How can you train strength without a weight room?",
  setup: ["Each student has a band. Post 6 exercise cards: band row, chest press, overhead press, squat, glute bridge, lateral walk."],
  play: [
    "40 seconds work, 20 seconds rest, at each exercise.",
    "Two rounds.",
    "Partners check form and name the muscle.",
    "Students choose band strength by color."
  ],
  cues: ["Slow on the way back.", "Shoulders down.", "Stand tall."],
  safety: ["Check bands for tears.", "Never point a stretched band at anyone."],
  variations: {
    easier: "Lighter bands and 30 seconds work.",
    harder: "Heavier bands and three rounds.",
    small: "Seated band exercises.",
    inclusive: "Every exercise can be done seated, with bands anchored to a chair."
  },
  lookfors: ["Controlled reps", "Names muscles", "Safe handling"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [...many("a", [[240, 220], [440, 220], [640, 220], [840, 220], [340, 420], [540, 420], [740, 420]]), text(500, 90, "40 seconds work, 20 rest")]}
},
{
  id: "amrap-challenge", name: "AMRAP Challenge", kind: "classic", also: ["As many rounds as possible", "AMRAP workout"],
  tagline: "Complete as many rounds as possible of a short circuit in a set time, then try to beat your score.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["cones", "cards"], group: ["whole"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 3, players: "Whole class",
  standards: [2, 4],
  ican: ["I can pace myself through a timed workout.", "I can compare my score to my last score."],
  question: "How do you pace yourself to finish strong?",
  setup: ["Post a circuit: 10 squats, 8 push-ups, 6 lunges each leg, 20 second plank. Each student has a score card."],
  play: [
    "Set a 7 minute timer.",
    "Complete the circuit in order as many times as possible.",
    "Count rounds plus extra reps.",
    "Repeat the same AMRAP in a later class to measure progress."
  ],
  cues: ["Start steady.", "Form first.", "Breathe through each set."],
  safety: ["Water ready.", "Easier versions encouraged."],
  variations: {
    easier: "5 minutes and fewer reps.",
    harder: "10 minutes with a 100 m run added.",
    small: "Classroom-friendly exercises.",
    inclusive: "Seated circuit, scored on effort."
  },
  lookfors: ["Steady pace", "Safe form", "Tracks progress"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "gym", els: [...cones([[200, 150], [800, 150], [800, 450], [200, 450]]), arrow([240, 150], [760, 150]), arrow([800, 190], [800, 410]), arrow([760, 450], [240, 450]), p("a", 500, 120), p("a", 820, 300)]}
},
{
  id: "emom-challenge", name: "EMOM Challenge", kind: "classic", also: ["Every minute on the minute", "EMOM workout"],
  tagline: "Each minute, do a set number of reps. The time left over is your rest.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["cards", "music"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 12, intensity: 2, players: "Whole class",
  standards: [2, 4],
  ican: ["I can finish my reps within each minute.", "I can choose reps that fit my fitness."],
  question: "How does working and resting on a clock help training?",
  setup: ["A visible timer. Choose 2 or 3 exercises that alternate each minute."],
  play: [
    "Minute 1: 10 squats. Minute 2: 8 push-ups. Minute 3: 20 mountain climbers. Repeat for 9 or 12 minutes.",
    "Rest for the rest of each minute.",
    "If you cannot finish in the minute, lower the reps next round."
  ],
  cues: ["Start on the minute.", "Quality reps.", "Use the rest."],
  safety: ["Choose reps you can finish.", "Water breaks."],
  variations: {
    easier: "Fewer reps and 6 minutes.",
    harder: "Add a fourth exercise or higher reps.",
    small: "Desk-friendly exercises.",
    inclusive: "Seated exercises, reps set by each student."
  },
  lookfors: ["Finishes within the minute", "Adjusts reps", "Safe form"],
  whistle: null, guide: "ref/whistle",
  diagram: {court: "open", els: [zone(400, 60, 200, 100, "white", "0:45"), ...many("a", [[260, 320], [420, 320], [580, 320], [740, 320]])]}
},
{
  id: "medicine-ball-partner", name: "Partner Medicine Ball Passes", kind: "classic", also: ["Medicine ball workout", "Med ball partner exercises"],
  tagline: "Chest passes, overhead throws, and twist passes with a partner to build power and core strength.",
  grades: ["68", "912"], skills: ["fitness", "throwcatch"], equipment: ["weights"], group: ["partners"], space: ["gym", "outdoor"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Pairs",
  standards: [1, 2, 4],
  ican: ["I can throw a medicine ball using my legs and core.", "I can catch safely by absorbing force."],
  question: "How do legs and core create throwing power?",
  setup: ["Pairs 2 to 3 steps apart with a light medicine ball (1 to 3 kg) or a weighted ball."],
  play: [
    "Chest pass: 10 reps.",
    "Overhead pass: 10 reps.",
    "Side twist pass: stand side by side, twist and hand off, 10 each way.",
    "Squat to chest pass: squat, then pass as you stand, 10 reps."
  ],
  cues: ["Power from legs.", "Catch and give.", "Tight core."],
  safety: ["Light balls only.", "Catch at chest height, never at the face."],
  variations: {
    easier: "Use a basketball or volleyball.",
    harder: "Add a wall throw for distance.",
    small: "Seated passes.",
    inclusive: "Seated passes or a rolling pass on the floor."
  },
  lookfors: ["Uses legs", "Safe catches", "Controlled throws"],
  whistle: null, guide: "ref/one",
  diagram: {court: "open", els: [p("a", 400, 300), p("b", 600, 300), ball(420, 300), pass([430, 290], [580, 290])]}
},
{
  id: "dumbbell-basics", name: "Dumbbell Basics", kind: "classic", also: ["Intro to weight training", "Weight room basics"],
  tagline: "Learn five foundational lifts with light dumbbells: goblet squat, row, press, deadlift, and lunge.",
  grades: ["912"], skills: ["fitness"], equipment: ["weights", "cards"], group: ["small"], space: ["gym"], seasons: ["any"],
  minutes: 30, intensity: 2, players: "Groups of 3: lifter, spotter, coach",
  standards: [2, 4],
  ican: ["I can perform five lifts with safe form.", "I can explain sets, reps, and rest."],
  question: "What does safe strength training look like?",
  setup: ["Light dumbbells. Five stations with form cards: goblet squat, one arm row, overhead press, Romanian deadlift, reverse lunge."],
  play: [
    "Groups rotate every 5 minutes.",
    "Lifter does 2 sets of 8. Coach reads cues. Spotter watches form.",
    "Rotate roles each set.",
    "Finish with a short quiz on sets, reps, and rest."
  ],
  cues: ["Neutral spine.", "Control both ways.", "Light weight, perfect form."],
  safety: ["Teacher demonstrates first.", "Light weights only, no maxing out."],
  variations: {
    easier: "Bodyweight versions.",
    harder: "Add a written program for 4 weeks.",
    small: "Water bottle weights.",
    inclusive: "Seated presses and rows, with bands instead of weights."
  },
  lookfors: ["Safe form", "Uses cues", "Explains training terms"],
  whistle: {sport: "weightlifting", note: "See how lifts are judged in Olympic weightlifting."}, guide: "cats/weightlifting",
  diagram: {court: "gym", els: [...["Squat", "Row", "Press", "Deadlift", "Lunge"].map((s, i) => zone(60 + i * 186, 220, 170, 160, "blue", s)), ...many("a", [[145, 320], [331, 320], [517, 320], [703, 320], [889, 320]])]}
},
{
  id: "fitt-planner", name: "FITT Workout Planner", kind: "classic", also: ["FITT principle", "Personal fitness plan"],
  tagline: "Plan a week of exercise using frequency, intensity, time, and type, then test one day of the plan.",
  grades: ["68", "912"], skills: ["fitness"], equipment: ["cards"], group: ["partners"], space: ["small", "gym"], seasons: ["any"],
  minutes: 30, intensity: 1, players: "Pairs",
  standards: [2, 4],
  ican: ["I can use FITT to plan exercise.", "I can set a realistic fitness goal."],
  question: "How can you design a plan you will actually follow?",
  setup: ["Each student has a FITT planning sheet with a 7 day grid."],
  play: [
    "Students choose one goal (endurance, strength, flexibility).",
    "Fill in frequency, intensity, time, and type for the week.",
    "Partners review: is it realistic and balanced?",
    "Try day 1 of the plan in class, then revise."
  ],
  cues: ["Start small.", "Mix types of activity.", "Plan rest days."],
  safety: ["Plans approved by the teacher."],
  variations: {
    easier: "Plan 3 days only.",
    harder: "Track for 2 weeks and reflect.",
    small: "Classroom planning only.",
    inclusive: "Plans include activities each student enjoys and can access."
  },
  lookfors: ["Uses FITT terms", "Realistic plan", "Gives feedback"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [...["F", "I", "T", "T"].map((s, i) => zone(200 + i * 160, 180, 140, 140, "yellow", s)), p("a", 400, 440), p("b", 600, 440)]}
},
{
  id: "core-circuit", name: "Core Circuit", kind: "classic", also: ["Ab workout", "Core strength stations"],
  tagline: "Six core stations: dead bug, bird dog, side plank, glute bridge, hollow hold, and plank shoulder taps.",
  grades: ["35", "68", "912"], skills: ["fitness", "balance"], equipment: ["mats", "cards"], group: ["small"], space: ["gym", "small"], seasons: ["any"],
  minutes: 15, intensity: 2, players: "Groups of 3 or 4",
  standards: [2, 4],
  ican: ["I can keep my core tight during each exercise.", "I can explain why core strength matters."],
  question: "How does your core help in sports and daily life?",
  setup: ["Six stations with mats and cards."],
  play: [
    "30 seconds at each station, 15 seconds to rotate.",
    "Two rounds.",
    "Partner coaching: one cue per station."
  ],
  cues: ["Belly button to spine.", "Slow and controlled.", "Breathe, do not hold your breath."],
  safety: ["Stop if the lower back hurts.", "Mats under every station."],
  variations: {
    easier: "20 seconds each.",
    harder: "45 seconds and add weight to bridges.",
    small: "Chair core exercises.",
    inclusive: "Seated core holds and twists."
  },
  lookfors: ["Core engaged", "Controlled movement", "Explains purpose"],
  whistle: {sport: "gymnastics", note: "Gymnasts rely on core strength for every skill."}, guide: "cats/gymnastics",
  diagram: {court: "gym", els: [...[0, 1, 2, 3, 4, 5].map(i => zone(80 + (i % 3) * 300, 100 + Math.floor(i / 3) * 240, 240, 160, "blue", ["Dead bug", "Bird dog", "Side plank", "Bridge", "Hollow", "Taps"][i])), arrow([320, 180], [380, 180])]}
},
{
  id: "mobility-flow", name: "Mobility Flow", kind: "classic", also: ["Mobility routine", "Flexibility flow"],
  tagline: "A follow-along sequence of hip, shoulder, and spine moves that improves range of motion.",
  grades: ["68", "912"], skills: ["balance", "fitness"], equipment: ["mats"], group: ["whole"], space: ["gym", "small"], seasons: ["any"],
  minutes: 10, intensity: 1, players: "Whole class",
  standards: [2, 4],
  ican: ["I can move each joint through a full range with control.", "I can use mobility work to recover."],
  question: "How is mobility different from flexibility?",
  setup: ["Students on mats in rows."],
  play: [
    "Cat and cow, thread the needle, world's greatest stretch, 90 90 hip switches, deep squat hold, shoulder pass-throughs with a band or towel.",
    "Each move for 45 seconds, with slow breathing.",
    "Students rate which joint felt tightest and choose a move for home."
  ],
  cues: ["Move slowly.", "Breathe into the stretch.", "Pain-free range."],
  safety: ["No forcing positions."],
  variations: {
    easier: "Fewer moves, 30 seconds each.",
    harder: "Add a 5 minute personal flow.",
    small: "Chair mobility.",
    inclusive: "Seated mobility versions."
  },
  lookfors: ["Controlled movement", "Breathing", "Self-assessment"],
  whistle: null, guide: "ref/review",
  diagram: {court: "open", els: [...[200, 340, 480].flatMap(y => [260, 440, 620, 800].map(x => zone(x - 40, y - 20, 80, 40, "white", ""))), ...many("a", [[260, 200], [440, 200], [620, 200], [800, 200]])]}
}
);
