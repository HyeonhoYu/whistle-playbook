/* Teacher resources: emergency sub plans, rainy day lessons, and parent letter templates.
   Built into /teacher-resources/ by scripts/build.js. Game ids must exist in the library.
   Letter text uses {teacher}, {school}, {email}, {date}, and {grade}; the page fills them in. */
const SUB_PLANS = [
  {band: "k2", warm: "follow-the-leader", games: ["four-corners", "red-light-green-light", "freeze-dance"], cool: "stretch-circle",
    note: "Young students do best with short, clear directions. Model each game once, then play. Change games every 8 to 10 minutes."},
  {band: "35", warm: "high-five-hustle", games: ["four-corners", "silent-ball", "fitness-dice"], cool: "stretch-circle",
    note: "Pick two student helpers to hand out and collect equipment. Use the stop signal before giving any new direction."},
  {band: "68", warm: "dynamic-warm-up", games: ["deck-of-cards-workout", "rps-champion", "silent-ball"], cool: "stretch-circle",
    note: "Middle school students respond well to choice. Let groups pick the order of the card workout exercises."},
  {band: "912", warm: "dynamic-warm-up", games: ["deck-of-cards-workout", "rps-champion", "fitness-dice"], cool: "mobility-flow",
    note: "High school students may run the warm-up themselves. Ask a class leader to lead it while you take attendance."}
];
const SUB_RULES = [
  "Take attendance in the same spot where the class enters.",
  "The stop signal is one whistle or a raised hand. Students freeze, put equipment down, and look at you.",
  "Students stay inside the boundary lines and never climb on equipment or bleachers.",
  "No student leaves the gym without a pass. Send a buddy with any student who feels unwell.",
  "If a student is hurt, keep the class still and send a trusted student to the office with the injury note."
];
const RAINY_DAY = [
  {band: "k2", title: "Classroom Movement Party", warm: "would-you-rather-move", games: ["true-false-moves", "paper-ball-toss", "freeze-dance"], cool: "stretch-circle",
    tip: "Push desks to the sides or play beside desks. Use a rug or open front area for the freeze dance."},
  {band: "35", title: "Desk Side Fitness and Aim", warm: "spell-your-name", games: ["chair-fitness", "paper-ball-toss", "silent-ball"], cool: "yoga-freeze",
    tip: "Students work beside their own chair. Paper balls are soft, cheap, and easy to collect."},
  {band: "68", title: "Rhythm and Card Fitness", warm: "true-false-moves", games: ["cup-rhythms", "deck-of-cards-workout", "fitness-dice"], cool: "mobility-flow",
    tip: "Cup rhythms work at desks. Spread the card workout out in rows so students have arm space."},
  {band: "912", title: "Small Space Conditioning", warm: "would-you-rather-move", games: ["tabata-intervals", "chair-fitness", "cup-rhythms"], cool: "mobility-flow",
    tip: "Tabata needs only a 1 meter square per student. Offer a low impact choice for every exercise."}
];
const LETTERS = [
  {id: "welcome-letter", title: "Welcome to PE Letter", kind: "Letter",
    lede: "A friendly first week letter that tells families what PE looks like, what to wear, and how to reach you.",
    body: "Dear Families,\n\nWelcome to a new year of physical education at {school}! I am {teacher}, and I am excited to move, play, and learn with your child this year.\n\nIn PE, students build motor skills, learn how to keep their bodies healthy, and practice teamwork and good sporting behavior. Every lesson is planned so that every student can take part and feel successful.\n\nHow you can help:\n- Send your child in sneakers and comfortable clothes on PE days.\n- Pack a water bottle with your child's name on it.\n- Let me know about any health needs, injuries, or medical notes.\n\nI love hearing from families. Please contact me any time at {email}.\n\nLet's have an active, healthy year!\n\n{teacher}\nPhysical Education, {school}"},
  {id: "shoes-and-clothing-reminder", title: "PE Shoes and Clothing Reminder", kind: "Note",
    lede: "A short, positive reminder about sneakers, clothing, and water bottles on PE days.",
    body: "Dear Families,\n\nThis is a friendly reminder that safe shoes and comfortable clothes help students get the most out of PE.\n\nOn PE days, please send:\n- Sneakers that tie or strap tight (no sandals, boots, or slip ons)\n- Clothes that are easy to move in\n- A filled water bottle\n\nIf getting sneakers is hard for your family right now, please reach out privately at {email}. We can help.\n\nThank you for your support!\n\n{teacher}\n{school}"},
  {id: "fitness-assessment-notice", title: "Fitness Assessment Letter to Parents", kind: "Letter",
    lede: "Explains upcoming fitness checks in a supportive, growth focused way.",
    body: "Dear Families,\n\nStarting {date}, our {grade} students will take part in fitness checks in PE. These activities measure heart and lung endurance, muscle strength, and flexibility.\n\nThe goal is not to compare students. Each student will learn about their own body, set a personal goal, and check their progress later in the year. Scores are never shared with classmates.\n\nYou can help by talking with your child about being active at home, such as walking, biking, dancing, or playing outside together.\n\nIf your child has a health condition that affects activity, please let me know at {email}.\n\nThank you,\n\n{teacher}\nPhysical Education, {school}"},
  {id: "field-day-volunteers", title: "Field Day Volunteer Letter", kind: "Letter",
    lede: "Asks families to help run field day stations and explains what volunteers do.",
    body: "Dear Families,\n\nField Day is coming on {date}, and we need your help to make it a great day for every student at {school}!\n\nVolunteers will run a game station, keep time, and cheer students on. No sports experience is needed. We will give you everything you need and a short training at the start of the day.\n\nTo volunteer, please reply to {email} with:\n- Your name and your child's teacher\n- Morning, afternoon, or all day\n- Your phone number\n\nPlease plan to wear comfortable shoes, a hat, and sunscreen. Thank you for helping our students play, laugh, and celebrate together!\n\n{teacher}\nPhysical Education, {school}"},
  {id: "medical-excuse-form", title: "PE Medical Excuse Form", kind: "Form",
    lede: "A simple form for families or doctors to explain activity limits, with space for safe alternatives.",
    body: "PE Medical Excuse Form\n\nStudent name: ______________________________   Grade: ________\n\nReason student needs a change in PE:\n______________________________________________________________\n______________________________________________________________\n\nDates: from ______________ to ______________\n\nThe student CAN do (please check):\n[ ] Walking   [ ] Upper body activity   [ ] Lower body activity   [ ] Scorekeeping or helping roles   [ ] Stretching\n\nThe student should NOT do:\n______________________________________________________________\n\nParent or guardian signature: ___________________________   Date: __________\nDoctor signature (if more than 3 days): ___________________   Date: __________\n\nReturn to {teacher}, Physical Education, {school}. Questions: {email}"},
  {id: "positive-note-home", title: "Positive Note Home from PE", kind: "Note",
    lede: "A quick note to celebrate effort, kindness, or a new skill. Print and fill in.",
    body: "Great News from PE!\n\nDear Family of ___________________________,\n\nToday in PE, your child:\n[ ] showed great effort\n[ ] was a kind teammate\n[ ] learned a new skill: ___________________________\n[ ] showed good sporting behavior\n[ ] helped a classmate\n\nPlease ask your child to tell you about it!\n\n{teacher}\n{school}   Date: __________"},
  {id: "home-activity-log", title: "Home Activity Log for PE", kind: "Form",
    lede: "A monthly log where students record minutes of activity at home, with a family signature.",
    body: "My Active Month\n\nName: ___________________________   Month: _______________\n\nGoal: 60 minutes of activity every day. Write your minutes in each box.\n\nWeek 1:  Mon ____  Tue ____  Wed ____  Thu ____  Fri ____  Sat ____  Sun ____\nWeek 2:  Mon ____  Tue ____  Wed ____  Thu ____  Fri ____  Sat ____  Sun ____\nWeek 3:  Mon ____  Tue ____  Wed ____  Thu ____  Fri ____  Sat ____  Sun ____\nWeek 4:  Mon ____  Tue ____  Wed ____  Thu ____  Fri ____  Sat ____  Sun ____\n\nMy favorite activity this month: ___________________________\n\nFamily signature: ___________________________\n\nReturn to {teacher}, {school}"}
];
