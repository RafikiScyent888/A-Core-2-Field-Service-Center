/* =====================================================================
   Field Service Center — Core 2: security measures, and disposing of kit

   Objectives 2.1, "summarize various security measures and their purposes",
   and 2.9, "compare and contrast common data destruction and disposal
   methods".

   THEY BELONG TOGETHER BECAUSE THEY ARE THE SAME STORY AT OPPOSITE ENDS. A
   control is only worth what it is worth on the day somebody tests it, and
   the last day anybody tests your data protection is the day the machine
   leaves the building. An organisation with a vestibule, a badge reader and
   cameras, whose decommissioned drives sit in an unlocked corridor for
   eleven months, has bought the front half of a security posture.

   THE FAILURE MODE BOTH OBJECTIVES SHARE: THE CONTROL EXISTS AND DOES NOT
   WORK. Not "there is no camera" — there is a camera, pointed at the door
   people do not use, recording over itself every seventy-two hours. Not "no
   multi-factor" — there is multi-factor, delivered by text message to a
   number a stranger transferred to their own handset in four minutes. Not
   "the drives were not wiped" — they were formatted, in the way that leaves
   every file recoverable by software anybody can download.

   So the graded judgement is never "should there be a control here". It is
   "what does this control actually prevent, and is this the thing it
   prevents". A student who can only answer the first question passes an
   audit and loses the data.

   2.9's OWN TRAP IS THAT THE METHOD HAS TO MATCH THE MEDIA. Degaussing is a
   magnetic answer. Applied to a solid-state drive it is theatre — the drive
   comes out the other side working, and somebody has signed to say it was
   destroyed.
   ===================================================================== */

/* =====================================================================
   What you can go and look at
   ===================================================================== */
export const CHECKS = [
  { key: "badgelog", where: "The door controller's own log, for the door in question",
    sees: "Every badge presented, when, and which way through — and, by omission, the entries nobody badged for.",
    blind: "How many people came through on one badge. A reader counts credentials, not bodies." },
  { key: "cctv", where: "The camera system — what each covers, and how long it keeps it",
    sees: "Coverage, angles, and the retention period, which is the half nobody checks until they need it.",
    blind: "Anything older than the retention. Footage that has been overwritten is not footage." },
  { key: "groupmembers", where: "Who is in which security group, and who put them there",
    sees: "Effective membership, including the groups that are members of other groups.",
    blind: "Whether any of it is justified. Membership is a record of decisions, not of reasons." },
  { key: "mfamethod", where: "Which second factor each account is actually using",
    sees: "Per account: authenticator app, hardware token, text message, or nothing at all.",
    blind: "How strong the factor is. The page lists them as though they were equivalent, and they are not." },
  { key: "adou", where: "Where the object sits in the directory, and what therefore applies to it",
    sees: "The container an account or machine lives in, and every policy that reaches that container.",
    blind: "What the policy would have done. This says what applies, not what it achieves." },
  { key: "assetreg", where: "The asset register — what left, when, and to whom",
    sees: "Every machine's last recorded state and where it went, if anybody wrote it down.",
    blind: "What was on it. An asset register tracks the box, and the ticket is nearly always the contents." },
  { key: "wipelog", where: "The erasure record for the batch, per serial number",
    sees: "Which method was run against which drive, and whether it completed and was verified.",
    blind: "Whether the method was the right one for that media, which is a judgement made before this log." },
  { key: "certdestruct", where: "The disposal contractor's certificate, and the chain of custody behind it",
    sees: "What was collected, by whom, when, and what they certify they did to it.",
    blind: "Whether any of it happened. A certificate is a claim, and the serial numbers on it are the only way to check." },
  { key: "mediatype", where: "What the media actually is — magnetic, solid-state, optical, or tape",
    sees: "The physical nature of the thing being destroyed, which decides which methods work at all.",
    blind: "The data's sensitivity, which is what decides how far you have to go." },
  { key: "storeroom", where: "Where decommissioned equipment is physically sitting, right now",
    sees: "The room, who can get into it, and how long things have been waiting there.",
    blind: "What has already gone. This is a snapshot of the queue, not of the year." },
  { key: "hiddenstore", where: "Which devices in the estate contain storage nobody thinks about",
    sees: "Multifunction printers, copiers, cameras and appliances — everything with a disk that is not called a computer.",
    blind: "Whether anything sensitive reached them, which the device itself will usually not tell you." },
  /* Added with the five later tickets. `badgelog` covers who came in and
     `storeroom` covers what is locked; neither answers "is that door
     physically shut", which is a walk rather than a query. */
  { key: "policy", where: "What the organisation's own policy requires, in writing",
    sees: "The standard this job has to meet, and who owns the decision when it cannot be met.",
    blind: "What is actually happening. A policy is what should be, and this whole track is the gap." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "onebadgetwo", label: "One badge, more people than badges — the log records an entry the control did not enforce" },
  { key: "badgeshared", label: "One credential is being used by several people, so the log names somebody who was not there" },
  { key: "everyoneadmin", label: "Everyone in the department holds administrative rights, so every account is a full-access account" },
  { key: "weakfactor", label: "The second factor is a text message, which is the one factor an attacker can have transferred to them" },
  { key: "outofscope", label: "The object sits in a container none of the hardening policies reach" },
  { key: "noretention", label: "The cameras record, and the recording is gone before anybody asks for it" },
  { key: "formatonly", label: "The drives were formatted, which removes the index and leaves the data" },
  { key: "wrongmethod", label: "The destruction method does not work on this kind of media at all" },
  { key: "nochain", label: "Nothing links the collected serial numbers to the certificate that claims they were destroyed" },
  { key: "waiting", label: "Decommissioned media is sitting where anybody can reach it, and has been for months" },
  { key: "handedon", label: "The machine went to another department with its previous occupant's data still on it" },
  { key: "forgottendisk", label: "The device holds a disk nobody counted as storage, and it went back full" },
  { key: "propped", label: "A controlled door is physically held open while the system reports it locked" },
  { key: "keysinlock", label: "The cabinet is correct and its key hangs on the wall beside it" },
  { key: "drawerstash", label: "Live media is being kept back from the process in somebody's desk" },
  { key: "resold", label: "The machines were sold on with the data and the licences still on them" },
  { key: "backupmedia", label: "The copies of the data were never on the list, because they are not assets" },
  { key: "nothingwrong", label: "The control here is adequate and correctly applied" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const PHYSSEC_FAULTS = [
  /* ---------------- 2.1 — the measures, and what they actually prevent ---- */
  {
    key: "tailgate", part: "a vestibule that is being walked straight through", objective: "2.1",
    hint: "The equipment is working perfectly: it recorded one entry because one person presented a badge. Ask what the control physically prevents and what it cannot prevent, and note that the gap is a human behaviour nobody has ever been asked to change.",
    check: "badgelog", reading: "onebadgetwo",
    root: "The access control vestibule works exactly as designed and is defeated every morning by politeness. One person badges, four people walk through behind them, and the log shows one entry. The control was bought to stop precisely this and nobody has ever been asked to let the door close.",
    observable: "a secure area with a badge log showing a fraction of the people who are demonstrably inside it",
    symptoms: ["Everyone badges in", "It'd be rude to shut the door on someone",
      "We've never had a problem"],
    fixes: "This is a people problem with a technical control attached, so fix both: brief the floor on why the door closes between people, and add the interlock or the tailgate detection the vestibule supports. Then check the log against the headcount again in a month.",
    wrongReflex: "a better badge reader",
    wrongWhy: "The reader is not failing. It reads every badge presented to it perfectly, and the people it never sees are the ones who never presented one — a more sensitive reader reads the same single badge.",
    evidence: "A badge count materially below the number of people demonstrably in the area over the same period",
    prevent: "Make the vestibule's own anti-tailgate function do the enforcing rather than the staff, because a control that depends on somebody being rude to a colleague is a control that fails at nine every morning",
    blame: "A badge reader that is not registering everybody"
  },
  {
    key: "badgeshared", part: "one badge doing the work of three people", objective: "2.1",
    hint: "Access is working. What has failed is the ability to say WHO, and that failure will name one specific person, confidently and wrongly, on the night it matters. Ask why there is one badge, and how far back that decision goes.",
    check: "badgelog", reading: "badgeshared",
    root: "The night shift has one badge between them because it took six weeks to issue the first one and nobody chased the rest. Access works. The audit trail is fiction, and on the night something goes missing it will name one person for certain, wrongly.",
    observable: "a badge recorded entering and leaving at times its holder was demonstrably not on site",
    symptoms: ["It's easier this way", "We all work the same shift",
      "Nobody said we couldn't"],
    fixes: "Issue the credentials that should have been issued, and get the shared one out of circulation. Then explain what the audit trail is FOR, because right now it is a liability aimed at whoever's name is on that badge.",
    wrongReflex: "discipline the person whose badge it is",
    wrongWhy: "They are covering for a process that failed them, and the person who will be blamed on the day something happens is the same person. The credential should have been issued six weeks ago.",
    evidence: "One credential appearing at times its holder can be shown to have been elsewhere",
    prevent: "Make credential issue part of starting the job rather than a request afterwards, because a shared badge is what a slow process produces every time",
    blame: "A member of staff who has been careless with a badge"
  },
  {
    key: "everyoneadmin", part: "a department where everybody is an administrator", objective: "2.1",
    hint: "One application needed it once, six years ago, and the answer was to give it to everybody. Ask what principle that decision quietly suspended, and what any protective product can do about a user who is entitled to switch it off.",
    check: "groupmembers", reading: "everyoneadmin",
    root: "Every user in the department is a local administrator, because one application needed it in 2019 and adding everybody was quicker than finding out why. Least privilege exists as a paragraph in a policy and nowhere on the machines.",
    observable: "a departmental compromise that reached every share the department could see, from one person opening one attachment",
    symptoms: ["It's always been like that", "The old system needed it",
      "It's easier than raising a ticket every time"],
    fixes: "Establish what actually needs elevation — usually one application, often nothing any more — and take the rest back, with a route for the exceptions that is fast enough that people use it. The blast radius of the next incident is decided today.",
    wrongReflex: "better antivirus",
    wrongWhy: "It would help, at the margin, and it is what gets bought after an incident because it is a product you can order. What made this incident large is that every account could write everywhere, and no scanner changes that.",
    evidence: "Every user account in the department holding administrative rights, against one application that needed it years ago",
    prevent: "Grant elevation to the account that needs it for the thing that needs it, and review the list on a schedule — least privilege is not a policy paragraph, it is a membership list somebody maintains",
    blame: "Antivirus software that failed to stop something"
  },
  {
    key: "weakfactor", part: "a second factor delivered by text message", objective: "2.1",
    hint: "The second factor was present and it was delivered. Ask HOW it was delivered and what it took to intercept that \u2014 a phone call to a network, not an attack on your systems \u2014 and then ask which factors are not deliverable that way.",
    check: "mfamethod", reading: "weakfactor",
    root: "The finance director's account has multi-factor authentication, delivered by SMS. Somebody transferred their mobile number to a new SIM with a phone call to the network, received the code, and signed in. The factor did its job and the job was not enough.",
    observable: "an account signed into successfully from an unfamiliar place, with the second factor satisfied",
    symptoms: ["But we have two-factor", "It sent the code to her phone",
      "She didn't get it"],
    fixes: "Move the accounts that matter onto an authenticator app or a hardware token, starting with the ones that can move money. SMS is better than nothing and it is the weakest of the factors on offer.",
    wrongReflex: "turn multi-factor off while we investigate",
    wrongWhy: "It is the thing that gets suggested in the first hour of an incident because the account is causing trouble. Removing the factor entirely because the weakest version of it was defeated leaves the account with a password an attacker already has.",
    evidence: "The second factor recorded as a text message on the compromised account, against an authenticator app on the accounts that were not",
    prevent: "Set the standard by what the account can do rather than by who the person is — anything that can move money or change permissions gets a token or an app, not a text",
    blame: "Multi-factor authentication that has stopped working"
  },
  {
    key: "outofscope", part: "machines in a container no policy reaches", objective: "2.1",
    hint: "These machines are not failing to apply the hardening; they were never in the place the hardening is aimed at. Ask where a newly joined machine lands by default and what is linked there, and note that doing sixty machines by hand fixes today and nothing after it.",
    check: "adou", reading: "outofscope",
    root: "A new department's machines were joined to the domain and left in the default container. Every hardening policy in the organisation is linked to the departmental structure, none of which touches that container, so those machines have received nothing.",
    observable: "one group of machines missing every setting the rest of the estate has, on a domain they joined normally",
    symptoms: ["They're on the domain", "The others are all fine",
      "They joined it the same way"],
    fixes: "Move the machine objects into the structure the policies are linked to, and force a refresh. Then find out how they got left, because a container that receives no policy is where the next batch will land too.",
    wrongReflex: "apply the settings by hand on each machine",
    wrongWhy: "It works, on those machines, until one is rebuilt. It also leaves the actual fault — a container outside every policy's scope — in place for the next department, and now there is no way to tell which machines were done by hand.",
    evidence: "The machine objects in the default container, with no policy linked at or above it beyond the domain default",
    prevent: "Make placing the object in the right container part of joining the domain, and alert on anything left in the default one — it is the quietest way for a machine to receive no policy at all",
    blame: "Group Policy that is not working properly"
  },
  {
    key: "noretention", part: "cameras that have already overwritten the evidence", objective: "2.1",
    hint: "The cameras are working, pointed correctly and recording. Ask how LONG that recording survives before it is written over, and compare that number with how long it took anybody to notice something was gone.",
    check: "cctv", reading: "noretention",
    root: "The theft was noticed at the monthly stock check. The cameras cover the door and record continuously, over themselves, on a seventy-two hour loop. The footage of the night in question stopped existing about three weeks before anybody asked for it.",
    observable: "a camera system that is working perfectly and holds nothing from the period anybody needs",
    symptoms: ["We've got cameras", "They're definitely recording",
      "It only happened last month"],
    fixes: "Set the retention against how long it actually takes this organisation to notice something — which the stock-check interval has just told you. Then say plainly that this incident has no footage, rather than letting people wait for it.",
    wrongReflex: "more cameras",
    wrongWhy: "More cameras recording over themselves in seventy-two hours produces more footage that will not exist when it is wanted. Coverage was never the failure; the failure is measured in days.",
    evidence: "A retention period materially shorter than the interval at which this organisation discovers a loss",
    prevent: "Set retention from the detection interval — how long it takes you to notice — because a camera's value is decided entirely by whether the recording outlives the discovery",
    blame: "A camera system that has been recording nothing"
  },

  /* ---------------- 2.9 — destruction and disposal ---------------- */
  {
    key: "formatonly", part: "drives that were formatted rather than erased", objective: "2.9",
    hint: "The people who did this believe the drives were cleaned, and they are honestly mistaken about what the operation they ran actually does. Ask what a format writes and what it leaves exactly where it was.",
    check: "wipelog", reading: "formatonly",
    root: "Forty machines went to a reseller after a standard format. A format writes a new index and leaves the data exactly where it was, recoverable with software anybody can download in a minute. The organisation believes those drives were cleaned.",
    observable: "forty machines already sold on, whose disposal record says formatted rather than erased or destroyed",
    symptoms: ["We formatted them all", "It said it was complete",
      "They were wiped, weren't they?"],
    fixes: "This is now an incident rather than a job: establish what was on them, tell whoever owns that decision, and try to recover the units. Then change the process to a verified erase, or destruction, for everything that leaves.",
    wrongReflex: "format them again",
    wrongWhy: "They are gone. And a second format of a drive you no longer possess is not a thing that can be done — which is worth saying out loud, because the instinct in the room will be to fix the machines rather than to report the loss.",
    evidence: "A disposal record naming a standard format, against a policy requiring verified erasure or destruction",
    prevent: "Require a verified erase with a per-serial record before anything leaves, so the question “were they wiped” has an answer that is not somebody's memory",
    blame: "Drives that were wiped but apparently not properly"
  },
  {
    key: "wrongmethod", part: "a destruction method the media is immune to", objective: "2.9",
    hint: "The paperwork says destroyed and the drives came out working, so the method and the media do not match. Ask what degaussing destroys, and whether these particular drives have any of it.",
    check: "mediatype", reading: "wrongmethod",
    root: "The batch was degaussed and signed off. Degaussing destroys a magnetic field, and these are solid-state drives, which hold no magnetic field to destroy. They came out of the machine working, with the paperwork saying they had been destroyed.",
    observable: "a batch certified as destroyed, containing drives that still read normally when plugged in",
    symptoms: ["They've been through the degausser", "We've always done it that way",
      "There's a certificate"],
    fixes: "Destroy these properly — shred or physically destroy the flash, or use the drive's own secure erase and verify it. Then split the process by media type, because one method for everything is what produced this.",
    wrongReflex: "degauss them again",
    wrongWhy: "A second pass of a magnetic field over a device with no magnetic media does exactly what the first pass did. The method is not underpowered, it is inapplicable, and repeating it produces another certificate that is not true.",
    evidence: "Solid-state media in a batch whose destruction method is degaussing, with drives still readable afterwards",
    prevent: "Route disposal by media type — magnetic, solid-state, optical, tape — because the single most common failure on this objective is one method applied to everything",
    blame: "A degausser that is not working properly"
  },
  {
    key: "nochain", part: "a certificate that matches nothing", objective: "2.9",
    hint: "You have a certificate with a date, a weight and a count, and an asset register with serial numbers. Ask what question an auditor will put to you about ONE specific drive, and whether anything you hold can answer it.",
    check: "certdestruct", reading: "nochain",
    root: "The contractor collected sixty machines and returned a certificate of destruction. It gives a date, a weight and a count. It does not name a single serial number, so there is no way to show that any particular drive on the asset register was among the things destroyed.",
    observable: "a destruction certificate covering a collection nobody can reconcile against the asset register",
    symptoms: ["We've got the certificate", "They're a certified contractor",
      "It says sixty units"],
    fixes: "Ask for a serialised certificate — most contractors produce one on request — and reconcile it against what left. Where they cannot, the answer for the drives already gone is honest uncertainty, and the answer for the next batch is a different arrangement.",
    wrongReflex: "file the certificate and close the job",
    wrongWhy: "It looks like the end of the process and it is the point of it. An unreconcilable certificate proves that sixty things were destroyed, not that YOUR sixty things were, and that distinction is the whole reason the document exists.",
    evidence: "A certificate stating a count and a weight, with no serial numbers to reconcile against the register",
    prevent: "Require serialised certificates and reconcile them on arrival, so the chain runs unbroken from the asset register to the destruction and back",
    blame: "A disposal contractor who may not be doing the work"
  },
  {
    key: "waiting", part: "decommissioned drives in an unlocked corridor", objective: "2.9",
    hint: "The process is sound and the drives never reach it \u2014 they sit in a corridor for months first. Ask which part of the journey has no owner, and why getting this one batch collected sooner changes nothing about the next one.",
    check: "storeroom", reading: "waiting",
    root: "The organisation has a good disposal process and no queue management. Drives pulled from retired machines sit in an unlocked corridor cupboard awaiting collection, some for eleven months, in a building with a vestibule and cameras at the front door.",
    observable: "months of decommissioned media accumulating in a space anybody in the building can open",
    symptoms: ["They're waiting for collection", "It's inside the building",
      "The contractor comes when there's enough"],
    fixes: "Lock the queue — a cage, a cabinet, a room with a log — and collect on a schedule rather than on a volume. Storage awaiting destruction is storage, and it should be treated exactly like the machine it came out of.",
    wrongReflex: "get it collected sooner this once",
    wrongWhy: "It clears the corridor and changes nothing. The next drive comes out next week and goes into the same cupboard, because what is missing is a secure place to wait, not a collection.",
    evidence: "Media awaiting destruction accessible to anybody in the building, with the oldest items months old",
    prevent: "Give the disposal queue the same physical protection the live machines have, and collect on a calendar rather than when the pile is big enough",
    blame: "A disposal contractor who is too slow"
  },
  {
    key: "handedon", part: "a machine passed on with its data still on it", objective: "2.9",
    hint: "It never left the organisation, which is exactly the assumption that produced this. Ask what changes when a machine changes HANDS rather than owners, and what the new user found without doing anything clever.",
    check: "assetreg", reading: "handedon",
    root: "A machine moved from HR to the warehouse when its user left. Nobody wiped it, because it was not leaving the organisation. Its new user has the previous occupant's local files, browser sessions and cached documents, and did not have to do anything clever to find them.",
    observable: "a reallocated machine on which the new user can open the previous department's files",
    symptoms: ["It's still one of ours", "We just changed the name on it",
      "There's a folder full of HR stuff"],
    fixes: "Rebuild it before it goes anywhere, and get the files off it properly rather than deleting the folder. Then treat internal reallocation as a disposal, because from the leaving department's point of view it is exactly that.",
    wrongReflex: "delete the folder",
    wrongWhy: "It removes what somebody happened to notice. The profile, the caches, the browser's saved sessions and everything in the recycle bin are still there, and now nobody will look again because the visible part is gone.",
    evidence: "A machine reallocated between departments with the previous user's profile intact, and no rebuild recorded",
    prevent: "Treat a move between departments as a disposal and rebuild — the data does not care that the machine never left the car park",
    blame: "A machine that was set up wrongly for its new user"
  },
  {
    key: "forgottendisk", part: "the storage inside something nobody calls a computer", objective: "2.9",
    hint: "Ask what is inside the device rather than what the device is called. Anything that scans, copies or faxes has to hold the page somewhere first \u2014 and these went back at the end of a lease with four years of it still on board.",
    check: "hiddenstore", reading: "forgottendisk",
    root: "The leased multifunction printers went back at the end of their term. Each holds an internal drive that keeps an image of everything scanned, copied and faxed through it, which for the finance floor's machine is four years of documents. Nobody wiped them because nobody thought of them as storage.",
    observable: "leased devices returned to their supplier with years of scanned documents on internal drives",
    symptoms: ["They're just printers", "The lease was up",
      "The supplier collected them last week"],
    fixes: "Contact the supplier immediately about the returned units, and for every future return, run the device's own data-clearing function and get it in writing. Add every device with a disk to the disposal process, printers included.",
    wrongReflex: "nothing — it is a printer",
    wrongWhy: "This is the reflex, and it is why the objective mentions it. A multifunction device is a computer with a paper feeder, and the thing it is best at is keeping a copy of everything that passes through it.",
    evidence: "Returned multifunction devices with internal storage, and no clearing step in the return process",
    prevent: "Inventory by what contains storage rather than by what looks like a computer — printers, copiers, cameras, appliances — and put every one of them through the same disposal route",
    blame: "A supplier who has taken equipment that was still needed"
  },

  /* ---------------------------------------------------------------------
     FIVE MORE, added when this track gained a bench. The physical half of
     2.1 was carrying four tickets against 2.9's six, and the two things
     2.9 asks about that nothing here covered were what happens to media
     between removal and destruction when it is somebody's drawer, and the
     difference between a lock that is fitted and a lock that is used.
     --------------------------------------------------------------------- */
  {
    key: "propped", part: "a door held open by the thing meant to keep it shut", objective: "2.1",
    hint: "Walk the perimeter rather than reading the access system, which will tell you this door is secure and will be telling the truth about the lock. Ask what is physically between the outside and the inside at four in the afternoon, and why somebody put it there.",
    check: "badgelog", reading: "propped",
    root: "The rear fire door is on a maglock and is logged as secure. It is also propped open with a fire extinguisher most afternoons, because the smoking area is outside it and walking round to the front takes four minutes. The access system reports it locked because the lock is energised — nothing tells it the door is not shut.",
    observable: "a controlled door standing open all afternoon while the access system reports it secure",
    symptoms: ["That door's on the access system", "It's only for ten minutes",
      "Everybody does it"],
    fixes: "Get the prop out of it today and fit a door-open alarm so the system reports the door rather than the lock. Then deal with the four-minute walk, because a control that costs people time is the control they defeat.",
    wrongReflex: "email everybody a reminder about the door",
    wrongWhy: "The reason it is propped is a four-minute walk, and a reminder does not shorten it. Everybody already knows they should not, which is why the reminder has been sent twice before.",
    evidence: "A maglocked door physically held open during working hours, with the access system reporting it secure",
    prevent: "Alarm on door-open rather than on lock state, because a lock that is energised and a door that is shut are two different facts and only one of them is being reported",
    blame: "An access system that is not reporting a problem"
  },
  {
    key: "keysinlock", part: "a cabinet whose key lives in it", objective: "2.1",
    hint: "This one is not about whether the equipment is right. It is right. Ask where the thing that operates it is kept, and how that came to be the arrangement — then ask what the cabinet is protecting against that this arrangement still stops.",
    check: "storeroom", reading: "keysinlock",
    root: "The comms cabinet is a proper locking cabinet, correctly specified and correctly fitted. Its key is on a hook screwed to the wall beside it, because taking it back to the facilities office each time was a nuisance. The cabinet has never been locked in " + "eighteen months" + ".",
    observable: "a locked-specification cabinet standing unlocked with its key hanging beside it",
    symptoms: ["It's a locked cabinet", "We know where the key is",
      "Nobody goes in there anyway"],
    fixes: "Take the key off the wall and put it under a controlled issue with a record of who has had it and when. The cabinet is not the control — being unable to open it without that being known is the control.",
    wrongReflex: "buy a better cabinet",
    wrongWhy: "The cabinet is not the weak part and a better one would hang its key on the same hook. Spending money here would produce a more expensive version of exactly this arrangement.",
    evidence: "A key to a controlled cabinet stored in the open beside it, with no issue record for eighteen months",
    prevent: "Put keys to controlled spaces on a signed-out register from the day the space exists, because a key with nowhere to live ends up living beside the lock",
    blame: "A cabinet that is not secure enough"
  },
  {
    key: "drawerstash", part: "media in somebody's drawer instead of the process", objective: "2.9",
    hint: "Follow one drive from the machine it came out of to the place it is supposed to end up, and find where the trail stops. Then ask why somebody would take it out of the process, and whether their reason was a bad one.",
    check: "wipelog", reading: "drawerstash",
    root: "A technician has been keeping pulled drives in a desk drawer rather than sending them for destruction, in case somebody comes back needing a file off one. There are " + "roughly thirty" + " of them, none logged, none erased, going back two years. The intention was to be helpful.",
    observable: "an unlogged collection of live drives in a desk drawer, kept back from the disposal process",
    symptoms: ["I keep them just in case", "It's saved us twice",
      "They're in my drawer, they're fine"],
    fixes: "Get them logged, matched back to the machines they came from where that is still possible, and erased and destroyed to the standard. Then build the thing this person was actually solving: a proper short retention window with the media held securely and erased on a timer.",
    wrongReflex: "tell them to stop and destroy the lot",
    wrongWhy: "It is right about the drives and wrong about the cause. They started doing this because a real need had no process behind it, and stopping the workaround without building the process means the next person invents the same drawer.",
    evidence: "Unlogged, unerased drives held outside the disposal process for up to two years",
    prevent: "Give recovery a real short retention window with secure storage and an automatic erase date, because an unmet need is met by somebody's drawer",
    blame: "A technician who has been keeping things they should not"
  },
  {
    key: "resold", part: "equipment sold on with its licences and its data", objective: "2.9",
    hint: "Two different things went out of the door on the same pallet and only one of them has been thought about. Ask what was on the machines and, separately, what was licensed to them — then ask which of those the buyer is now holding.",
    check: "certdestruct", reading: "resold",
    root: "A batch of machines was sold to a refurbisher rather than destroyed, which is legitimate and better for the environment. They went with the operating system and application licences still activated on them and with user data still present, because the sale was arranged by finance and nobody told IT until afterwards.",
    observable: "machines sold on to a third party with data and activated licences still on them",
    symptoms: ["We got money back for them", "It's better than landfill",
      "The refurbisher will sort it out"],
    fixes: "Contact the refurbisher now about the data, and treat this as a possible disclosure until they confirm otherwise. Then get IT into the asset disposal path before the sale rather than after it: erasure and licence reclamation both have to happen before the pallet leaves.",
    wrongReflex: "record it as sold and move on",
    wrongWhy: "The sale is not the problem and reselling is the right instinct. What left with the machines is the problem, and the paperwork that says they were sold says nothing about what was on them.",
    evidence: "A completed sale of machines carrying live user data and transferable licences, with no erasure step",
    prevent: "Put IT sign-off in the asset disposal path ahead of any sale, because a route that makes money gets arranged by whoever benefits from it",
    blame: "A refurbisher who should have wiped them"
  },
  {
    key: "backupmedia", part: "the copies nobody counted as media", objective: "2.9",
    hint: "The machines were dealt with properly and the drives inside them were dealt with properly. Ask what else in this building holds the same data, and then ask whether the thing you have just thought of appeared anywhere on the disposal list.",
    check: "mediatype", reading: "backupmedia",
    root: "The server was decommissioned and its drives were destroyed with a certificate. The backup tapes for it are still in a cupboard, several years of them, holding the same data. They were never on the disposal list because the list was built from the asset register and the tapes are consumables.",
    observable: "years of backup tapes holding decommissioned data, absent from a disposal list built from the asset register",
    symptoms: ["The server was destroyed properly", "We've got the certificate",
      "Those are just the old tapes"],
    fixes: "Add the tapes to the disposal now and destroy them to the standard the data requires, with a certificate that lists them. Then fix the list: it is built from the asset register, and the asset register does not know about anything that was bought as a consumable.",
    wrongReflex: "keep them, in case the data is ever needed",
    wrongWhy: "That is a decision somebody is entitled to make, and it has not been made — nobody has decided to retain this, they have simply not thought about it. Data kept by accident is data kept without a retention period, a location or an owner.",
    evidence: "Backup media holding decommissioned data, outside both the asset register and the disposal list",
    prevent: "Build the disposal list from what holds data rather than from what was capitalised, because tapes, cards and external drives are bought as consumables and inventoried as nothing",
    blame: "Old tapes that are not worth worrying about"
  }
];

/* =====================================================================
   The site, and the readings
   ===================================================================== */
export function buildPhyssec(r, fault) {
  var p = {
    site: r.pick(["the Dunmore office", "the northern depot", "the head office"]),
    dept: r.pick(["finance", "HR", "operations", "clinical records"]),
    people: r.int(18, 44),
    badges: 0,
    days: r.pick([48, 72, 96]),
    noticed: r.int(21, 41),
    accounts: r.int(9, 31),
    machines: r.int(28, 64),
    drives: r.int(22, 61),
    monthsWaiting: r.int(7, 14),
    weightKg: r.int(180, 420),
    printerYears: r.int(3, 5),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    contractor: r.pick(["Fenwick Asset Recovery", "Northgate Recycling", "Corley IT Disposal"]),
    ou: r.pick(["CN=Computers", "the default container"]),
    hour: r.pick(["08:40", "08:55", "09:05"])
  };
  p.badges = Math.max(4, Math.round(p.people / r.int(3, 5)));
  p.wiped = 0;
  return p;
}

export function output(G) {
  var p = G.physsec;
  var out = {
    tailgate:
      "Door controller — " + p.site + ", secure area, " + p.hour + " to 09:30\n" +
      "  Badges presented  . . : " + p.badges + "\n" +
      "  People on the floor . : " + p.people + " (from the fire roll)\n" +
      "  Forced / held-open  . : none recorded\n" +
      "  (the vestibule's anti-tailgate function is fitted and not enabled)",
    badgeshared:
      "Door controller — badge " + p.who + "\n" +
      "  Entry . . . . . . . . : Tuesday 22:04\n" +
      "  Entry . . . . . . . . : Wednesday 22:01\n" +
      "  Entry . . . . . . . . : Thursday 21:58\n" +
      "  (" + p.who + " was on annual leave from Monday; three others worked those nights)",
    everyoneadmin:
      "Security groups — " + p.dept + "\n" +
      "  Local Administrators  : " + p.accounts + " of " + p.accounts + " departmental users\n" +
      "  Added . . . . . . . . : 2019, as one bulk change\n" +
      "  Reason recorded . . . : “needed for the old system”\n" +
      "  (the old system was retired in 2022)",
    weakfactor:
      "Authentication methods\n" +
      "  " + p.who + " (finance director) : text message to a mobile number\n" +
      "  Everyone else in finance  . . . : authenticator app\n" +
      "  Last sign-in  . . . . . . . . . : succeeded, unfamiliar location, factor satisfied\n" +
      "  (the number was ported to a new SIM that morning)",
    outofscope:
      "Directory placement\n" +
      "  " + p.machines + " machines in . . : " + p.ou + "\n" +
      "  Policies linked there : Default Domain Policy only\n" +
      "  Hardening baseline  . : linked to the departmental structure\n" +
      "  Applied to these  . . : none of it",
    noretention:
      "Camera system — " + p.site + "\n" +
      "  Cameras . . . . . . . : covering both doors, recording continuously\n" +
      "  Retention . . . . . . : " + p.days + " hours, then overwritten\n" +
      "  Incident noticed  . . : " + p.noticed + " days after the fact, at stock check\n" +
      "  Footage available . . : none for that date",
    formatonly:
      "Erasure record — batch of " + p.machines + "\n" +
      "  Method  . . . . . . . : standard format, Windows installer\n" +
      "  Verified  . . . . . . : no\n" +
      "  Policy requires . . . : verified erasure or physical destruction\n" +
      "  Units . . . . . . . . : sold to a reseller, collected last month",
    wrongmethod:
      "Media in the destroyed batch\n" +
      "  Type  . . . . . . . . : solid-state (NVMe and SATA SSD), " + p.drives + " units\n" +
      "  Method used . . . . . : degaussing\n" +
      "  Certificate . . . . . : issued, “media destroyed”\n" +
      "  Spot check  . . . . . : three units connected — all read normally",
    nochain:
      "Certificate of destruction — " + p.contractor + "\n" +
      "  Collected . . . . . . : " + p.machines + " units, " + p.weightKg + " kg\n" +
      "  Method  . . . . . . . : shredded\n" +
      "  Serial numbers  . . . : not listed\n" +
      "  Asset register . . . . : " + p.machines + " units marked disposed, unreconciled",
    waiting:
      "Where the queue is sitting\n" +
      "  Location  . . . . . . : corridor cupboard, ground floor\n" +
      "  Lock  . . . . . . . . : none — the door has no lock fitted\n" +
      "  Contents  . . . . . . : " + p.drives + " drives pulled from retired machines\n" +
      "  Oldest item . . . . . : " + p.monthsWaiting + " months",
    handedon:
      "Asset register — one machine\n" +
      "  Previously  . . . . . : " + p.dept + ", user left the organisation\n" +
      "  Now . . . . . . . . . : warehouse, new user\n" +
      "  Rebuild recorded  . . : none\n" +
      "  Profile on the disk . : the previous user's, intact",
    forgottendisk:
      "Devices containing storage\n" +
      "  Multifunction printers : " + r0(p) + " returned at end of lease, last week\n" +
      "  Internal drive  . . . : yes, image retention enabled\n" +
      "  Held  . . . . . . . . : approximately " + p.printerYears + " years of scans and copies\n" +
      "  Data clearing run . . : no record of any",
    propped:
      "The rear door, walked rather than queried\n" +
      "  Access system says  . : secure, maglock energised\n" +
      "  Door, at 16:00  . . . : standing open\n" +
      "  Held open by  . . . . : a fire extinguisher, used as a prop\n" +
      "  Reason  . . . . . . . : the smoking area is outside it, four minutes round the front\n" +
      "  Door-open alarm . . . : none fitted",
    keysinlock:
      "The comms cabinet\n" +
      "  Cabinet . . . . . . . : correctly specified, correctly fitted, lockable\n" +
      "  State  . . . . . . . : unlocked\n" +
      "  Key . . . . . . . . . : on a hook screwed to the wall beside it\n" +
      "  Key issue record  . . : none in eighteen months",
    drawerstash:
      "Drives removed, against drives accounted for\n" +
      "  Pulled from machines  : " + p.drives + "\n" +
      "  Sent for destruction  : fewer than that\n" +
      "  Held in a desk drawer : roughly thirty, oldest about two years\n" +
      "  Logged  . . . . . . . : none of them\n" +
      "  Erased  . . . . . . . : none of them\n" +
      "  Stated reason . . . . : in case somebody needs a file back",
    resold:
      "Where the batch went\n" +
      "  Route . . . . . . . . : sold to a refurbisher, not destroyed\n" +
      "  Arranged by . . . . . : finance; IT told afterwards\n" +
      "  User data present . . : yes\n" +
      "  Licences  . . . . . . : still activated against the machines\n" +
      "  Erasure before sale . : none",
    backupmedia:
      "What else holds this data\n" +
      "  Server drives . . . . : destroyed, certificate lists the serials\n" +
      "  Backup tapes for it . : several years, in a cupboard\n" +
      "  On the disposal list  : no\n" +
      "  Why not . . . . . . . : the list is built from the asset register\n" +
      "  Tapes in the asset register : no — bought as consumables"
  }[G.fault.key];
  /* THROWS RATHER THAN RETURNING AN EMPTY STRING. Same shape as the defect
     that shipped six blank benches on the scripting track: a fault with a
     check, a reading, a hint and a change line, and no readout — the student
     picks the right instrument and gets an empty panel, and nothing says so. */
  if (!out) {
    throw new Error('physsec: fault "' + G.fault.key + '" has no bench readout in output(). ' +
      "Add one — the isolating tool for this fault would render an empty panel.");
  }
  return out;
}

function r0(p) { return Math.max(2, Math.round(p.machines / 12)); }

export function physsecTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('physsec: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var p = G.physsec;
  var disposal = String(G.fault.objective) === "2.9";
  return disposal
    ? [
      { k: "Site", v: p.site, bad: false },
      { k: "What is leaving", v: p.machines + " machines, " + p.drives + " drives", bad: false },
      { k: "Policy says", v: "verified erasure, or destruction, with a record per serial number", bad: false },
      { k: "What was done", v: "somebody signed to say it was handled", bad: true },
      { k: "Where the units are now", v: "no longer in the building", bad: true }
    ]
    : [
      { k: "Site", v: p.site, bad: false },
      { k: "The control exists", v: "yes — it was bought, fitted and commissioned", bad: false },
      { k: "The control works", v: "as designed, on the thing it was designed for", bad: false },
      { k: "What actually happened", v: "the thing the control was bought to prevent", bad: true },
      { k: "Nobody's fault so far", v: "everyone involved followed what they were told", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "The control is present and it is not adequate, which is the entire objective. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Ask what this control actually prevents, and whether that is the thing that happened.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const PHYSSEC_FACTS = [
  ["The question is never “is there a control”",
    "It is “what does this control prevent, and is that what happened”. Every fault on this track is a control " +
      "that exists, was paid for, and is working exactly as designed on something else."],
  ["A reader counts credentials, not people",
    "One badge and four people through the door is one entry in the log. That is not a reader fault and a better " +
      "reader does not fix it — the vestibule's own anti-tailgate function does, and it is usually fitted and off."],
  ["Retention is measured against how long you take to notice",
    "Seventy-two hours of footage is worth nothing to an organisation that discovers losses at a monthly stock " +
      "check. Set retention from the detection interval, not from the disk."],
  ["A format is an index, not an erasure",
    "A standard format writes a new table of contents and leaves every file where it was. Recovering it needs " +
      "software anybody can download, and the drives are already at the reseller."],
  ["Degaussing is a magnetic answer",
    "It destroys a magnetic field. A solid-state drive has none, comes out of the degausser working, and now " +
      "carries a certificate saying it was destroyed. Route disposal by media type."],
  ["A certificate with no serial numbers proves nothing about your drives",
    "It proves sixty things were destroyed. Reconciling it against the asset register is the step that makes it " +
      "evidence rather than paperwork."],
  ["A multifunction printer is a computer with a paper feeder",
    "It keeps an image of everything scanned, copied and faxed. Leased ones go back full, because nobody counts " +
      "them as storage. Inventory by what contains a disk, not by what looks like a computer."]
];
