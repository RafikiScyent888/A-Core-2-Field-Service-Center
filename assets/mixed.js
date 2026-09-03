/* =====================================================================
   Field Service Center — Core 2: the mixed track

   THE ONLY EXERCISE ON THIS BUILD THAT DOES NOT TELL YOU WHERE TO LOOK.

   Every other track announces its objective in the picker before the
   student has read a word of the call. That is right for learning one
   objective and wrong for everything else, because a real call does not
   arrive labelled and neither does an exam scenario. On this track the
   objective is withheld, and working out which domain the call actually
   lives in IS the exercise.

   EVERY TICKET HERE PRESENTS AS ONE DOMAIN AND LIVES IN ANOTHER. That is
   the whole design. A user reports files renamed and unopenable, which is
   what the first hour of a ransomware event looks like, and it is a sync
   client recording conflicts. A department reports an application crashing,
   which is a software fault, and it is a change nobody wrote down. A
   machine will not sign in, which is an operating system problem, and it is
   a leaver process that ran correctly on somebody who had not left.

   SO TWO THINGS ARE GRADED THAT ARE GRADED NOWHERE ELSE: what the call
   presented as, and where it actually lives. Getting the second right and
   the first wrong is common and worth marking — a technician who cannot say
   what it looked like cannot explain to the customer why it was not that.

   RULING A DOMAIN OUT COUNTS FOR AS MUCH AS RULING ONE IN. Half the bench
   here is tools from domains this ticket has nothing to do with, and each
   of them returns something true. Opening one is not a mistake; opening one
   and reading it as relevant is.
   ===================================================================== */

/* The four domains, as the student is offered them. Exported because the
   step-four control renders them and the check reads them, and two lists
   would eventually disagree. */
export const DOMAINS = [
  { key: "1", label: "1.0 Operating Systems" },
  { key: "2", label: "2.0 Security" },
  { key: "3", label: "3.0 Software Troubleshooting" },
  { key: "4", label: "4.0 Operational Procedures" }
];

export function domainByKey(k) {
  return DOMAINS.filter(function (d) { return d.key === k; })[0] || null;
}

export const CHECKS = [
  { key: "sharetimeline", where: "What happened to the files — by timestamp, and by which process",
    sees: "The order things changed in, how fast, and what did the changing.",
    blind: "What the files contain now, which needs opening one." },
  { key: "wifibands", where: "What the wireless offers, and what each client can actually speak",
    sees: "The bands and standards configured, against the capability of every associated device.",
    blind: "Anything above the radio. It reports what can associate, not what happens afterwards." },
  { key: "timecheck", where: "This machine's clock, against the domain's",
    sees: "The offset, and whether the machine is synchronising with anything at all.",
    blind: "Whether the credential itself is correct. It reports time, not identity." },
  { key: "diskfree", where: "Free space on the system drive, and what is using it",
    sees: "How much is left and which categories account for the rest.",
    blind: "Why anything failed. It reports capacity; the failures are downstream of it." },
  { key: "editioncheck", where: "The edition and build this machine is actually running",
    sees: "What the machine is licensed to do, which decides what it is capable of at all.",
    blind: "Whether anything is configured wrongly. An absent feature is not a misconfigured one." },
  { key: "changerecord", where: "What was raised, approved and done in the last fortnight",
    sees: "Every recorded change, when, by whom, and what it was said to affect.",
    blind: "Anything nobody recorded, which on some sites is most of it." },
  { key: "licencestate", where: "The licence and subscription state for the software",
    sees: "Whether the entitlement is current, lapsed, or in a grace period nobody has noticed.",
    blind: "How the software behaves. It reports the paperwork, not the process." },
  { key: "hrleaver", where: "The leaver record, and what was done with the account",
    sees: "Who was processed as leaving, when, and which accounts were acted on.",
    blind: "Whether that was correct. It reports what was done, not whether it should have been." },
  { key: "dnsservers", where: "Which servers this machine asks about names, and what they answer",
    sees: "The configured resolvers, whether anybody here chose them, and what a lookup returns.",
    blind: "What is at the address it comes back with." },
  { key: "mediarecord", where: "What is encrypted, and what any copy was taken onto",
    sees: "The protection on the device, and separately the protection on anything copied off it.",
    blind: "Where the copy is now, which is usually the actual question." },
  { key: "roomconditions", where: "The temperature, airflow and power where the equipment sits",
    sees: "What the room does to equipment, and how that compares with elsewhere in the building.",
    blind: "Anything about software. A hot cupboard has no opinion about a patch." },
  { key: "osversions", where: "The operating system versions across the fleet, against vendor support",
    sees: "What each device runs and whether the vendor still issues fixes for it.",
    blind: "Whether anything has actually been exploited. It reports exposure, not incident." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "syncnotransom", label: "A synchronisation client recording conflicts, which is mundane and documented" },
  { key: "bandnotfault", label: "Two clients that cannot speak the band the network was moved onto" },
  { key: "clocknotpassword", label: "A clock outside the tolerance domain authentication allows" },
  { key: "diskfullnotinfection", label: "A full system drive, with every failure downstream of it" },
  { key: "editionnotfault", label: "An edition that never had the feature everybody is looking for" },
  { key: "changenotbug", label: "An unrecorded change made on the day the symptom started" },
  { key: "licencenotcrash", label: "An entitlement that lapsed, with the software in a grace period" },
  { key: "leavernotfault", label: "A leaver process that ran correctly against the wrong person" },
  { key: "dnsnotnetwork", label: "Resolvers nobody here configured, answering names with somebody else's addresses" },
  { key: "unencryptednotloss", label: "An encrypted machine, and a copy taken onto something that was not" },
  { key: "heatnotsoftware", label: "A room that fails equipment three times as often as the rest of the building" },
  { key: "eolnotfault", label: "Devices past vendor support, receiving no fixes for anything found since" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

export const MIXED_FAULTS = [
  {
    key: "syncnotransom", part: "a sync client's conflict record, mistaken for an incident",
    objective: "3.4", presents: "2", lives: "3",
    check: "sharetimeline", reading: "syncnotransom",
    hint: "Read the timeline rather than the alarm. Ransomware works through files in order, several a second, from one process. Ask what pattern is actually in front of you, and what appended a machine name and a date to each one.",
    root: "Forty files on the shared folder carry a machine name and a date, and will not open in the application people expect. The synchronisation client did it, deliberately, because the same files were edited in two places at once, and it has recorded every one as a conflict.",
    observable: "files renamed with a machine name and a date, all of them recorded as conflicts by the sync client",
    symptoms: ["The files have all been renamed", "Nothing opens properly any more",
      "Somebody said it might be ransomware"],
    fixes: "Read the conflict record, merge or discard each conflict with the people who made the edits, and then deal with why two people were editing the same files offline. Do not declare an incident: the rename pattern and the timeline both say sync client.",
    wrongReflex: "declare an incident and disconnect the department",
    wrongWhy: "It stops a department for a day over a conflict record. Ransomware works through files in order at several a second from one process; this is forty files renamed with a machine name and a date, which is the sync client documenting its own work.",
    evidence: "Forty renames carrying a machine name and a date, every one of them in the sync client's conflict record",
    prevent: "Turn on offline availability for the folders people genuinely work on away from the office, so two people are not editing the same file in two places without knowing",
    blame: "Ransomware working through the share"
  },
  {
    key: "bandnotfault", part: "a band the client cannot use, reported as failed hardware",
    objective: "1.7", presents: "3", lives: "1",
    check: "wifibands", reading: "bandnotfault",
    hint: "Two devices out of the whole office, and both of them older. Ask what those two are capable of speaking, and what the wireless was reconfigured to offer — the network has not failed, it has stopped existing from where they are standing.",
    root: "The wireless was consolidated onto one network name on the faster band only. Two older devices support the slower band and nothing else, so from their point of view the office network has simply stopped being there.",
    observable: "two older devices that cannot see a network every other device is using normally",
    symptoms: ["Those two just stopped connecting", "Everything else is fine",
      "We think the access point has failed"],
    fixes: "Re-enable the slower band on that network, or put the two older devices on a network of their own. Nothing has failed: the network stopped offering something those clients need.",
    wrongReflex: "replace the access point",
    wrongWhy: "It is working perfectly for every other device in the building. Replacing it installs the same configuration on new hardware and the same two devices still cannot see it.",
    evidence: "A network offering one band only, and two associated-history entries for clients that support the other",
    prevent: "Record what the oldest clients on site can actually speak before consolidating a wireless configuration, because the oldest client decides what the network must keep offering",
    blame: "An access point that has failed"
  },
  {
    key: "clocknotpassword", part: "a clock outside the authentication tolerance",
    objective: "1.6", presents: "2", lives: "1",
    check: "timecheck", reading: "clocknotpassword",
    hint: "The password is right and the sign-in is refused, so read the refusal as a refusal to TRUST rather than a refusal to recognise. Ask what domain authentication compares besides the credential, and how far apart the two are allowed to be.",
    root: "The machine's clock has drifted past the five minutes domain authentication tolerates. Every ticket it is issued is refused as out of date, the logon fails, and the message it fails with says nothing whatever about time.",
    observable: "a correct password refused on one machine, with the same account working everywhere else",
    symptoms: ["It says the password is wrong", "The same password works on her laptop",
      "We think the account has been compromised"],
    fixes: "Get the machine synchronising with the domain's time source again and the logon succeeds immediately. Then find out why it stopped — a flat CMOS cell, or a machine that has been off the domain long enough to drift.",
    wrongReflex: "reset the password",
    wrongWhy: "The password was never what was rejected. Resetting it produces a new correct password that is refused in exactly the same way, and by then somebody is halfway through a compromise investigation that has nothing to investigate.",
    evidence: "A machine clock several minutes outside the domain's, on an account that authenticates normally elsewhere",
    prevent: "Alert on time drift across the estate — it is one of very few faults that presents as a security incident and costs nothing to rule out",
    blame: "An account that has been compromised"
  },
  {
    key: "diskfullnotinfection", part: "a full system drive, read as an infection",
    objective: "1.4", presents: "2", lives: "1",
    check: "diskfree", reading: "diskfullnotinfection",
    hint: "Updates failing and definitions failing together is the pattern an infection produces, and it is also what happens when nothing can write anything. Ask what both of those needed in order to succeed, and check the cheapest explanation first.",
    root: "The system drive is full. Updates cannot stage, the protection product cannot fetch definitions, temporary files cannot be written, and each of those fails in its own way — which together reads exactly like something keeping itself alive.",
    observable: "updates and definition downloads both failing, on a machine with no free space at all",
    symptoms: ["It won't update and the antivirus won't update either",
      "That's what a virus does, isn't it", "It's been getting slower for months"],
    fixes: "Establish what is using the drive and clear it properly, then confirm both update paths work. It is worth saying plainly to the customer that this was not an infection, because they have been told it was.",
    wrongReflex: "treat it as an infection keeping itself alive",
    wrongWhy: "That is a real pattern and this is not it. Five seconds on the free-space figure explains both failures and several other symptoms nobody had connected, and an infection investigation on a full disk finds nothing while the disk stays full.",
    evidence: "A system drive with no free space, and every reported failure being something that needed to write",
    prevent: "Alert on system-drive free space at ten per cent, so this arrives as one warning rather than as six unrelated failures and a suspected compromise",
    blame: "An infection that is blocking the updates"
  },
  {
    key: "editionnotfault", part: "an edition that never had the feature",
    objective: "1.3", presents: "3", lives: "1",
    check: "editioncheck", reading: "editionnotfault",
    hint: "The setting is not switched off, it is absent, and those are different sentences with different answers. Ask what this machine was LICENSED to do before you ask how it was configured — no amount of configuring puts back something that was never installed.",
    root: "A user cannot find the disk encryption everybody else has, and two hours have gone into looking for the setting. The machine runs a Home edition, which does not have it, and never did.",
    observable: "a feature absent rather than disabled, on a machine running a different edition from the rest of the floor",
    symptoms: ["The option just isn't there", "It's there on my machine",
      "Somebody said the policy must be broken"],
    fixes: "Confirm the edition, then either upgrade it in place or replace the machine, depending on what else it needs to do. The important half is telling the customer this is a licensing boundary and not a fault, because they will otherwise keep asking for it to be fixed.",
    wrongReflex: "look for the policy that is hiding it",
    wrongWhy: "There is no policy. A feature that is absent from the edition cannot be revealed by any setting, and time spent in the policy editor is time spent looking for something that does not exist on this machine.",
    evidence: "An edition that does not include the feature, on a machine bought outside the standard purchasing route",
    prevent: "Get the required edition into the purchasing standard, so machines are not bought retail and found to be short of a feature after they have arrived",
    blame: "A policy that is hiding the setting"
  },
  {
    key: "changenotbug", part: "an unrecorded change, reported as a software fault",
    objective: "4.2", presents: "3", lives: "4",
    check: "changerecord", reading: "changenotbug",
    hint: "The application has not been updated and stopped working on a particular day, so ask what else happened on that day. When the change record is empty, that is a finding rather than an absence — something was done and nobody wrote it down.",
    root: "A line-of-business client stopped reaching its server on Wednesday afternoon. Nothing about the application changed. A firewall rule was edited that day to solve somebody else's problem, and no change record was raised, so nobody connected the two for two days.",
    observable: "an application that stopped working on a specific afternoon, with no change recorded anywhere",
    symptoms: ["The software just broke on Wednesday", "Nobody's updated it",
      "It works from the laptop on the guest network"],
    fixes: "Find the change, reverse or narrow it, and raise it retrospectively so the record exists. Then fix the process: the fault here is that a change was made without a record, and the software took two days of blame for it.",
    wrongReflex: "reinstall the application",
    wrongWhy: "The application is intact and unchanged, and it works from a different network — which rules it out before anybody touches it. Reinstalling costs an afternoon and leaves the rule exactly where it is.",
    evidence: "An empty change record covering a day on which something demonstrably changed",
    prevent: "Require a record for every change including the five-minute ones, because the five-minute ones are the changes nobody can connect to anything a fortnight later",
    blame: "An application that needs reinstalling"
  },
  {
    key: "licencenotcrash", part: "a lapsed entitlement, reported as a crash",
    objective: "4.6", presents: "3", lives: "4",
    check: "licencestate", reading: "licencenotcrash",
    hint: "It ran yesterday and refuses today, on a machine where nothing was installed or updated. Ask what state the ENTITLEMENT is in rather than what the software is doing — a grace period ends on a date nobody was watching.",
    root: "The design software refuses to start. It is not damaged and nothing on the machine changed: the subscription lapsed four months ago, the product ran in a grace mode nobody noticed, and that grace period has now ended.",
    observable: "software refusing to start on a machine where nothing was installed, updated or altered",
    symptoms: ["It just won't open any more", "We haven't changed anything",
      "It was fine on Friday"],
    fixes: "Renew the subscription and it starts. Then find out how it lapsed four months ago without anybody knowing, because whatever missed it will miss the next one too.",
    wrongReflex: "reinstall the software",
    wrongWhy: "A clean installation of unlicensed software is unlicensed software that will not start. The hours go into rebuilding a machine that was never broken, and the renewal still has not been raised.",
    evidence: "A subscription that lapsed four months ago, with the product having run in a grace period since",
    prevent: "Put renewal dates on the same calendar as everything else the business must not miss, with an owner rather than a shared mailbox",
    blame: "Software that has become corrupted"
  },
  {
    key: "leavernotfault", part: "a leaver process that ran against the wrong person",
    objective: "4.1", presents: "1", lives: "4",
    check: "hrleaver", reading: "leavernotfault",
    hint: "The account is not locked out and not expired — it is disabled, deliberately, by something that ran correctly. Ask WHO it was told to act on, and whether that record is right about the person sitting in front of you.",
    root: "A member of staff cannot sign in anywhere. The account was disabled overnight by the leaver process, which ran exactly as designed against a record naming somebody with a very similar name who did leave.",
    observable: "an account deliberately disabled overnight, with the leaver process having run correctly",
    symptoms: ["I can't log in on any machine", "It worked yesterday",
      "IT says my account doesn't exist"],
    fixes: "Re-enable the account and restore whatever the process revoked, then correct the record that named the wrong person. The technical fix is a minute; the record is the actual job.",
    wrongReflex: "rebuild the user's profile",
    wrongWhy: "The profile is untouched and the account is disabled, which no profile rebuild addresses. It also fails on every machine, which rules out anything belonging to one of them before you start.",
    evidence: "A leaver record naming a similar name, and an account disabled by the process at the time that record was processed",
    prevent: "Match leavers on an identifier rather than a name, and confirm with the line manager before anything is revoked",
    blame: "A corrupted user profile"
  },
  {
    key: "dnsnotnetwork", part: "resolvers nobody here configured",
    objective: "2.4", presents: "1", lives: "2",
    check: "dnsservers", reading: "dnsnotnetwork",
    hint: "Names resolve, quickly and cleanly, so the resolution is working perfectly — which rules out most of what people mean by a network fault. Ask WHO is answering, and whether anybody at this organisation chose them.",
    root: "Searches end up somewhere unfamiliar and some sites load pages that are not theirs. The machine's DNS servers were changed to addresses nobody here configured, so ordinary names are being answered by somebody else's resolver.",
    observable: "names resolving promptly to addresses that are not the organisation's, from servers nobody chose",
    symptoms: ["The internet's gone weird on this one machine", "Searches go somewhere strange",
      "Everything else on the floor is fine"],
    fixes: "Put the resolvers back, then treat this as what it is — something on the machine changed them, and finding out what matters more than the setting. Check the hosts file and the trusted root store while you are there, because the same thing usually touches both.",
    wrongReflex: "reset the network settings",
    wrongWhy: "It puts the resolvers back and leaves whatever changed them, so the machine is correct until the next reboot. The setting is residue; the question is what set it.",
    evidence: "Configured resolvers belonging to nobody at this organisation, on one machine on an otherwise normal floor",
    prevent: "Hand out resolvers with the lease and alert when a client is using any others, because a changed resolver is one of the quietest things an infection does",
    blame: "A broken internet connection"
  },
  {
    key: "unencryptednotloss", part: "a copy taken onto something unencrypted",
    objective: "2.2", presents: "4", lives: "2",
    check: "mediarecord", reading: "unencryptednotloss",
    hint: "The laptop was encrypted and the laptop is not what was lost. Ask what full-disk encryption actually protects, and what it has to say about a copy taken off that disk onto something else.",
    root: "A case worker left a USB stick on a train. Every laptop in the organisation has full-disk encryption and the paperwork is being started on that basis. The stick was not encrypted, and it holds client records copied there to work at home.",
    observable: "an encrypted estate, and a lost item that was never covered by any of it",
    symptoms: ["All our laptops are encrypted", "It was just a memory stick",
      "We're filling in the incident form"],
    fixes: "This is a reportable data breach and has to be handled as one, starting now. Then require encryption on removable media by policy, because the estate's encryption was never going to cover a copy.",
    wrongReflex: "record it as a lost item and close it",
    wrongWhy: "The encryption everybody is relying on protected the machine, not the copy. Treating this as lost property means the notification clock runs while nobody is watching it, and that is the part that cannot be undone later.",
    evidence: "Full-disk encryption on every machine, and no encryption on the removable media that actually left",
    prevent: "Require encryption on removable media and give people a sanctioned way to work away from the office, because the copy is made either way",
    blame: "A lost item, covered by the encryption we already have"
  },
  {
    key: "heatnotsoftware", part: "a room that fails equipment, blamed on a patch",
    objective: "4.5", presents: "3", lives: "4",
    check: "roomconditions", reading: "heatnotsoftware",
    hint: "Identical equipment elsewhere in the same building, on the same patch, is fine. That single comparison rules out software entirely — ask what is different about where these particular units are sitting.",
    root: "Switches in one cupboard have been failing three times as often as identical units elsewhere, and it started being blamed on a firmware patch. The cupboard runs at well over thirty degrees on a warm afternoon: the air conditioning serves the office and not the cupboard, and the door is kept shut for security.",
    observable: "one location failing identical equipment three times as often as everywhere else in the building",
    symptoms: ["They've been unreliable since the firmware update",
      "The ones upstairs are on the same version", "It's always that cupboard"],
    fixes: "Get airflow and cooling into that space, and re-examine the failure history afterwards. The firmware is a coincidence with a date on it, and it has been costing the organisation replacement switches.",
    wrongReflex: "roll back the firmware",
    wrongWhy: "Identical units on the identical version elsewhere in the building are fine, which rules the firmware out before anybody touches it. Rolling back changes the version and leaves the cupboard at thirty-five degrees.",
    evidence: "A location running far above the rest of the building, with a failure rate to match and identical equipment elsewhere unaffected",
    prevent: "Monitor temperature in every space holding equipment, because a hot cupboard reads as unreliable hardware for years and nobody thinks to look at the room",
    blame: "A firmware update that made them unreliable"
  },
  {
    key: "eolnotfault", part: "devices past vendor support, reported as failing",
    objective: "2.8", presents: "3", lives: "2",
    check: "osversions", reading: "eolnotfault",
    hint: "They are not failing — they are doing exactly what they did last year, and what has changed is that nothing has fixed anything on them for two years. Ask what the vendor still issues for this version, and what that means for a device on the same network as everything else.",
    root: "The warehouse handsets are reported as increasingly unreliable and due for replacement. They work. They run an operating system version the vendor stopped supporting two years ago, so nothing found since then has been fixed on them, and they sit on the same network as everything else.",
    observable: "devices two years past vendor support, working, and receiving no fixes for anything found since",
    symptoms: ["They're getting flaky", "We were going to replace them next year",
      "They only scan barcodes"],
    fixes: "Establish what they can reach and put them somewhere on their own, then plan the replacement properly with a date. Treating this as flaky hardware means the exposure carries on until the budget arrives.",
    wrongReflex: "leave them, since they only scan barcodes",
    wrongWhy: "What they do is not the question — what they can REACH is. They are small networked computers receiving no fixes, sitting beside everything else, and the barcode scanning is irrelevant to that.",
    evidence: "An operating system version two years beyond vendor support, on devices sharing a network with the rest of the estate",
    prevent: "Put device support end-dates on the refresh plan when the devices are bought, so the date arrives as a budget line rather than as a security finding",
    blame: "Handsets that are wearing out"
  }
];

export function buildMixed(r, fault) {
  var p = {
    org: r.pick(["a housing association", "a veterinary group", "a builders' merchant",
      "a further education college"]),
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    dept: r.pick(["finance", "operations", "client services", "the warehouse"]),
    files: r.int(28, 64),
    machineName: r.pick(["DESK-4417", "LT-2290", "WKS-8813"]),
    perSec: r.int(3, 9),
    clients: r.int(24, 70),
    older: 2,
    drift: r.int(7, 41),
    tolerance: 5,
    freeMb: r.int(0, 180),
    capGb: r.int(238, 476),
    edition: "Home",
    wanted: r.pick(["disk encryption", "the policy editor", "remote desktop hosting"]),
    days: r.int(2, 4),
    lapsedMonths: 4,
    similar: r.pick(["J. Okafor and J. Okafo", "S. Beaumont and S. Beaumont-Hale",
      "R. Iqbal and R. Iqbal-Khan"]),
    resolver: r.pick(["185.94.", "45.63.", "91.203."]),
    records: r.int(240, 1900),
    cupboardC: r.int(33, 39),
    officeC: r.int(20, 23),
    failRate: 3,
    eolYears: 2,
    handsets: r.int(14, 40),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"])
  };
  return p;
}

export function output(G) {
  var m = G.mixed;
  var out = {
    syncnotransom:
      "The files, by timestamp and by process\n" +
      "  Renamed . . . . . . . : " + m.files + " files, each with a machine name and a date\n" +
      "  Pattern . . . . . . . : not sequential, not one process, not several a second\n" +
      "  Did the renaming  . . : the synchronisation client\n" +
      "  Recorded as . . . . . : " + m.files + " conflicts, with reasons, all documented",
    bandnotfault:
      "The wireless, and what each client can speak\n" +
      "  Network offers  . . . : the faster band only, since the consolidation\n" +
      "  Clients associated  . : " + m.clients + ", all of them happy\n" +
      "  Clients that cannot see it : " + m.older + "\n" +
      "  Those two support . . : the slower band, and nothing else",
    clocknotpassword:
      "This machine's clock, against the domain\n" +
      "  Machine time  . . . . : " + m.drift + " minutes adrift\n" +
      "  Tolerance allowed . . : " + m.tolerance + " minutes\n" +
      "  Synchronising with  . : nothing, for some weeks\n" +
      "  Same account elsewhere : authenticates normally",
    diskfullnotinfection:
      "The system drive\n" +
      "  Capacity  . . . . . . : " + m.capGb + " GB\n" +
      "  Free  . . . . . . . . : " + m.freeMb + " MB\n" +
      "  Updates need to stage : several gigabytes\n" +
      "  Definitions need to write : they cannot",
    editionnotfault:
      "What this machine is licensed to be\n" +
      "  Edition . . . . . . . : " + m.edition + "\n" +
      "  Looking for . . . . . : " + m.wanted + "\n" +
      "  Present on this edition : no — not disabled, absent\n" +
      "  Rest of the floor . . : a different edition entirely",
    changenotbug:
      "Changes recorded in the last fortnight\n" +
      "  Records raised  . . . : none\n" +
      "  Symptom began . . . . : Wednesday afternoon\n" +
      "  Firewall rule modified : Wednesday afternoon, by " + m.who + "\n" +
      "  Recorded anywhere . . : no",
    licencenotcrash:
      "The entitlement for this software\n" +
      "  Subscription  . . . . : lapsed " + m.lapsedMonths + " months ago\n" +
      "  Grace period  . . . . : ran until this week\n" +
      "  Installed version . . : unchanged for a year\n" +
      "  Anything installed or updated recently : no",
    leavernotfault:
      "The leaver record, and what was done\n" +
      "  Processed overnight . : one leaver\n" +
      "  Names on file . . . . : " + m.similar + "\n" +
      "  Account acted on  . . : the one still employed\n" +
      "  Action  . . . . . . . : disabled, correctly, by the process",
    dnsnotnetwork:
      "Which servers this machine asks about names\n" +
      "  Configured resolvers  : " + m.resolver + "18 and " + m.resolver + "42\n" +
      "  Chosen by anybody here : no\n" +
      "  Lookups . . . . . . . : answered promptly, with somebody else's addresses\n" +
      "  Rest of the floor . . : using the organisation's own resolvers",
    unencryptednotloss:
      "What was encrypted, and what left\n" +
      "  Every laptop  . . . . : full-disk encryption, enforced\n" +
      "  What was lost . . . . : a removable drive, on a train\n" +
      "  Encryption on it  . . : none\n" +
      "  Holds . . . . . . . . : about " + m.records + " client records",
    heatnotsoftware:
      "The room these units are in\n" +
      "  Cupboard  . . . . . . : " + m.cupboardC + " degrees on a warm afternoon\n" +
      "  Rest of the building  : " + m.officeC + " degrees\n" +
      "  Failure rate here . . : " + m.failRate + " times the rest of the estate\n" +
      "  Identical units elsewhere, same firmware : no failures",
    eolnotfault:
      "Versions across the fleet, against vendor support\n" +
      "  Handsets  . . . . . . : " + m.handsets + "\n" +
      "  Version . . . . . . . : out of support for " + m.eolYears + " years\n" +
      "  Fixes issued since  . : none, for anything found\n" +
      "  Network they sit on . : the same one as everything else"
  }[G.fault.key];
  /* A blank readout is an isolating tool that runs, satisfies the gate and
     shows the student nothing. It throws rather than returning "", because
     that is exactly how six tickets on another track shipped blank. */
  if (!out) {
    throw new Error('mixed: fault "' + G.fault.key + '" has no bench readout in output(). ' +
      "Add one — the isolating tool for this fault would render an empty panel.");
  }
  return out;
}

export function mixedTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('mixed: fault "' + G.fault.key + '" names check "' + G.fault.check +
      '", which is not one of the twelve.');
  }
  /* Five tools rather than four, and drawn from every domain, because on
     this track the wrong ones are the exercise: each returns something
     true about a domain this call has nothing to do with. */
  var wrong = shuffle(CHECKS.filter(function (c) { return c.key !== G.fault.check; })).slice(0, 5);
  return shuffle(right.concat(wrong)).map(function (c) {
    var iso = c.key === G.fault.check;
    return {
      key: c.key, label: c.where, mins: iso ? 2 : 3, isolating: iso,
      result: iso ? output(G) : c.blind
    };
  });
}

export function machineRows(G) {
  var m = G.mixed;
  /* THE CALLER'S THREE SENTENCES ARE ON THE PAGE, VERBATIM AND UNSORTED.

     They have to be. One of the two graded questions on this track asks what
     the call PRESENTED as, and a question about what somebody said cannot be
     answered from an instrument reading — it is answered from their words or
     it is a guess. So the words stay here, in the order they were said, and
     the student can re-read them at step four with the diagnosis already in
     hand and see for themselves how the account pointed one way and the
     evidence points another. */
  if (!G.fault.symptoms || G.fault.symptoms.length < 3) {
    throw new Error('mixed: fault "' + G.fault.key + '" has fewer than three caller lines. ' +
      "The presents question is answered from them, so without them it is unanswerable.");
  }
  var said = G.fault.symptoms.map(function (s, i) {
    return { k: i === 0 ? "The caller said" : "then", v: "“" + s + "”", bad: false };
  });
  return [
    { k: "Caller", v: m.org + ", " + m.dept, bad: false },
    { k: "Machine or fleet", v: m.host, bad: false }
  ].concat(said, [
    { k: "What you have been told", v: "which domain this is in — nothing", bad: true },
    { k: "What is graded", v: "what it presented as, and where it actually lives", bad: false },
    { k: "Worth remembering", v: "ruling a domain out counts for as much as ruling one in", bad: false }
  ]);
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function correctPresents(fault) { return fault.presents; }
export function correctLives(fault) { return fault.lives; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is the reading on a different ticket. " + fault.wrongWhy;
}

export function presentsWhy(fault, chosen) {
  var right = domainByKey(fault.presents);
  var lives = domainByKey(fault.lives);
  if (chosen === fault.presents) {
    return "Yes — that is what it was reported as, and it is not where it lives. " +
      "It was described as " + right.label + " and it belongs in " + lives.label + ".";
  }
  if (chosen === fault.lives) {
    return "That is where it LIVES, which is the other question. This one is asking what the " +
      "caller's account made it sound like, before you had any evidence.";
  }
  return "Read the caller's own words again. Nothing in them points at that domain — the " +
    "question is what the report sounded like, not what it turned out to be.";
}

export function livesWhy(fault, chosen) {
  var right = domainByKey(fault.lives);
  var presented = domainByKey(fault.presents);
  if (chosen === fault.lives) {
    return "Yes. It presented as " + presented.label + " and it lives in " + right.label + ". " +
      fault.root;
  }
  if (chosen === fault.presents) {
    return "That is what it presented AS, and it is the answer this track exists to stop you " +
      "giving. " + fault.wrongWhy;
  }
  return "The evidence does not support that one. " + fault.evidence + ".";
}

export const MIXED_FACTS = [
  "Nobody tells you which domain a call is in. The caller tells you what it looked like to them, and what it looked like to them is evidence about them rather than about the machine.",
  "Ruling a domain out counts for as much as ruling one in. A clean result that removes a whole domain from consideration has done more than a suspicious one that does not.",
  "Every ticket on this track presented as one domain and lives in another. That is not a trick: it is the commonest shape a real call has, because people describe what alarmed them.",
  "The cheapest check that could remove a domain goes first. Free space, the clock and the edition each take seconds and each rule out an entire line of investigation.",
  "A symptom that is identical across two domains is settled by evidence and never by which one sounds more serious. Treating everything as the serious one stops a department for nothing."
];
