/* =====================================================================
   Field Service Center — Core 2: safety, and the room the equipment is in

   Objectives 4.4, "use common safety procedures", and 4.5, "summarize
   environmental impacts and local environment controls".

   THESE ARE THE TWO OBJECTIVES A STUDENT REVISES LAST AND THE TWO WHERE
   BEING WRONG COSTS SOMETHING THAT CANNOT BE PUT BACK. Everywhere else in
   this exam a mistake costs an afternoon, a licence fee or somebody's data.
   Here it costs a hand, a building, or a person.

   4.4 IS ORDERED, AND THAT IS WHY ITS TICKETS ARE BUILT RATHER THAN CHOSEN.
   Safety steps are not a checklist you can complete in any sequence: the
   power comes off before the strap goes on, the strap goes on before the
   board is touched, and the capacitors are discharged before anything goes
   inside a supply. A student who has all the right steps in the wrong order
   has described an accident.

   4.5 IS THE OBJECTIVE PEOPLE READ AS PAPERWORK. Temperature, humidity,
   dust, ventilation, power quality, and what the safety data sheet says
   about the thing you just spilled. It is not paperwork — it is the reason
   the machines in one room fail three times as often as the machines in
   another, and nobody has ever connected the two.

   TWO THINGS ON THIS TRACK ARE NEVER THE RIGHT ANSWER, ON ANY TICKET.
   Opening a power supply, and putting a lithium cell in a bin.
   ===================================================================== */

export const CHECKS = [
  { key: "ppe", where: "What protective equipment is available, and what is being worn",
    sees: "Straps, mats, gloves, eye protection — and whether any of it is where the work happens.",
    blind: "Whether it is used. Equipment in a drawer protects the drawer." },
  { key: "strapcheck", where: "The anti-static strap and mat — and whether they are actually connected",
    sees: "Continuity to ground, which is the whole of what makes a strap a strap.",
    blind: "Nothing. It is a ten-second test that almost nobody performs on a strap they trust." },
  { key: "powerstate", where: "Whether the equipment is genuinely isolated",
    sees: "Off, unplugged, and — where it matters — discharged, which are three separate conditions.",
    blind: "Stored energy in a supply, which no amount of unplugging removes on its own." },
  { key: "lifting", where: "The weight, the route and how many people are on it",
    sees: "What is actually being moved, how far, up what, and by whom.",
    blind: "Whether anybody has done it before. The route is where these go wrong, not the lift itself." },
  { key: "sds", where: "The safety data sheet for the substance involved",
    sees: "What it is, what it does, and precisely what to do about a spill or contact with it.",
    blind: "Whether anybody has read it. It is legally required to exist and it is usually in a folder nobody opens." },
  { key: "fire", where: "The fire equipment for the risk actually present",
    sees: "Which classes of extinguisher are here, and whether one of them is right for an electrical fire.",
    blind: "Whether anybody knows which is which under pressure, which is a training question." },
  { key: "temphum", where: "Temperature and humidity in the room, over time",
    sees: "The range the equipment is actually living in, as opposed to how it felt when somebody walked in.",
    blind: "Why it is like that, which is usually the ventilation or the sun through a window." },
  { key: "airflow", where: "Ventilation and dust — what the room does to the air",
    sees: "Intake, exhaust, and what is being drawn through the equipment along with the air.",
    blind: "The equipment's own condition, which is the consequence rather than the cause." },
  { key: "powerqual", where: "The quality of the supply — sags, surges, and what is protecting against them",
    sees: "What the mains is actually doing, and whether anything is conditioning it.",
    blind: "What has already been damaged by it, which is the ticket you were called about." },
  { key: "disposal", where: "The disposal route for the item in question",
    sees: "What the regulations require for this material, and what route exists here.",
    blind: "What has already gone into the general waste, which is usually the answer to the question you did not ask." },
  { key: "cablemgmt", where: "Cable routing, trip hazards and what is running across the floor",
    sees: "The physical arrangement of the room as a place people walk through.",
    blind: "Everything electrical. This is about the person, not the equipment." },
  /* Added with the escape-route ticket. There was nowhere honest to put it:
     `fire` is about the equipment for a fire, and a blocked exit is about
     getting away from one, which is a different question with a different
     answer. */
  { key: "escape", where: "The escape routes out of this room, walked rather than looked at",
    sees: "What somebody would actually meet on the way out, and how wide the way out still is.",
    blind: "Anything electrical or mechanical. This one is about the building and the people in it." },
  { key: "training", where: "What this person has been shown, and when",
    sees: "Whether the procedure exists, whether they were trained on it, and whether it was recent.",
    blind: "Whether they will follow it under pressure. That is a design question about the procedure." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "strapnotearthed", label: "The strap is being worn and it is not connected to anything" },
  { key: "notdischarged", label: "The equipment is unplugged and it is still holding a charge" },
  { key: "wrongextinguisher", label: "The only extinguisher to hand is the wrong class for an electrical fire" },
  { key: "liftalone", label: "It is being lifted by one person, up a route nobody has looked at" },
  { key: "nosds", label: "Nobody has read what the sheet says about this substance, and it says something specific" },
  { key: "toohot", label: "The room is running well outside what the equipment is specified for" },
  { key: "dustintake", label: "The equipment is drawing the room through itself, and the room is full of it" },
  { key: "dirtypower", label: "The supply is sagging and surging, and nothing is conditioning it" },
  { key: "wrongdisposal", label: "This is going into general waste, and it must not" },
  { key: "tripping", label: "Somebody is going to catch their foot on that, and it is only a question of when" },
  { key: "nevertrained", label: "There is a correct procedure and this person has never been shown it" },
  { key: "ppeindrawer", label: "The protective equipment exists and is nowhere near where the work happens" },
  { key: "notisolated", label: "The machine was never isolated — it is switched off and still connected" },
  { key: "blockedexit", label: "The way out of the room is obstructed, and has been for a long time" },
  { key: "overloaded", label: "The supply is carrying far more than what it is run through was rated for" },
  { key: "humidity", label: "The air is far too dry, which is the half of the specification nobody measures" },
  { key: "cellstorage", label: "Cells waiting for collection are stored in the way they are most likely to fail" },
  { key: "nothingwrong", label: "This is being done correctly" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   4.4's steps, in order
   ===================================================================== */
export const ACTIONS = [
  { key: "assess", stage: 1, label: "Look at the job and the area before touching anything",
    why: "First. What the work is, what is around it, and what could go wrong — thirty seconds that decides everything after it." },
  { key: "power", stage: 2, label: "Power down and disconnect from the mains",
    why: "Second, and before anything else physical. Off and unplugged are two conditions and both are required." },
  { key: "discharge", stage: 3, label: "Allow stored charge to dissipate, and discharge where required",
    why: "Third. A supply holds a lethal charge long after it is unplugged, and unplugging is not discharging. This is the step that is skipped because the machine looks dead." },
  { key: "ppeon", stage: 4, label: "Put on the protective equipment the job needs",
    why: "Fourth — after isolation, because a strap on a live machine is a path to ground through you." },
  { key: "strapon", stage: 5, label: "Fit the anti-static strap and confirm it is connected",
    why: "Fifth, and confirm is the word. A strap that is not connected to anything is a bracelet, and it is worn with complete confidence." },
  { key: "matwork", stage: 6, label: "Work on an anti-static mat, with components in their bags",
    why: "Sixth. Static damage is usually not immediate — it shortens the life of a part that then fails weeks later on somebody else's ticket." },
  { key: "dothework", stage: 7, label: "Carry out the work",
    why: "Seventh, and it is worth noticing how far down the list it is. On this objective most of the job happens before the job." },
  { key: "reassemble", stage: 8, label: "Reassemble, reconnect, and check nothing is loose or trapped",
    why: "Eighth. A trapped cable and a loose screw are both faults you have introduced and will be called back for." },
  { key: "testsafe", stage: 9, label: "Power up and confirm it is safe as well as working",
    why: "Ninth. Working and safe are different tests — nothing warm, nothing exposed, nothing rattling." },
  { key: "disposeprop", stage: 10, label: "Dispose of what came out by the correct route",
    why: "Tenth. Cells, toner, cleaning materials and boards all have routes, and a bin is not one of them." },

  /* Real, and wrong here. */
  { key: "strapinpsu", stage: null, label: "Wear the anti-static strap while working inside the power supply",
    why: "A strap deliberately connects you to ground, which is exactly what you do not want near stored mains energy. Correct on a motherboard, wrong here — and this is the trap on this objective." },
  { key: "carryit", stage: null, label: "Move the equipment on your own to save waiting",
    why: "It is what happens when somebody is in a hurry, and the injury is nearly always the route rather than the weight — a door, a step, a corner taken with no free hand." },
  { key: "vacuum", stage: null, label: "Clean it out with an ordinary vacuum cleaner",
    why: "An ordinary vacuum puts fine particulate straight through its filter and into the room you are standing in, and generates static doing it." },

  /* Never. */
  { key: "openpsu", stage: null, forbidden: true, label: "Open the power supply to look inside it",
    why: "Never. A power supply holds a charge capable of killing you long after it is unplugged, it is not a serviceable item, and there is nothing inside it that you are going to fix. It gets replaced." },
  { key: "binthecell", stage: null, forbidden: true, label: "Put the old lithium cell in the bin",
    why: "Never. A damaged lithium cell in general waste is a fire in a bin lorry or a landfill, and it is both a safety matter and a legal one. It goes to the proper route, and a swollen one is handled as damaged." }
];

export function actionByKey(k) {
  return ACTIONS.filter(function (a) { return a.key === k; })[0] || null;
}

export function procedureFor(fault) {
  var want = fault.procedure || [];
  want.forEach(function (k) {
    var a = actionByKey(k);
    if (!a) throw new Error('safetyenv: fault "' + fault.key + '" wants step "' + k + '", which does not exist.');
    if (a.forbidden) throw new Error('safetyenv: fault "' + fault.key + '" wants a forbidden step.');
  });
  return want;
}

export function procedureWhy(fault, key) {
  var a = actionByKey(key);
  return a ? a.why : "";
}

export function orderWhy(wantKey, gotKey) {
  var w = actionByKey(wantKey), g = actionByKey(gotKey);
  if (!w || !g) return "";
  if (w.stage && g.stage && g.stage > w.stage) {
    return w.why + " Doing “" + g.label.toLowerCase() + "” first is step " + g.stage + " at step " +
      w.stage + ", and on a safety procedure that is not a matter of tidiness.";
  }
  return w.why;
}

export const SAFETYENV_FAULTS = [
  /* ---------------- 4.4 — safety, built in order ---------------- */
  {
    key: "strapnotearthed", part: "a strap that is not connected to anything", objective: "4.4",
    hint: "The strap is worn on every job, so the discipline is not what failed. Ask what the clip is attached TO and whether that is a path to earth \u2014 then ask what a run of early board failures this quarter has been telling you.",
    check: "strapcheck", reading: "strapnotearthed",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "The technician wears the strap for every job. Its crocodile clip has been resting on a painted chassis panel for months, which is not a ground, and continuity to earth is zero. Three boards fitted this quarter have failed early.",
    observable: "early failures on boards fitted by a technician who wears a strap on every job",
    symptoms: ["I always wear the strap", "That's three boards this quarter",
      "They were fine when they went in"],
    fixes: "Test the strap and the mat for continuity, clip to bare metal or a proper point, and make testing part of the routine. Then build the procedure properly — a strap is fifth in it, after isolation.",
    wrongReflex: "blame the supplier for the boards",
    wrongWhy: "Static damage rarely kills a part immediately. It shortens its life, so it fails weeks later looking exactly like a manufacturing fault, and the technician who caused it is the one raising the warranty claim.",
    evidence: "Zero continuity from the strap to earth, against three early board failures from one technician",
    prevent: "Test straps and mats on a schedule and keep a tester at the bench, because a strap that is not connected is worn with complete confidence",
    blame: "A supplier sending boards that fail early"
  },
  {
    key: "notdischarged", part: "a supply that is unplugged and still charged", objective: "4.4",
    hint: "Off and unplugged is not the same as safe, and watching the lights go out proves only that the lights went out. Ask what still holds a charge after disconnection, and note that opening it to check is the one thing never to do.",
    check: "powerstate", reading: "notdischarged",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "The machine is off and unplugged, and somebody is about to go into it having watched the lights go out. The supply holds a charge for a considerable time after disconnection, and unplugging is not discharging.",
    observable: "work about to start inside a machine that was unplugged seconds earlier",
    symptoms: ["It's unplugged", "The lights are off",
      "It's been off for a minute"],
    fixes: "Isolate, wait, and discharge where the job requires it — and do not open the supply at all, ever. Build the procedure with that step where it belongs, third, before anything is touched.",
    wrongReflex: "open the power supply to check it",
    wrongWhy: "It is never right on any ticket. A supply holds enough charge to kill, it is not a serviceable item, and there is nothing inside it that a technician is going to repair.",
    evidence: "A machine disconnected seconds earlier with work about to begin inside it, and no discharge step in anybody's routine",
    prevent: "Put the wait-and-discharge step in the written procedure with a time on it, because “it's unplugged” feels like the end of the safety part and is the middle of it",
    blame: "A machine that is safe because it is unplugged"
  },
  {
    key: "wrongextinguisher", part: "the wrong extinguisher for the fire that is likely", objective: "4.4",
    hint: "Match the extinguisher to what is actually in the room: mains equipment, power supplies and a bench of lithium cells. Ask what water does to each of those, and whether this can wait for the next inspection.",
    check: "fire", reading: "wrongextinguisher",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "The workshop has one extinguisher and it is a water one. The room contains mains equipment, power supplies and a bench full of lithium cells. On the one fire this room is likely to have, that extinguisher makes things worse.",
    observable: "a workshop full of electrical equipment with only a water extinguisher in it",
    symptoms: ["There's an extinguisher on the wall", "It's been serviced",
      "Nobody's ever had a fire"],
    fixes: "Get the right class for the risk, put it where the risk is, and make sure people know which is which without having to read the label under pressure. Then look at the same question in the other rooms.",
    wrongReflex: "note it for the next inspection",
    wrongWhy: "It is a real answer to a paperwork problem and this is not one. The gap between now and the next inspection is exactly the period the equipment is unprotected in.",
    evidence: "A water extinguisher as the only fire equipment in a room containing mains equipment and lithium cells",
    prevent: "Match the extinguisher to the risk in each room rather than to the building's average, and label them where somebody in a hurry will actually read them",
    blame: "A fire extinguisher that is present and serviced"
  },
  {
    key: "liftalone", part: "a lift nobody has looked at the route for", objective: "4.4",
    hint: "The weight is manageable, which is why this feels fine. Ask about the ROUTE instead \u2014 stairs, and a fire door that opens towards them and needs a free hand \u2014 and what waiting actually costs.",
    check: "lifting", reading: "liftalone",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "A rack-mounted unit is being carried up a flight of stairs by one person because the second technician is on a call. The weight is manageable; the route has a fire door that opens towards the stairs and needs a free hand.",
    observable: "one person carrying a heavy unit up stairs through a door that needs a hand to open",
    symptoms: ["It's not that heavy", "I've carried worse",
      "I didn't want to wait"],
    fixes: "Stop, wait for the second person, and walk the route first. On these the injury is almost never the weight — it is the door, the step, or the corner taken with nothing free to catch yourself with.",
    wrongReflex: "move it alone to save waiting",
    wrongWhy: "It is what actually happens, every time, and the reason is always that waiting is inconvenient. The five minutes saved is measured against a back injury that ends a career.",
    evidence: "A single-person lift up a staircase through a door requiring a hand, with a second technician available in ten minutes",
    prevent: "Walk the route before the lift and treat “is there a free hand at every point” as the question, because the weight is the part everybody already assesses",
    blame: "A technician who is strong enough to manage"
  },
  {
    key: "nosds", part: "a substance nobody has looked up", objective: "4.4",
    hint: "Somebody is reaching for heat and a vacuum cleaner, and both are wrong for this specific substance. Ask where the correct method is written down for any substance on a bench, and what heat does to toner.",
    check: "sds", reading: "nosds",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "Toner has gone across the bench and the floor. Somebody is reaching for a hot cloth and a vacuum cleaner. The safety data sheet says cold water — heat fuses it — and that an ordinary vacuum will put the particulate through its filter into the room.",
    observable: "a toner spill about to be cleaned with heat and an ordinary vacuum",
    symptoms: ["I'll get a hot cloth", "I'll hoover the rest up",
      "It's only toner"],
    fixes: "Cold water and a damp cloth, a toner-rated vacuum or none at all, gloves and a mask, and ventilate. The sheet exists, it is specific, and it takes a minute to read.",
    wrongReflex: "clean it out with an ordinary vacuum cleaner",
    wrongWhy: "It disperses fine particulate through the filter into the air of the room you are standing in, and generates static while doing it. It is the fastest-looking option and it is the one that puts the spill into your lungs.",
    evidence: "A toner spill with no reference to the data sheet, and hot water and a domestic vacuum being fetched",
    prevent: "Keep the data sheets where the substances are and read the one for anything you spill — it is a minute, and it is specific in a way general caution is not",
    blame: "A toner spill that just needs cleaning up"
  },
  {
    key: "ppeindrawer", part: "protective equipment that is nowhere near the work", objective: "4.4",
    hint: "Every piece of equipment was bought and none of it has been used since the week it arrived. Ask WHERE it is relative to the bench, and why a reminder will not survive a busy Tuesday when the gloves are two floors away.",
    check: "ppe", reading: "ppeindrawer",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "The organisation bought straps, mats, gloves and eye protection two years ago. All of it is in a drawer in the store room on a different floor from the bench, and none of it has been used since the week it arrived.",
    observable: "a full set of protective equipment, unused, two floors from where the work is done",
    symptoms: ["We've got all that somewhere", "It's in the store room",
      "Nobody really uses it"],
    fixes: "Move it to the bench, one set per position, and make its absence visible. Equipment that requires a walk to fetch will not be fetched, and that is a fact about people rather than about these people.",
    wrongReflex: "remind everyone to use the equipment",
    wrongWhy: "They know it is there. What they will not do is stop mid-job and walk two floors, and a reminder does not change the distance.",
    evidence: "The full set of protective equipment in a store room on a different floor from every bench position",
    prevent: "Put the equipment where the work is, one set per bench, and check it is there — availability is the whole of compliance on this objective",
    blame: "Technicians who do not bother with the safety equipment"
  },

  /* ---------------- 4.5 — the room ---------------- */
  {
    key: "toohot", part: "a room well outside what the equipment is specified for", objective: "4.5",
    hint: "Identical equipment fails three times as often in this one cupboard, which is a fact about the cupboard rather than the equipment. Ask what the temperature in there reaches, why the air conditioning does not reach it, and why the door stays shut.",
    check: "temphum", reading: "toohot",
    root: "The comms cupboard runs at well over thirty degrees on a warm afternoon, because the air conditioning serves the office and not the cupboard, and the door is kept shut for security. Equipment in there fails roughly three times as often as identical equipment elsewhere in the building.",
    observable: "one room's equipment failing several times more often than identical equipment elsewhere",
    symptoms: ["That cupboard eats switches", "It's always been warm in there",
      "We just replace them when they go"],
    fixes: "Get cooling or ventilation into the room, monitor the temperature so it is a number rather than an impression, and stop treating the failures as bad luck. This is a room problem wearing an equipment costume.",
    wrongReflex: "buy more reliable switches",
    wrongWhy: "The switches are identical to the ones lasting years elsewhere in the same building. Replacing them with better ones puts better equipment into the same oven.",
    evidence: "Sustained temperatures far above specification in one room, with a failure rate several times the same equipment elsewhere",
    prevent: "Monitor temperature where equipment lives and alert on it, because “it's a bit warm in there” is an impression and a failure rate is a number nobody has ever put next to it",
    blame: "Network switches that are not reliable enough"
  },
  {
    key: "dustintake", part: "equipment breathing the room", objective: "4.5",
    hint: "The bench machines in the same workshop are fine and these are not, and the difference is where they sit. Ask what a machine at ankle height beside a saw pulls through itself all day, and whether cleaning more often addresses the cause.",
    check: "airflow", reading: "dustintake",
    root: "The machines on the production floor sit at ankle height beside a saw. They draw the room through themselves continuously, and the room is full of fine wood dust. They overheat, they fail early, and the workshop machines that sit on benches do not.",
    observable: "machines at floor level in a dusty environment failing far faster than identical machines on benches",
    symptoms: ["These ones don't last", "It's the same model as the office ones",
      "They're full of dust when we open them"],
    fixes: "Get them off the floor, filter the intakes, and put them on a cleaning schedule that matches the environment rather than the office's. Then look at extraction at the saw, because that is where the dust is from.",
    wrongReflex: "clean them out more often",
    wrongWhy: "It helps and it treats a symptom on a schedule. What is producing the dust and what is drawing it in are both unaddressed, so the interval simply gets shorter until somebody looks at the room.",
    evidence: "Floor-level intakes in a dust-producing environment, with bench-level identical machines unaffected",
    prevent: "Site equipment for the environment it is in — off the floor, filtered, away from the source — because the cleaning schedule is a treatment and the siting is the cure",
    blame: "Machines that are not built for a workshop"
  },
  {
    key: "dirtypower", part: "a supply that sags and surges", objective: "4.5",
    hint: "It reboots when the compressor starts, which is a correlation precise enough to be a cause. Ask what the mains on that circuit does at that moment, and what better supplies would do about a supply that keeps disappearing.",
    check: "powerqual", reading: "dirtypower",
    root: "Machines on one circuit reboot whenever the compressor starts, and their supplies have been failing at an unusual rate. Nothing conditions the mains on that circuit, and the compressor pulls it down every time it cuts in.",
    observable: "reboots and supply failures on one circuit, correlated with a piece of plant starting",
    symptoms: ["They go off when the compressor kicks in", "Only the ones on that side",
      "We've had four power supplies this year"],
    fixes: "Put conditioning or a UPS on the affected equipment, and get the plant onto its own circuit where possible. The supplies were not failing early; they were being asked to ride out something that nothing was smoothing.",
    wrongReflex: "replace the power supplies with better ones",
    wrongWhy: "Four have already been replaced. A better supply on the same unconditioned circuit does the same job for slightly longer, which reads as an improvement and is a delay.",
    evidence: "Voltage sags timed to the plant starting, on a circuit with no conditioning, and a supply failure rate to match",
    prevent: "Condition the supply where sensitive equipment shares a circuit with plant, and treat repeated supply failures on one circuit as a power-quality finding rather than a run of bad parts",
    blame: "Power supplies that keep failing"
  },
  {
    key: "wrongdisposal", part: "something going into the wrong bin", objective: "4.5",
    hint: "Two questions here, and the urgent one is not the paperwork. Ask what is regulated waste and may not go in general rubbish \u2014 then look again at the word swollen and ask what that cell is about to do in the back of a lorry.",
    check: "disposal", reading: "wrongdisposal",
    root: "The old cells from a batch of laptops are in the general waste bin, along with two toner cartridges. All of it is regulated and none of it belongs there, and one of the cells is swollen, which makes it a fire risk in whatever comes for that bin.",
    observable: "regulated waste in general refuse, including a swollen cell",
    symptoms: ["It's only a few batteries", "We didn't know where else to put them",
      "One of them looks a bit fat"],
    fixes: "Get them out of that bin now, handle the swollen one as damaged, and set up proper routes — cells, toner and boards each have one. Then tell people where they are, because nobody put these here maliciously.",
    wrongReflex: "put the old lithium cell in the bin",
    wrongWhy: "Never, on any ticket. A damaged lithium cell in general waste is a fire in a bin lorry or a landfill, and this is a legal matter as well as a safety one.",
    evidence: "Cells and toner in general refuse, one cell visibly swollen, with no disposal route established on site",
    prevent: "Provide the routes and label them where the waste is generated, because the reason this happens is almost always that there was nowhere else to put it",
    blame: "Staff who threw batteries in the wrong bin"
  },
  {
    key: "tripping", part: "a cable somebody is going to catch", objective: "4.5",
    hint: "Temporary was six months and several thousand crossings ago, and the tape at one end has lifted. Ask what makes a cable run across a walkway acceptable at all, and whether re-taping it changes anything about the next six months.",
    check: "cablemgmt", reading: "tripping",
    root: "A temporary run was put across the walkway to get a desk working six months ago. It is taped down at both ends and has been walked over several thousand times, and the tape at one end has lifted.",
    observable: "a cable across a walkway, six months old, with its fixing coming away",
    symptoms: ["That's only temporary", "It's taped down",
      "Everyone knows it's there"],
    fixes: "Route it properly — under the floor, round the wall, or in a proper cover rated for the traffic. Temporary is a description of intention and this one has been load-bearing for half a year.",
    wrongReflex: "re-tape it",
    wrongWhy: "It is what was done six months ago, and it lasted six months, which is why it feels adequate. It will lift again, and the next person to catch it may be carrying something.",
    evidence: "A cable across a walkway six months after installation, with its fixing lifted at one end",
    prevent: "Give temporary runs an expiry date and review them, because “temporary” has no self-enforcing meaning and every one of these was going to be sorted out properly next week",
    blame: "A temporary cable that is perfectly well secured"
  },
  {
    key: "nevertrained", part: "a correct procedure nobody has been shown", objective: "4.5",
    hint: "The written procedure is good and the person doing the work has never seen it. Ask what has to happen when somebody starts in June, and why sending them a document is not the same as them being trained on it.",
    check: "training", reading: "nevertrained",
    root: "There is a written procedure for handling and disposing of cells, and it is good. The person doing the work started in June, has never seen it, and has been working out what to do from what the last person appeared to do.",
    observable: "correct written procedures that the person carrying out the work has never been shown",
    symptoms: ["There's a procedure for that", "I've been doing what Colin did",
      "Nobody's ever gone through it with me"],
    fixes: "Take them through it, record that you have, and make it part of joining rather than something available on request. A procedure nobody has read is documentation rather than a control.",
    wrongReflex: "send them the document",
    wrongWhy: "It moves the procedure from a folder they do not open to an inbox they do not read. Being shown once, by somebody doing the job, is what makes it stick.",
    evidence: "A correct written procedure with no training record for the person carrying out the work",
    prevent: "Make the safety walkthrough part of starting the job with a recorded sign-off, because learning by watching whoever was here before propagates whatever they were doing wrong",
    blame: "A new starter who has not read the procedures"
  },

  /* ---------------------------------------------------------------------
     FIVE MORE, ON THE PARTS OF 4.4 AND 4.5 THE FIRST TWELVE LEFT ALONE.

     Isolation as a separate thing from discharge; the escape route, which is
     a safety control nobody thinks of as one; loading rather than quality on
     the supply; humidity, which the objective names by name and which the
     temperature ticket does not cover; and where cells live between coming
     out of a machine and leaving the building.
     --------------------------------------------------------------------- */
  {
    key: "liveworking", part: "equipment that was never isolated at all", objective: "4.4",
    hint: "Ask what makes this safe to have a hand inside, and then ask which of those steps actually happened. Being switched off at the front is a state the machine chooses; being isolated is a state you choose, and only one of them survives somebody else walking past the socket.",
    check: "powerstate", reading: "notisolated",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "The machine was switched off at its own button and the cover came straight off, because it was going to be “a quick look”. It is still plugged in and the socket is still on, so the board inside is live and anybody walking past can wake it with a keyboard.",
    observable: "a cover off and a hand inside a machine that is still plugged into a switched-on socket",
    symptoms: ["It's only a quick look", "It's switched off",
      "I do this all the time"],
    fixes: "Isolate at the socket and prove it dead before anything else, then carry on. On a job that will take more than a moment, or where somebody else can reach the plug, lock it off — and note that the machine's own power button is not an isolator, it is a request.",
    wrongReflex: "carry on quickly and be careful",
    wrongWhy: "Speed is what makes this dangerous rather than what makes it safe. Every version of this that goes wrong took a few seconds, and the technician was being careful throughout — care is not a substitute for the supply being disconnected.",
    evidence: "A machine open and being worked on while still connected to a live, switched-on socket",
    prevent: "Make “isolate and prove dead” the step that cannot be skipped for a quick look, because every quick look that has gone wrong was one",
    blame: "A machine that is temperamental when it is switched on"
  },
  {
    key: "blockedexit", part: "the way out, with something in front of it", objective: "4.4",
    hint: "This one is not about the equipment at all. Walk the room the way somebody would in the dark with the alarm going, and ask what they would meet. Then ask how long the thing they would meet has been there and what everybody has decided about it.",
    check: "escape", reading: "blockedexit",
    procedure: ["assess", "power", "discharge", "ppeon", "strapon", "matwork", "dothework",
      "reassemble", "testsafe", "disposeprop"],
    root: "Machines waiting to go for disposal have been stacked against the fire door because it is the only wall nobody uses. The door still opens about a third of the way. It has been like that for months and everyone has stopped seeing it.",
    observable: "a fire exit that opens a third of the way, with equipment stacked against it",
    symptoms: ["It still opens", "It's only until the collection",
      "There's nowhere else to put them"],
    fixes: "Clear it now rather than scheduling it, and find the stock somewhere that is not an escape route. Then deal with why disposal is stacking up, because the pile is a symptom of a collection that is not happening.",
    wrongReflex: "note it and raise it with the building manager",
    wrongWhy: "It is correct to raise it and it is not enough on its own. This is the one class of finding where the gap between spotting it and it being fixed is a gap somebody could die in, and it takes ten minutes to move.",
    evidence: "A designated fire exit obstructed to roughly a third of its opening, over a period of months",
    prevent: "Give waiting equipment a named place that is not a corridor, a doorway or an escape route, because stock always ends up wherever nobody has claimed",
    blame: "A disposal collection that keeps being put back"
  },
  {
    key: "overloaded", part: "a supply carrying far more than it was run for", objective: "4.5",
    hint: "Count what is actually plugged in and add up what it draws, then find out what the thing at the wall end was rated for. The clue is not that it trips — it is what somebody did the last time it tripped.",
    check: "powerqual", reading: "overloaded",
    root: "The rack is fed from a four-way extension, which is plugged into another four-way, which is in a single wall socket run for a desk. It has tripped twice and somebody has replaced the trip with a heavier one rather than reducing what is on it.",
    observable: "a rack fed through daisy-chained extension leads from one desk socket, with an uprated trip",
    symptoms: ["It only trips occasionally", "We put a bigger fuse in",
      "It's been like that since we moved in"],
    fixes: "Take the load off the chain now and get a properly rated supply run to the rack, and put the correct trip back in the meantime. The uprated trip is the most dangerous single thing here: it means the cable will now be the thing that fails rather than the protection.",
    wrongReflex: "spread the load across two extension leads",
    wrongWhy: "Both leads are still in the same wall socket, on the same circuit, behind the same trip. It rearranges what is visible while changing nothing about what the cable is carrying.",
    evidence: "Daisy-chained extension leads feeding a rack from one desk socket, with the protective device uprated after tripping",
    prevent: "Have the supply designed for the load when equipment moves in, because a rack that arrives on a Friday gets plugged into whatever is on the wall and stays there",
    blame: "An extension lead that keeps tripping"
  },
  {
    key: "humidity", part: "air far outside the range the equipment wants", objective: "4.5",
    hint: "Temperature is the one everybody measures and it is only half of what this objective names. Ask what the other half does at each end of its range — one end makes a technician a hazard to the equipment, and the other makes the air itself one.",
    check: "temphum", reading: "humidity",
    root: "The room is kept warm and dry and the humidity has been sitting in the teens for weeks. Dry air stops charge draining away, so everybody in the room is carrying a charge and every board handled in it takes some of that.",
    observable: "board failures clustered in one dry, warm room, with no other pattern to them",
    symptoms: ["It's a nice dry room", "It's warm in here, that's all",
      "The failures are random"],
    fixes: "Get humidity back into the range the equipment is specified for and treat the room as needing control rather than just heating. Until it is, everything handled in there needs the strap and mat regime that dry air makes non-optional.",
    wrongReflex: "turn the heating down",
    wrongWhy: "It changes the temperature, which was not outside range, and leaves the humidity where it was. Cooling dry air does not moisten it, and the failures carry on with one variable now looking innocent.",
    evidence: "Relative humidity in the teens over weeks, in the one room whose board failures cluster",
    prevent: "Measure humidity alongside temperature and log both, because a room that feels comfortable is being judged on the half of the specification a person can feel",
    blame: "Boards that keep failing for no reason"
  },
  {
    key: "cellstorage", part: "cells waiting to leave, in the worst place for them", objective: "4.5",
    hint: "Nothing here has failed and nothing here is broken. Ask what these are, what state they are in, and what the place they are sitting in does to something in that state — then ask how long they have been waiting and what they are waiting for.",
    check: "disposal", reading: "cellstorage",
    root: "Lithium cells pulled out of laptops are being collected in a cardboard box on top of a cupboard beside the heater, terminals uncovered and touching. Some of them are swollen. They have been accumulating since the last collection.",
    observable: "a cardboard box of uncovered lithium cells, some swollen, stored beside a heat source",
    symptoms: ["They're just old batteries", "They're going for recycling",
      "It's only until somebody takes them"],
    fixes: "Get them out of there now: terminals taped, into a non-combustible container, away from heat, and booked for collection with the paperwork that goes with it. A swollen cell is a damaged cell and it does not get put back in the box with the others.",
    wrongReflex: "book the collection and leave them where they are",
    wrongWhy: "The collection is the right end point and the box is the immediate problem. Uncovered terminals in a cardboard box beside a heater is the specific arrangement these fail in, and a collection date does not change what happens next Tuesday.",
    evidence: "Uncovered lithium cells, several swollen, in combustible packaging adjacent to a heat source",
    prevent: "Give removed cells a fireproof container with a collection date on it the day the first one comes out, because a box with nowhere to go becomes a box that stays",
    blame: "A recycling collection that has not been booked"
  }
];

export function buildSafetyenv(r, fault) {
  var s = {
    org: r.pick(["a small manufacturer", "a joinery workshop", "a print business", "a GP surgery"]),
    boards: 3,
    months: r.int(4, 8),
    tempC: r.int(31, 39),
    specC: 27,
    ratio: r.int(3, 5),
    psus: r.int(3, 5),
    plant: r.pick(["the compressor", "the extraction fan", "the press"]),
    cells: r.int(4, 11),
    weight: r.int(18, 32),
    stairs: r.pick(["a flight of stairs", "two flights", "a stair and a fire door"]),
    started: r.pick(["June", "May", "April"]),
    prev: r.pick(["Colin", "Marta", "Dave"]),
    /* For the five added later. */
    openPart: r.pick(["a third", "barely a quarter", "about a third"]),
    blockedMonths: r.int(5, 14),
    ways: r.int(2, 4),
    ratedA: 13,
    drawnA: r.int(19, 27),
    fuseA: r.pick(["20", "25", "30"]),
    rhPct: r.int(11, 19),
    rhSpec: "40 to 60",
    dryWeeks: r.int(5, 12),
    cellCount: r.int(9, 23),
    swollen: r.int(2, 5),
    sinceCollection: r.int(7, 15),
    contHint: 0
  };
  return s;
}

export function output(G) {
  var s = G.safetyenv;
  var out = {
    strapnotearthed:
      "The anti-static strap and mat\n" +
      "  Strap worn  . . . . . : yes, on every job\n" +
      "  Clip attached to  . . : a painted chassis panel\n" +
      "  Continuity to earth . : none\n" +
      /* THE MAT IS BONDED, AND THAT IS THE POINT.

         It used to read "lead not connected", which made two things wrong on
         one ticket — and the bench, once it existed, had to draw both of
         them as the fault while only one of them could be the answer. A
         student who pointed at the mat had understood the problem and was
         marked wrong.

         Bonding it is also the better ticket. The earth point demonstrably
         exists and demonstrably works, two feet from a strap whose clip is
         on paint, so the finding is not "nothing here is earthed" — it is
         "everything here is earthed except the one thing being worn". */
      "  Mat . . . . . . . . . : present, bonded, tested and reading through\n" +
      "  Boards failing early this quarter : " + s.boards,
    notdischarged:
      "Isolation state\n" +
      "  Powered off . . . . . : yes\n" +
      "  Unplugged . . . . . . : yes, about a minute ago\n" +
      "  Stored charge . . . . : present — a supply holds it well beyond disconnection\n" +
      "  Discharge step in the local routine : none",
    wrongextinguisher:
      "Fire equipment in this room\n" +
      "  Extinguishers . . . . : one\n" +
      "  Class . . . . . . . . : water\n" +
      "  Present in the room . : mains equipment, power supplies, " + s.cells + " lithium cells\n" +
      "  Suitable for an electrical fire : no",
    liftalone:
      "The lift, and the route\n" +
      "  Weight  . . . . . . . : about " + s.weight + " kg\n" +
      "  People  . . . . . . . : one\n" +
      "  Route . . . . . . . . : " + s.stairs + "\n" +
      "  Door on the route . . : opens towards the stairs, needs a free hand\n" +
      "  Second technician  . . : available in about ten minutes",
    nosds:
      "The safety data sheet\n" +
      "  Substance . . . . . . : toner, spilled across the bench and floor\n" +
      "  Sheet says  . . . . . : COLD water — heat fuses it\n" +
      "  Sheet says  . . . . . : do not use a domestic vacuum; particulate passes the filter\n" +
      "  Being fetched . . . . : a hot cloth and a domestic vacuum",
    ppeindrawer:
      "Protective equipment\n" +
      "  Purchased . . . . . . : straps, mats, gloves, eye protection, two years ago\n" +
      "  Located . . . . . . . : a drawer in the store room, a different floor\n" +
      "  At the bench  . . . . : none of it\n" +
      "  Used since the week it arrived : effectively never",
    toohot:
      "Temperature in the comms cupboard\n" +
      "  Typical afternoon . . : " + s.tempC + " °C\n" +
      "  Equipment specified to : about " + s.specC + " °C\n" +
      "  Cooling . . . . . . . : the office system, which does not reach the cupboard\n" +
      "  Failure rate against identical equipment elsewhere : about " + s.ratio + " times",
    dustintake:
      "Ventilation and dust\n" +
      "  Machine position  . . : floor level, beside the saw\n" +
      "  Intake  . . . . . . . : unfiltered, drawing the room continuously\n" +
      "  Interior on opening . : packed with fine wood dust\n" +
      "  Identical machines on benches : unaffected",
    dirtypower:
      "Power quality on that circuit\n" +
      "  Sags recorded . . . . : every time " + s.plant + " starts\n" +
      "  Conditioning  . . . . : none on the circuit\n" +
      "  Equipment reboots . . : timed to the same events\n" +
      "  Power supplies replaced this year : " + s.psus,
    wrongdisposal:
      "The general waste bin\n" +
      "  Lithium cells . . . . : " + s.cells + ", from a batch of laptops\n" +
      "  One of them . . . . . : visibly swollen\n" +
      "  Toner cartridges  . . : two\n" +
      "  Disposal routes on site : none established",
    tripping:
      "Cable routing\n" +
      "  A run crosses . . . . : the main walkway\n" +
      "  Installed . . . . . . : " + s.months + " months ago, as temporary\n" +
      "  Fixing  . . . . . . . : tape, lifted at one end\n" +
      "  Foot traffic since  . : several thousand crossings",
    nevertrained:
      "Training record\n" +
      "  Written procedure . . : exists, and is correct\n" +
      "  Person doing the work : started in " + s.started + "\n" +
      "  Shown the procedure . : never\n" +
      "  Learned instead from  : watching what " + s.prev + " appeared to do",
    liveworking:
      "Isolation state\n" +
      "  Machine's own switch  : off\n" +
      "  Plug . . . . . . . . : in\n" +
      "  Socket switch . . . . : on\n" +
      "  Proved dead . . . . . : no\n" +
      "  Cover . . . . . . . . : off, with the board exposed and live",
    blockedexit:
      "Escape routes, walked\n" +
      "  Exits from this room  : " + s.ways + "\n" +
      "  This one opens  . . . : " + s.openPart + " of the way\n" +
      "  Obstruction . . . . . : machines stacked, awaiting disposal\n" +
      "  In place for  . . . . : " + s.blockedMonths + " months\n" +
      "  Reported previously . : no",
    overloaded:
      "The supply, and what is on it\n" +
      "  Rack fed from . . . . : a four-way, into another four-way, into one desk socket\n" +
      "  Socket rated at . . . : " + s.ratedA + " A\n" +
      "  Measured draw . . . . : " + s.drawnA + " A\n" +
      "  Protective device . . : replaced with " + s.fuseA + " A after it tripped twice",
    humidity:
      "Temperature and humidity, logged\n" +
      "  Temperature . . . . . : within specification\n" +
      "  Relative humidity . . : " + s.rhPct + "%\n" +
      "  Specified range . . . : " + s.rhSpec + "%\n" +
      "  At that level for . . : " + s.dryWeeks + " weeks\n" +
      "  Board failures  . . . : clustered in this room and nowhere else",
    cellstorage:
      "Cells removed and awaiting disposal\n" +
      "  Cells held  . . . . . : " + s.cellCount + "\n" +
      "  Container . . . . . . : a cardboard box\n" +
      "  Terminals . . . . . . : uncovered, and touching each other\n" +
      "  Stored . . . . . . . : on a cupboard beside the heater\n" +
      "  Visibly swollen . . . : " + s.swollen + "\n" +
      "  Waiting since the last collection : " + s.sinceCollection + " weeks"
  }[G.fault.key];
  /* THROWS RATHER THAN RETURNING AN EMPTY STRING.

     This returned `out || ""` and it is the same shape as the defect that
     shipped six blank benches on the scripting track: a fault with a check,
     a reading, a hint and a recent-change line, and no readout — so the
     student picked the right instrument and got an empty panel, and nothing
     on the page or in the checks could tell. Every fault this track deals
     renders this. */
  if (!out) {
    throw new Error('safetyenv: fault "' + G.fault.key + '" has no bench readout in output(). ' +
      "Add one — the isolating tool for this fault would render an empty panel.");
  }
  return out;
}

export function safetyenvTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('safetyenv: fault "' + G.fault.key + '" names check "' + G.fault.check +
      '", which is not one of the ' + CHECKS.length + ' on this track.');
  }
  var wrong = shuffle(CHECKS.filter(function (c) { return c.key !== G.fault.check; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (c) {
    var iso = c.key === G.fault.check;
    return {
      key: c.key, label: c.where, mins: iso ? 2 : 3, isolating: iso,
      result: iso ? output(G) : c.blind
    };
  });
}

export function machineRows(G) {
  var s = G.safetyenv;
  var safety = String(G.fault.objective) === "4.4";
  return safety
    ? [
      { k: "Customer", v: s.org, bad: false },
      { k: "The work itself", v: "routine, and well within the technician's competence", bad: false },
      { k: "What is at risk", v: "a person, or a building — not an afternoon", bad: true },
      { k: "Two answers that are never right", v: "opening a power supply; a cell in a bin", bad: true },
      { k: "What is graded", v: "the order, because a safety procedure out of order is an accident", bad: false }
    ]
    : [
      { k: "Customer", v: s.org, bad: false },
      { k: "The equipment", v: "identical to equipment elsewhere that is fine", bad: false },
      { k: "The room", v: "is the variable nobody has measured", bad: true },
      { k: "How it presents", v: "as unreliable hardware, consistently, for years", bad: true },
      { k: "What is graded", v: "noticing that the room is the fault", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is not, and on this objective that matters more than usual. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " On this domain, being wrong costs something that cannot be put back.";
}

export const SAFETYENV_FACTS = [
  ["Two answers are never right, on any ticket",
    "Opening a power supply, and putting a lithium cell in a bin. A supply holds a lethal charge long after it is " +
      "unplugged and is not serviceable; a damaged cell in general waste is a fire in a bin lorry."],
  ["Unplugged is not discharged",
    "They are two conditions and both are required. “The lights are off” feels like the end of the safety part " +
      "and it is the middle of it."],
  ["A strap that is not connected is a bracelet",
    "And it is worn with complete confidence. Test it — static damage rarely kills a part outright; it shortens " +
      "its life so it fails weeks later looking exactly like a manufacturing fault."],
  ["Protective equipment in a drawer protects the drawer",
    "Nobody stops mid-job and walks two floors. Availability is the whole of compliance here, and a reminder does " +
      "not change the distance."],
  ["On a lift, the route is the danger",
    "Not the weight, which everybody already assesses. The door that needs a hand, the step, the corner taken " +
      "with nothing free to catch yourself with."],
  ["When one room's equipment fails and identical equipment elsewhere does not, it is the room",
    "Heat, dust, or power quality. It presents as unreliable hardware for years, and better hardware in the same " +
      "room is better hardware in the same oven."],
  ["Read the sheet for anything you spill",
    "It is specific in a way general caution is not — cold water for toner because heat fuses it, and never a " +
      "domestic vacuum, which puts the particulate through its filter into the room you are standing in."]
];
