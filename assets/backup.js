/* =====================================================================
   Field Service Center — Core 2: backup and recovery

   Objective 4.3, "implement workstation backup and recovery methods".

   THERE IS ONE SENTENCE BEHIND ALL TWELVE OF THESE CALLS: NOBODY WANTS A
   BACKUP. What every customer actually wants is a RESTORE, and a backup is
   only the part of that you can see happening. Every fault on this track is
   an organisation that has been doing backups faithfully for years and
   discovers, at the worst possible moment, that it cannot do the other half.

   SO THE QUESTION THIS TRACK ASKS OVER AND OVER IS NOT "IS IT BACKED UP".
   It is: what would happen if we had to restore this, right now, and how
   long would it take? An organisation that cannot answer that has a backup
   job rather than a backup.

   THE THREE RULES WORTH KNOWING COLD, BECAUSE THE EXAM ASKS FOR THEM AND
   BECAUSE THEY ANSWER MOST OF THESE TICKETS:

     3-2-1. Three copies, on two kinds of media, one of them off site. Every
     fault here that involves losing everything is an organisation that had
     three copies in one building, or one copy in three places, and thought
     it had done this.

     TEST THE RESTORE. A backup log is a record of a job finishing, not
     evidence that anything can be recovered. An untested backup has an
     unknown value, and the day you find out is the day you needed it.

     A SYNCHRONISED FOLDER IS NOT A BACKUP. It faithfully copies your
     deletion, your encryption and your mistake to every other machine, at
     speed. It is a convenience with a versioning feature, and treating it
     as a backup is the most widely held wrong belief on this objective.
   ===================================================================== */

export const CHECKS = [
  { key: "joblog", where: "The backup job's own log — what ran, and what it says about it",
    sees: "Completion, duration, and the counts of what was copied.",
    blind: "Whether any of it can be read back. A job log records that a job finished." },
  { key: "restoretest", where: "The record of restores actually performed",
    sees: "Whether anybody has recovered anything from this, ever, and how it went.",
    blind: "Nothing. It is the single most informative page on this objective and it is usually empty." },
  { key: "selection", where: "What is actually included in the backup set",
    sees: "The list of what gets copied, and by omission the things that were added later and never added here.",
    blind: "What matters. Inclusion is a decision somebody made once, against a business that has moved on." },
  { key: "retention", where: "How long copies are kept before they are overwritten",
    sees: "The retention window, against how long it takes this organisation to notice a loss.",
    blind: "What has already gone. Retention is a promise about the future." },
  { key: "location", where: "Where the copies physically are",
    sees: "How many copies, on what kinds of media, and how many buildings they are in.",
    blind: "What could happen to that building, which is the only reason the question is asked." },
  { key: "chain", where: "The chain — the full, and everything that has been layered on it",
    sees: "Which backup depends on which, and whether every link is present and readable.",
    blind: "Where a link is missing until you try to walk the chain, which is why walking it is the test." },
  { key: "rotation", where: "The rotation scheme, and what has actually been overwritten",
    sees: "Whether the daily, weekly and monthly copies are genuinely distinct sets.",
    blind: "What people think the scheme is. That is a conversation, and it is usually a different scheme." },
  { key: "destperms", where: "Who and what can write to the backup destination",
    sees: "Whether an ordinary user account, or anything running as one, can alter or delete the copies.",
    blind: "Whether anything has. That is the log, and by then it is too late anyway." },
  { key: "rto", where: "How long a restore actually takes, against what the business can tolerate",
    sees: "The measured recovery time, and the number the business would give you if asked.",
    blind: "Whether anybody has ever compared the two, which is the actual finding on several of these." },
  { key: "whocan", where: "Who is permitted and able to perform a restore",
    sees: "The names, the access, and whether more than one of them is still employed here.",
    blind: "Whether they know how. Permission and capability are different, and so is having done it once." },
  { key: "appstate", where: "Whether the applications were quiesced while the copy was taken",
    sees: "Whether databases and mail stores were consistent at the moment they were copied.",
    blind: "Whether it matters for that data. For flat files it rarely does; for a database it decides everything." },
  { key: "media", where: "The condition of the media the copies are on",
    sees: "Errors, age, and whether the device has been quietly failing while reporting success.",
    blind: "The data itself. A healthy device can hold a useless backup and often does." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "nevertested", label: "The job has run successfully for years and nobody has ever restored anything from it" },
  { key: "allonsite", label: "Every copy is in the building that the thing you are protecting against would destroy" },
  { key: "brokenchain", label: "One link in the chain is missing, so nothing after it can be restored at all" },
  { key: "toolong", label: "The restore works and takes longer than the business can be stopped for" },
  { key: "notrotated", label: "The scheme exists on paper and the same media has been reused every week" },
  { key: "destwritable", label: "The backup destination can be written to by the same accounts as everything else" },
  { key: "notinset", label: "The thing that was lost was never in the backup selection" },
  { key: "tooshort", label: "The retention is shorter than the time it takes anybody here to notice a loss" },
  { key: "oneperson", label: "One person could do a restore and they no longer work here" },
  { key: "syncnotbackup", label: "It is a synchronised folder, which copied the deletion everywhere faithfully" },
  { key: "inconsistent", label: "The database was open while it was copied, so what was captured will not load" },
  { key: "mediafailed", label: "The media has been failing quietly while the job reported success" },
  { key: "nothingwrong", label: "This backup arrangement is sound" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

export const BACKUP_FAULTS = [
  {
    key: "nevertested", part: "a backup nobody has ever restored from", objective: "4.3",
    hint: "Four years of successful jobs is four years of evidence about the half you can watch. Ask what has never once been done, and what today proved about the difference between a backup completing and a backup working.",
    check: "restoretest", reading: "nevertested",
    root: "The job has completed successfully every night for four years. It has never been restored from — not once, not as a test — and the first attempt, this morning, has failed on a catalogue nobody knew was corrupt.",
    observable: "four years of successful backup logs and a first restore attempt that fails immediately",
    symptoms: ["It's backed up every night", "There's never been an error",
      "It won't restore"],
    fixes: "Work through what can be recovered, and be honest early about what cannot. Then schedule restore testing — a real file, to a real location, on a schedule — because a job log is a record of a job finishing.",
    wrongReflex: "check the backup logs again",
    wrongWhy: "They will say what they have said every night for four years, which is that the job completed. That was never evidence that anything could be read back, and rereading them is looking for reassurance rather than for information.",
    evidence: "A clean four-year job history against a restore record that is entirely empty",
    prevent: "Test a restore monthly and record it — the log proves a job ran, and only a restore proves a backup exists",
    blame: "Backup software that has failed at the worst possible moment"
  },
  {
    key: "allonsite", part: "three copies in one building", objective: "4.3",
    hint: "Three copies is the right number and it is not the number that failed here. Ask WHERE each of the three physically is, and what a single event in one building does to all of them at once.",
    check: "location", reading: "allonsite",
    root: "There is a copy on the server, a copy on a second disk in the same rack, and a copy on a drive in the cupboard next door. That is three copies and one building, and the burst pipe on the floor above reached all three.",
    observable: "three separate backup copies, all destroyed by a single event in one room",
    symptoms: ["We had three copies", "One of them was on a separate drive",
      "It's all in the same office, yes"],
    fixes: "Get a copy out of the building — a second site or a cloud destination — and keep it current. Three copies, two kinds of media, one off site, and the last part is the one that was missing.",
    wrongReflex: "buy a more reliable backup drive",
    wrongWhy: "Reliability was not the failure. Every one of those copies was working perfectly until the ceiling came down on it, and a better drive in the same room would now be a better wet drive.",
    evidence: "Every copy located within one room, with no off-site destination configured at all",
    prevent: "Apply 3-2-1 as written: three copies, two media types, one off site. The off-site copy is the one that is always deferred and always the one that mattered",
    blame: "A backup drive that was not reliable enough"
  },
  {
    key: "brokenchain", part: "an incremental chain with a missing link", objective: "4.3",
    hint: "One night failed silently six weeks ago and every night since depends on it. Ask what an incremental actually contains and what it needs in order to be readable \u2014 then ask what the most recent one is worth on its own.",
    check: "chain", reading: "brokenchain",
    root: "The scheme is a monthly full and nightly incrementals. One night's incremental failed silently six weeks ago, and every incremental since depends on it. The chain is broken at that point and nothing after it can be restored.",
    observable: "a restore that works up to a date six weeks ago and cannot proceed past it",
    symptoms: ["It restored some of it", "It stops at the fifteenth",
      "There's a backup for every night since"],
    fixes: "Restore what the chain still supports, take a fresh full backup immediately, and alert on individual job failures rather than only on the overall status. An incremental chain is exactly as strong as its weakest night.",
    wrongReflex: "restore from the most recent incremental",
    wrongWhy: "An incremental holds only what changed since the one before it. Without every link back to the full, it is a set of differences with nothing to apply them to.",
    evidence: "A failed incremental six weeks ago with every subsequent night depending on it",
    prevent: "Alert on any single failed job, and take periodic fresh fulls — a chain that nothing tests end to end is a chain nobody knows the length of",
    blame: "Backup media that has become corrupted"
  },
  {
    key: "toolong", part: "a restore that is longer than the outage anybody can bear", objective: "4.3",
    hint: "The backup is complete, off site, tested and entirely sound, so stop looking for a fault in it. Ask how long a restore TAKES against how long the business can be stopped, and note that starting it does not shorten it.",
    check: "rto", reading: "toolong",
    root: "The backup is complete, off site, tested and entirely sound. Restoring it over the site's internet connection takes about thirty hours, and the business can be stopped for four. The backup is fine and the recovery plan does not exist.",
    observable: "a good, tested, off-site backup with a recovery time far longer than the business can tolerate",
    symptoms: ["The backup's perfect", "It'll take a day and a half",
      "We can't be down that long"],
    fixes: "Keep a local copy for speed alongside the off-site one for safety, or arrange seeded recovery. Then have the conversation about what the business can actually tolerate, in hours, because nobody has ever asked.",
    wrongReflex: "start the restore and hope",
    wrongWhy: "Thirty hours from a standing start, with the business stopped, is a decision rather than a technical step — and making it by default at eight in the morning is how it gets made.",
    evidence: "A measured recovery time of about thirty hours against a stated tolerance of four",
    prevent: "Measure the restore time and put it beside the business's own tolerance — two numbers that nobody has ever seen next to each other is the commonest finding on this objective",
    blame: "An internet connection that is too slow"
  },
  {
    key: "notrotated", part: "a rotation scheme that exists only on paper", objective: "4.3",
    hint: "Read the documented scheme, then count the cartridges actually in use. Ask what the copy labelled monthly can possibly contain when four tapes are used in turn, and what every historic recovery point has been overwritten by.",
    check: "rotation", reading: "notrotated",
    root: "The documented scheme is grandfather-father-son: daily, weekly and monthly sets. In practice there are four cartridges and they are used in turn, so what is labelled the monthly copy is at most four days old and every historic point has been overwritten.",
    observable: "a documented three-tier rotation running on four cartridges used in strict turn",
    symptoms: ["We do grandfather-father-son", "There's a monthly one",
      "It's labelled monthly, look"],
    fixes: "Get the sets genuinely separate — the monthly copy leaves the rotation and stays. Then explain what the scheme was for, because the label on the cartridge has been doing the work of the scheme.",
    wrongReflex: "relabel the cartridges properly",
    wrongWhy: "The labels are the only part of this that is already correct in intention. Relabelling four cartridges that are all four days old produces four correctly labelled recent copies.",
    evidence: "Four cartridges in strict rotation against a documented scheme requiring separate weekly and monthly sets",
    prevent: "Take the monthly copy out of the rotation physically, because a scheme where every piece of media returns to the pool has one retention period whatever it says on the label",
    blame: "A tape that has been labelled wrongly"
  },
  {
    key: "destwritable", part: "backups an ordinary account can delete", objective: "4.3",
    hint: "The ransomware treated the backup share as another folder it could write to, which is exactly what it was. Ask who and what can WRITE to the destination, and why restoring from that same share is not a plan.",
    check: "destperms", reading: "destwritable",
    root: "The backups are on a network share mapped on every workstation, writable by every user. When one workstation was hit by ransomware, it encrypted the share as well, because from its point of view that was simply another folder it could write to.",
    observable: "backup copies encrypted in the same event as the live data, on a destination every workstation could write to",
    symptoms: ["The backups are gone too", "It's a drive letter on everyone's machine",
      "How did it get to those?"],
    fixes: "Get the destination out of reach — a separate credential the workstations do not hold, immutable storage, or media that is physically disconnected between runs. A backup something can encrypt is a copy of the data rather than a backup of it.",
    wrongReflex: "restore the backups from the share",
    wrongWhy: "They are encrypted too, in the same event, by the same process. This is the specific mechanism by which organisations with good backups lose everything.",
    evidence: "The backup destination writable by ordinary user accounts, encrypted in the same event as the live data",
    prevent: "Make the destination unreachable from the machines being backed up — separate credentials, immutable storage, or physical disconnection between runs",
    blame: "Ransomware that was sophisticated enough to find the backups"
  },
  {
    key: "notinset", part: "a machine nobody added to the backup", objective: "4.3",
    hint: "Every other server is protected and this one has never been in the selection. Ask what the nightly report lists \u2014 what it did, not what it did not \u2014 and what check would ever have caught an omission like this.",
    check: "selection", reading: "notinset",
    root: "The server that runs the department's database was commissioned two years ago and never added to the backup selection. Every other server is protected. Nobody checked, because the backup reports success every night and lists what it did rather than what it did not.",
    observable: "a failed machine whose data has no backup at all, on an estate where the backup reports nightly success",
    symptoms: ["Everything's backed up", "It's never shown an error",
      "That one's not in the list"],
    fixes: "Recover what can be recovered, then reconcile the backup selection against the asset register and repeat that reconciliation on a schedule. A backup is defined as much by what it omits as by what it copies.",
    wrongReflex: "check the backup logs",
    wrongWhy: "The logs are correct and always have been. A job that is not asked to copy a machine does not report a failure to copy it — silence is the expected output, and it looks exactly like success.",
    evidence: "The failed server absent from the backup selection, on a job with an unbroken history of success",
    prevent: "Reconcile the backup selection against the asset register quarterly, because nothing in a backup system ever reports the machine it was never told about",
    blame: "A backup system that has silently missed a server"
  },
  {
    key: "tooshort", part: "retention shorter than the time it takes to notice", objective: "4.3",
    hint: "The system did everything correctly: it kept the copy for exactly as long as it was told to. Ask how long that is against how long it can take somebody to NOTICE a folder is missing, and note that extending it now changes nothing about May.",
    check: "retention", reading: "tooshort",
    root: "A folder of project files was deleted in April and wanted in August. Retention is thirty days. The backup did everything correctly and the copy that held those files was overwritten in May.",
    observable: "a deletion discovered four months later, against a retention window of thirty days",
    symptoms: ["It should be in the backup", "It was there in the spring",
      "We only noticed this week"],
    fixes: "Set retention against how long this organisation actually takes to notice a loss — which the ticket has just measured for you at four months. Then say clearly what is and is not recoverable.",
    wrongReflex: "extend retention and try again",
    wrongWhy: "Extending it protects everything from today onwards and does nothing about the copy that was overwritten in May. It is the right fix and it will not recover this.",
    evidence: "A thirty-day retention against a loss discovered four months after it happened",
    prevent: "Set retention from the detection interval — the same reasoning as camera footage, and it is wrong for the same reason in both places",
    blame: "A backup that did not keep the files long enough"
  },
  {
    key: "oneperson", part: "one person who could do a restore", objective: "4.3",
    hint: "The backup system is sound and nobody left in the building can operate it. Ask what has to be true besides the technology for a restore to happen at three in the morning, and what the folder nobody can open tells you about the documentation.",
    check: "whocan", reading: "oneperson",
    root: "The backup system is sound. One person had the credentials and the knowledge to restore from it, they left in March, and nobody else has ever done it. The documentation consists of a folder they created that nobody else can open.",
    observable: "a working backup system that nobody currently employed can recover from",
    symptoms: ["Dave used to do the backups", "He left in March",
      "There's a folder but we can't get into it"],
    fixes: "Get access re-established through whatever process the organisation has, document the restore procedure so that somebody who has never done it can follow it, and have a second person actually perform one.",
    wrongReflex: "try to contact the person who left",
    wrongWhy: "They may help, and they are under no obligation to, and it will not be the last time. A restore capability that depends on one person's goodwill after they have left is not a capability.",
    evidence: "Restore credentials and knowledge held by one former employee, with no successful restore by anybody else",
    prevent: "Require that two people have performed a restore, not merely that two people have access — a capability nobody has exercised belongs to whoever wrote it down",
    blame: "A member of staff who left without handing over"
  },
  {
    key: "syncnotbackup", part: "a synchronised folder mistaken for a backup", objective: "4.3",
    hint: "The deletion reached every machine and the service within seconds, which is the product working exactly as designed. Ask what a synchronised folder promises and what it does not, and whether any other machine could still have a copy.",
    check: "selection", reading: "syncnotbackup",
    root: "The department keeps everything in the synchronised folder and believes that is the backup. Somebody deleted a project folder on Tuesday and the deletion was synchronised to every machine and to the service within seconds, exactly as designed.",
    observable: "a deletion propagated to every copy in seconds, in a folder everybody believed was the backup",
    symptoms: ["It's all in the cloud", "That IS our backup",
      "It's gone from everyone's machine now"],
    fixes: "Recover from the service's own version history if the window allows, then set up an actual backup of that data. Synchronisation copies your mistake as faithfully as it copies your work.",
    wrongReflex: "restore it from another machine that has it",
    wrongWhy: "Every machine has the same folder and every one of them received the deletion. Looking for a copy that has not synchronised yet is a race that has already finished.",
    evidence: "A deletion present on every synchronised copy within seconds, with no separate backup of the folder",
    prevent: "Say the sentence out loud to the customer: synchronisation is not backup. It is the most widely held wrong belief on this objective and it is held with total confidence",
    blame: "A cloud service that has deleted the files"
  },
  {
    key: "inconsistent", part: "a database copied while it was open", objective: "4.3",
    hint: "The files restore perfectly and will not load, which means the copying worked and the moment it was taken did not. Ask what the database was doing at ten o'clock, and what has to happen to it before a file-level copy of it means anything.",
    check: "appstate", reading: "inconsistent",
    root: "The backup runs at ten and the database is open and in use. The files are copied as they are at that moment — mid-transaction, internally inconsistent — so they restore perfectly as files and will not load as a database.",
    observable: "database files that restore without error and are refused by the application as inconsistent",
    symptoms: ["The files are all there", "It restored fine",
      "The database won't open them"],
    fixes: "Use the application's own backup mechanism, or quiesce it, or take a snapshot with the writer that knows how to hold it still. Copying open database files produces a copy of a moment that never fully existed.",
    wrongReflex: "restore them again",
    wrongWhy: "The same inconsistent files will restore identically. The copy is a faithful reproduction of something that was never in a loadable state, and repeating the restore reproduces it faithfully again.",
    evidence: "Database files copied with the service running and no quiescing, restoring cleanly and failing to mount",
    prevent: "Back up databases with something that knows they are databases, and verify by mounting a restored copy rather than by checking the files arrived",
    blame: "Database files that have become corrupted in the backup"
  },
  {
    key: "mediafailed", part: "media that has been failing while reporting success", objective: "4.3",
    hint: "The job reports success because WRITING succeeded, and nothing has ever read the disk back. Ask what the media's own health has been recording for months, and why running the job again to the same disk tests nothing.",
    check: "media", reading: "mediafailed",
    root: "The external disk holding the backups has been accumulating read errors for months. The job writes to it and reports success, because writing succeeded; reading it back is where the failures are, and nothing has read it back.",
    observable: "a backup disk with months of read errors on a job that reports success every night",
    symptoms: ["It backs up every night, fine", "The drive's a bit noisy",
      "It won't read the files back"],
    fixes: "Replace the media, take a fresh full backup, and verify it by restoring from it. Then add verification to the job so a write that cannot be read back is reported as the failure it is.",
    wrongReflex: "run the backup again to the same disk",
    wrongWhy: "It will succeed, as it has every night, because writing is the part that works. The job's definition of success does not include being able to read any of it back.",
    evidence: "Accumulating read errors on the media against an unbroken record of successful writes",
    prevent: "Enable verification on the job and monitor media health, because a write-only success is the quietest way for a backup to be worthless",
    blame: "Backup software that is reporting success incorrectly"
  }
];

export function buildBackup(r, fault) {
  var b = {
    org: r.pick(["a surveyors' practice", "a small manufacturer", "a GP surgery", "a wholesaler"]),
    years: r.int(3, 6),
    copies: 3,
    weeks: r.int(5, 9),
    restoreHrs: r.int(26, 38),
    tolerateHrs: r.int(3, 6),
    tapes: 4,
    retention: 30,
    monthsLate: 4,
    left: r.pick(["March", "April", "February"]),
    server: r.pick(["the database server", "the file server", "the practice system"]),
    added: r.int(2, 3),
    errors: r.int(140, 900),
    seconds: r.int(3, 14),
    who: r.pick(["Dave", "Marta", "Colin"])
  };
  return b;
}

export function output(G) {
  var b = G.backup;
  var out = {
    nevertested:
      "Restores performed, ever\n" +
      "  Successful job runs . : every night for " + b.years + " years\n" +
      "  Restores attempted  . : one, this morning\n" +
      "  Restores tested . . . : none, ever\n" +
      "  This morning's attempt : failed on a corrupt catalogue",
    allonsite:
      "Where the copies are\n" +
      "  Copy 1  . . . . . . . : on the server\n" +
      "  Copy 2  . . . . . . . : second disk, same rack\n" +
      "  Copy 3  . . . . . . . : external drive, cupboard next door\n" +
      "  Buildings . . . . . . : one\n" +
      "  Off-site destination  : none configured",
    brokenchain:
      "The chain\n" +
      "  Scheme  . . . . . . . : monthly full, nightly incremental\n" +
      "  Failed night  . . . . : " + b.weeks + " weeks ago — silently\n" +
      "  Nights since  . . . . : all successful, all depending on it\n" +
      "  Restore proceeds as far as : the night before the failure",
    toolong:
      "Recovery time, against tolerance\n" +
      "  Backup  . . . . . . . : complete, off site, tested, sound\n" +
      "  Measured restore time : about " + b.restoreHrs + " hours over the site link\n" +
      "  Business tolerance  . : about " + b.tolerateHrs + " hours\n" +
      "  Times these two numbers have been compared : none",
    notrotated:
      "The rotation scheme\n" +
      "  Documented  . . . . . : grandfather-father-son\n" +
      "  Media in use  . . . . : " + b.tapes + " cartridges, used in strict turn\n" +
      "  Oldest recoverable point : " + b.tapes + " days\n" +
      "  Cartridge labelled “Monthly” : reused every " + b.tapes + " days like the rest",
    destwritable:
      "The backup destination\n" +
      "  Location  . . . . . . : a network share\n" +
      "  Mapped on . . . . . . : every workstation, as a drive letter\n" +
      "  Writable by . . . . . : every ordinary user account\n" +
      "  State . . . . . . . . : encrypted, in the same event as the live data",
    notinset:
      "The backup selection\n" +
      "  Servers in the set  . : all of them except one\n" +
      "  Missing . . . . . . . : " + b.server + ", commissioned " + b.added + " years ago\n" +
      "  Errors reported about it : none — it was never asked for\n" +
      "  Job status  . . . . . : successful, every night",
    tooshort:
      "Retention\n" +
      "  Window  . . . . . . . : " + b.retention + " days\n" +
      "  Files deleted . . . . : in April\n" +
      "  Loss discovered . . . : " + b.monthsLate + " months later\n" +
      "  Copy holding them . . : overwritten in May, correctly, per policy",
    oneperson:
      "Who can perform a restore\n" +
      "  " + b.who + "  . . . . . . . : had the credentials and the knowledge — left in " + b.left + "\n" +
      "  Anybody else  . . . . : nobody has ever performed one\n" +
      "  Documentation . . . . : a folder " + b.who + " created, which nobody can open\n" +
      "  Backup system itself  : working perfectly",
    syncnotbackup:
      "What the department calls the backup\n" +
      "  It is  . . . . . . . . : a synchronised folder\n" +
      "  Deletion on Tuesday . : propagated to every machine in " + b.seconds + " seconds\n" +
      "  Separate backup of it : none\n" +
      "  Service version history : may hold it, if the window has not passed",
    inconsistent:
      "Application state during the copy\n" +
      "  Backup runs at  . . . : 22:00\n" +
      "  Database  . . . . . . : open, in use, mid-transaction\n" +
      "  Quiescing or snapshot : none\n" +
      "  Restored files  . . . : all present, correct size, refused by the application",
    mediafailed:
      "The media\n" +
      "  Read errors . . . . . : " + b.errors + " and climbing, over months\n" +
      "  Write operations  . . : succeeding\n" +
      "  Job verification  . . : disabled\n" +
      "  Reported status . . . : success, every night"
  }[G.fault.key];
  return out || "";
}

export function backupTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('backup: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var b = G.backup;
  return [
    { k: "Customer", v: b.org, bad: false },
    { k: "Backups run", v: "nightly, and they have been for years", bad: false },
    { k: "Job status", v: "successful — this is not a job that is failing", bad: false },
    { k: "What is needed today", v: "a restore, which is the half nobody has tested", bad: true },
    { k: "The question", v: "not “is it backed up” but “what happens if we restore it now”", bad: false }
  ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is not, and today is the day that becomes visible. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Ask what would happen if you restored this right now, and how long it would take.";
}

export const BACKUP_FACTS = [
  ["Nobody wants a backup",
    "What every customer wants is a RESTORE. The backup is only the part you can watch happening, and every " +
      "fault on this objective is an organisation that has been doing that half faithfully for years."],
  ["3-2-1",
    "Three copies, two kinds of media, one off site. Every disaster on this track is three copies in one " +
      "building, or one copy in three places, by an organisation that believed it had done this."],
  ["A job log is a record of a job finishing",
    "It is not evidence that anything can be read back. An untested backup has an unknown value, and the day you " +
      "find out is the day you needed it."],
  ["Synchronisation is not backup",
    "It copies your deletion, your encryption and your mistake to every other machine at speed, exactly as " +
      "designed. It is the most widely held wrong belief on this objective and it is held with total confidence."],
  ["A backup something can encrypt is a copy, not a backup",
    "If the destination is writable by the machines being backed up, ransomware reaches it too — and this is the " +
      "specific mechanism by which organisations with good backups lose everything."],
  ["An incremental chain is as strong as its weakest night",
    "One silent failure six weeks ago and nothing since it can be restored. Alert on individual job failures, not " +
      "just on overall status."],
  ["Measure the restore time and put it next to what the business can bear",
    "A perfect off-site backup with a thirty-hour recovery, for a business that can stop for four, is a backup " +
      "and not a recovery plan. Almost nobody has ever seen those two numbers next to each other."]
];
