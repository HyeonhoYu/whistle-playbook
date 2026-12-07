/* Interface text, one block per language. Game text lives in js/games*.js (English source).
   To add a language: copy the "en" block, translate it, add the code to LANGS,
   and add game translations in js/i18n/games.<code>.js (see README). */

const LANGS = {en: {name: "English", path: "", htmlLang: "en"}};

const UI = {
  en: {
    siteName: "Whistle Playbook",
    siteTag: "Physical Education games for K-12",
    siteDesc: "Free PE games for K-12 teachers with court diagrams, SHAPE America standards, I can statements, and ready-made adaptations for every class.",
    navGames: "Games", navBrowse: "Browse", navCards: "Print cards", navAbout: "About", navRules: "Rules",
    heroKicker: "A sister site to", heroTitle: "Games ready for Monday.",
    heroLede: n => `${n} free Physical Education games for grades K-12, each with a court diagram, standards, I can statements, and four ways to adapt it. Filter by what you teach, what you have, and how much room you've got.`,
    heroBubble: "Tell me what you have. I'll find a game.",
    search: "Search by name, skill, or holiday", savedOnly: "My saved games", filters: "Filters",
    subsetHint: "Shows games that need only what you pick", clearAll: "Clear all",
    showing: (a, b) => `Showing ${a} of ${b} games`, all: n => `All ${n} games`,
    printThese: "Print cards for these games", showMore: "Show 12 more games",
    navAdaptive: "Adaptive PE",
    includeTitle: "Including every student", includeLede: "Ideas for adapting this game so students with disabilities play a real role, not a side job.", includeGuide: "Read the adaptive PE guide.", includeGame: "Idea for this game",
    coffeeTitle: "Enjoying Whistle Playbook? Buy me a coffee.", coffeeText: "Whistle Playbook is free for every teacher, with no accounts, ads, or paywalls. If it saved you planning time, you can thank the maker with a coffee. Every gift goes toward keeping the site running and adding more games.", coffeeBtn: "Buy Me a Coffee",
    empty: "No game matches every filter. Try removing one, or check the small space and inclusive variations on a close match.",
    browseTitle: "Browse PE games", browseBy: {grades: "By grade", seasons: "By season and holiday", skills: "By skill"},
    allGames: "All games", minutes: "minutes", min: "min", intensity: "intensity", space: "space",
    intensityLabels: ["", "Low", "Medium", "High"],
    grades: "Grades", saveGame: "Save game", saved: "Saved", print: "Print page", printCard: "Print game card",
    theCourt: "The court", equipment: "Equipment", skills: "Skills", alsoCalled: "Also called", origin: "Origin",
    seeReal: "See the real sport", openWhistle: "Open on Whistle",
    goals: "Learning goals", eq: "Essential question", ican: "I can", standards: "National standards", standard: "Standard",
    setup: "Set up", howToPlay: "How to play", cues: "Teaching cues", safety: "Safety",
    fit: "Make it fit your class", vEasier: "Easier", vHarder: "Harder", vSmall: "Small space", vInclusive: "Inclusive",
    lookFor: "What to look for", tryNext: "Try next", prev: "Previous", next: "Next",
    kindClassic: "Classic game", kindOriginal: "Playbook original",
    footer: "Whistle Playbook is free for teachers. Classic games are written in our own words; Playbook originals are new designs.",
    sister: "Sister site", coffee: "Buy me a coffee",
    cardsTitle: "Printable PE game cards", cardsLede: "Two cards per letter page. Pick games on the library page, or print your saved games.",
    cardsAllBtn: "All games", cardsSavedBtn: "My saved games", cardsPrintBtn: "Print", cardsNone: "No games selected yet.",
    notFound: "That page is not in the playbook.",
    pageGameTitle: g => `${g.name}: PE Game for Grades ${g.gradeText}`,
    pageGameDesc: g => `${g.tagline} A ${g.minutes} minute PE game for grades ${g.gradeText} with a court diagram, teaching cues, and easier, harder, small space, and inclusive versions.`
  }
};

/* Landing pages for search: each becomes /browse/<slug>/. */
const COLLECTIONS = [
  {slug: "warm-up-games", key: "ids", value: ["dynamic-warm-up", "toe-tag", "high-five-hustle", "snake-in-the-grass", "agility-ladder", "reaction-drop", "stretch-circle", "everyones-it-tag", "rock-paper-scissors-tag", "four-corners", "yoga-freeze", "fitness-dice"], title: "PE Warm-Up Games and Instant Activities", h1: "Warm-ups and instant activities", lede: "Quick starts that get the whole class moving in the first minute of PE."},
  {slug: "strength-training-pe", key: "ids", value: ["squat-form-stations", "pushup-progression", "band-circuit", "amrap-challenge", "emom-challenge", "medicine-ball-partner", "dumbbell-basics", "fitt-planner", "core-circuit", "mobility-flow", "tabata-intervals", "workout-draft"], title: "Strength Training and Fitness Lessons for Middle and High School PE", h1: "Strength and fitness basics", lede: "Safe introductions to strength training, intervals, and fitness planning for grades 6 to 12."},
  {slug: "k-2-pe-games", key: "grades", value: "k2", title: "PE Games for Kindergarten to Grade 2", h1: "K-2 PE games", lede: "Short rules, lots of movement, and plenty of success. Games that build locomotor skills, body awareness, and taking turns."},
  {slug: "3-5-pe-games", key: "grades", value: "35", title: "PE Games for Grades 3 to 5", h1: "3-5 PE games", lede: "Upper elementary games that add strategy, teamwork, and sport skills like dribbling, passing, and striking."},
  {slug: "middle-school-pe-games", key: "grades", value: "68", title: "Middle School PE Games (Grades 6 to 8)", h1: "Middle school PE games", lede: "Small-sided games, sport lead-ups, and fitness challenges where every student gets touches and makes decisions."},
  {slug: "high-school-pe-games", key: "grades", value: "912", title: "High School PE Games (Grades 9 to 12)", h1: "High school PE games", lede: "Lifetime activities, team sports, and fitness planning for grades 9 to 12."},
  {slug: "halloween-pe-games", key: "seasons", value: "halloween", title: "Halloween PE Games", h1: "Halloween PE games", lede: "Spooky-season games for the gym, ready for October."},
  {slug: "fall-pe-games", key: "seasons", value: "fall", title: "Fall and Thanksgiving PE Games", h1: "Fall PE games", lede: "Leaves, harvest, and Thanksgiving themed games for autumn classes."},
  {slug: "winter-pe-games", key: "seasons", value: "winter", title: "Winter and Holiday PE Games", h1: "Winter PE games", lede: "Snow, ice, and holiday season games you can play indoors."},
  {slug: "valentines-day-pe-games", key: "seasons", value: "valentines", title: "Valentine's Day PE Games", h1: "Valentine's Day PE games", lede: "Heart-healthy games for February."},
  {slug: "spring-pe-games", key: "seasons", value: "spring", title: "Spring PE Games", h1: "Spring PE games", lede: "Games for the warmer months, many of them great outdoors."},
  {slug: "end-of-year-pe-games", key: "seasons", value: "endyear", title: "End of Year and Field Day PE Games", h1: "End of year PE games", lede: "Field day favorites and celebration games for the last weeks of school."},
  {slug: "tag-games", key: "skills", value: "tag", title: "Tag Games for PE", h1: "Tag and fleeing games", lede: "Chasing, dodging, and escaping games with safe tagging rules and no one sitting out."},
  {slug: "throwing-and-catching-games", key: "skills", value: "throwcatch", title: "Throwing and Catching Games for PE", h1: "Throwing and catching games", lede: "Underhand, overhand, and passing games from tossing at targets to team passing."},
  {slug: "dribbling-games", key: "skills", value: "dribble", title: "Dribbling Games for PE", h1: "Dribbling games", lede: "Basketball and hockey dribbling games for every level."},
  {slug: "striking-games", key: "skills", value: "strike", title: "Striking Games for PE", h1: "Striking games", lede: "Hands, paddles, sticks, and bats: games that build striking skills."},
  {slug: "kicking-games", key: "skills", value: "kick", title: "Kicking and Soccer Games for PE", h1: "Kicking games", lede: "Soccer lead-ups and foot skill games."},
  {slug: "cooperative-games", key: "skills", value: "coop", title: "Cooperative and Team Building PE Games", h1: "Cooperative games", lede: "Team building and cooperative challenges where groups win together."},
  {slug: "fitness-games", key: "skills", value: "fitness", title: "Fitness Games for PE", h1: "Fitness games", lede: "Heart rate, strength, and endurance games that feel like play."},
  {slug: "locomotor-games", key: "skills", value: "locomotor", title: "Locomotor Skill Games for PE", h1: "Locomotor games", lede: "Running, skipping, galloping, hopping, and sliding games."},
  {slug: "balance-games", key: "skills", value: "balance", title: "Balance and Body Control Games for PE", h1: "Balance games", lede: "Body awareness, balance, and control activities."},
  {slug: "jump-rope-games", key: "skills", value: "rope", title: "Jump Rope Games for PE", h1: "Jump rope games", lede: "Single rope, long rope, and jump band activities."},
  {slug: "dance-and-rhythm-games", key: "skills", value: "dance", title: "Dance and Rhythm Activities for PE", h1: "Dance and rhythm", lede: "Rhythmic activities and folk dances for the gym."},
  {slug: "no-equipment-pe-games", key: "equipment", value: "none", title: "PE Games with No Equipment", h1: "No equipment needed", lede: "Games you can start right now with nothing but space."},
  {slug: "games-from-around-the-world", key: "origin", value: true, title: "PE Games from Around the World", h1: "Games from around the world", lede: "Traditional games and dances from many cultures, with notes on where each one comes from."},
  {slug: "seated-pe-games", key: "access", value: "seated", title: "Seated and Wheelchair-Friendly PE Games", h1: "Seated and wheelchair-friendly games", lede: "Games that can be played fully seated or from a wheelchair with simple changes."},
  {slug: "low-stimulation-pe-games", key: "access", value: "calm", title: "Calm, Low-Stimulation PE Games", h1: "Calm and lower stimulation games", lede: "Lower intensity games in small groups or pairs, a good fit for students who find loud, busy games overwhelming."},
  {slug: "non-contact-pe-games", key: "access", value: "noncontact", title: "Non-Contact PE Games", h1: "Non-contact games", lede: "Games with no tagging or body contact."},
  {slug: "small-space-pe-games", key: "space", value: "small", title: "PE Games for Small Spaces and Classrooms", h1: "Small space games", lede: "Games that work in a classroom, hallway, or a small corner of the gym."}
];
