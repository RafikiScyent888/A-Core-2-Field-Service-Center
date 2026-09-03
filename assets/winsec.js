/* =====================================================================
   Field Service Center — Core 2: Windows security settings, and hardening

   Objectives 2.2, "configure and apply basic Microsoft Windows OS security
   settings", and 2.7, "apply workstation security options and hardening
   techniques".

   THE DIFFERENCE BETWEEN THESE TWO IS WORTH SAYING ONCE. 2.2 is the settings
   themselves — permissions, accounts, UAC, encryption, Defender. 2.7 is the
   posture you build out of them: what the standard build does before anybody
   touches it. A technician who knows 2.2 can fix one machine. A technician
   who knows 2.7 stops the same fault arriving on four hundred.

   AND THE THING THAT MAKES BOTH OF THEM HARD: THE SETTING IS USUALLY THERE.
   BitLocker is on and the laptop's data still walked out of the building on
   a USB stick. The password policy is enforced and every password in the
   department is the season and the year. There is a lockout policy on the
   domain and none on the local accounts, which is where the spray went.
   Configuring a security setting and being secure are different achievements
   and the exam is unusually direct about the gap.

   TWO PLACES THIS TRACK WILL NOT LET A STUDENT GUESS.

     PERMISSIONS. Share and NTFS are two separate gates and traffic passes
     both. The effective permission across the network is the more
     restrictive of the two; sitting at the machine, the share is not
     involved at all. That single sentence answers most permission tickets
     and almost nobody says it out loud.

     ENCRYPTION. BitLocker protects a disk that is switched off. It does
     nothing whatsoever about a colleague reading your files on a machine
     that is running and logged in — that is permissions. Confusing the two
     is how an organisation buys encryption and gets nothing it thought it
     was buying.
   ===================================================================== */

/* =====================================================================
   What you can check
   ===================================================================== */
export const CHECKS = [
  { key: "sharentfs", where: "The share's permissions and the folder's NTFS permissions, side by side",
    sees: "Both gates at once, which is the only way this question is ever answerable.",
    blind: "What a user sitting AT the machine gets, because the share is not involved in that path at all." },
  { key: "inherit", where: "Whether inheritance is on, and where somebody broke it",
    sees: "The point in the tree where permissions stopped flowing down, and what was set explicitly instead.",
    blind: "Why it was broken. Almost always somebody solving a real problem in the fastest available way." },
  { key: "uac", where: "User Account Control — its level, and whether it is doing anything",
    sees: "Whether elevation is being consented to, and whether the prompt appears at all.",
    blind: "What has already been installed. UAC governs what happens next, not what happened last year." },
  { key: "localusers", where: "The local accounts on the machine — which exist, which are enabled, and their groups",
    sees: "Every account including the ones nobody created deliberately, and what each can do.",
    blind: "Domain accounts and their rights, which are a different list in a different place." },
  { key: "encryption", where: "What is encrypted, by what, and where the key lives",
    sees: "BitLocker, BitLocker To Go and EFS, per volume and per user, with the recovery arrangement.",
    blind: "What encryption protects against. It answers whether, not whether it helps here." },
  { key: "lockoutpol", where: "The lockout policy, and the recent failed sign-ins",
    sees: "How many failures are allowed, over what window, and which accounts have been tried lately.",
    blind: "Successful sign-ins. An attempt that worked is not a failed attempt and appears nowhere here." },
  { key: "screenlock", where: "The screen lock and timeout settings, and what the machine does when left",
    sees: "How long an unattended session stays open, and whether locking is enforced or requested.",
    blind: "Whether anybody walks past. Which is the entire question on a machine facing the public." },
  { key: "adminpw", where: "The built-in administrator account, and whether its password is unique per machine",
    sees: "Whether the account is enabled, renamed, and whether one password opens every machine in the estate.",
    blind: "Whether it has been used. That is in the event log, not here." },
  { key: "autoplay", where: "AutoRun and AutoPlay, and what happens when removable media is inserted",
    sees: "Whether the machine will act on something plugged into it without being asked.",
    blind: "What is on the media. This is about whether the machine opens the envelope by itself." },
  { key: "firmwarepw", where: "The UEFI password and the boot order",
    sees: "Whether somebody at the keyboard can change what the machine boots from.",
    blind: "Anything about the operating system, which never gets a say if the machine boots something else." },
  { key: "pwpolicy", where: "The password policy — length, complexity, expiry, history",
    sees: "Exactly what the rules force, which is also exactly what people will do and no more.",
    blind: "What the resulting passwords look like. That has to be reasoned about, and it is the whole point." },
  { key: "defender", where: "Defender's own state — real-time protection, and the firewall per profile",
    sees: "Whether the protection that ships with the machine is running, on which network profiles.",
    blind: "What got in before it was turned back on." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "mostrestrictive", label: "Across the network the more restrictive of the two permission sets wins, and here that is the share" },
  { key: "inheritbroken", label: "Inheritance was broken on this folder, so the change made above it never reached the files" },
  { key: "uacoff", label: "User Account Control is off, so everything the user runs is already elevated and nothing asks" },
  { key: "guestenabled", label: "An account nobody created for a person is enabled and requires no password" },
  { key: "nokeyrecovery", label: "The files are encrypted to a certificate that went with the profile, and no recovery agent exists" },
  { key: "unencryptedmedia", label: "The data left on removable media that nothing was encrypting" },
  { key: "nolockout", label: "There is no lockout on these accounts, so an attacker can keep guessing indefinitely" },
  { key: "sessionopen", label: "The session stays open indefinitely when the machine is left, in a place the public can reach" },
  { key: "sharedadminpw", label: "One local administrator password opens every machine in the estate" },
  { key: "autorunon", label: "The machine acts on removable media as soon as it is inserted, without being asked" },
  { key: "bootorder", label: "Anybody at the keyboard can boot the machine from their own media" },
  { key: "predictable", label: "The policy forces a change every month and nothing else, so every password is the season and the year" },
  { key: "nothingwrong", label: "This setting is correctly configured" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const WINSEC_FAULTS = [
  /* ---------------- 2.2 — the settings themselves ---------------- */
  {
    key: "mostrestrictive", part: "two permission sets, and only one of them is being read", objective: "2.2",
    hint: "They can write sitting at the server and cannot write across the network, and that one fact tells you how many gates are involved. Two sets of permissions apply over the wire \u2014 ask what happens when they disagree, and which of the two nobody has looked at.",
    check: "sharentfs", reading: "mostrestrictive",
    root: "The team can open the departmental folder over the network and cannot save into it. NTFS grants them Modify; the share grants Read. Across the network both gates apply and the more restrictive wins, so they get Read. Sitting at the server they can write perfectly, which is what has convinced everybody the permissions are fine.",
    observable: "a folder that is read-only over the network and writable when sitting at the machine that hosts it",
    symptoms: ["It won't let us save", "It works if I log on to the server itself",
      "The permissions look right"],
    fixes: "Set the share to allow what the work needs and let NTFS do the actual restricting — one gate doing the deciding, one gate out of the way. Then check every other share made from the same template.",
    wrongReflex: "add the group to NTFS again",
    wrongWhy: "NTFS is already correct and adding more there changes nothing, because the smaller of the two numbers is the one being applied. It is the natural move because NTFS is where permissions feel like they live.",
    evidence: "Modify at NTFS against Read at the share, with local access to the same folder working normally",
    prevent: "Set shares permissively and control access with NTFS as the standing rule, so there is one place to look when this comes up again",
    blame: "Folder permissions that were set up wrongly"
  },
  {
    key: "inheritbroken", part: "a folder that stopped inheriting years ago", objective: "2.2",
    hint: "The change reached everything except one folder, which means that folder stopped listening at some point. Ask what makes a subfolder ignore what is set above it, and who is still granted by the rule it kept.",
    check: "inherit", reading: "inheritbroken",
    root: "A departmental permission change was applied at the top of the tree and reached everything except one subfolder, where inheritance was broken in 2021 to solve something and never restored. That subfolder still grants the old group, which now contains people who have moved on.",
    observable: "one subfolder still open to a group everywhere else has stopped granting, after a change that reported success",
    symptoms: ["We changed the permissions weeks ago", "Everything else updated",
      "That folder's still open to them"],
    fixes: "Decide whether the explicit permissions on that folder are still needed. If not, restore inheritance and let the change flow; if they are, document why, because an undocumented broken inheritance is a permission nobody will find next time either.",
    wrongReflex: "apply the change at the top again",
    wrongWhy: "It will succeed again and reach exactly as far as it did the first time. Inheritance is off below that point, so anything applied above it stops there however many times it is applied.",
    evidence: "Inheritance disabled at that folder with explicit entries granting a group the parent no longer grants",
    prevent: "Report on broken inheritance across the shares periodically — it is invisible from above, and every instance is a change somebody thinks they made and did not",
    blame: "A permission change that did not save properly"
  },
  {
    key: "uacoff", part: "elevation that nobody is being asked about", objective: "2.2",
    hint: "Everything this user runs is already elevated, silently, and has been for years. Ask what that removes from the moment somebody opens an attachment, and what any protective product can do once the answer is yes without anybody being asked.",
    check: "uac", reading: "uacoff",
    root: "User Account Control was turned off on this build years ago because a line-of-business application prompted constantly. Everything the user runs now runs elevated, silently, including the thing they opened from an email this morning.",
    observable: "malware that installed itself as a service with no prompt of any kind, on a machine where the user is not a local administrator by title",
    symptoms: ["I didn't click yes to anything", "It never asks me about anything",
      "The old system used to prompt all the time"],
    fixes: "Turn it back on, and fix the application that prompted — usually one folder or registry key it wants to write to. Turning the prompt off to silence one application is how the machine ends up with no consent step at all.",
    wrongReflex: "the antivirus should have caught it",
    wrongWhy: "It might have. What let this run without a single question was the consent step being absent, and no scanner replaces a decision the user was never offered.",
    evidence: "UAC set to never notify on a machine where a program installed a service without any prompt",
    prevent: "Fix the application that caused the prompt rather than removing the prompt, and audit the fleet for machines where UAC is off — it is always one old fix that got copied into the build",
    blame: "Antivirus that failed to catch something"
  },
  {
    key: "guestenabled", part: "an account nobody created for a person", objective: "2.2",
    hint: "It has no password and everything done on it is attributable to nobody. Before deciding it cannot reach anything, ask what a machine on the workshop network can see \u2014 and what the audit log will be worth on the day you need it.",
    check: "localusers", reading: "guestenabled",
    root: "The shared machine in the workshop has the Guest account enabled with no password, because somebody needed a quick way to let a visitor print. It has been that way for two years and every action taken on it is attributable to nobody.",
    observable: "a shared machine with an enabled password-free account, and an audit trail that names it for everything",
    symptoms: ["It's just for visitors", "You can't get at anything from it",
      "It's always been there"],
    fixes: "Disable it and give the genuine need — a visitor who has to print — a real answer, whether that is a named shared account with a password or a print release station. Then check the rest of the estate for the same.",
    wrongReflex: "leave it, it cannot reach anything",
    wrongWhy: "It can reach the network the machine is on, and everything done from it is attributable to no one. The reason to remove it is not what it can open, it is that nothing done from it can ever be traced.",
    evidence: "The Guest account enabled with no password on a machine several people use",
    prevent: "Disable the guest account in the standard build and check for it on audit, because it comes back every time somebody needs a quick answer for a visitor",
    blame: "A machine that is not locked down properly"
  },
  {
    key: "nokeyrecovery", part: "files encrypted to a certificate that is gone", objective: "2.2",
    hint: "The files are intact and sitting where everybody can see them, so nothing is damaged. Ask what was required to READ them and what happened to it when the profile was rebuilt \u2014 and note that ownership and readability are not the same thing.",
    check: "encryption", reading: "nokeyrecovery",
    root: "The user encrypted their working folder with EFS. Their profile was rebuilt after a fault, which took the certificate with it, and no data recovery agent was ever configured. The files are intact, on a disk anybody can see, and nobody can open them.",
    observable: "a folder of files present at full size that no account on the machine can read",
    symptoms: ["The files are all still there", "It says access denied",
      "I encrypted them so they'd be safe"],
    fixes: "Look for the certificate in a backup of the old profile or an export nobody remembers making. If there is none, the files are gone and that has to be said. Then configure a recovery agent so the next one is recoverable.",
    wrongReflex: "take ownership of the folder",
    wrongWhy: "Ownership is a permissions answer to an encryption problem. An administrator can take ownership of these files immediately and still not read a byte, because the content is encrypted rather than merely denied.",
    evidence: "Files marked encrypted to a user certificate that no longer exists, with no recovery agent configured",
    prevent: "Configure a recovery agent before EFS is used by anybody, and prefer full-volume encryption for the general case — per-file encryption tied to one profile is a data-loss mechanism with good intentions",
    blame: "Files that have become corrupted"
  },
  {
    key: "unencryptedmedia", part: "encryption everywhere except where the data went", objective: "2.2",
    hint: "The laptop was encrypted and the laptop is not what was lost. Ask what full-disk encryption protects and what it has to say about a copy taken off that disk \u2014 then ask what would have travelled with the copy.",
    check: "encryption", reading: "unencryptedmedia",
    root: "Every laptop in the organisation has full-disk encryption. A case worker copied client records onto a personal USB stick to work at home, and left it on a train. The laptop was encrypted; the copy was not, and BitLocker has no opinion about copies.",
    observable: "client records lost on removable media, from an estate where every machine is fully encrypted",
    symptoms: ["But all our laptops are encrypted", "It was only a memory stick",
      "She was working at home"],
    fixes: "Report it — it is a data breach and the clock started when the train left. Then enforce encryption on removable media, so a copy onto a stick is either encrypted or refused. And ask why working at home meant copying to a stick, because that is the thing that will happen again.",
    wrongReflex: "ban USB sticks",
    wrongWhy: "It is the announcement after every incident of this kind, it is rarely enforced technically, and it does not address the reason somebody needed the files at home. The organisation is left with a rule and the same gap.",
    evidence: "Full-disk encryption on every machine, against removable media with no encryption requirement at all",
    prevent: "Require encryption on removable media by policy so an unencrypted copy is not possible, and give people a supported way to work away from the office so nothing has to be smuggled out on a stick",
    blame: "A member of staff who was careless with a memory stick"
  },

  /* ---------------- 2.7 — the posture the build ships with ---------------- */
  {
    key: "nolockout", part: "accounts an attacker can keep guessing at", objective: "2.7",
    hint: "One password, tried once against every machine, and nothing locked or alerted. Ask WHICH accounts were attacked and where the lockout policy that everybody is proud of actually applies.",
    check: "lockoutpol", reading: "nolockout",
    root: "The domain has a sensible lockout policy. The local accounts on the workstations have none, and an attacker on the network tried one common password against every machine's local administrator. No account locked, nothing alerted, and one of them opened.",
    observable: "thousands of failed local sign-ins across the estate over one night, with no account locked and no alert raised",
    symptoms: ["We do have a lockout policy", "Nobody got locked out",
      "The domain accounts are fine"],
    fixes: "Apply lockout to the local accounts as well, and alert on failure volume rather than only on lockouts. Then deal with the account that opened, on the assumption that it did.",
    wrongReflex: "make everyone change their password",
    wrongWhy: "It is the standard announcement and it addresses the wrong accounts. A forced change for every user does nothing about a local administrator account nobody signs in as and everybody has.",
    evidence: "No lockout threshold on the local accounts, against a failure count in the thousands overnight",
    prevent: "Set lockout on local accounts in the build, and alert on the RATE of failures — a spray never locks anything out when the threshold does not exist, so volume is the only signal",
    blame: "A lockout policy that is not working"
  },
  {
    key: "sessionopen", part: "a session that stays open all day", objective: "2.7",
    hint: "Stepping away constantly is the job, so any answer that depends on reception behaving differently will fail the same way next week. Ask what the machine itself should do when nobody has touched it, and how long that should take.",
    check: "screenlock", reading: "sessionopen",
    root: "The reception machine sits in the lobby and never locks. Reception staff step away constantly, which is the job, and the session stays open with the patient system on screen for anybody standing at the desk.",
    observable: "a machine in a public area displaying live records, unlocked, with nobody sitting at it",
    symptoms: ["Someone's always there", "It's only reception",
      "It'd be a nuisance to keep unlocking it"],
    fixes: "Set a short lock timeout for this machine and give the staff a fast way back in — a card or a PIN rather than a long password. Convenience is what makes a screen lock survive, and a control people resent gets defeated.",
    wrongReflex: "tell the staff to lock it when they walk away",
    wrongWhy: "It is a real instruction and it will be followed most of the time, which is the problem — this control has to work in the seconds where somebody is distracted, which is precisely when nobody remembers.",
    evidence: "No lock timeout on a machine in a public area with live records on screen",
    prevent: "Make short lock timeouts the standard for public-facing machines, and pair them with fast re-entry so the control is not the thing people work around",
    blame: "Reception staff who are not locking their machines"
  },
  {
    key: "sharedadminpw", part: "one password that opens every machine", objective: "2.7",
    hint: "One machine was compromised and four hundred are now open, with no further exploit needed. Ask what all four hundred have in common because of how they were built, and what patching would have changed about that.",
    check: "adminpw", reading: "sharedadminpw",
    root: "Every workstation was built from the same image and carries the same local administrator password. One machine was compromised, and that password now works on all four hundred. The attacker did not need a single further exploit to move across the estate.",
    observable: "an intrusion that spread from one workstation to the whole estate with no further exploitation of anything",
    symptoms: ["How did they get on all of them?", "They only clicked one thing",
      "We patch everything"],
    fixes: "Randomise the local administrator password per machine, managed centrally so it can still be retrieved when it is genuinely needed. This is the single change that most reduces how far the next incident travels.",
    wrongReflex: "patch faster",
    wrongWhy: "Patching is good and it is not what happened here. No vulnerability was used to move between machines — a valid password was, on every one of them, which is not a thing a patch addresses.",
    evidence: "An identical local administrator password across the estate, with the spread showing valid sign-ins rather than exploitation",
    prevent: "Manage per-machine local administrator passwords centrally and rotate them — shared credentials are the mechanism by which one compromised machine becomes four hundred",
    blame: "Patching that has fallen behind"
  },
  {
    key: "autorunon", part: "a machine that opens what it is handed", objective: "2.7",
    hint: "The machine ran what was on the stick without asking anybody, which is a setting behaving as documented rather than a person behaving badly. Ask what decides whether inserted media is allowed to run itself.",
    check: "autoplay", reading: "autorunon",
    root: "AutoRun is enabled on the standard build. Somebody found a USB stick in the car park and plugged it in to see whose it was, and the machine ran what was on it without asking, which is exactly what that setting means.",
    observable: "a machine compromised within seconds of removable media being inserted, with no file opened by anybody",
    symptoms: ["I didn't open anything", "I just plugged it in",
      "I was trying to find who it belonged to"],
    fixes: "Disable AutoRun and AutoPlay across the estate. Then tell people what to do with a found USB stick, because the instinct to identify the owner is decent and it needs somewhere safe to go.",
    wrongReflex: "blame the person who plugged it in",
    wrongWhy: "They did a normal thing on a machine configured to execute whatever it was handed. The setting is what turned an act of helpfulness into an intrusion, and it is the setting that is available to change.",
    evidence: "AutoRun enabled in the build, against an infection timed to the insertion of the media rather than to anybody opening anything",
    prevent: "Disable AutoRun and AutoPlay in the standard build, and give people an actual procedure for found media so the helpful instinct has somewhere to go",
    blame: "A member of staff who plugged in a stray USB stick"
  },
  {
    key: "bootorder", part: "a machine that will boot anything offered to it", objective: "2.7",
    hint: "Five minutes alone with the machine and somebody reads the disk without knowing any Windows password at all. Ask what the machine consults before Windows exists, and what is protecting that.",
    check: "firmwarepw", reading: "bootorder",
    root: "The laptops have no firmware password and boot from USB before the internal disk. Anybody with the machine for five minutes can boot their own operating system and read the disk — and on the models without encryption, that is every file.",
    observable: "a laptop whose files were read while it was out of its owner's possession, with no sign of anybody signing in",
    symptoms: ["Nobody logged in as her", "The Windows password is strong",
      "It was only out of sight for ten minutes"],
    fixes: "Set a firmware password and restrict the boot order across the fleet, and make sure encryption is genuinely on. A Windows password protects Windows, and a machine booting something else has not started Windows.",
    wrongReflex: "a stronger Windows password",
    wrongWhy: "The sign-in was never attempted. Windows was not running, and a password on an operating system that was never started is not a control that was tested.",
    evidence: "No firmware password with removable media ahead of the internal disk in the boot order",
    prevent: "Set a firmware password and lock the boot order in the build, because full-disk encryption is the other half of this and neither half works alone on a machine that leaves the building",
    blame: "A Windows password that was not strong enough"
  },
  {
    key: "predictable", part: "a policy that produces the same password everywhere", objective: "2.7",
    hint: "The policy is being obeyed exactly and the result is guessable on the second attempt. Ask what the rules actually require, what they do not require, and what a monthly forced change reliably produces in real departments.",
    check: "pwpolicy", reading: "predictable",
    root: "The policy forces a change every thirty days with a minimum of eight characters and nothing else. What the department has produced, predictably, is the season and the year with an exclamation mark, incremented monthly, and the attacker guessed it on the second try.",
    observable: "an account opened by guessing, on an estate with an enforced monthly password change",
    symptoms: ["We change them every month", "The policy's enforced",
      "It met all the requirements"],
    fixes: "Move to length over complexity, stop forcing routine rotation, screen against known-breached passwords, and put multi-factor on anything that matters. Frequent forced changes are what produce predictable passwords, which the current guidance says plainly.",
    wrongReflex: "change them every two weeks instead",
    wrongWhy: "It doubles the pressure that created the pattern. The more often somebody is made to invent a password, the more mechanical the rule they invent to do it — which is precisely how the attacker guessed the next one.",
    evidence: "A thirty-day expiry with a low minimum length and no screening, against passwords that differ from each other by a month",
    prevent: "Set a long minimum, drop scheduled expiry, screen against breached-password lists, and put the effort into multi-factor — the objective's own best practice, and the opposite of what most policies still say",
    blame: "A password policy that is not strict enough"
  }
];

/* =====================================================================
   The machine, and the readings
   ===================================================================== */
export function buildWinsec(r, fault) {
  var w = {
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    dept: r.pick(["finance", "HR", "clinical records", "operations"]),
    share: r.pick(["\\\\fileserv\\Finance", "\\\\fileserv\\Casework", "\\\\fileserv\\Contracts"]),
    folder: r.pick(["Returns", "Archive-2021", "Panel-Papers"]),
    group: r.pick(["FIN-Staff", "Casework-All", "Contracts-RW"]),
    oldGroup: r.pick(["FIN-Temps", "Project-Aurora", "Casework-2021"]),
    users: r.int(9, 34),
    machines: r.int(180, 460),
    failures: r.int(2400, 9800),
    minutes: r.int(0, 0),
    files: r.int(60, 640),
    season: r.pick(["Autumn", "Winter", "Summer"]),
    year: 2026,
    minLen: 8,
    expiryDays: 30,
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    since: r.int(2, 4)
  };
  return w;
}

export function output(G) {
  var w = G.winsec;
  var out = {
    mostrestrictive:
      "Permissions on " + w.share + "\\" + w.folder + "\n" +
      "  Share permissions . . : " + w.group + " — Read\n" +
      "  NTFS permissions  . . : " + w.group + " — Modify\n" +
      "  Effective over the network : Read (the more restrictive of the two)\n" +
      "  Effective sitting at the machine : Modify (the share is not in the path)",
    inheritbroken:
      "Inheritance — " + w.share + "\\" + w.folder + "\n" +
      "  Inherits from parent  : NO — disabled " + w.since + " years ago\n" +
      "  Explicit entries  . . : " + w.oldGroup + " — Modify\n" +
      "  Parent now grants . . : " + w.group + " only\n" +
      "  (the change applied above this folder stopped here)",
    uacoff:
      "User Account Control\n" +
      "  Level . . . . . . . . : Never notify\n" +
      "  Set in  . . . . . . . : the standard build\n" +
      "  Consequence . . . . . : an administrator's processes run elevated with no prompt\n" +
      "  Recent  . . . . . . . : a service was installed with no consent prompt recorded",
    guestenabled:
      "Local accounts — " + w.host + "\n" +
      "  Administrator . . . . : disabled\n" +
      "  " + w.who.split(" ")[1] + "  . . . . . . . . : enabled, standard user\n" +
      "  Guest . . . . . . . . : ENABLED, no password required\n" +
      "  Used  . . . . . . . . : regularly, for " + w.since + " years",
    nokeyrecovery:
      "Encryption — " + w.host + "\n" +
      "  Volume (BitLocker)  . : on\n" +
      "  Folder (EFS)  . . . . : " + w.files + " files, encrypted to a user certificate\n" +
      "  That certificate  . . : not present — the profile was rebuilt\n" +
      "  Data recovery agent . : none configured",
    unencryptedmedia:
      "Encryption across the estate\n" +
      "  Laptops (BitLocker) . : " + w.machines + " of " + w.machines + ", all encrypted\n" +
      "  Removable media . . . : no encryption requirement, no restriction\n" +
      "  The lost item . . . . : a personal USB stick holding " + w.files + " client records\n" +
      "  (BitLocker has no opinion about a copy)",
    nolockout:
      "Lockout policy, and last night\n" +
      "  Domain accounts . . . : 5 attempts, 15 minute lockout\n" +
      "  LOCAL accounts  . . . : no threshold set\n" +
      "  Failed local sign-ins : " + w.failures + " across " + w.machines + " machines\n" +
      "  Accounts locked . . . : none",
    sessionopen:
      "Screen lock — reception machine\n" +
      "  Lock on timeout . . . : not configured\n" +
      "  Session idle limit  . : none\n" +
      "  On screen just now  . : the patient record system, signed in\n" +
      "  Distance to the public counter : about a metre",
    sharedadminpw:
      "Built-in administrator account\n" +
      "  Enabled . . . . . . . : yes, on all " + w.machines + " machines\n" +
      "  Renamed . . . . . . . : no\n" +
      "  Password  . . . . . . : identical across the estate, set from the image\n" +
      "  Spread . . . . . . . : valid sign-ins, no exploitation after the first machine",
    autorunon:
      "Removable media behaviour\n" +
      "  AutoRun . . . . . . . : enabled in the standard build\n" +
      "  AutoPlay  . . . . . . : take an action automatically\n" +
      "  Timeline  . . . . . . : media inserted 14:02:11, process created 14:02:13\n" +
      "  Files opened by the user : none",
    bootorder:
      "Firmware — " + w.host + "\n" +
      "  UEFI password . . . . : not set\n" +
      "  Boot order  . . . . . : USB, then network, then the internal disk\n" +
      "  Secure Boot . . . . . : off\n" +
      "  Windows sign-in attempts during the period : none",
    predictable:
      "Password policy\n" +
      "  Minimum length  . . . : " + w.minLen + "\n" +
      "  Expiry  . . . . . . . : every " + w.expiryDays + " days, enforced\n" +
      "  Complexity  . . . . . : one upper, one number\n" +
      "  Breached-password screening : none\n" +
      "  (the opened account's previous passwords: " + w.season + w.year + "!, and the season before it)"
  }[G.fault.key];
  return out || "";
}

export function winsecTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('winsec: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var w = G.winsec;
  var hardening = String(G.fault.objective) === "2.7";
  return hardening
    ? [
      { k: "Estate", v: w.machines + " machines, one standard build", bad: false },
      { k: "Patching", v: "current — this is not a patching ticket", bad: false },
      { k: "Antivirus", v: "running, up to date, on every machine", bad: false },
      { k: "What is missing", v: "something the build should have decided before anybody touched it", bad: true },
      { k: "Blast radius", v: "decided the day the build was made, not today", bad: true }
    ]
    : [
      { k: "Machine", v: w.host, bad: false },
      { k: "Department", v: w.dept, bad: false },
      { k: "The setting exists", v: "yes, and somebody configured it deliberately", bad: false },
      { k: "The setting works", v: "exactly as documented", bad: false },
      { k: "What it does not cover", v: "the thing that actually happened", bad: true }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is configured, and configured is not the same as adequate — which is the whole of these " +
      "two objectives. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Read it again, and ask what this setting actually governs.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const WINSEC_FACTS = [
  ["Share and NTFS are two gates, and the network crosses both",
    "Over the network the effective permission is the MORE RESTRICTIVE of the two. Sitting at the machine the " +
      "share is not in the path at all, which is why a folder can be read-only remotely and writable locally. " +
      "Set shares permissively; let NTFS decide."],
  ["Inheritance is invisible from above",
    "A change applied at the top of a tree stops at the first folder where inheritance was switched off, reports " +
      "success, and leaves that folder exactly as it was. Every instance is a change somebody thinks they made."],
  ["BitLocker protects a disk that is off",
    "It does nothing about a colleague reading files on a machine that is running and logged in — that is " +
      "permissions — and nothing about a copy onto a USB stick. Encryption and access control answer different " +
      "questions and are constantly swapped for each other."],
  ["EFS without a recovery agent is a data-loss mechanism",
    "The files are encrypted to a certificate that lives in one profile. Rebuild the profile and an administrator " +
      "can take ownership of those files instantly and read none of them."],
  ["A shared local administrator password is how one machine becomes four hundred",
    "No further exploitation is needed to move across an estate that uses one password everywhere. Randomise it " +
      "per machine and manage it centrally; it is the single change that most limits the next incident."],
  ["Forced monthly changes produce Season2026!",
    "The more often somebody is made to invent a password, the more mechanical the rule they invent. Length, " +
      "breached-password screening and multi-factor are the current guidance; scheduled expiry is not."],
  ["A Windows password protects Windows",
    "A machine that boots from a stick has not started Windows, so nothing about the Windows password was ever " +
      "tested. Firmware password, locked boot order and full-disk encryption are one control in three parts."]
];
