/* Inclusion notes for every game, by need: mobility, vision, hearing, sensory and attention.
   Notes are built from the game's skills, intensity, grouping, and equipment, then the game's own
   "variations.inclusive" is shown as the game-specific idea. A game can override any area with
   adapt: {mobility, vision, hearing, sensory}. Also computes the "access" filter tags. */

const ADAPT_AREAS = [
  ["mobility", "Mobility", "For students who use a wheelchair, walker, or crutches, or who tire quickly"],
  ["vision", "Vision", "For students who are blind or have low vision"],
  ["hearing", "Hearing", "For students who are Deaf or hard of hearing"],
  ["sensory", "Sensory and attention", "For students with autism, ADHD, anxiety, or sensory sensitivities"]
];

function adaptNotes(g){
  const has = s => g.skills.includes(s);
  const ball = ["balls", "basketballs", "soccerballs", "balloons", "frisbees", "beanbags", "shuttles"].some(e => g.equipment.includes(e));
  const music = g.equipment.includes("music");
  const out = {mobility: [], vision: [], hearing: [], sensory: []};

  /* Mobility */
  if(has("tag")) out.mobility.push("Give a student who uses a wheelchair or walker a pool noodle to extend their reach, and agree on a two-hand tag or noodle tag for them instead of a full chase. Add a safe zone near their usual path.");
  if(has("locomotor") && !has("tag")) out.mobility.push("Let every student choose how to travel: walking, wheeling, or moving with a partner's arm. Shorten distances or add time rather than changing the goal.");
  if(ball || has("strike") || has("kick")) out.mobility.push("Offer seated play, a lighter or larger ball, a ramp or chute for rolling, and a closer target. A partner can retrieve equipment so the student gets more turns.");
  if(has("fitness")) out.mobility.push("Give every exercise a seated or supported version (chair squats, wall push-ups, seated punches, arm circles) and count effort, not reps.");
  if(has("balance") || has("dance") || has("rope")) out.mobility.push("Balances and steps can be done seated or while holding a chair, wall, or partner. Replace jumps with arm patterns, taps, or wheelchair turns.");
  if(!out.mobility.length || has("strategy")) out.mobility.push("Offer roles that do not depend on speed, such as planner, caller, or scorekeeper, and make sure the role still changes the outcome of the game.");

  /* Vision */
  if(ball) out.vision.push("Use a bright, high-contrast ball, or one with a bell inside, and say the student's name before every pass or toss.");
  if(has("tag") || (has("locomotor") && g.intensity >= 2)) out.vision.push("Pair the student with a sighted guide who holds a short tether or offers an elbow. Use a sound, like a clap or a beeper, to mark safe zones and targets, and slow the pace for that pair.");
  if(has("dance") || has("balance")) out.vision.push("Describe each move in words as you show it, and let the student feel the position with hands-on guidance after asking permission.");
  out.vision.push("Walk the space together before play, describe the setup out loud, and mark boundaries with tape or rope the student can feel underfoot.");

  /* Hearing */
  out.hearing.push("Pair every whistle or voice signal with a visual one: a raised hand, a colored card, or the lights flicking off and on. Show the game before explaining it.");
  if(music) out.hearing.push("When the music stops, also drop a scarf or flash the lights. Let the student feel the beat through the floor or a drum, and turn up the bass rather than the volume.");
  if(has("coop") || has("strategy") || g.group.includes("small")) out.hearing.push("Agree on simple hand signals for teammates, face the student when giving directions, and post the rules on a card or the board.");

  /* Sensory and attention */
  if(g.intensity >= 3 || has("tag")) out.sensory.push("Preview the game with the student beforehand, keep rounds short with a clear start and end, and offer a calm-down spot at the edge. A role such as timekeeper keeps the student in the game during a break.");
  if(music) out.sensory.push("Keep the music at a moderate volume and allow noise-reducing headphones.");
  if(g.group.includes("whole")) out.sensory.push("Offer a smaller group or a partner version alongside the whole-class game, and let the student choose a spot at the edge of the space.");
  out.sensory.push("Show the steps on a picture card, tell students how long the activity will last, and give a heads-up before each change.");

  const o = g.adapt || {};
  ADAPT_AREAS.forEach(([k]) => { if(o[k]) out[k] = [].concat(o[k]); else out[k] = out[k].slice(0, 2); });
  return out;
}

/* Filter tags. Conservative: a tag means the game adapts easily, not that it needs no adjustment. */
function accessTags(g){
  const t = [];
  const txt = (g.variations.inclusive + " " + g.variations.small).toLowerCase();
  const seatedSkills = g.skills.every(s => ["throwcatch", "strike", "coop", "dance", "fitness", "balance", "strategy"].includes(s));
  if(/seat|chair/.test(txt) || (seatedSkills && g.intensity === 1 && !g.skills.includes("balance"))) t.push("seated");
  if(!g.skills.includes("tag")) t.push("noncontact");
  if(g.intensity <= 2 && !g.skills.includes("tag") && (g.group.includes("partners") || g.group.includes("small") || g.intensity === 1)) t.push("calm");
  if(!g.skills.includes("tag") && g.intensity <= 2 && (g.group.includes("partners") || g.group.includes("small"))) t.push("lowvision");
  return t;
}
