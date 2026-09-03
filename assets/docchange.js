/* =====================================================================
   Field Service Center — Core 2: documentation, and change management

   Objectives 4.1, "implement best practices associated with documentation
   and support systems information management", and 4.2, "apply change
   management procedures".

   DOMAIN 4 IS THE ONE STUDENTS SKIP, AND IT IS THE ONE THAT DECIDES WHETHER
   ANY OF THE OTHER THREE SURVIVE CONTACT WITH A SECOND TECHNICIAN. Every
   diagnosis in domains 1 to 3 is worth exactly as much as the record it
   leaves behind, and every fix is worth exactly as much as the ability to
   undo it.

   4.1 IS NOT "WRITE THINGS DOWN". It is about the systems the writing lives
   in — ticketing, the asset register, the knowledge base, the network
   diagram, the acceptable use policy, the incident record — and about the
   specific failure of each one. A knowledge base article nobody can find is
   the same as no article. An asset register that is only correct on the day
   it was built is worse than none, because people trust it.

   4.2's WHOLE CONTENT IS THAT THE PROCESS EXISTS FOR THE CHANGE THAT GOES
   WRONG. Everybody agrees with change control in the abstract and everybody
   wants an exception for the change in front of them, because this one is
   small, or urgent, or obviously safe. The rollback plan is the part that
   gets left out, and it is the only part that matters at half past four on
   a Friday.

   SO THE 4.2 TICKETS BUILD THE PROCESS IN ORDER rather than choosing from a
   list, because a change process out of order is not a change process — a
   risk analysis after the change is a post-mortem, and end-user acceptance
   after the fact is an apology.
   ===================================================================== */

export const CHECKS = [
  { key: "ticket", where: "The ticket itself, and what the last person wrote in it",
    sees: "What was reported, what was found, what was done — or the three words somebody left instead.",
    blind: "What was actually done, where the record is thin. That is the fault rather than a gap in this page." },
  { key: "assetreg", where: "The asset register — what it says this machine is",
    sees: "The recorded specification, location, owner and history.",
    blind: "Whether any of it is still true, which is the question this objective is really about." },
  { key: "kb", where: "The knowledge base — what exists, and whether anybody can find it",
    sees: "Whether an article covers this, when it was written, and how often it has been opened.",
    blind: "Whether it is correct. An article nobody has read in three years is unreviewed rather than right." },
  { key: "diagram", where: "The network diagram, against the network",
    sees: "What the documentation says is connected to what.",
    blind: "Everything added since it was drawn, which on most sites is most of it." },
  { key: "changelog", where: "The change record — what was raised, approved, and done",
    sees: "Whether this change went through the process, and which parts of it were completed.",
    blind: "Changes nobody raised, which is the category this objective exists to shrink." },
  { key: "rollback", where: "The rollback plan for the change in question",
    sees: "Whether one was written, whether it was ever tested, and how long it takes.",
    blind: "Whether it works. An untested rollback is a paragraph of intentions." },
  { key: "approval", where: "Who approved it, and whether they were entitled to",
    sees: "The approval, the board or the person, and the scope they signed off.",
    blind: "Whether they understood it. Approval is a signature, and this objective is largely about what that signature was based on." },
  { key: "scope", where: "What the change was said to affect, against what it actually touched",
    sees: "The stated scope and the real one, which on a bad change are different documents.",
    blind: "Intent. Scope creep and a deliberate lie look identical from here." },
  { key: "acceptance", where: "Whether the people affected agreed to it, and when",
    sees: "End-user acceptance — recorded, dated, and from somebody who speaks for the department.",
    blind: "Whether they were told what it would cost them, which is what makes acceptance meaningful." },
  { key: "licences", where: "The licence records for what is installed",
    sees: "What is owned, what is deployed, and the difference between the two numbers.",
    blind: "What is being used. Owned, installed and used are three different figures." },
  { key: "handover", where: "The handover record between shifts or technicians",
    sees: "What the previous person knew and passed on, or did not.",
    blind: "What they knew and did not think worth mentioning, which is where these tickets live." },
  { key: "incidentrec", where: "The incident record, and what it was used for afterwards",
    sees: "What happened, what was done, and whether anybody read it again.",
    blind: "Whether the lesson was applied. A record with no follow-up is an archive." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "thinticket", label: "The record says what was done and nothing about why, so none of it can be reused" },
  { key: "staleasset", label: "The register is confidently wrong, which is worse than empty because people trust it" },
  { key: "unfindablekb", label: "The article exists and nobody can find it, which is the same as it not existing" },
  { key: "olddiagram", label: "The diagram documents a network that has not existed for years" },
  { key: "nochange", label: "The change was never raised at all, so nothing about it was reviewed by anybody" },
  { key: "norollback", label: "There is no way back, and nobody noticed until it was needed" },
  { key: "wrongapprover", label: "It was approved by somebody with no standing to approve it" },
  { key: "scopecrept", label: "What was done is substantially more than what was agreed" },
  { key: "noacceptance", label: "The people it affects were never asked, and found out when it happened" },
  { key: "overdeployed", label: "More copies are installed than are owned, and nobody was tracking it" },
  { key: "nohandover", label: "The next person started from nothing, because nothing was passed on" },
  { key: "norepeatcheck", label: "The same incident has happened before and the record of it was never read again" },
  { key: "nothingwrong", label: "The documentation here is adequate" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   4.2's own steps, in the order the objective gives them
   ===================================================================== */
export const ACTIONS = [
  { key: "request", stage: 1, label: "Raise the change request",
    why: "First, and it exists so that the change has a number other people can refer to. A change nobody raised cannot be reviewed, scheduled, communicated or undone by anybody except the person who made it." },
  { key: "purpose", stage: 2, label: "State the purpose of the change",
    why: "What problem it solves, in a sentence somebody outside the team can read. A change whose purpose cannot be written down is usually two changes." },
  { key: "scopeit", stage: 3, label: "Define the scope — what it touches and what it does not",
    why: "Third. It is what makes the risk analysis possible and what makes scope creep visible afterwards, because there is something to compare against." },
  { key: "risk", stage: 4, label: "Carry out the risk analysis",
    why: "Fourth, and it has to come AFTER the scope and BEFORE the plan — a risk analysis of a change whose extent nobody has defined is a guess with a signature on it." },
  { key: "planit", stage: 5, label: "Write the plan for the change",
    why: "Fifth. The steps, the window, who does what, how long each part takes." },
  { key: "rollbackplan", stage: 6, label: "Write the rollback plan",
    why: "Sixth, and the step that gets left out of nearly every real change. It is the only part of this process that matters at half past four when the change has gone wrong." },
  { key: "acceptance", stage: 7, label: "Get end-user acceptance",
    why: "Seventh. The people who have to live with it agree, in advance, knowing what it will cost them. Afterwards it is not acceptance, it is an apology." },
  { key: "board", stage: 8, label: "Take it to the change board for approval",
    why: "Eighth. Somebody with the standing to say yes says yes, having seen the scope, the risk, the plan and the way back." },
  { key: "docit", stage: 9, label: "Document the change once it is done",
    why: "Ninth, and it closes the loop: what was actually done, when, by whom, and whether it matched the plan. The next person's diagnosis starts here." },

  /* Real actions, wrong place or wrong job. */
  { key: "doitnow", stage: null, label: "Make the change first and write it up afterwards",
    why: "The most common real-world failure, and it inverts the entire process. Everything the process is for — review, scheduling, communication, a way back — happens before, or does not happen." },
  { key: "tellafter", stage: null, label: "Tell the affected department once it is finished",
    why: "This is notification, not acceptance, and the difference is whether they could have said no. It belongs to a change that has already gone wrong." },
  { key: "skipboard", stage: null, label: "Skip the board — this one is small",
    why: "Every change is small to the person making it. The board exists for the ones that turn out not to be, and by definition nobody knows which those are in advance." },
  { key: "testfirst", stage: null, label: "Test it on a live machine to see what happens",
    why: "Testing is good and a production machine is not a test environment. This is how a change acquires its first unplanned outage before it has been approved." },

  /* Never. */
  { key: "nobackout", stage: null, forbidden: true, label: "Proceed with no way back, because it is straightforward",
    why: "Never. A change without a rollback is a change you cannot undo, and 'straightforward' is a description of the plan rather than of what actually happens. This is the single most expensive omission in this objective." },
  { key: "friday", stage: null, forbidden: true, label: "Do it on Friday afternoon so it has the weekend to settle",
    why: "Never — and it is said in earnest, regularly. A change made when the fewest people are available to notice or fix it is a change discovered on Monday by the customer." }
];

export function actionByKey(k) {
  return ACTIONS.filter(function (a) { return a.key === k; })[0] || null;
}

export function procedureFor(fault) {
  var want = fault.procedure || [];
  want.forEach(function (k) {
    var a = actionByKey(k);
    if (!a) throw new Error('docchange: fault "' + fault.key + '" wants step "' + k + '", which does not exist.');
    if (a.forbidden) throw new Error('docchange: fault "' + fault.key + '" wants a forbidden step.');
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
    return w.why + " Putting “" + g.label.toLowerCase() + "” here is doing step " + g.stage +
      " at step " + w.stage + ", and on a change process the order is the whole of it.";
  }
  return w.why;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const DOCCHANGE_FAULTS = [
  /* ---------------- 4.1 — the record ---------------- */
  {
    key: "thinticket", part: "a ticket that says what and not why", objective: "4.1",
    hint: "Three visits, three tickets, and each one records an ACTION with no symptom and no evidence. Ask what the fourth technician needs in order to trust a conclusion rather than repeat a repair, and what is missing from every one of those entries.",
    check: "ticket", reading: "thinticket",
    root: "The same machine has been through the workshop three times in a year. Each ticket says “replaced the drive” or “reimaged”, and none of them says what the symptom was or what the evidence pointed at, so every visit started from nothing.",
    observable: "a machine on its third visit for related symptoms, with three ticket notes of four words each",
    symptoms: ["It's been in before", "I don't know what they did",
      "It says reimaged"],
    fixes: "Write this one properly — symptom, what the instruments showed, the test that confirmed it, what was done, what was verified — and go back through the old ones for anything recoverable. The pattern across three visits is the diagnosis nobody has been able to make.",
    wrongReflex: "start again from scratch",
    wrongWhy: "It is what the previous three technicians did, which is why there have been three visits. Starting fresh each time is the guaranteed outcome of a record that carries no reasoning.",
    evidence: "Three closures on related symptoms, none recording a symptom, a test or a verification",
    prevent: "Make the ticket template ask for the symptom and the evidence rather than only the action, because people fill in what they are asked for",
    blame: "A machine that has never really been fixed properly"
  },
  {
    key: "staleasset", part: "an asset register that is confidently wrong", objective: "4.1",
    hint: "The wrong part was ordered and the customer has been billed for it, and the order was made correctly against what the record said. Ask when that record was last true, and what has to happen at the end of every job for it to stay true.",
    check: "assetreg", reading: "staleasset",
    root: "A memory upgrade was ordered against what the register said the machine had. The register was built four years ago and has not been updated since, so the parts are wrong, the module ordered does not fit, and the customer has been billed for it.",
    observable: "a part ordered from the register that does not fit the machine it was ordered for",
    symptoms: ["The register says it's 8GB", "It's actually got 16 in it",
      "We've already paid for the wrong one"],
    fixes: "Correct this entry, return the part, and be honest with the customer about why. Then decide who updates the register when a machine changes, because “everybody” means nobody.",
    wrongReflex: "trust the register and order again",
    wrongWhy: "The register is the thing that was wrong. Ordering from it a second time is repeating the step that produced the error, with more confidence because it feels like a fresh start.",
    evidence: "A recorded specification that does not match the machine, on a register whose last update predates the machine's last three changes",
    prevent: "Update the register as part of closing any job that changed a machine — a register that is only correct on the day it was built is worse than none, because people act on it",
    blame: "A supplier who has sent the wrong part"
  },
  {
    key: "unfindablekb", part: "an article nobody can find", objective: "4.1",
    hint: "The answer was written eighteen months ago and has been opened twice, both times by the person who wrote it. Ask what makes an article findable \u2014 its title, where it is filed, the words somebody in trouble would actually type \u2014 and which of those this one has.",
    check: "kb", reading: "unfindablekb",
    root: "This exact fault was solved and documented eighteen months ago. The article is titled with an internal project code, filed under a category nobody uses, and has been opened twice since it was written — both times by its author.",
    observable: "a fault being solved from scratch that already has a correct article behind it",
    symptoms: ["I've never seen this before", "There's nothing in the knowledge base",
      "I searched for it"],
    fixes: "Re-title it in the words somebody would actually search for, tag it with the symptom rather than the cause, and link it from the ticket type. An article that cannot be found has cost more than it saved.",
    wrongReflex: "write a second article",
    wrongWhy: "There will then be two unfindable articles that disagree slightly. The knowledge base is not short of content; it is short of retrieval.",
    evidence: "An existing article covering the fault exactly, titled in internal jargon, opened twice in eighteen months",
    prevent: "Title articles with the SYMPTOM in the user's words, because that is what somebody types at the moment they need it",
    blame: "A knowledge base that has nothing useful in it"
  },
  {
    key: "olddiagram", part: "a diagram of a network that no longer exists", objective: "4.1",
    hint: "Half a day was spent on something the current topology would have explained in ten minutes, so the diagram is not merely out of date \u2014 it actively misled. Ask what a diagram is FOR, and what has to happen to it when the network changes.",
    check: "diagram", reading: "olddiagram",
    root: "The diagram shows a flat network with one switch. There have been three switches, two VLANs and a separate guest network for two years. Half a day was spent tracing a fault that the current topology would have explained in ten minutes.",
    observable: "an afternoon spent tracing a path that the documentation describes and the building does not have",
    symptoms: ["The diagram says it goes to the main switch", "There isn't a main switch any more",
      "Nobody's updated it"],
    fixes: "Redraw it against what is actually there, date it, and put the update into whatever process adds equipment. An out-of-date diagram costs more than no diagram, because people follow it.",
    wrongReflex: "work without a diagram",
    wrongWhy: "It is the conclusion everybody reaches after being misled once, and it means the next person also traces everything by hand. The diagram is not the problem; its age is.",
    evidence: "A diagram whose topology has been superseded twice, with no revision date on it",
    prevent: "Date every diagram and make updating it part of any change that moves a cable, because the failure here is silent and the cost lands on somebody else",
    blame: "A network that has become too complicated to document"
  },
  {
    key: "overdeployed", part: "more copies installed than are owned", objective: "4.1",
    hint: "Nineteen installations, eleven licences, and an audit letter already on the desk. Quietly uninstalling is destroying evidence during an audit \u2014 ask what should have been counted all along and what the honest first move is now.",
    check: "licences", reading: "overdeployed",
    root: "The design application is installed on nineteen machines and eleven licences are owned. Nobody was tracking it — it was installed whenever somebody asked — and the vendor's audit letter arrived last week.",
    observable: "an installed count materially above the licensed count, discovered by a vendor rather than internally",
    symptoms: ["Everyone who needs it has it", "We bought a load of licences",
      "There's a letter from them"],
    fixes: "Establish who genuinely uses it, remove it from the machines that do not, buy what is still short, and answer the letter honestly. Then track deployment against entitlement so the next audit is a formality.",
    wrongReflex: "uninstall the extras quietly and say nothing",
    wrongWhy: "The audit is already underway and the vendor has usually asked for evidence covering a period that has passed. Concealment turns a licensing shortfall into a much more serious conversation.",
    evidence: "An installed count above the entitlement, with no internal record of deployment against licences",
    prevent: "Track deployment against entitlement continuously rather than at audit — the gap here opened one reasonable request at a time",
    blame: "A software vendor who is being unreasonable"
  },
  {
    key: "nohandover", part: "a night shift that started from nothing", objective: "4.1",
    hint: "Four hours of narrowing was done and then done again, and the second technician reached the identical conclusion at midnight. Ask what should have crossed between the two shifts, and why telling the night shift to ask does not work at eleven o'clock.",
    check: "handover", reading: "nohandover",
    root: "The day technician spent four hours narrowing a fault to two possibilities and went home. Nothing was written down, so the evening technician started at the beginning, repeated every test, and reached the same two possibilities at midnight.",
    observable: "the same four hours of diagnosis carried out twice on the same fault by two people",
    symptoms: ["I got it down to two things", "The night shift started again",
      "Nobody wrote it up"],
    fixes: "Write the state of the diagnosis into the ticket before the end of every shift — what has been ruled out, and why. Ruling something out is a finding and it is the one people do not record.",
    wrongReflex: "tell the night shift to ask",
    wrongWhy: "The day technician is asleep. A handover that depends on one person being available is a handover that fails exactly when the work is longest and most urgent.",
    evidence: "Two identical sequences of diagnostic steps on the same ticket, eight hours apart, by different technicians",
    prevent: "Make the end-of-shift note a required field on any open ticket, and make “ruled out” a thing it asks for by name",
    blame: "A night shift that duplicated a whole afternoon's work"
  },

  /* ---------------- 4.2 — the change process, built in order ---------- */
  {
    key: "nochange", part: "a change nobody raised", objective: "4.2",
    hint: "Two days passed before anybody connected a firewall edit on Wednesday to a payment terminal that stopped on Wednesday. Ask what would have made that connection obvious in a minute, and when in the process it has to be written.",
    check: "changelog", reading: "nochange",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "A firewall rule was changed on Wednesday to fix one user's problem. It fixed that and stopped the payment terminal working, which nobody connected to it for two days because there was no change record to connect it to.",
    observable: "an outage that took two days to trace to a change nobody had recorded",
    symptoms: ["Nothing's changed", "Well — I did adjust one rule",
      "It was only a small thing"],
    fixes: "Undo it, then take it through the process properly: request, purpose, scope, risk, plan, rollback, acceptance, board, and document it afterwards.",
    wrongReflex: "make the change first and write it up afterwards",
    wrongWhy: "Everything the process is for — review, scheduling, telling the people it will affect, having a way back — happens before the change or does not happen. Writing it up afterwards is a diary entry.",
    evidence: "A configuration change with no request, no approval and no record, timed to the start of an unexplained outage",
    prevent: "Make small changes go through a lightweight version of the same process rather than around it, because it is always the small ones that are not recorded",
    blame: "A payment terminal that has developed a fault"
  },
  {
    key: "norollback", part: "a change with no way back", objective: "4.2",
    hint: "Every part of the process was completed, including a rollback plan, and the plan is one sentence that takes nine hours on a system needed at eight. Ask what makes a rollback plan real rather than present.",
    check: "rollback", reading: "norollback",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "The upgrade was planned, approved and scheduled properly. Every part of the process was completed except the rollback plan, which said “restore from backup if required” — and the backup is a full restore that takes nine hours on a system that is needed at eight.",
    observable: "a change that went wrong at midnight with a recovery time longer than the outage window allows",
    symptoms: ["We followed the process", "It says restore from backup",
      "That takes nine hours"],
    fixes: "Stop, and decide with the business whether to press on or restore, knowing the real numbers. Then write rollback plans that are tested and timed, because an untested one is a paragraph of intentions.",
    wrongReflex: "press on and fix it forward",
    wrongWhy: "It is the choice made at two in the morning by somebody who has been awake for twenty hours, and it is sometimes right. It is being chosen here because the alternative was never made real, which is not the same as it being the better option.",
    evidence: "A rollback plan of one untested sentence, against a recovery time longer than the agreed window",
    prevent: "Require the rollback plan to be tested and TIMED before approval — “restore from backup” is not a plan, it is the name of one",
    blame: "An upgrade that has failed unexpectedly"
  },
  {
    key: "wrongapprover", part: "an approval from somebody with no standing", objective: "4.2",
    hint: "The approval exists. Ask WHO gave it and in which capacity, and whether somebody can properly approve their own request because the board meets fortnightly \u2014 then ask which departments were never consulted.",
    check: "approval", reading: "wrongapprover",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "The change was approved by the person who requested it, in a different capacity, because the board meets fortnightly and this could not wait. It affected three departments, two of which found out when their systems stopped.",
    observable: "a change approved by its own requester, affecting departments nobody consulted",
    symptoms: ["It was signed off", "By me, yes, but I'm also on the board",
      "It couldn't wait a fortnight"],
    fixes: "Take it back through proper approval, and separately fix the thing that caused this — a board that meets fortnightly with no emergency route will be bypassed, every time, by people acting in good faith.",
    wrongReflex: "accept it, the approval exists",
    wrongWhy: "A signature from the requester is a record of their own opinion. The point of approval is that somebody else looked, and there is no version of that here.",
    evidence: "Approval recorded by the same person who raised the request, on a change spanning three departments",
    prevent: "Give the board an emergency path with a named approver, because a process with no fast route gets bypassed by exactly the changes that most need reviewing",
    blame: "A change board that meets too infrequently"
  },
  {
    key: "scopecrept", part: "a change that grew while it was happening", objective: "4.2",
    hint: "Every extra thing the technician did was sensible, and none of it was agreed. Ask what is lost the moment four changes go in together, and why rolling everything back is the same mistake in the other direction.",
    check: "scope", reading: "scopecrept",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "The approved change was to update one application on twelve machines. While in there, the technician also updated the operating system, changed a driver and adjusted a group policy — all sensible, none of them agreed. When something broke afterwards, nothing could be isolated.",
    observable: "four changes on twelve machines where one was approved, and no way to tell which caused the fault",
    symptoms: ["I was in there anyway", "They all needed doing",
      "Now we don't know which one it was"],
    fixes: "Establish exactly what was actually done and record it, then work backwards. Each of those changes may have been right; doing them together removed the ability to know.",
    wrongReflex: "roll back everything at once",
    wrongWhy: "It might restore service and it also removes the last chance to learn which change caused it, which means it will happen again the next time somebody does the sensible thing while they are in there.",
    evidence: "Four distinct configuration changes against an approved scope naming one",
    prevent: "Approve scope narrowly and record anything additional as its own change, because bundling removes the ability to isolate — which is the only reason the scope is defined at all",
    blame: "A technician who did more than was asked"
  },
  {
    key: "noacceptance", part: "a department that found out when it happened", objective: "4.2",
    hint: "Technically sound, properly approved, correctly executed \u2014 and it stopped a department mid-audit for two hours. Ask which part of change management is about the people affected rather than the system, and when it should have happened.",
    check: "acceptance", reading: "noacceptance",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "The change was technically sound, properly approved and correctly executed. Nobody asked the department, which was mid-audit that week, and the two hours it took were two hours the auditors were sitting there waiting.",
    observable: "a correctly executed change that stopped a department at the worst possible hour of its year",
    symptoms: ["It all went perfectly", "Nobody told us it was happening",
      "The auditors were here"],
    fixes: "Apologise properly, and put end-user acceptance back into the process where it belongs — before the board, in advance, from somebody who speaks for the department and knows what the change will cost them.",
    wrongReflex: "notify them next time",
    wrongWhy: "Notification is not acceptance. The difference is whether they could have said “not that week”, and on this ticket that one sentence was the entire remedy.",
    evidence: "No recorded end-user acceptance on a change that took a department offline during its own audit",
    prevent: "Ask the affected department for a window rather than telling them one — they know things about their own calendar that no change board can see",
    blame: "A change that was carried out perfectly"
  },
  {
    key: "norepeatcheck", part: "an incident record nobody read again", objective: "4.2",
    hint: "The identical change caused the identical outage eleven months ago, and it was documented properly. Ask what nobody did with that record, and why recording this one more thoroughly would produce exactly the same result next year.",
    check: "incidentrec", reading: "norepeatcheck",
    procedure: ["request", "purpose", "scopeit", "risk", "planit", "rollbackplan",
      "acceptance", "board", "docit"],
    root: "The same change caused the same outage eleven months ago. It was recorded properly, the cause was identified, and the record has not been opened since — so it was raised again, approved again, and failed in exactly the same way.",
    observable: "an outage identical to one recorded eleven months earlier, from a change nobody checked the history of",
    symptoms: ["This feels familiar", "I'm sure we've had this",
      "There's a record of it, actually"],
    fixes: "Undo it, read the old record, and add “check for prior incidents” to the risk analysis step. The record was fine; nothing in the process required anybody to look at it.",
    wrongReflex: "record this one more thoroughly",
    wrongWhy: "The previous record was thorough and that changed nothing, because thoroughness is not the same as retrieval. Writing it up better a second time will produce a second record nobody reads.",
    evidence: "An incident record from eleven months earlier describing the same change and the same outage, never reopened",
    prevent: "Make the risk analysis step require a search of prior incidents, because a record that nothing in the process points at is an archive rather than a control",
    blame: "An outage that nobody could have predicted"
  }
];

export function buildDocchange(r, fault) {
  var d = {
    org: r.pick(["a surveyors' practice", "a small manufacturer", "a GP surgery", "a charity"]),
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    visits: 3,
    months: r.int(11, 19),
    opened: 2,
    machines: r.int(9, 24),
    owned: r.int(8, 14),
    installed: 0,
    hours: r.int(4, 9),
    restoreHrs: r.int(7, 11),
    windowHrs: r.int(2, 4),
    depts: 3,
    changes: 4,
    approved: 1,
    priorMonths: 11,
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    switches: 3,
    vlans: 2,
    years: r.int(2, 5)
  };
  d.installed = d.owned + r.int(5, 11);
  return d;
}

export function output(G) {
  var d = G.docchange;
  var out = {
    thinticket:
      "The ticket history for " + d.host + "\n" +
      "  Visit 1 . . . . . . . : “Replaced the drive.”\n" +
      "  Visit 2 . . . . . . . : “Reimaged.”\n" +
      "  Visit 3 . . . . . . . : “Same as before. Reimaged.”\n" +
      "  Symptom recorded  . . : on none of them\n" +
      "  Test that confirmed it : on none of them",
    staleasset:
      "Asset register — " + d.host + "\n" +
      "  Recorded memory . . . : 8 GB\n" +
      "  Actually fitted . . . : 16 GB\n" +
      "  Last register update  : " + d.years + " years ago\n" +
      "  Changes to the machine since : three, none recorded\n" +
      "  Part ordered against it : does not fit, already invoiced",
    unfindablekb:
      "Knowledge base\n" +
      "  Article covering this : yes — written " + d.months + " months ago\n" +
      "  Title . . . . . . . . : “PRJ-4471 remediation note”\n" +
      "  Category  . . . . . . : Legacy / Misc\n" +
      "  Times opened  . . . . : " + d.opened + ", both by its author",
    olddiagram:
      "Network diagram, against the building\n" +
      "  Diagram shows . . . . : one switch, one flat network\n" +
      "  Actually present  . . : " + d.switches + " switches, " + d.vlans +
        " VLANs, a separate guest network\n" +
      "  Diagram dated . . . . : not dated\n" +
      "  Time spent tracing a path that does not exist : " + d.hours + " hours",
    overdeployed:
      "Licensing — the design application\n" +
      "  Licences owned  . . . : " + d.owned + "\n" +
      "  Installations found . : " + d.installed + "\n" +
      "  Internal record of deployment : none\n" +
      "  Vendor audit letter . : received last week",
    nohandover:
      "The ticket, across two shifts\n" +
      "  Day technician  . . . : " + d.hours + " hours, narrowed it to two possibilities\n" +
      "  Written into the ticket : nothing\n" +
      "  Evening technician  . : repeated every test from the beginning\n" +
      "  Reached the same two possibilities : at midnight",
    nochange:
      "Change record\n" +
      "  Request raised  . . . : none\n" +
      "  Approved by . . . . . : nobody\n" +
      "  What was changed  . . : a firewall rule, Wednesday\n" +
      "  Outage began  . . . . : Wednesday\n" +
      "  Time taken to connect the two : two days",
    norollback:
      "The change, and the way back\n" +
      "  Request, purpose, scope, risk, plan : all completed\n" +
      "  Rollback plan . . . . : “Restore from backup if required.”\n" +
      "  Tested  . . . . . . . : no\n" +
      "  Actual restore time . : about " + d.restoreHrs + " hours\n" +
      "  Agreed outage window  : " + d.windowHrs + " hours",
    wrongapprover:
      "Approval\n" +
      "  Raised by . . . . . . : " + d.who + "\n" +
      "  Approved by . . . . . : " + d.who + ", “as a board member”\n" +
      "  Board meets . . . . . : fortnightly, with no emergency route\n" +
      "  Departments affected  : " + d.depts + ", two of them not consulted",
    scopecrept:
      "Scope, against what was done\n" +
      "  Approved  . . . . . . : update one application, " + d.machines + " machines\n" +
      "  Also done . . . . . . : OS update, a driver change, a policy change\n" +
      "  Approved changes  . . : " + d.approved + "\n" +
      "  Actual changes  . . . : " + d.changes + "\n" +
      "  Ability to isolate the fault afterwards : none",
    noacceptance:
      "End-user acceptance\n" +
      "  Recorded  . . . . . . : none\n" +
      "  Department asked . . . : no\n" +
      "  Change executed . . . : correctly, in " + d.windowHrs + " hours\n" +
      "  What was happening in that department : its annual audit, on site",
    norepeatcheck:
      "Prior incidents\n" +
      "  Identical outage  . . : " + d.priorMonths + " months ago\n" +
      "  Cause identified then : yes, and recorded properly\n" +
      "  Record opened since . : never\n" +
      "  Risk analysis on this change : completed, and it does not ask about prior incidents"
  }[G.fault.key];
  return out || "";
}

export function docchangeTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('docchange: fault "' + G.fault.key + '" names check "' + G.fault.check +
      '", which is not one of the twelve.');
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
  var d = G.docchange;
  var change = String(G.fault.objective) === "4.2";
  return change
    ? [
      { k: "Customer", v: d.org, bad: false },
      { k: "The change itself", v: "technically sound — this is not a technical ticket", bad: false },
      { k: "The technician", v: "competent, and acting in good faith", bad: false },
      { k: "What went wrong", v: "a step of the process, in the wrong place or missing", bad: true },
      { k: "What it cost", v: "more than the change was ever going to save", bad: true }
    ]
    : [
      { k: "Customer", v: d.org, bad: false },
      { k: "The work", v: "was done correctly at the time", bad: false },
      { k: "The record of it", v: "is where this ticket lives", bad: true },
      { k: "Who pays for that", v: "the next technician, who is often you", bad: true },
      { k: "What is graded", v: "what the record has to contain to be worth writing", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is not, and the cost of that has already been paid by somebody. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Ask what the next person would need, and whether it is here.";
}

export const DOCCHANGE_FACTS = [
  ["A record of what you did is worth very little without why",
    "“Reimaged” tells the next technician what happened and nothing about whether your reasoning applies to the " +
      "machine in front of them. Symptom, evidence, test, action, verification — the middle three are the ones " +
      "that get left out."],
  ["Documentation that is confidently wrong is worse than none",
    "An asset register nobody updates, a diagram with no date, a knowledge base article nobody can find. People " +
      "act on all three, which is exactly why being out of date costs more than being absent."],
  ["Ruling something out is a finding",
    "It is the one people never record, and it is why the night shift repeats the afternoon. What you have " +
      "eliminated is half of what you know."],
  ["The change process exists for the change that goes wrong",
    "Everybody agrees with it in the abstract and everybody wants an exception for the one in front of them — " +
      "because this one is small, or urgent, or obviously safe. Those are the three sentences that precede the " +
      "outage."],
  ["The rollback plan is the step that gets left out",
    "And it is the only part of the process that matters at half past four when it has gone wrong. “Restore from " +
      "backup” is the name of a plan rather than a plan: untested and untimed, it is a paragraph of intentions."],
  ["Notification is not acceptance",
    "The difference is whether they could have said “not that week”. A department mid-audit knows something about " +
      "its own calendar that no change board can see."],
  ["Approval means somebody ELSE looked",
    "A signature from the requester, in another capacity, is a record of their own opinion. And a board with no " +
      "emergency route gets bypassed by exactly the changes that most needed reviewing."]
];
