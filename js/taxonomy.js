/* Shared vocabulary for the whole site.
   Games (js/games.js) refer to these keys, and later tools (lesson mode, lesson builder,
   assessment checklists) are meant to read the same keys, so add new values here first. */

const GRADES = [
  ["k2", "K-2"], ["35", "3-5"], ["68", "6-8"], ["912", "9-12"]
];

/* 2024 SHAPE America National Physical Education Standards (short titles). */
const STANDARDS = {
  1: {short: "Motor skills", text: "Develops a variety of motor skills."},
  2: {short: "Movement and fitness concepts", text: "Applies knowledge related to movement and fitness concepts."},
  3: {short: "Social skills", text: "Develops social skills through movement."},
  4: {short: "Personal skills", text: "Develops personal skills, identifies personal benefits of movement, and chooses to engage in physical activity."}
};

const FILTERS = [
  {key: "grades", label: "Grade band", options: GRADES},
  {key: "skills", label: "Skill focus", options: [
    ["locomotor", "Locomotor"], ["tag", "Tag and fleeing"], ["throwcatch", "Throw and catch"],
    ["kick", "Kicking and feet"], ["dribble", "Dribbling"], ["strike", "Striking"],
    ["balance", "Balance and body control"], ["fitness", "Fitness"], ["coop", "Teamwork"],
    ["strategy", "Game strategy"], ["rope", "Jump rope"], ["dance", "Dance and rhythm"]]},
  {key: "equipment", label: "Equipment you have", mode: "subset", options: [
    ["none", "Nothing at all"], ["cones", "Cones"], ["hoops", "Hula hoops"], ["beanbags", "Beanbags"],
    ["pinnies", "Pinnies"], ["noodles", "Pool noodles"], ["scarves", "Scarves"], ["spots", "Poly spots"],
    ["balls", "Playground or foam balls"], ["basketballs", "Basketballs"], ["soccerballs", "Soccer balls"],
    ["frisbees", "Flying discs"], ["balloons", "Balloons or beach balls"], ["paddles", "Paddles or rackets"],
    ["sticks", "Hockey sticks or putters"], ["ropes", "Jump ropes"], ["scooters", "Scooter boards"], ["mats", "Mats or tarps"], ["shuttles", "Shuttlecocks"], ["rhythmsticks", "Rhythm sticks"], ["ladder", "Agility ladder or tape"], ["bands", "Resistance bands"], ["weights", "Light weights or medicine balls"], ["cups", "Plastic cups"], ["drums", "Buckets or drums"], ["cards", "Printed cards"], ["music", "Music"]]},
  {key: "group", label: "Grouping", options: [["whole", "Whole class"], ["small", "Small groups"], ["partners", "Partners"]]},
  {key: "space", label: "Space", options: [["gym", "Gym"], ["outdoor", "Outdoors"], ["small", "Classroom or small space"]]},
  {key: "seasons", label: "Season or holiday", options: [
    ["any", "Any time"], ["fall", "Fall"], ["halloween", "Halloween"], ["winter", "Winter"],
    ["valentines", "Valentine's Day"], ["spring", "Spring"], ["endyear", "End of year"]]},
  {key: "access", label: "Inclusion", hint: "Games that adapt easily. Every game page has notes for including all students.", options: [
    ["seated", "Can be played seated"], ["noncontact", "No tagging or contact"], ["calm", "Calm and lower stimulation"], ["lowvision", "Easy to adapt for low vision"]]}
];

/* Diagram legend labels, by element type. */
const LEGEND = {
  a: "Team A or runners", b: "Team B", tag: "Tagger or defender", help: "Helper",
  cone: "Cone", hoop: "Hula hoop", spot: "Poly spot", bag: "Beanbag", ball: "Ball", arrow: "Movement", pass: "Pass or throw"
};

const WHISTLE_URL = "https://hyeonhoyu.github.io/whistle-sports-rulebook/";

function labelOf(key, value){
  const f = FILTERS.find(x => x.key === key);
  const o = f && f.options.find(x => x[0] === value);
  return o ? o[1] : value;
}
