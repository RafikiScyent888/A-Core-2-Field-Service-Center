/* =====================================================================
   Field Service Center — Core 2: installing applications, and the cloud suite

   Objectives 1.10, "install applications according to requirements", and
   1.11, "install and configure cloud-based productivity tools".

   THE WORD DOING THE WORK IN 1.10 IS REQUIREMENTS, AND IT IS PLURAL. A
   technician who reads "requirements" as the number on the vendor's page has
   read one of four. The objective names them: the requirements of the
   MACHINE, of the OPERATING SYSTEM, of how the thing gets DISTRIBUTED, and
   of the BUSINESS it is being installed into. Six of these twelve calls are
   an installation that met the first requirement perfectly and failed one of
   the other three — which is what a real deployment failure looks like, and
   why "it worked on my machine" is a sentence with a whole objective behind
   it.

   AND 1.11's OWN TRAP. A cloud suite almost never returns an error. It
   returns a smaller, quieter, more plausible version of the product: a seat
   with no licence still opens the file, read-only; a personal account still
   signs in perfectly and simply cannot see the organisation's work; a folder
   that is online-only is not missing, it is a placeholder. Every one of
   those looks like a broken application to the person using it, and none of
   them is.

   SO THE GRADED SHAPE IS THE SAME THREE CALLS THE OTHER TRACKS USE. Which
   check answers it, what that check's output MEANS, and what to do. And the
   wrong remedies are the ones the pressure of a deployment day produces:
   turn the requirement off, buy hardware nobody needed, or ask for the
   security control to be lifted because a client is too old to use it.
   ===================================================================== */

/* =====================================================================
   The checks
   ===================================================================== */
export const CHECKS = [
  { key: "specs", where: "The machine's own specification — memory, processor, free space, graphics",
    sees: "What is actually in the machine you are installing onto, as opposed to what the standard build says.",
    blind: "What the software needs. A specification is only ever an answer to a question asked elsewhere." },
  { key: "vendorreq", where: "The vendor's stated system requirements, minimum AND recommended",
    sees: "Both numbers, the supported operating systems, the architecture, and anything that has to be plugged in.",
    blind: "Whether this customer's work is the light kind or the heavy kind, which is what decides which of the two numbers applies." },
  { key: "compat", where: "The operating system's build and architecture, against what the installer expects",
    sees: "Edition, build and 32- or 64-bit, which is the check that takes ten seconds and gets skipped.",
    blind: "Anything about capacity. A machine can be perfectly compatible and hopelessly undersized." },
  { key: "installerlog", where: "The installer's own log, read from the end backwards",
    sees: "Precisely where it stopped and what it was doing at the time.",
    blind: "Why that thing was going to fail. It reports the moment, not the cause." },
  { key: "netpath", where: "How the software gets to the machines, and over which link",
    sees: "The size of what is being pulled, how many machines are pulling it, from where, and when.",
    blind: "Whether the software is any good. This is a question about logistics and it is answered in bytes." },
  { key: "impact", where: "What the installation does to the department while it runs",
    sees: "Downtime, reboots, database upgrades, and what the users cannot do for the duration.",
    blind: "The technical merits entirely. A flawless installation at the wrong hour is a failed installation." },
  { key: "licences", where: "The tenant's licence assignment — plan, seats bought, seats used",
    sees: "Which plan this user is actually on and whether there was one left to give them.",
    blind: "What the user sees when there is not. A seat with no licence rarely says so in those words." },
  { key: "identity", where: "The account that is signed in — which directory it belongs to",
    sees: "Whether this is the organisation's account or a personal one with the same address typed into it.",
    blind: "Whether the data exists. A personal account signs in perfectly and sees a perfectly empty world." },
  { key: "syncstate", where: "The sync client's own status, and what it says about this folder",
    sees: "Whether files are downloaded, online-only, paused, or excluded, folder by folder.",
    blind: "Connectivity. A client that is working exactly as configured looks identical to one that has stopped." },
  { key: "authmethod", where: "What authentication the client is attempting, against what the tenant requires",
    sees: "Whether the application can do modern authentication at all, or is still offering a password on its own.",
    blind: "Whether the user's password is right, which is the thing everybody checks first and it never is." },
  { key: "sharing", where: "The shared drive's own membership and permissions",
    sees: "Who has been given what, at the drive level and at the item level, and the difference between them.",
    blind: "Whether the person needs it. Access is a decision somebody owns, and this page only records it." },
  { key: "offline", where: "Offline availability, per user and per folder",
    sees: "What is genuinely on the device against what needs a connection to open.",
    blind: "Where the user will be. This is only a fault on the machines that leave the building." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "underrec", label: "It meets the minimum and not the recommended, and this customer's work is the heavy kind" },
  { key: "wrongarch", label: "The machine's architecture is not one the installer supports at all" },
  { key: "nodongle", label: "The software needs a hardware token that was never ordered with it" },
  { key: "tempspace", label: "There is enough room for the installed product and not for what installing it needs" },
  { key: "linksat", label: "Every machine is pulling the whole installer over the same link at the same time" },
  { key: "wrongwindow", label: "The installation is sound and the hour it runs in is not" },
  { key: "noseat", label: "No licence was assigned, and the product degrades quietly rather than refusing" },
  { key: "personalacct", label: "The account signed in is a personal one, not the organisation's" },
  { key: "onlineonly", label: "The folder is online-only, so it is a placeholder rather than a copy" },
  { key: "legacyauth", label: "The client is too old to do the authentication the tenant requires" },
  { key: "itemnotdrive", label: "Access was granted on one item rather than on the drive that holds it" },
  { key: "nooffline", label: "Offline access was never enabled for the people who work away from the network" },
  { key: "nothingwrong", label: "Nothing in this is misconfigured" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const APPCLOUD_FAULTS = [
  /* ---------------- 1.10 — installing to requirements ---------------- */
  {
    key: "underrec", part: "a machine that meets the minimum and not the recommended", objective: "1.10",
    hint: "It installed, it runs, and nothing has failed \u2014 so stop looking for a fault. Vendors publish two numbers for a reason; ask which one these machines were bought against and which one this department's work belongs to.",
    check: "vendorreq", reading: "underrec",
    root: "The software installed cleanly and runs. The machines meet the vendor's minimum specification exactly and the department's work — large drawings, all day — is what the recommended figure exists for. Nothing has failed; it is simply unusable at this speed.",
    observable: "software that installs, opens and runs, on machines where every operation takes about four times as long as the demonstration did",
    symptoms: ["The new system is terrible", "It worked fine in the demo",
      "It takes forty seconds to open a drawing"],
    fixes: "Price the memory upgrade against the recommended figure and present it as what it is — the specification the work needed, established after purchase instead of before. Then get the recommended column into the buying process rather than the minimum.",
    wrongReflex: "the software",
    wrongWhy: "The software is doing exactly what it does on any machine of this size, and the vendor published that number before anybody bought anything. Sending it back replaces working software with a second procurement exercise and the same machines.",
    evidence: "A published recommended specification well above what was bought, with the minimum met exactly and the workload the heavy kind",
    prevent: "Buy against the recommended figure and the actual workload, not the minimum — the minimum is the number at which the vendor will take a support call, not the number at which the work gets done",
    blame: "Software that is simply too slow to use"
  },
  {
    key: "wrongarch", part: "an installer the architecture cannot run", objective: "1.10",
    hint: "It refuses at the first second, before it has touched anything, so it is not failing \u2014 it is declining. Ask what the installer checks about the operating system before it will begin, and what these machines were imaged with years ago.",
    check: "compat", reading: "wrongarch",
    root: "The vendor ships a 64-bit build only, and this batch of machines was imaged with a 32-bit operating system years ago and never revisited. The installer refuses immediately and correctly.",
    observable: "an installer that refuses on one group of machines within a second, and runs normally on the rest",
    symptoms: ["The installer's corrupt", "It works on the new ones",
      "I've downloaded it three times"],
    fixes: "These machines need a 64-bit operating system, which is a rebuild rather than an upgrade — there is no in-place path across architectures. Establish how many are left on the old image, because this will not be the last application to refuse them.",
    wrongReflex: "download it again",
    wrongWhy: "A fourth copy of the same installer refuses in the same second. Nothing was corrupted in transit; the machine is not one it can run on, and the message says so before anything is unpacked.",
    evidence: "A 32-bit operating system on the refusing machines and 64-bit on the ones that work, against a vendor build published for 64-bit only",
    prevent: "Get the remaining machines on the old architecture onto a list with a date, because every year more software drops the older one and each time it arrives as a mystery",
    blame: "An installer that has downloaded corrupted"
  },
  {
    key: "nodongle", part: "a licence key that has to be plugged in", objective: "1.10",
    hint: "It installed perfectly and started counting down fourteen days, which is a licence state rather than an error. Go back to what was ORDERED against what the vendor requires, and look at the line on the quote that reads like an accessory.",
    check: "vendorreq", reading: "nodongle",
    root: "The application requires a hardware licence token. The software was ordered and the tokens were not, because the line on the quote read like an accessory. It installs perfectly and starts in a fourteen-day evaluation.",
    observable: "software installed on twelve machines that all announce a trial period rather than a licence",
    symptoms: ["It says it's a trial", "We paid for it",
      "It's counting down"],
    fixes: "Order the tokens, and until they arrive be clear with the department about the date the evaluation ends. Do not go looking for a way around the check — that is somebody else's licence and a different kind of conversation.",
    wrongReflex: "look for a licence key online",
    wrongWhy: "There is no key to find. The check is deliberately not a serial number, which is exactly why the vendor sells it as an object — and hunting for one is how a technician ends up installing something they should not have.",
    evidence: "A hardware token named in the requirements, absent from the order, with the software running in evaluation on every machine",
    prevent: "Read the whole requirements page at quotation time, not just the memory and disk figures — anything that has to be plugged in has a lead time and a purchase order behind it",
    blame: "Licensing that was not applied properly"
  },
  {
    key: "tempspace", part: "room for the product but not for installing it", objective: "1.10",
    hint: "It gets most of the way through and then rolls itself back, so it began happily and ran out of something part way. Ask what an installer needs beyond the size of the finished product, and which number these machines were specified against.",
    check: "installerlog", reading: "tempspace",
    root: "The installation reaches about eighty per cent and rolls back. The finished product needs a few gigabytes and unpacking it needs several times that in working space, and these machines were specified against the first number.",
    observable: "an installation that runs for twenty minutes, fails at the same point every time, and leaves the machine as it was",
    symptoms: ["It gets nearly to the end and dies", "It does the same thing every time",
      "There's loads of space, look"],
    fixes: "Free or provide the working space the installer needs, which is not the same as the space the product occupies, and point the temporary directory at somewhere that has it. Then check the rest of the fleet before running this forty more times.",
    wrongReflex: "run it again as administrator",
    wrongWhy: "Elevation is the right answer to a different failure and it is free to try, which is why it is always the first thing tried. This one stops at the same percentage regardless, because what it has run out of is measured in gigabytes.",
    evidence: "An installer log ending on a write failure at the same stage every attempt, with free space between the installed size and the unpacking size",
    prevent: "Record both figures — installed size and working space — on the deployment note, because only one of them is on the vendor's front page",
    blame: "An installer that is faulty"
  },
  {
    key: "linksat", part: "forty machines pulling the same installer at once", objective: "1.10",
    hint: "Nothing about the package or the machines is wrong \u2014 what is wrong is that every one of them fetched it at once, over one link, at nine in the morning. Ask what could change about WHEN and FROM WHERE without buying anything.",
    check: "netpath", reading: "linksat",
    root: "The deployment was scheduled to run at nine in the morning and every machine downloads the full package from head office. The link is saturated for two hours, the installations crawl, and everything else at the site — telephones included — degrades with them.",
    observable: "a rollout that is slow on every machine at once, on a day when the whole site's network is also slow",
    symptoms: ["The install is taking forever", "Everything else is slow too",
      "Even the phones are bad"],
    fixes: "Stage the package locally or use peer distribution, and run it outside working hours. The installation was never the problem — one copy over the link and forty from inside the building is the same deployment done as logistics rather than as forty downloads.",
    wrongReflex: "add bandwidth",
    wrongWhy: "It would work, at a monthly cost, for a problem that lasts two hours a year. The traffic is avoidable rather than necessary, and buying capacity for avoidable traffic is how a network budget disappears.",
    evidence: "The full package size multiplied by the machine count, against the site link's capacity and the hour it was scheduled for",
    prevent: "Stage large packages at each site and schedule rollouts outside working hours as a standing rule, so distribution is a decision somebody made rather than the default",
    blame: "A network connection that is not fast enough"
  },
  {
    key: "wrongwindow", part: "a sound installation at the wrong hour", objective: "1.10",
    hint: "The upgrade is fine and the ninety minutes it costs is fine. Ask which ninety minutes were chosen, and who was using the shared database during them, before you decide whether to carry on.",
    check: "impact", reading: "wrongwindow",
    root: "The upgrade takes the shared database offline for about ninety minutes and requires a reboot on every machine. It was scheduled for two in the afternoon on the last working day of the month, which is the busiest ninety minutes the finance department has.",
    observable: "a technically successful upgrade that stopped a department working during its busiest period",
    symptoms: ["You've taken the system down", "It's month end",
      "Nobody told us"],
    fixes: "Stop, restore service, and reschedule with the department rather than for them. The technical work is fine; what was missing is the requirement that has nothing to do with the software.",
    wrongReflex: "push on and finish",
    wrongWhy: "Finishing is the instinct when you are halfway through and being shouted at, and it turns ninety minutes of outage into ninety minutes of outage that somebody chose to continue. The correct move costs an evening and keeps a relationship.",
    evidence: "A change window landing inside the department's own month-end, against an upgrade that requires both an outage and a reboot",
    prevent: "Ask what the department's calendar looks like before choosing a window — the business impact is a requirement in the objective's own words, not a courtesy",
    blame: "An upgrade that has gone wrong"
  },

  /* ---------------- 1.11 — the cloud productivity suite ---------------- */
  {
    key: "noseat", part: "an account with no licence assigned", objective: "1.11",
    hint: "The account exists and signs in, and what they get is a smaller, quieter version of the product with no error anywhere. Ask what the tenant has ASSIGNED to that account, and how many of those the organisation actually bought.",
    check: "licences", reading: "noseat",
    root: "The new starter's account exists and signs in. No licence was assigned, because the plan ran out of seats a fortnight ago, so they get the browser version, read-only in places, and no desktop applications. Nothing has said the word 'licence' to anybody.",
    observable: "a new user who can sign in and open documents, cannot edit some of them, and has no desktop applications at all",
    symptoms: ["It's read-only", "It works for everyone else",
      "It let me log in fine"],
    fixes: "Assign a licence, buying a seat if there is not one spare, and let the desktop applications activate. Then look at how many unassigned accounts are consuming seats, because that is usually where the shortage came from.",
    wrongReflex: "reinstall the office suite",
    wrongWhy: "The installation is fine and reinstalling produces the same read-only experience an hour later. The suite is not broken; it is doing what it does for somebody with no entitlement, which it announces very quietly.",
    evidence: "The account present with no licence assigned, on a plan whose purchased seats are fully consumed",
    prevent: "Reclaim licences when people leave and alert when free seats reach a handful, so a new starter is not the thing that discovers the plan is full",
    blame: "An installation of the office suite that has gone wrong"
  },
  {
    key: "personalacct", part: "a personal account with the work address in it", objective: "1.11",
    hint: "It signs in perfectly and syncs the user's own files, so nothing is broken and nothing is lost. Ask which directory the account they created actually belongs to, and whether the organisation has ever heard of it.",
    check: "identity", reading: "personalacct",
    root: "The user set the machine up themselves and created a personal account using their work email address. It signs in perfectly, syncs their own files, and cannot see one thing belonging to the organisation, because it is not in the organisation.",
    observable: "a machine signed in successfully to an account that shows none of the department's shared work",
    symptoms: ["All my files are gone", "It signed in fine",
      "I can see my holiday photos"],
    fixes: "Sign out, sign in with the organisation's account, and check nothing of the company's has been saved into the personal one — because if it has, that is a data conversation as well as a support call.",
    wrongReflex: "restore the files from backup",
    wrongWhy: "Nothing is missing. The files are exactly where they were, being looked at by an account with no relationship to them, and a restore would put a second copy somewhere equally invisible.",
    evidence: "The signed-in account belonging to the consumer service rather than the organisation's directory, with the same address on both",
    prevent: "Enrol machines and sign the account in as part of the build, so a user is never in a position to answer the question themselves with the right-looking wrong answer",
    blame: "Files that have been lost from the cloud"
  },
  {
    key: "onlineonly", part: "a folder that is a placeholder rather than a copy", objective: "1.11",
    hint: "Every file is listed with the right name and the right size, which is not what missing files look like. Ask what the sync client keeps on the disk by default and what it fetches on demand, and what that means on a train.",
    check: "syncstate", reading: "onlineonly",
    root: "The project folder shows every file with the right names and sizes and none of the contents. They are online-only placeholders, which is the sync client working as designed, and on the train it is the same as having nothing.",
    observable: "a folder whose files are all listed and none of which will open away from the network",
    symptoms: ["The files are all there", "It says it can't open them",
      "It's fine in the office"],
    fixes: "Mark the folders they need as always available on this device, and give it time to download before they leave. Then explain the difference between a listed file and a downloaded one, because the icons say it and nobody reads icons.",
    wrongReflex: "copy everything to the desktop",
    wrongWhy: "It solves this trip and creates a second, unsynchronised copy of the department's work that will be edited and diverge. The fix that removes a file from sync to make it available is the one that costs a merge later.",
    evidence: "Files present as online-only placeholders with the folder never marked for offline availability, on a machine that leaves the building",
    prevent: "Mark the folders that travel as always-available at build time for the people who travel, rather than after the first trip",
    blame: "Files that will not open properly"
  },
  {
    key: "legacyauth", part: "a client too old for the tenant's authentication", objective: "1.11",
    hint: "It reports a bad password and the password is right, so read the refusal rather than the message. Ask what the tenant now requires at sign-in, and whether a client this old is capable of offering it at all.",
    check: "authmethod", reading: "legacyauth",
    root: "The mail client on the department's machines is several versions old and can only offer a password on its own. The tenant now requires modern authentication with a second factor, so the client is refused, repeatedly, and reports it as a bad password.",
    observable: "one old application refused on every attempt while the browser and the phone sign in normally",
    symptoms: ["It says my password's wrong", "It works on my phone",
      "Can you just turn the second factor off for me?"],
    fixes: "Update the client to a version that can do modern authentication. Where an application genuinely cannot, it needs replacing rather than exempting.",
    wrongReflex: "exempt the user from the second factor",
    wrongWhy: "It works immediately, which is why it gets asked for and sometimes granted. It removes the control for that account permanently to accommodate one out-of-date program, and the exemption outlives both the program and the person who asked.",
    evidence: "An old client offering only basic authentication against a tenant that requires modern, with the browser and phone signing in normally",
    prevent: "Keep the clients that touch the tenant on supported versions, so authentication changes land on software that can meet them rather than on a request to lower the bar",
    blame: "A password that the system keeps rejecting"
  },
  {
    key: "itemnotdrive", part: "access granted on the file instead of the drive", objective: "1.11",
    hint: "They can open exactly one document and nothing else, which is a precise result rather than a broken one. Ask what they were granted access TO, and where the membership for everything else actually lives.",
    check: "sharing", reading: "itemnotdrive",
    root: "The user was sent a link to one document and given access to that item. They can open it and nothing else, because they were never added to the shared drive that holds it, and the drive is where the membership actually lives.",
    observable: "a user who can open the one document they were sent and cannot see the folder it sits in",
    symptoms: ["I can only see one file", "There should be about forty",
      "Someone sent me a link to that one"],
    fixes: "Add them to the group that owns the shared drive, with the level of access their role needs, and stop granting per-file exceptions. Individual grants are invisible in six months and impossible to audit.",
    wrongReflex: "send links to the other files",
    wrongWhy: "Forty more individual grants is forty more things nobody can see, review or revoke, and the next new starter needs all forty again. It works today and makes every subsequent day worse.",
    evidence: "Item-level access on the one document with no membership of the drive that contains it",
    prevent: "Grant access through the group that owns the drive, always, so joining and leaving a team is one change rather than forty",
    blame: "A shared drive that is not working properly"
  },
  {
    key: "nooffline", part: "offline access nobody enabled for the people who travel", objective: "1.11",
    hint: "The documents are reachable everywhere except the places these people work, and they have been emailing themselves copies for months. Ask what has to be turned on, per user and per folder, for a file to exist on the device before it is needed.",
    check: "offline", reading: "nooffline",
    root: "The surveyors work at sites with no usable signal. Offline access was never enabled for them, so the documents they need are reachable only where they do not need them, and they have been emailing copies to themselves for months.",
    observable: "a team that cannot open anything on site and has quietly built its own workaround out of email attachments",
    symptoms: ["We just email things to ourselves", "There's no signal out there",
      "It's always been like this"],
    fixes: "Enable offline access for that group and set the documents they need to be available on the device, then get the email copies back into the shared drive and out of forty mailboxes. The workaround is the thing to fix; the fault only enabled it.",
    wrongReflex: "get them mobile data",
    wrongWhy: "There is no signal to buy. Provisioning connectivity for places that have none is money spent on a symptom the product already has a setting for.",
    evidence: "Offline availability switched off for the group whose work is entirely off-network, against a shared drive nobody can reach on site",
    prevent: "Ask where each team actually works when the suite is configured, because offline access is a per-group decision and the default suits the people sitting at desks",
    blame: "Mobile signal that is not good enough"
  }
];

/* =====================================================================
   The machine, the tenant, and the readings
   ===================================================================== */
export function buildAppcloud(r, fault) {
  var a = {
    app: r.pick(["DrawWorks CAD", "SurveyPro", "LedgerSuite", "PlanPoint"]),
    vendor: r.pick(["Marchant Instruments", "Halden Systems", "Orrell Design"]),
    machines: r.int(9, 44),
    ramFitted: r.pick([8, 16]),
    ramMin: 8,
    ramRec: r.pick([16, 32]),
    cpu: r.pick(["i5-8500", "i5-10400", "Ryzen 5 3600"]),
    freeGb: r.int(9, 24),
    installGb: r.int(4, 8),
    needGb: r.int(38, 62),
    stopPct: r.int(78, 88),
    pkgGb: r.pick([6, 9, 12]),
    linkMbit: r.pick([50, 100, 200]),
    hour: r.pick(["09:00", "09:15", "08:45"]),
    outageMin: r.int(70, 110),
    seatsBought: r.int(40, 120),
    plan: r.pick(["Business Standard", "E3", "Business Premium"]),
    quotaGb: r.pick([1024, 2048]),
    usedGb: r.int(300, 900),
    files: r.int(38, 210),
    clientVer: r.int(2013, 2016),
    drive: r.pick(["Surveys 2025", "Client Files", "Site Reports"]),
    team: r.pick(["the survey team", "the site engineers", "the field assessors"]),
    user: r.pick(["j.okafor", "s.beaumont", "r.iqbal", "t.nowak"])
  };
  a.seatsUsed = a.seatsBought;         // full — that is the fault on `noseat`
  a.wanted = Math.max(a.ramRec, a.ramFitted + 8);
  return a;
}

export function output(G) {
  var a = G.appcloud, w = G.appcloud;
  var out = {
    underrec:
      a.vendor + " — " + a.app + ", system requirements\n" +
      "  Minimum . . . . . : " + a.ramMin + " GB memory, " + a.cpu + " class processor\n" +
      "  Recommended . . . : " + a.ramRec + " GB memory\n" +
      "  Note  . . . . . . : the recommended figure applies to large assemblies\n" +
      "  (fitted on these " + a.machines + " machines: " + a.ramFitted + " GB)",
    wrongarch:
      "Compatibility\n" +
      "  Installer . . . . : " + a.app + " — 64-bit only\n" +
      "  Refusing machines : Windows, 32-bit  (" + Math.round(a.machines / 3) + " of " + a.machines + ")\n" +
      "  Working machines  : Windows, 64-bit\n" +
      "  (it stops before unpacking anything)",
    nodongle:
      a.vendor + " — " + a.app + ", system requirements\n" +
      "  Licensing . . . . : hardware token, one per seat, supplied separately\n" +
      "  Order . . . . . . : " + a.machines + " × software, 0 × token\n" +
      "  Current state . . : evaluation, 14 days, on all " + a.machines + " machines",
    tempspace:
      "Installer log — last lines\n" +
      "  Extracting component " + a.stopPct + "% …\n" +
      "  Error: cannot write to temporary directory (no space)\n" +
      "  Rolling back.\n" +
      "  Free space " + a.freeGb + " GB · installed size " + a.installGb +
      " GB · needed to unpack " + a.needGb + " GB",
    linksat:
      "Distribution\n" +
      "  Package size  . . : " + a.pkgGb + " GB, pulled from head office\n" +
      "  Machines  . . . . : " + a.machines + ", all starting at " + a.hour + "\n" +
      "  Site link . . . . : " + a.linkMbit + " Mbit, shared with everything else\n" +
      "  Total to move . . : " + (a.pkgGb * a.machines) + " GB over that link",
    wrongwindow:
      "Impact assessment\n" +
      "  Database offline  : about " + a.outageMin + " minutes\n" +
      "  Reboot required . : yes, every machine\n" +
      "  Scheduled . . . . : 14:00, last working day of the month\n" +
      "  Department . . . . : finance — month end",
    noseat:
      "Licence assignment — " + a.user + "\n" +
      "  Account . . . . . : active, signs in normally\n" +
      "  Licence . . . . . : none assigned\n" +
      "  Plan  . . . . . . : " + a.plan + " — " + a.seatsUsed + " of " + a.seatsBought + " seats used\n" +
      "  (unlicensed accounts get the browser version, read-only in places)",
    personalacct:
      "Signed-in account\n" +
      "  Address . . . . . : " + a.user + "@ the company domain\n" +
      "  Directory . . . . : the consumer service — a personal account\n" +
      "  Organisation  . . : none\n" +
      "  (the company tenant has an account with this same address, not signed in)",
    onlineonly:
      "Sync status — “" + a.drive + "”\n" +
      "  State . . . . . . : up to date\n" +
      "  Files . . . . . . : " + a.files + ", all online-only\n" +
      "  Always keep on this device : off\n" +
      "  Downloaded  . . . : 0 of " + a.files,
    legacyauth:
      "Authentication\n" +
      "  Client  . . . . . : mail client, " + a.clientVer + " version\n" +
      "  Offering  . . . . : basic authentication (password alone)\n" +
      "  Tenant requires . : modern authentication, second factor\n" +
      "  Result  . . . . . : refused — reported to the user as a wrong password",
    itemnotdrive:
      "Sharing — “" + a.drive + "”\n" +
      "  Drive membership  : " + a.user + " — not a member\n" +
      "  Item access . . . : one document, shared by link, edit\n" +
      "  Items in drive  . : " + a.files,
    nooffline:
      "Offline availability\n" +
      "  Group . . . . . . : " + a.team + "\n" +
      "  Offline access  . : not enabled\n" +
      "  Files on device . : none\n" +
      "  (their sites have no usable signal)"
  }[G.fault.key];
  void w;
  return out || "";
}

export function appcloudTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('appcloud: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var a = G.appcloud;
  var cloud = String(G.fault.objective) === "1.11";
  return cloud
    ? [
      { k: "Tenant", v: a.plan + ", " + a.seatsBought + " seats", bad: false },
      { k: "User", v: a.user, bad: false },
      { k: "Signs in", v: G.fault.key === "legacyauth" ? "in the browser and on the phone, yes" : "yes",
        bad: false },
      { k: "Everybody else", v: "working normally on the same tenant", bad: false },
      { k: "What it reports", v: "no error message that uses the real word for it", bad: true }
    ]
    : [
      { k: "Application", v: a.app + ", from " + a.vendor, bad: false },
      { k: "Machines", v: a.machines + " of them, one standard build", bad: false },
      { k: "Fitted", v: a.ramFitted + " GB memory, " + a.cpu + ", " + a.freeGb + " GB free",
        bad: G.fault.key === "underrec" || G.fault.key === "tempspace" },
      { k: "Bought against", v: "the minimum specification on the vendor's front page", bad: false },
      { k: "Deadline", v: "the department expects to be using it on Monday", bad: true }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "Something is, and it is the ticket. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this says. " + fault.wrongWhy +
    " Read it again — and remember that requirements are plural.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const APPCLOUD_FACTS = [
  ["Requirements is plural",
    "The objective names four kinds: the machine, the operating system, how the software is distributed, and " +
      "the business it lands in. An installation that satisfies the first and fails any of the other three has " +
      "failed, and it is the last one that gets forgotten."],
  ["Minimum is where support starts, recommended is where work happens",
    "The minimum figure is the specification at which the vendor will take your call. Buying against it and " +
      "then reporting the software as slow is the most repeated procurement mistake on this objective."],
  ["Installed size is not the space it needs",
    "Unpacking an installer routinely wants several times what the finished product occupies, in a temporary " +
      "directory. A machine with room for the product and not for the installation fails at the same percentage " +
      "every time."],
  ["A cloud suite degrades, it does not refuse",
    "No licence gets you a quieter product, not an error. A personal account signs in perfectly and shows you " +
      "an empty world. An online-only file is listed, sized, named and empty. All three are reported as broken " +
      "software and none of them is."],
  ["Nothing about an unlicensed seat says licence",
    "The user says read-only. The suite says nothing. Check the assignment before you reinstall anything, " +
      "because a reinstall reproduces the same experience an hour later."],
  ["Exempting somebody from the control is not a fix",
    "An out-of-date client that cannot do modern authentication needs updating. The exemption granted instead " +
      "is permanent, invisible, and outlives both the program and the person who asked for it."],
  ["Grant on the drive, never on the item",
    "Per-file access works today and cannot be reviewed, audited or revoked, and the next new starter needs " +
      "every one of those grants again. Membership belongs to the group that owns the drive."]
];
