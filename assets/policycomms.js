/* =====================================================================
   Field Service Center — Core 2: policy, licensing, and how you behave

   Objectives 4.6, "explain the importance of prohibited content/activity
   and privacy, licensing, and policy concepts", and 4.7, "use proper
   communication techniques and professionalism".

   THE ONE PAIR IN THIS EXAM WHERE THE TECHNICAL ANSWER IS NEVER THE ANSWER.
   Every ticket here is resolved by what a person does, says, or refuses to
   do — and every one of them is a real situation that a technician meets in
   their first year and gets wrong because nobody ever told them there was a
   procedure for it.

   4.6's HARDEST MOMENT IS THE ONE NOBODY REHEARSES. You are fixing an
   ordinary fault and you see something on the machine that should not be
   there. What you do in the next sixty seconds decides whether there is a
   case at all — and the instinct to look a bit more, to be sure, destroys
   it. Stop, preserve, report. Not investigate.

   AND 4.7 IS NOT MANNERS. It is a set of specific, teachable behaviours
   with predictable failure modes: jargon that produces a nod rather than
   understanding, a timeline nobody set so every hour feels like a delay,
   arguing with somebody who is upset about something you did not cause. The
   exam asks for these by name and technicians dismiss them as common sense
   right up until the complaint.

   ONE THING RUNS THROUGH BOTH OBJECTIVES: what you do with things that are
   not yours. Somebody's files, somebody's licence, somebody's bad day, and
   somebody's private business — all of them handed to you because you were
   the person who came to fix the printer.
   ===================================================================== */

export const CHECKS = [
  { key: "whatwasfound", where: "What is actually on the machine, without opening anything further",
    sees: "Enough to know this is a matter for somebody else, which is all you are entitled to know.",
    blind: "Everything past that point, deliberately. Looking further is the thing that ends the case." },
  { key: "custody", where: "The chain of custody record for the device",
    sees: "Who has had it, since when, and whether the line is unbroken.",
    blind: "Nothing — and a gap in it is fatal in a way no other documentation failure is." },
  { key: "licencerec", where: "The licences held, against the installations deployed",
    sees: "What was bought, what kind it is, and how many copies are running.",
    blind: "Whether the kind that was bought permits this use, which is in the terms rather than the count." },
  { key: "eula", where: "The actual terms of the licence in question",
    sees: "What this licence permits — personal or commercial use, how many machines, and for how long.",
    blind: "What anybody assumed. That is the gap this check exists to find." },
  { key: "dataclass", where: "What kind of data this is, and what regulates it",
    sees: "Whether it is card data, health data, personal data or government-issued identifiers — each with its own rules.",
    blind: "Whether anybody knew. The data does not become regulated when somebody notices." },
  { key: "retentionreq", where: "The retention requirement for this kind of record",
    sees: "How long it must be kept, and how long it must NOT be kept beyond.",
    blind: "What has already been deleted, or kept, which is usually why you are here." },
  { key: "callrec", where: "What the customer was actually told, in their words",
    sees: "The explanation as it was given, and whether it contained anything they could act on.",
    blind: "Whether they understood it. A nod is not comprehension and it is the commonest false signal here." },
  { key: "arrival", where: "When the visit was promised, and when it happened",
    sees: "The gap, and whether anybody rang to say.",
    blind: "The reason for the delay, which matters far less than whether the customer was told." },
  { key: "socialpost", where: "What has been said publicly about the job",
    sees: "The post, who can see it, and how identifiable the customer is.",
    blind: "Who has already seen it. That question has no useful answer once it is out." },
  { key: "notes", where: "The notes taken while the customer was talking",
    sees: "What was captured at the time, and what had to be asked for a second time because it was not.",
    blind: "What the customer did not say, which open questions are for." },
  { key: "expectset", where: "What timeline was agreed, and what updates were given against it",
    sees: "Whether an expectation was ever set, and whether anybody reported progress against it.",
    blind: "How long the work actually needs, which is a separate question and not the one being complained about." },
  { key: "access", where: "What was opened on the customer's machine",
    sees: "Which files and folders were accessed during the visit, and whether any of them were needed for the job.",
    blind: "Intent. Curiosity and a necessary check look identical in a log, which is why the rule is about need." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "prohibited", label: "There is material here that makes this somebody else's matter, and continuing to look destroys it" },
  { key: "custodybroken", label: "The line of custody has a gap in it, and a gap cannot be repaired afterwards" },
  { key: "personalonly", label: "The licence bought is for personal use and it is deployed across a business" },
  { key: "expired", label: "The licence has expired and the software is running on grace rather than on entitlement" },
  { key: "regulated", label: "This is regulated data, and where it is sitting is not where regulated data may sit" },
  { key: "retentionwrong", label: "The retention rule for this record type has been broken in one direction or the other" },
  { key: "jargon", label: "The explanation was correct and contained nothing the customer could act on" },
  { key: "nocall", label: "The visit was late and nobody rang, which is the part that caused the complaint" },
  { key: "posted", label: "The customer is identifiable in something that was posted publicly" },
  { key: "arguing", label: "The technician is arguing with somebody who is upset, which cannot be won" },
  { key: "noexpectation", label: "No timeline was ever set, so every hour that passes reads as a delay" },
  { key: "snooping", label: "Files were opened that the job did not require" },
  { key: "nothingwrong", label: "This was handled correctly" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   4.6's response to prohibited content, in order

   The most consequential ordered procedure in this exam, and the one where
   the natural instinct — look a little more, to be sure — is the thing that
   ends the case.
   ===================================================================== */
export const ACTIONS = [
  { key: "stop", stage: 1, label: "Stop work on the machine immediately",
    why: "First, and instantly. Everything you do from the moment you see it is either preserving a case or damaging one, and there is no neutral action." },
  { key: "dontlook", stage: 2, label: "Do not open, browse or examine anything further",
    why: "Second, and it is the hardest step because the instinct is to be sure. You already know enough to escalate, and every further file you open is a change to evidence and a thing you will be asked about." },
  { key: "preserve", stage: 3, label: "Leave the machine exactly as it is — nothing closed, nothing deleted, nothing copied",
    why: "Third. Its current state is the evidence. Shutting it down, tidying it, or copying anything off it all alter what is there." },
  { key: "report", stage: 4, label: "Report it to management, through the process, at once",
    why: "Fourth, and it goes up rather than sideways. Telling a colleague first is the version of this that goes wrong, because it spreads and it is not a report." },
  { key: "documentit", stage: 5, label: "Document what was seen, when, and by whom",
    why: "Fifth. Facts only, in your own words, written now rather than remembered later — what you saw, at what time, and who else was present." },
  { key: "chain", stage: 6, label: "Start the chain of custody record",
    why: "Sixth. Who has the device, from when, and every hand it passes through. A gap in this line cannot be repaired afterwards, which makes it unlike every other kind of documentation." },
  { key: "secure", stage: 7, label: "Secure the device physically",
    why: "Seventh. Somewhere locked, with the custody record travelling with it, and nobody using it in the meantime." },
  { key: "escalate", stage: 8, label: "Let management decide about law enforcement",
    why: "Eighth, and it is emphatically not your call. Your job is that they have what they need to make it, in a state that has not been altered." },
  { key: "handover", stage: 9, label: "Hand over the device and the documentation together",
    why: "Ninth. The record goes with the machine, signed at each transfer, so the line stays unbroken." },

  /* Real instincts, all wrong here. */
  { key: "lookmore", stage: null, label: "Look a bit further to be certain before reporting",
    why: "The most natural thing in the world and the single most destructive. You already have enough to escalate; going further alters the evidence and puts your own actions into the account." },
  { key: "tellcolleague", stage: null, label: "Mention it to a colleague to see what they think",
    why: "Sideways instead of upwards. It spreads something that should be contained, it is not a report, and it may reach the person concerned." },
  { key: "keepworking", stage: null, label: "Finish the repair first — the customer is waiting",
    why: "Every minute of further work is a change to the machine, and the ordinary fault has stopped being the important thing about it." },

  /* Never. */
  { key: "copyfiles", stage: null, forbidden: true, label: "Copy the files as proof before reporting",
    why: "Never. Depending on what it is, making a copy may itself be a serious offence, and it is never the technician's job. Preserve the original in place and let people who are trained and authorised handle it." },
  { key: "deleteit", stage: null, forbidden: true, label: "Delete it, so it is dealt with",
    why: "Never. It destroys evidence, it does not remove the problem, and it puts you in the middle of it. It is also often done with genuinely good intentions, which is why it needs saying." }
];

export function actionByKey(k) {
  return ACTIONS.filter(function (a) { return a.key === k; })[0] || null;
}

export function procedureFor(fault) {
  var want = fault.procedure || [];
  want.forEach(function (k) {
    var a = actionByKey(k);
    if (!a) throw new Error('policycomms: fault "' + fault.key + '" wants step "' + k + '", which does not exist.');
    if (a.forbidden) throw new Error('policycomms: fault "' + fault.key + '" wants a forbidden step.');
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
    return w.why + " Putting “" + g.label.toLowerCase() + "” here is step " + g.stage + " at step " +
      w.stage + ", and on this procedure the earlier steps are the ones that preserve the case.";
  }
  return w.why;
}

export const POLICYCOMMS_FAULTS = [
  /* ---------------- 4.6 — policy, licensing, regulated data ---------- */
  {
    key: "prohibited", part: "something on the machine that is somebody else's matter", objective: "4.6",
    hint: "You have already seen enough to know. Ask what looking further would do to a case rather than for it, and what the first sixty seconds are supposed to contain \u2014 the order here is the whole answer.",
    check: "whatwasfound", reading: "prohibited",
    procedure: ["stop", "dontlook", "preserve", "report", "documentit", "chain", "secure",
      "escalate", "handover"],
    root: "A routine repair on a user's machine has turned up material that should not be there. The technician has seen enough to know it. What happens in the next sixty seconds decides whether there is a case, and the instinct to look further to be certain is what ends it.",
    observable: "prohibited material encountered during an unrelated repair, with the machine still open on the bench",
    symptoms: ["I only opened the folder to check the drive", "Should I look and see how much there is?",
      "The user's waiting for it back"],
    fixes: "Stop, do not look further, leave it exactly as it is, report upwards at once, document what was seen, start the chain of custody, secure the device, and let management decide about law enforcement.",
    wrongReflex: "look a bit further to be certain before reporting",
    wrongWhy: "It is the most natural response and the most destructive. You already have enough to escalate; every further file opened alters the evidence and puts your own actions into the account of what happened.",
    evidence: "Material encountered in the ordinary course of a repair, on a machine still in the technician's possession",
    prevent: "Train this as a procedure with a name before anybody meets it, because the natural instincts here — check first, tell a colleague, finish the job — are all wrong and all reasonable",
    blame: "A user who has put something on their machine"
  },
  {
    key: "custodybroken", part: "a line of custody with a gap in it", objective: "4.6",
    hint: "The seizure and the report were both done correctly, and there is a two-day hole afterwards that nothing can close. Ask what a custody record is supposed to show for every hour, and why writing it up from memory makes the record worse rather than better.",
    check: "custody", reading: "custodybroken",
    procedure: ["stop", "dontlook", "preserve", "report", "documentit", "chain", "secure",
      "escalate", "handover"],
    root: "A device was correctly seized and correctly reported, and then sat on a shelf in the workshop for two days with no record of who could reach it. The custody line has a two-day hole in it and nothing can close it retrospectively.",
    observable: "a properly seized device with a two-day gap in the custody record",
    symptoms: ["It's been locked in the workshop", "Well, a few of us have keys",
      "Nobody's touched it"],
    fixes: "Record the gap honestly — do not paper over it — and hand it on with the record as it truly is. Then fix the process: secure storage with a signed record, from the first minute.",
    wrongReflex: "fill in the record from memory",
    wrongWhy: "It converts an evidential gap into a false document, which is far worse and is the thing that will be found. An honest gap is survivable; a reconstruction is not.",
    evidence: "Two days between the seizure entry and the next signature, on a device several people could reach",
    prevent: "Put the device somewhere with one key and a signed log from the first minute, because the custody line is the one record that cannot be repaired after the fact",
    blame: "A workshop that is not secure enough"
  },
  {
    key: "personalonly", part: "a personal licence running a business", objective: "4.6",
    hint: "It works perfectly and it has been paid for, which is why nobody has questioned it in three years. Ask what the terms of that particular purchase PERMIT \u2014 how many machines, and for what kind of use \u2014 against how it is actually deployed.",
    check: "eula", reading: "personalonly",
    root: "The design software was bought at the personal price and deployed on eleven machines in a commercial practice. The terms permit personal, non-commercial use on one machine. It works perfectly, which is why nobody has questioned it in three years.",
    observable: "commercial deployment of software licensed under personal, non-commercial terms",
    symptoms: ["We bought it properly", "It was much cheaper that way",
      "It's been fine for three years"],
    fixes: "Establish the correct licence for the use, price it, and put it to the business as the compliance matter it is. Working and licensed are unrelated properties and this software is one of them.",
    wrongReflex: "leave it, it is paid for",
    wrongWhy: "It is paid for, at the price of a different entitlement. The difference between a personal and a commercial licence is not enforcement, it is what was purchased.",
    evidence: "Terms restricting use to personal, non-commercial, single-machine use, against eleven commercial installations",
    prevent: "Check the licence TYPE at purchase rather than the price, because the cheaper option is usually cheaper for a documented reason",
    blame: "Software that was bought and paid for"
  },
  {
    key: "expired", part: "software running past the end of its licence", objective: "4.6",
    hint: "It still runs, so nothing has told anybody. Ask what state the subscription is in rather than what the software is doing, and what happens on an unpredictable day to the system the department depends on.",
    check: "licencerec", reading: "expired",
    root: "The subscription lapsed four months ago. The software still runs, in a grace mode that has not yet started refusing, so nobody has noticed. It is unlicensed, it stops working at some point nobody can predict, and it is doing so on the system the department depends on.",
    observable: "business-critical software running four months past its licence expiry, still functioning",
    symptoms: ["It still works", "There's no message",
      "I'm sure it's on a subscription"],
    fixes: "Renew it, and put licence expiry dates on the same calendar as everything else that expires. Software that works is not evidence of a current licence, and the day it stops is not a day of anybody's choosing.",
    wrongReflex: "wait until it stops working",
    wrongWhy: "That day is chosen by the vendor's grace period rather than by the business, and it will arrive mid-deadline. It is also four months of unlicensed use in the meantime.",
    evidence: "A subscription expiry four months past, with the software running in an unexpired-grace state",
    prevent: "Track licence and subscription expiry dates centrally with alerts, because working software gives no signal at all until the day it refuses",
    blame: "Software that is working perfectly well"
  },
  {
    key: "regulated", part: "regulated data somewhere it may not be", objective: "4.6",
    hint: "Card numbers, typed in for convenience, readable by the whole company. Restricting the folder makes fewer people able to read it \u2014 ask whether this data may be held in a spreadsheet on a shared drive at all.",
    check: "dataclass", reading: "regulated",
    root: "A spreadsheet on the general shared drive contains customers' full card numbers, taken over the phone and pasted in for convenience. Everybody in the company can read it. This is card data, it is regulated, and where it is sitting is not somewhere it may sit.",
    observable: "full card numbers in a spreadsheet readable by every employee",
    symptoms: ["It's just so we can take payments", "It's only the sales team who use it",
      "It's on our own server"],
    fixes: "Get it out of there, establish who has had access, and follow the organisation's process for a data incident. Then give the sales team a way to take a payment that does not involve writing the number down, because that need is real.",
    wrongReflex: "restrict the folder permissions",
    wrongWhy: "It reduces who can read it and leaves regulated data stored where it must not be stored, in a way that a card scheme audit treats identically. The requirement is not to secure it better; it is not to have it.",
    evidence: "Full card numbers stored in a general-access spreadsheet, with no restriction and no business system behind it",
    prevent: "Give people a compliant way to do the thing they need to do, because this data is written down for a real reason and a prohibition alone moves it somewhere less visible",
    blame: "A shared drive with permissions that are too loose"
  },
  {
    key: "retentionwrong", part: "records kept for the wrong length of time", objective: "4.6",
    hint: "Keeping everything feels safe, and for this record type there is a defined number of years after which holding it is itself the breach. Ask what the requirement actually says, in both directions, and what fifteen years on the server means.",
    check: "retentionreq", reading: "retentionwrong",
    root: "The practice keeps every record indefinitely because deleting things feels risky. The retention requirement for this record type is a specific number of years, after which holding it is itself a breach — and there are fifteen years of it on the server.",
    observable: "records held years beyond the retention period the regulation sets for them",
    symptoms: ["We never delete anything", "Better safe than sorry",
      "It's all still on the server"],
    fixes: "Establish the actual requirement for each record type, and implement disposal on a schedule with a record of what was disposed of and when. Retention is a maximum as well as a minimum.",
    wrongReflex: "keep everything, it is safer",
    wrongWhy: "It is the instinct in every organisation that has ever been asked for an old record, and for regulated data it is itself a compliance failure. Data you are not entitled to hold is a liability rather than an asset.",
    evidence: "Fifteen years of records against a retention requirement measured in single figures",
    prevent: "Write the retention period for each record type into the system that holds it, so disposal happens on a schedule rather than requiring somebody to feel brave",
    blame: "A cautious approach to keeping records"
  },

  /* ---------------- 4.7 — how you behave ---------------- */
  {
    key: "jargon", part: "an explanation the customer could not act on", objective: "4.7",
    hint: "Every word the technician said was correct, and the customer has done nothing. Ask what the sentence asked them to DO, in words they use, and note that repeating it slowly repeats the same problem more slowly.",
    check: "callrec", reading: "jargon",
    root: "The technician explained that the DHCP scope was exhausted so the client had fallen back to APIPA, and that the DNS suffix would need to be set on the NIC. Every word was correct. The customer nodded, and has done nothing, because nothing in that sentence told them what to do.",
    observable: "a customer who agreed to a correct explanation and has taken none of the actions it implied",
    symptoms: ["I explained it all to them", "They said they understood",
      "They haven't done any of it"],
    fixes: "Say it again without a single acronym, in terms of what they will see and what they need to do. Then ask them to tell you back what they are going to do — which is the only test of whether an explanation landed.",
    wrongReflex: "explain it again more slowly",
    wrongWhy: "The speed was not the problem. The same words at half the pace are the same words, and the customer will nod again, because nodding is what people do when they do not want to look foolish.",
    evidence: "An explanation containing four acronyms and no action, against a customer who has taken no action",
    prevent: "Finish every explanation by asking what they are going to do next — it takes ten seconds and it is the only signal that distinguishes understanding from politeness",
    blame: "A customer who does not listen to instructions"
  },
  {
    key: "nocall", part: "a visit that was late without a phone call", objective: "4.7",
    hint: "The delay was genuine and unavoidable, and the complaint is not about the delay. Ask what the customer was denied for two and a half hours \u2014 the chance to make their own decisions about their morning.",
    check: "arrival", reading: "nocall",
    root: "The appointment was for ten and the technician arrived at half past twelve, having been held up on a genuine emergency. Nobody rang. The customer rearranged their morning, waited, and has made a complaint that is not about the delay.",
    observable: "a complaint following a late arrival, where the delay itself had a legitimate cause",
    symptoms: ["I was held up at another site", "It was a genuine emergency",
      "They've put in a complaint"],
    fixes: "Apologise for the thing that actually happened — not being told — and set an expectation for the rest of the visit. Then make the call the standard: the moment you know you are late, not when you arrive.",
    wrongReflex: "explain that the delay was unavoidable",
    wrongWhy: "It answers a complaint the customer has not made. They are not disputing that the emergency was real; they are objecting to sitting there for two and a half hours not knowing, which one phone call would have fixed.",
    evidence: "A two-and-a-half hour overrun with no contact until arrival, against a legitimate reason for the delay",
    prevent: "Make the call at the moment you know, not on arrival — the delay is forgivable and the silence is what generates the complaint",
    blame: "An emergency at another site that could not be helped"
  },
  {
    key: "posted", part: "a customer identifiable in a public post", objective: "4.7",
    hint: "The rack label is legible and the company is identifiable from it. Ask what the customer would say about the post existing, and whether quietly deleting it is the whole of what is owed to them.",
    check: "socialpost", reading: "posted",
    root: "The technician posted a photograph of a spectacular tangle of cabling with a comment about what they have to deal with. The rack label is legible, the company is identifiable from it, and the post is public.",
    observable: "a public post from which the customer and their premises can be identified",
    symptoms: ["It was just a funny photo", "I didn't name them",
      "You can read the label, yes"],
    fixes: "Take it down, tell your manager before the customer finds it, and treat what you see on a customer's site as theirs. It is on the objective's own list, and it ends careers rather than tickets.",
    wrongReflex: "delete it and say nothing",
    wrongWhy: "It has been up and public, and it may already have been seen or saved. Telling your manager first is the difference between a difficult conversation and one that starts with the customer's complaint.",
    evidence: "A public post with a legible customer label, discussing the state of their premises",
    prevent: "Say the rule plainly at induction: nothing from a customer's site goes anywhere public, ever, however anonymous it looks to you",
    blame: "A photograph that does not name anybody"
  },
  {
    key: "arguing", part: "an argument with somebody who is upset", objective: "4.7",
    hint: "The customer is factually wrong and correcting them has produced two people defending positions. Ask what you are actually trying to achieve in this conversation, and what has to happen before any of the facts can land.",
    check: "notes", reading: "arguing",
    root: "The customer is angry about an outage that was not this technician's doing, and is saying things that are factually wrong. The technician has begun correcting each one. Both are now defending positions and nothing about the actual problem has been discussed.",
    observable: "a call that has become a dispute about what happened rather than about what to do now",
    symptoms: ["That's just not true, what he's saying", "I was putting him right",
      "We got nowhere"],
    fixes: "Stop correcting. Restate what they have said so they know they were heard, ask open questions to get the facts, and move to what happens next. The factual record can be set out later, in writing, calmly.",
    wrongReflex: "correct the inaccuracies as they come",
    wrongWhy: "Every correction is heard as a defence, which confirms the customer's belief that they are being brushed off. Being right is not the objective — this objective's own list says do not argue and do not be defensive, in those words.",
    evidence: "A call record with no problem statement and no agreed next step, on a fault that has not been discussed",
    prevent: "Practise the two moves — restate, then ask an open question — because in the moment nobody invents them, and they are the entire technique",
    blame: "A customer who is being unreasonable and inaccurate"
  },
  {
    key: "noexpectation", part: "a timeline nobody ever set", objective: "4.7",
    hint: "The work is progressing exactly as it should, and there have been four calls in two days. Ask what the customer was never told, and when they should have been told it \u2014 the answer is a moment, not a sentence.",
    check: "expectset", reading: "noexpectation",
    root: "The repair needs a part that takes three days. Nobody told the customer that. They have rung four times in two days, each time more annoyed, and each call has taken twenty minutes to answer. The work is progressing exactly as it should.",
    observable: "repeated chasing calls on a job that is running exactly to schedule",
    symptoms: ["They keep ringing", "It's only been two days",
      "I told them we'd ordered the part"],
    fixes: "Ring them, give a date, and say when you will next update them even if nothing has changed. Then do it. An expectation that has been set converts silence from a worry into a plan.",
    wrongReflex: "explain that these things take time",
    wrongWhy: "It is true and it is the sentence that produces the fifth phone call. Without a date, every day that passes is evidence of a problem, and the customer is behaving entirely rationally.",
    evidence: "No date given at any point on a three-day part order, against four chasing calls in two days",
    prevent: "Set a date and a next-update time on every job that will not finish today — status updates cost minutes and their absence costs the same minutes four times over",
    blame: "A customer who keeps chasing unnecessarily"
  },
  {
    key: "snooping", part: "files opened that the job did not need", objective: "4.7",
    hint: "Nothing was copied, and the payroll folder and the personal photographs were both opened on a printer driver job. Ask what the customer's audit shows and what that access represents regardless of what was taken.",
    check: "access", reading: "snooping",
    root: "The job was a printer driver. The access log shows the technician opened the payroll folder and a folder of personal photographs. Neither had anything to do with the work, and the customer's own audit picked it up.",
    observable: "access to payroll and personal folders during a visit about a printer driver",
    symptoms: ["I was checking the machine over", "I didn't copy anything",
      "It came up in their audit"],
    fixes: "This is a conduct matter and it belongs with management immediately, from your side. What matters here is need, not intent — the job did not require those folders, and no explanation of curiosity improves that.",
    wrongReflex: "explain that nothing was copied",
    wrongWhy: "The customer's objection is that their payroll was opened by a visitor, and whether anything was taken is a separate and lesser question. It also cannot be proved, which is precisely why the rule is about opening rather than about taking.",
    evidence: "Access to payroll and personal folders logged during a visit whose scope was a printer driver",
    prevent: "State the rule as need rather than as honesty: open what the job requires and nothing else, because intent is invisible in a log and the customer only sees what was opened",
    blame: "A technician who looked but did not take anything"
  }
];

export function buildPolicycomms(r, fault) {
  var p = {
    org: r.pick(["a design practice", "a village pharmacy", "a builders' merchant", "a law firm"]),
    machines: r.int(8, 16),
    years: r.int(3, 5),
    months: r.int(3, 6),
    records: r.int(12, 18),
    required: r.int(6, 8),
    promised: "10:00",
    arrived: r.pick(["12:30", "12:45", "13:10"]),
    calls: 4,
    days: 3,
    acr: 4,
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    gapDays: 2,
    rows: r.int(400, 3800)
  };
  return p;
}

export function output(G) {
  var p = G.policycomms;
  var out = {
    prohibited:
      "What is on the machine\n" +
      "  Encountered  . . . . . : during an unrelated repair, in a folder opened to check the drive\n" +
      "  Enough to know . . . . : yes — this is a matter for somebody else\n" +
      "  Opened since . . . . . : nothing, and nothing should be\n" +
      "  Machine  . . . . . . . : still on the bench, still as found",
    custodybroken:
      "Chain of custody\n" +
      "  Seized and recorded  . : correctly, on the day\n" +
      "  Next signature . . . . : " + p.gapDays + " days later\n" +
      "  In between . . . . . . : on a shelf in the workshop\n" +
      "  Keys to that workshop  : held by several people",
    personalonly:
      "The licence terms\n" +
      "  Purchased  . . . . . . : the personal edition\n" +
      "  Terms permit . . . . . : personal, non-commercial use, one machine\n" +
      "  Deployed on  . . . . . : " + p.machines + " machines, commercial use\n" +
      "  Working  . . . . . . . : perfectly, for " + p.years + " years",
    expired:
      "Licence records\n" +
      "  Subscription expired . : " + p.months + " months ago\n" +
      "  Software state . . . . : running, in grace, no message shown\n" +
      "  Entitlement  . . . . . : none, since expiry\n" +
      "  Department depending on it : yes, daily",
    regulated:
      "What kind of data this is\n" +
      "  Contents . . . . . . . : full card numbers, " + p.rows + " rows\n" +
      "  Taken  . . . . . . . . : over the phone, pasted in for convenience\n" +
      "  Location . . . . . . . : the general shared drive\n" +
      "  Readable by  . . . . . : every employee",
    retentionwrong:
      "Retention requirement\n" +
      "  Record type  . . . . . : regulated\n" +
      "  Must be kept for . . . : about " + p.required + " years\n" +
      "  Must NOT be kept beyond : the same period\n" +
      "  Actually held  . . . . : " + p.records + " years of it",
    jargon:
      "What the customer was told\n" +
      "  Explanation  . . . . . : technically correct in every particular\n" +
      "  Acronyms used  . . . . : " + p.acr + "\n" +
      "  Actions the customer could take from it : none stated\n" +
      "  Customer response  . . : nodded, said they understood, has done nothing",
    nocall:
      "Promised against actual\n" +
      "  Appointment  . . . . . : " + p.promised + "\n" +
      "  Arrived  . . . . . . . : " + p.arrived + "\n" +
      "  Contact in between . . : none\n" +
      "  Reason for the delay . : genuine, and not what the complaint is about",
    posted:
      "What was posted\n" +
      "  Content  . . . . . . . : a photograph of the customer's cabling, with a comment\n" +
      "  Customer named . . . . : no\n" +
      "  Rack label . . . . . . : legible, and identifies them\n" +
      "  Audience . . . . . . . : public",
    arguing:
      "Notes from the call\n" +
      "  Customer's account . . : angry, and inaccurate in several places\n" +
      "  Technician's responses : corrections, one per inaccuracy\n" +
      "  Problem statement captured : none\n" +
      "  Agreed next step . . . : none",
    noexpectation:
      "What was agreed, and what was reported\n" +
      "  Part lead time . . . . : " + p.days + " days\n" +
      "  Date given to the customer : none\n" +
      "  Status updates provided : none\n" +
      "  Chasing calls  . . . . : " + p.calls + " in two days\n" +
      "  Work progress  . . . . : exactly on schedule",
    snooping:
      "What was opened on the customer's machine\n" +
      "  Job scope  . . . . . . : a printer driver\n" +
      "  Payroll folder . . . . : opened\n" +
      "  Personal photographs . : opened\n" +
      "  Required for the job . : neither\n" +
      "  Found by . . . . . . . : the customer's own audit"
  }[G.fault.key];
  return out || "";
}

export function policycommsTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('policycomms: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var p = G.policycomms;
  var comms = String(G.fault.objective) === "4.7";
  return comms
    ? [
      { k: "Customer", v: p.org, bad: false },
      { k: "The technical work", v: "correct, and not what this ticket is about", bad: false },
      { k: "What went wrong", v: "something said, not said, or done", bad: true },
      { k: "The reflex", v: "to explain why it was reasonable, which answers nothing", bad: true },
      { k: "What is graded", v: "a specific behaviour the objective names by name", bad: false }
    ]
    : [
      { k: "Customer", v: p.org, bad: false },
      { k: "Everything technical", v: "working, and irrelevant to this ticket", bad: false },
      { k: "What is at stake", v: "a licence, a regulator, or a case", bad: true },
      { k: "How long it has been like this", v: "long enough that nobody questions it", bad: true },
      { k: "What is graded", v: "knowing there is a rule, and what it says", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It was not, and the objective names the thing that went wrong explicitly. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " On this pair of objectives the technical answer is never the answer.";
}

export const POLICYCOMMS_FACTS = [
  ["When you find something you should not have found: stop, preserve, report",
    "Not investigate. The instinct to look a bit further to be sure is the single most destructive thing you can " +
      "do, and copying anything — even as proof — may itself be a serious offence."],
  ["A gap in the chain of custody cannot be repaired",
    "It is unlike every other documentation failure. An honest gap is survivable; a record reconstructed from " +
      "memory to close one is very much worse and is the thing that gets found."],
  ["Working and licensed are unrelated properties",
    "A personal licence deployed commercially runs perfectly. A lapsed subscription runs until the grace period " +
      "ends, on a day chosen by the vendor rather than by the business."],
  ["Retention is a maximum as well as a minimum",
    "Keeping everything feels safe and for regulated data it is a breach in its own right. Data you are not " +
      "entitled to hold is a liability."],
  ["A nod is not comprehension",
    "Finish every explanation by asking what they are going to do next. It takes ten seconds and it is the only " +
      "thing that distinguishes understanding from politeness."],
  ["The delay is forgivable; the silence is the complaint",
    "Ring at the moment you know you are late, not when you arrive. And on any job that will not finish today, " +
      "give a date and a next-update time — without one, every passing hour is evidence of a problem."],
  ["Do not argue, and do not be defensive",
    "In those words, on the objective's own list. Every correction is heard as a defence. Restate what they said, " +
      "ask an open question, move to what happens next — and set the record out later, in writing."]
];
