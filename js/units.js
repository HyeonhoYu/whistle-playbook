/* Unit plans. Each unit is 4 weeks, 2 lessons a week. Every lesson links to games in the library.
   Lesson fields: focus (what students learn), warm (warm-up game id), games (main game ids), close (closing question).
   Built into /units/ and /units/<id>/ by scripts/build.js. */
const UNITS = [
  {
    id: "moving-safely-k2", band: "k2", title: "Moving Safely in General Space",
    desc: "A 4 week kindergarten to grade 2 PE unit on locomotor skills, personal space, and safe stopping, with 8 lessons linked to ready-to-play games.",
    bigIdea: "Moving well starts with knowing where your body is and where everyone else is.",
    essential: "How do I move fast and still keep myself and my friends safe?",
    standards: [1, 2, 4],
    ican: ["I can walk, jog, skip, gallop, hop, and slide in general space.", "I can stop on the signal with my body under control.", "I can keep my own space bubble and look for open spaces.", "I can move with a friend without bumping."],
    vocab: ["Personal space", "General space", "Pathway", "Level", "Freeze", "Locomotor"],
    weeks: [
      {theme: "My space and your space", lessons: [
        {focus: "Find personal space and freeze on the signal.", warm: "follow-the-leader", games: ["red-light-green-light", "freeze-dance"], close: "What does your space bubble look like when the room is crowded?"},
        {focus: "Walk, jog, and skip in open spaces with heads up.", warm: "high-five-hustle", games: ["four-corners", "pathway-painters"], close: "Where were the open spaces today?"}]},
      {theme: "Pathways and levels", lessons: [
        {focus: "Move in straight, curved, and zigzag pathways.", warm: "animal-walks", games: ["pathway-painters", "follow-the-leader"], close: "Which pathway helped you get away from a crowd?"},
        {focus: "Change levels and directions on a cue.", warm: "simon-says", games: ["animal-walks", "what-time-is-it-mr-fox"], close: "Show me a low level, a middle level, and a high level."}]},
      {theme: "Chase, flee, and dodge", lessons: [
        {focus: "Dodge by changing direction, not by pushing.", warm: "snake-in-the-grass", games: ["freeze-tag", "shadow-patrol"], close: "What did your feet do when a tagger came close?"},
        {focus: "Tag gently with two fingers on the back or shoulder.", warm: "everyones-it-tag", games: ["hospital-tag", "sharks-and-minnows"], close: "What does a safe tag feel like?"}]},
      {theme: "Put it all together", lessons: [
        {focus: "Choose the best locomotor skill for each challenge.", warm: "would-you-rather-move", games: ["obstacle-course"], close: "Which skill was hardest, and how did you practice it?"},
        {focus: "Show safe movement in a whole class game.", warm: "four-corners", games: ["lighthouse-keepers", "number-islands"], close: "How did you help someone stay safe today?"}]}
    ],
    assess: {
      check: ["Stops within 2 steps of the signal", "Keeps space between self and others while moving", "Shows at least 4 locomotor skills with mature form", "Tags gently and follows game boundaries"],
      exit: "Point to a picture: which face shows how you felt about moving safely today?",
      summative: "During lesson 8, observe each student for 1 minute using the checklist above and mark Got it, Getting there, or Not yet."
    }
  },
  {
    id: "toss-catch-roll-k2", band: "k2", title: "Toss, Catch, and Roll",
    desc: "A 4 week K-2 PE unit on underhand tossing, catching, and rolling with beanbags and soft balls, with 8 lessons linked to games.",
    bigIdea: "Good throwing and catching come from eyes on the target and soft hands.",
    essential: "How can I send an object to a target and catch it safely?",
    standards: [1, 2, 4],
    ican: ["I can toss underhand with the opposite foot forward.", "I can catch with soft hands and eyes on the object.", "I can roll a ball to a target.", "I can take turns and share equipment."],
    vocab: ["Underhand", "Target", "Soft hands", "Step and swing", "Follow through", "Track"],
    weeks: [
      {theme: "Tossing to targets", lessons: [
        {focus: "Underhand toss: step with the opposite foot, swing, release at the target.", warm: "high-five-hustle", games: ["color-splash-targets", "paper-ball-toss"], close: "Which foot steps forward when you toss with your right hand?"},
        {focus: "Toss with control to near and far targets.", warm: "beanbag-balance", games: ["cornhole", "color-splash-targets"], close: "What changed when the target moved farther away?"}]},
      {theme: "Catching", lessons: [
        {focus: "Catch scarves and beanbags with soft hands.", warm: "falling-leaves", games: ["falling-leaves", "hot-potato"], close: "What do soft hands look like?"},
        {focus: "Toss and catch with a partner at a short distance.", warm: "echo-partners", games: ["silent-ball", "hot-potato"], close: "How did you help your partner catch?"}]},
      {theme: "Rolling", lessons: [
        {focus: "Roll a ball with a low swing and follow through to the target.", warm: "animal-walks", games: ["bowling"], close: "Where should your hand point after you roll?"},
        {focus: "Roll and toss with accuracy in a team challenge.", warm: "four-corners", games: ["bowling", "snowball-throw-over"], close: "What helped your team knock down more pins?"}]},
      {theme: "Show what you know", lessons: [
        {focus: "Choose toss, roll, or bounce pass for each target station.", warm: "simon-says", games: ["cornhole", "color-splash-targets"], close: "Which way of sending the object was easiest for you?"},
        {focus: "Use tossing and catching in a cooperative game.", warm: "high-five-hustle", games: ["snowball-throw-over", "rhythm-sticks"], close: "How did your team share the equipment?"}]}
    ],
    assess: {
      check: ["Steps with the opposite foot when tossing", "Swings arm back and follows through to target", "Watches the object into the hands", "Catches with hands, not body, most of the time"],
      exit: "Show me with your body: which foot steps forward when you toss?",
      summative: "Station check in lesson 7: 5 tosses to a hoop from 3 meters and 5 partner catches. Record cues seen, not scores."
    }
  },
  {
    id: "balance-rhythm-teamwork-k2", band: "k2", title: "Balance, Rhythm, and Teamwork",
    desc: "A 4 week K-2 PE unit on balance, rhythm, and cooperation with 8 lessons linked to games, dances, and partner challenges.",
    bigIdea: "A steady body and a good partner make every movement easier.",
    essential: "How do I keep my balance and help my group succeed?",
    standards: [1, 3, 4],
    ican: ["I can hold a balance on different body parts for 5 seconds.", "I can move to a steady beat.", "I can work with a partner to solve a challenge.", "I can say something kind to a classmate."],
    vocab: ["Balance", "Base of support", "Beat", "Rhythm", "Cooperate", "Encourage"],
    weeks: [
      {theme: "Steady bodies", lessons: [
        {focus: "Balance on wide and narrow bases of support.", warm: "stretch-circle", games: ["yoga-freeze", "beanbag-balance"], close: "Which balance was harder, wide or narrow? Why?"},
        {focus: "Balance while moving and stopping.", warm: "red-light-green-light", games: ["hopscotch", "paper-plate-skating"], close: "What helps you stay steady on one foot?"}]},
      {theme: "Moving to the beat", lessons: [
        {focus: "Clap, step, and freeze to a steady beat.", warm: "freeze-dance", games: ["rhythm-sticks", "freeze-dance"], close: "How did you know when the beat changed?"},
        {focus: "Learn a simple circle dance from around the world.", warm: "follow-the-leader", games: ["hora", "limbo"], close: "What part of the dance did your group do together?"}]},
      {theme: "Partners", lessons: [
        {focus: "Mirror and echo a partner's movement.", warm: "simon-says", games: ["echo-partners", "penguin-egg-pass"], close: "What made a good leader? A good follower?"},
        {focus: "Pass and share as a team without dropping.", warm: "high-five-hustle", games: ["hoop-pass", "parachute-games"], close: "What words helped your team?"}]},
      {theme: "Team challenges", lessons: [
        {focus: "Solve a group movement challenge together.", warm: "animal-walks", games: ["number-islands", "parachute-games"], close: "How did your group decide what to do?"},
        {focus: "Show balance, rhythm, and kindness in a class celebration.", warm: "stretch-circle", games: ["freeze-dance", "hora"], close: "Tell a friend one thing they did well today."}]}
    ],
    assess: {
      check: ["Holds a still balance for 5 seconds", "Moves in time with the beat most of the time", "Takes turns as leader and follower", "Uses kind words with partners"],
      exit: "Thumbs up, sideways, or down: I helped my team today.",
      summative: "In lesson 8, students show a 3 shape balance sequence with a partner. Observe balance and cooperation."
    }
  },
  {
    id: "invasion-games-35", band: "35", title: "Invasion Games: Pass, Move, Score",
    desc: "A 4 week grades 3 to 5 PE unit on invasion game skills: dribbling, passing, getting open, and defending space, with 8 linked lessons.",
    bigIdea: "Teams keep the ball by passing to open teammates and moving into space.",
    essential: "How does my team keep the ball and move it toward the goal?",
    standards: [1, 2, 3, 4],
    ican: ["I can dribble with my head up.", "I can pass to a teammate who is open.", "I can move to an open space after I pass.", "I can guard a player or a space without contact."],
    vocab: ["Offense", "Defense", "Open space", "Give and go", "Mark", "Transition"],
    weeks: [
      {theme: "Ball control", lessons: [
        {focus: "Dribble with hands while looking up.", warm: "dynamic-warm-up", games: ["dragon-hoard-dribble", "knockout"], close: "Why should your eyes be up while you dribble?"},
        {focus: "Dribble with feet using small touches.", warm: "agility-ladder", games: ["crab-soccer", "world-cup-soccer"], close: "Which part of the foot gave you the most control?"}]},
      {theme: "Passing and getting open", lessons: [
        {focus: "Pass to a teammate who is open and ready.", warm: "orbit-catch", games: ["five-pass-harbor"], close: "How did you know a teammate was open?"},
        {focus: "Give and go: pass, then cut to space.", warm: "shadow-patrol", games: ["five-pass-harbor", "newcomb"], close: "Where did you run after you passed?"}]},
      {theme: "Defending space", lessons: [
        {focus: "Stay between your player and the goal.", warm: "line-tag", games: ["sideline-soccer"], close: "Where should a defender stand?"},
        {focus: "Switch from offense to defense quickly.", warm: "steal-the-bacon", games: ["capture-the-flag"], close: "What did your team do the moment you lost the ball?"}]},
      {theme: "Small sided games", lessons: [
        {focus: "Use passing and space in 3 versus 3 play.", warm: "dynamic-warm-up", games: ["three-on-three-basketball"], close: "Which play worked best for your team?"},
        {focus: "Play fair and include everyone in a class tournament.", warm: "rock-paper-scissors-tag", games: ["floor-hockey", "sideline-soccer"], close: "How did your team make sure everyone touched the ball?"}]}
    ],
    assess: {
      check: ["Dribbles with control and head up", "Passes to an open teammate", "Moves to open space after passing", "Defends without contact and stays goal side"],
      exit: "Draw an X where an open teammate should stand, and an arrow where you go after a pass.",
      summative: "Game play observation in lessons 7 and 8: tally successful passes and moves to space for each student over 3 minutes."
    }
  },
  {
    id: "striking-fielding-35", band: "35", title: "Striking and Fielding",
    desc: "A 4 week grades 3 to 5 PE unit on striking with hands and implements, fielding, and base running, with 8 linked lessons.",
    bigIdea: "Hitting to open space and fielding as a team decide striking and fielding games.",
    essential: "Where should I send the ball, and how does my team stop runners?",
    standards: [1, 2, 3],
    ican: ["I can strike a ball with a paddle or hand using a level swing.", "I can field a rolling ball and throw it to a teammate.", "I can run the bases and make a safe choice.", "I can follow game rules and accept calls."],
    vocab: ["Strike", "Field", "Backup", "Base", "Open space", "Ready position"],
    weeks: [
      {theme: "Striking with hands and paddles", lessons: [
        {focus: "Strike with a flat hand or paddle face toward a target.", warm: "dynamic-warm-up", games: ["four-square", "paddle-ladder"], close: "Where did your paddle face point when the hit went straight?"},
        {focus: "Rally with a partner using controlled hits.", warm: "wall-bounce-juggle", games: ["sky-serve-scramble", "wall-ball"], close: "How did you keep the rally going?"}]},
      {theme: "Fielding", lessons: [
        {focus: "Ready position and fielding grounders.", warm: "reaction-drop", games: ["beat-the-ball"], close: "What does a good ready position look like?"},
        {focus: "Throw to the right base after fielding.", warm: "orbit-catch", games: ["matball", "kickball"], close: "How did you decide where to throw?"}]},
      {theme: "Hitting to space", lessons: [
        {focus: "Aim hits or kicks to open space.", warm: "agility-ladder", games: ["kickball", "rounders"], close: "Where were the gaps in the field?"},
        {focus: "Strike with a bat or long implement with a level swing.", warm: "dynamic-warm-up", games: ["short-cricket"], close: "What helped you make contact?"}]},
      {theme: "Game play", lessons: [
        {focus: "Backing up teammates and communicating in the field.", warm: "reaction-drop", games: ["rounders", "beat-the-ball"], close: "What did you say to your fielders?"},
        {focus: "Play a full striking and fielding game with fair play.", warm: "high-five-hustle", games: ["matball", "short-cricket"], close: "How did your team handle a close call?"}]}
    ],
    assess: {
      check: ["Uses a level swing and watches the ball to contact", "Gets in ready position before each pitch", "Fields and throws to the correct base", "Accepts calls and shows fair play"],
      exit: "Name one place you would hit the ball if the fielders were all on the left side.",
      summative: "Peer checklist in lesson 7: partners watch 5 strikes and mark the cues they see."
    }
  },
  {
    id: "fitness-jump-rope-35", band: "35", title: "Fitness and Jump Rope",
    desc: "A 4 week grades 3 to 5 PE unit on health-related fitness and jump rope skills, with 8 linked lessons and a fitness goal.",
    bigIdea: "Fitness is built a little at a time, and jump rope is a fun way to train the heart.",
    essential: "What can I do every week to make my heart and muscles stronger?",
    standards: [1, 3, 4],
    ican: ["I can name the five parts of health-related fitness.", "I can jump a short rope with a steady rhythm.", "I can find my heart rate before and after activity.", "I can set a small fitness goal and track it."],
    vocab: ["Cardio endurance", "Muscular strength", "Muscular endurance", "Flexibility", "Heart rate", "Goal"],
    weeks: [
      {theme: "What is fitness?", lessons: [
        {focus: "Learn the five parts of health-related fitness through stations.", warm: "dynamic-warm-up", games: ["fitness-bingo"], close: "Which station used your heart the most?"},
        {focus: "Find your pulse before and after a hard effort.", warm: "high-five-hustle", games: ["heart-pump-hustle", "countdown-circuit"], close: "How much did your heart rate change?"}]},
      {theme: "Jump rope basics", lessons: [
        {focus: "Turn and jump a short rope with a two foot jump.", warm: "agility-ladder", games: ["rope-skill-ladder"], close: "Where should your hands be when you turn the rope?"},
        {focus: "Long rope: run in, jump, run out.", warm: "dynamic-warm-up", games: ["long-rope-jumping", "jump-band"], close: "When is the best time to run in?"}]},
      {theme: "Strength and flexibility", lessons: [
        {focus: "Plank, push-up, and core skills with good form.", warm: "stretch-circle", games: ["plank-challenge", "pushup-progression"], close: "What makes a strong plank?"},
        {focus: "Build a workout with a deck of cards.", warm: "dynamic-warm-up", games: ["deck-of-cards-workout", "fitness-dice"], close: "Which exercise would you do more of to get stronger?"}]},
      {theme: "Goals and routines", lessons: [
        {focus: "Create a jump rope routine with a partner.", warm: "rope-recipe", games: ["partner-rope", "rope-routine"], close: "What skill did you add to your routine?"},
        {focus: "Retest and reflect on your fitness goal.", warm: "stretch-circle", games: ["fitness-bingo", "heart-pump-hustle"], close: "Did you meet your goal? What will you try next?"}]}
    ],
    assess: {
      check: ["Names the five parts of health-related fitness", "Jumps a short rope 10 times in a row", "Finds pulse and counts for 15 seconds", "Writes a simple goal and a plan"],
      exit: "Write one exercise for each of: heart, muscles, flexibility.",
      summative: "Students complete a one page fitness goal sheet in lesson 2 and retest in lesson 8."
    }
  },
  {
    id: "invasion-tactics-68", band: "68", title: "Invasion Game Tactics",
    desc: "A 4 week middle school PE unit on invasion game tactics: creating space, support, transition, and team defense, with 8 linked lessons.",
    bigIdea: "Tactics travel: the same ideas about space and support work in soccer, ultimate, handball, and more.",
    essential: "How can my team create and use space to score, and take it away on defense?",
    standards: [1, 2, 3, 4],
    ican: ["I can create space by moving away from defenders.", "I can support the ball carrier with a passing angle.", "I can transition quickly between offense and defense.", "I can use a team defensive plan."],
    vocab: ["Width", "Depth", "Support", "Passing lane", "Zone defense", "Person to person"],
    weeks: [
      {theme: "Creating space", lessons: [
        {focus: "Use width and depth to spread the defense.", warm: "dynamic-warm-up", games: ["five-pass-harbor", "wave-break"], close: "What happened when your team spread out?"},
        {focus: "Cut and clear to open passing lanes.", warm: "agility-ladder", games: ["zone-disc", "ultimate"], close: "How did a cut help a teammate?"}]},
      {theme: "Support and passing", lessons: [
        {focus: "Offer a passing angle within 2 seconds.", warm: "shadow-patrol", games: ["team-handball"], close: "Where is the best place to support a teammate?"},
        {focus: "Make quick, short passes under pressure.", warm: "orbit-catch", games: ["tchoukball", "five-pass-harbor"], close: "When is a short pass better than a long one?"}]},
      {theme: "Defense and transition", lessons: [
        {focus: "Person to person defense and staying goal side.", warm: "line-tag", games: ["gate-rush"], close: "What does goal side mean?"},
        {focus: "Transition in 3 seconds after a turnover.", warm: "steal-the-bacon", games: ["speedball", "flag-football"], close: "What is the first thing you do when your team loses the ball?"}]},
      {theme: "Tactics in games", lessons: [
        {focus: "Plan and run a set play as a team.", warm: "dynamic-warm-up", games: ["flag-football", "ultimate"], close: "Did your play work? Why or why not?"},
        {focus: "Self-officiated tournament with spirit of the game.", warm: "rock-paper-scissors-tag", games: ["ultimate", "team-handball"], close: "How did your team settle a disagreement?"}]}
    ],
    assess: {
      check: ["Moves to open space without the ball", "Supports the ball carrier with a clear passing lane", "Transitions to defense quickly", "Self-officiates fairly and respectfully"],
      exit: "Diagram one set play your team could use, with arrows for movement and dashes for passes.",
      summative: "Game Performance Assessment in lessons 7 and 8: tally decisions (good pass, support move, defensive recovery) for each student."
    }
  },
  {
    id: "net-wall-games-68", band: "68", title: "Net and Wall Games",
    desc: "A 4 week middle school PE unit on net and wall games: ready position, placement, rallies, and doubles strategy, with 8 linked lessons.",
    bigIdea: "Win the point by moving your opponent and covering your own court.",
    essential: "How do I send the ball where my opponent is not, and get back ready?",
    standards: [1, 2, 3],
    ican: ["I can return to ready position after each hit.", "I can place the ball into open space.", "I can serve to start a rally.", "I can communicate with a doubles partner."],
    vocab: ["Ready position", "Rally", "Placement", "Serve", "Doubles", "Base position"],
    weeks: [
      {theme: "Rally skills", lessons: [
        {focus: "Ready position and recovery after each hit.", warm: "dynamic-warm-up", games: ["four-square", "wall-ball"], close: "Where do you go after you hit?"},
        {focus: "Keep a cooperative rally going with a partner.", warm: "wall-bounce-juggle", games: ["paddle-ladder", "badminton-rally"], close: "What helped your rally last longer?"}]},
      {theme: "Placement", lessons: [
        {focus: "Hit to open space, short and deep.", warm: "agility-ladder", games: ["court-climb", "badminton-rally"], close: "Why is short then deep a good pattern?"},
        {focus: "Volley and set over a net as a team.", warm: "reaction-drop", games: ["newcomb", "sky-serve-scramble"], close: "How many touches did your team use?"}]},
      {theme: "Serving and scoring", lessons: [
        {focus: "Underhand serve with a consistent toss and contact.", warm: "dynamic-warm-up", games: ["pickleball-doubles"], close: "What part of the serve did you practice most?"},
        {focus: "Doubles positions and calling the ball.", warm: "mobility-flow", games: ["pickleball-doubles", "king-of-the-court"], close: "What words did you and your partner use?"}]},
      {theme: "Tournament play", lessons: [
        {focus: "Choose a strategy against different opponents.", warm: "reaction-drop", games: ["roundnet", "four-square"], close: "How did you change your plan during the game?"},
        {focus: "Self-scored ladder tournament with fair play.", warm: "dynamic-warm-up", games: ["king-of-the-court", "badminton-rally"], close: "How did you show good sporting behavior when you lost a point?"}]}
    ],
    assess: {
      check: ["Returns to ready position", "Places the ball away from the opponent", "Serves legally 3 out of 5 times", "Communicates with partner and keeps score honestly"],
      exit: "Shade the part of the court where you would aim against an opponent standing at the net.",
      summative: "Rally test in lesson 6 and peer-scored placement chart in lesson 8."
    }
  },
  {
    id: "personal-fitness-68", band: "68", title: "Personal Fitness Planning",
    desc: "A 4 week middle school PE unit where students learn FITT, intervals, and safe strength skills, then design a personal fitness plan.",
    bigIdea: "A good fitness plan fits your goals, your time, and your body.",
    essential: "How can I design a fitness plan I will actually follow?",
    standards: [3, 4],
    ican: ["I can explain the FITT principle.", "I can perform squats, push-ups, and planks with safe form.", "I can use intervals to train my heart.", "I can design a one week fitness plan."],
    vocab: ["FITT", "Frequency", "Intensity", "Time", "Type", "Interval", "Repetition", "Set"],
    weeks: [
      {theme: "Know your starting point", lessons: [
        {focus: "Pacer style cardio check with personal goals, not ranks.", warm: "dynamic-warm-up", games: ["zone-pacer"], close: "How did you feel at the end, and why does pacing matter?"},
        {focus: "Learn FITT through a choose your own station day.", warm: "mobility-flow", games: ["fitt-planner"], close: "Which FITT letter would you change first to make a workout harder?"}]},
      {theme: "Strength basics", lessons: [
        {focus: "Squat and hinge with safe form.", warm: "mobility-flow", games: ["squat-form-stations"], close: "What are two cues for a safe squat?"},
        {focus: "Upper body and core progressions.", warm: "dynamic-warm-up", games: ["pushup-progression", "core-circuit"], close: "Which level of push-up is right for you today?"}]},
      {theme: "Intervals and circuits", lessons: [
        {focus: "Work and rest intervals with Tabata timing.", warm: "dynamic-warm-up", games: ["tabata-intervals"], close: "How did your heart rate change during rest?"},
        {focus: "Build a team circuit with resistance bands.", warm: "mobility-flow", games: ["band-circuit", "workout-draft"], close: "Which exercises did your team choose and why?"}]},
      {theme: "My plan", lessons: [
        {focus: "Design a one week plan with FITT and try it.", warm: "dynamic-warm-up", games: ["fitt-planner", "amrap-challenge"], close: "What might stop you from following your plan, and how will you handle it?"},
        {focus: "Teach a partner one part of your plan.", warm: "mobility-flow", games: ["emom-challenge", "stretch-circle"], close: "What did you learn from your partner's plan?"}]}
    ],
    assess: {
      check: ["Explains each FITT letter", "Uses safe form in squat, push-up, and plank", "Self-monitors effort during intervals", "Completes a realistic one week plan"],
      exit: "Change one FITT letter to make this workout easier: 3 days, hard, 20 minutes, running.",
      summative: "Fitness plan project scored with a 4 level rubric: goal, FITT use, safety, and reflection."
    }
  },
  {
    id: "strength-training-912", band: "912", title: "Strength Training Foundations",
    desc: "A 4 week high school PE unit on safe strength training: movement patterns, sets and reps, progressive overload, and program design.",
    bigIdea: "Strength training is a skill: learn the patterns first, then add load slowly.",
    essential: "How do I train safely for strength now and for life?",
    standards: [1, 3, 4],
    ican: ["I can perform squat, hinge, push, pull, and carry patterns with safe form.", "I can choose sets and reps for strength, endurance, or power.", "I can apply progressive overload safely.", "I can spot or coach a partner."],
    vocab: ["Movement pattern", "Progressive overload", "Set", "Repetition", "Rest interval", "RPE"],
    weeks: [
      {theme: "Movement patterns", lessons: [
        {focus: "Squat and hinge patterns with body weight.", warm: "mobility-flow", games: ["squat-form-stations"], close: "What is the difference between a squat and a hinge?"},
        {focus: "Push and pull patterns with bands.", warm: "dynamic-warm-up", games: ["band-circuit", "pushup-progression"], close: "Why should push and pull be balanced in a program?"}]},
      {theme: "Adding load", lessons: [
        {focus: "Dumbbell basics: grip, setup, and safe lifting.", warm: "mobility-flow", games: ["dumbbell-basics"], close: "How do you know a weight is too heavy?"},
        {focus: "Partner medicine ball work for power.", warm: "dynamic-warm-up", games: ["medicine-ball-partner"], close: "How is power different from strength?"}]},
      {theme: "Training methods", lessons: [
        {focus: "Sets, reps, and rest using RPE.", warm: "mobility-flow", games: ["emom-challenge", "core-circuit"], close: "What RPE number did you work at today?"},
        {focus: "Conditioning circuits and recovery.", warm: "dynamic-warm-up", games: ["amrap-challenge", "tabata-intervals"], close: "What helps your body recover after training?"}]},
      {theme: "Program design", lessons: [
        {focus: "Draft a 4 week program with a partner.", warm: "mobility-flow", games: ["workout-draft", "fitt-planner"], close: "How will your program progress each week?"},
        {focus: "Run your program and coach a peer.", warm: "dynamic-warm-up", games: ["workout-draft", "mobility-flow"], close: "What cue helped your partner the most?"}]}
    ],
    assess: {
      check: ["Shows safe form in 5 movement patterns", "Selects appropriate sets, reps, and rest", "Uses RPE to adjust load", "Gives clear, correct coaching cues to a partner"],
      exit: "Write a set and rep scheme for building muscular endurance and explain why.",
      summative: "Program design project and a form check video or live check on 3 lifts."
    }
  },
  {
    id: "lifetime-activities-912", band: "912", title: "Lifetime Activities: Target and Net Games",
    desc: "A 4 week high school PE unit on lifetime activities like pickleball, disc golf, bocce, and badminton, with 8 lessons and a personal activity plan.",
    bigIdea: "The best activity is one you will still enjoy in 20 years.",
    essential: "Which activities could I keep doing for the rest of my life, and why?",
    standards: [1, 2, 4],
    ican: ["I can play at least three lifetime activities with correct rules.", "I can use strategy in target and net games.", "I can find places in my community to play.", "I can choose activities that fit my interests."],
    vocab: ["Lifetime activity", "Etiquette", "Par", "Doubles", "Target game", "Community resource"],
    weeks: [
      {theme: "Target games", lessons: [
        {focus: "Disc golf throws, scoring, and etiquette.", warm: "mobility-flow", games: ["disc-golf"], close: "What is one rule of etiquette in disc golf?"},
        {focus: "Bocce and cornhole strategy.", warm: "dynamic-warm-up", games: ["bocce", "cornhole"], close: "When would you try to knock away an opponent's ball?"}]},
      {theme: "Precision games", lessons: [
        {focus: "Putting and aim in mini golf.", warm: "mobility-flow", games: ["mini-golf"], close: "How did you read the course before putting?"},
        {focus: "Shuffleboard and table games for any age.", warm: "dynamic-warm-up", games: ["shuffleboard", "around-the-table"], close: "Who in your family could play this with you?"}]},
      {theme: "Net games for life", lessons: [
        {focus: "Pickleball rules, serve, and the kitchen.", warm: "dynamic-warm-up", games: ["pickleball-doubles"], close: "Why does the kitchen rule change the game?"},
        {focus: "Badminton clears and drops.", warm: "mobility-flow", games: ["badminton-rally"], close: "When is a drop shot a good choice?"}]},
      {theme: "My active life", lessons: [
        {focus: "Choose your favorite activity and play a mini league.", warm: "dynamic-warm-up", games: ["pickleball-doubles", "roundnet"], close: "What makes this activity fun for you?"},
        {focus: "Create a personal lifetime activity plan.", warm: "mobility-flow", games: ["disc-golf", "bocce"], close: "Where could you play your activity outside school?"}]}
    ],
    assess: {
      check: ["Follows rules and etiquette", "Uses basic strategy in game play", "Keeps score accurately", "Identifies community places to play"],
      exit: "List two lifetime activities you would try again and one place you could play each.",
      summative: "Personal lifetime activity plan with activity choice, schedule, location, and cost."
    }
  },
  {
    id: "sport-education-912", band: "912", title: "Team Sport Tactics and Sport Education",
    desc: "A 4 week high school PE unit using the sport education model: student roles, team practices, and a self-run tournament.",
    bigIdea: "When students run the season, they learn the game and how to lead.",
    essential: "What does it take for a team to play well and run a fair competition?",
    standards: [2, 3, 4],
    ican: ["I can perform my team role (captain, coach, referee, scorekeeper, or trainer).", "I can apply team tactics in game play.", "I can lead a warm-up or practice.", "I can show fair play as a player and an official."],
    vocab: ["Sport education", "Season", "Captain", "Official", "Fair play", "Scouting"],
    weeks: [
      {theme: "Build the teams", lessons: [
        {focus: "Form teams, choose roles, and learn the rules.", warm: "dynamic-warm-up", games: ["ultimate"], close: "What does your role need to do every class?"},
        {focus: "Team practice led by student coaches.", warm: "mobility-flow", games: ["five-pass-harbor", "zone-disc"], close: "What did your coach focus on today?"}]},
      {theme: "Skills and tactics", lessons: [
        {focus: "Offensive patterns in handball style games.", warm: "dynamic-warm-up", games: ["team-handball", "tchoukball"], close: "Which pattern created the best shot?"},
        {focus: "Defensive systems: zone and person to person.", warm: "agility-ladder", games: ["speedball", "gate-rush"], close: "When is zone defense better?"}]},
      {theme: "Preseason games", lessons: [
        {focus: "Scrimmages with student officials.", warm: "dynamic-warm-up", games: ["flag-football", "three-on-three-basketball"], close: "What was hard about officiating?"},
        {focus: "Scout an opponent and plan.", warm: "mobility-flow", games: ["ultimate", "team-handball"], close: "What will your team do differently next game?"}]},
      {theme: "Championship", lessons: [
        {focus: "Tournament day one with full roles.", warm: "dynamic-warm-up", games: ["ultimate", "speedball"], close: "How did your team support each other?"},
        {focus: "Finals and awards for fair play and leadership.", warm: "mobility-flow", games: ["team-handball", "tchoukball"], close: "What did you learn about leadership this season?"}]}
    ],
    assess: {
      check: ["Fulfills team role each class", "Applies tactics in game play", "Officiates accurately and fairly", "Shows fair play and respect"],
      exit: "Rate your team's fair play from 1 to 4 and give one example.",
      summative: "Role portfolio (duty log plus reflection) and game play observation."
    }
  }
];
