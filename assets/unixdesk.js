/* =====================================================================
   Field Service Center — Core 2: macOS and Linux desktops

   Objectives 1.8, "explain common features and tools of the macOS/desktop
   operating system", and 1.9, "identify common features and tools of the
   Linux client/desktop operating system".

   BOTH OF THESE ARE KNOWLEDGE OBJECTIVES, AND THAT IS EXACTLY WHY THEY ARE
   BUILT AS TICKETS. "Explain" and "identify" are the two verbs a student
   revises by reading a list of tool names, recognising all of them, and
   concluding they know the objective. Then a Mac lands on the bench and the
   question is not what Time Machine is, it is which of eight things to open
   when somebody's laptop will not let them log in.

   THE FAILURE THIS TRACK IS WRITTEN AGAINST is the Windows-only technician's
   reflex, which is not ignorance — it is TRANSLATION. Reaching for the thing
   that occupies the same slot in the operating system they know, and being
   confidently wrong about what it does. FileVault is not BitLocker with a
   different logo, holding the power button on a beachballed Mac is not
   Ctrl-Alt-Delete, and a Linux permission denied is not a Windows access
   denied — it is usually correct, and reading it as a fault is how a machine
   ends up running everything as root.

   SO EVERY WRONG ANSWER ON THIS TRACK IS A REAL WINDOWS HABIT, applied to a
   machine where it does damage rather than nothing.

   THE TOOLS OFFERED ARE ALWAYS FROM THE RIGHT PLATFORM. Putting systemctl in
   front of a Mac ticket would make the answer findable by elimination, which
   teaches recognition instead of judgement.
   ===================================================================== */

/* =====================================================================
   The tools

   `where` is how you get to it, because on an unfamiliar platform knowing
   the name and not the route is most of the way to being stuck.
   ===================================================================== */
export const TOOLS = [
  /* ---- macOS ---- */
  { key: "timemachine", os: "macOS", where: "System Settings → General → Time Machine",
    sees: "When the last successful backup ran, which disk it went to, and whether that disk is still there.",
    blind: "Whether what was backed up is what matters. A green tick on the wrong volume is still a green tick." },
  { key: "filevault", os: "macOS", where: "System Settings → Privacy & Security → FileVault",
    sees: "Whether the disk is encrypted, and where the recovery key was put when it was turned on.",
    blind: "Whether anybody can actually find that key. FileVault will tell you a key exists, not that it is reachable." },
  { key: "keychain", os: "macOS", where: "Keychain Access → login keychain",
    sees: "Every credential the machine has saved, when each was changed, and whether the keychain itself is locked.",
    blind: "Whether the saved password is the CURRENT one. A stale entry looks identical to a good one until it is used." },
  { key: "privsec", os: "macOS", where: "System Settings → Privacy & Security",
    sees: "What has been allowed to run, what was blocked, and which app was refused most recently.",
    blind: "Whether the thing that was blocked deserved to be. It reports the decision, not the judgement behind it." },
  { key: "spotlight", os: "macOS", where: "System Settings → Spotlight → Search Privacy",
    sees: "Which volumes and folders have been excluded from the index, and whether indexing is still running.",
    blind: "Whether the file exists. An index that has been told to skip a disk reports nothing, exactly like an empty disk." },
  { key: "activitymon", os: "macOS", where: "Activity Monitor → CPU, sorted by usage",
    sees: "What is actually consuming the machine, by process, live — and lets you end that one thing.",
    blind: "Why it is doing it. Ending a process stops the symptom and tells you nothing about the cause." },
  { key: "diskutil", os: "macOS", where: "Disk Utility → First Aid",
    sees: "Whether the volume's structure is sound, and repairs it where it is not.",
    blind: "Everything that is not the file system. It is the Mac equivalent of the check people run when they have run out of ideas." },
  { key: "console", os: "macOS", where: "Console → the machine's own log stream",
    sees: "Everything the system is saying, live, including the errors nothing shows the user.",
    blind: "Nothing — which is the problem. It shows so much that it answers a vague question with a wall." },

  /* ---- Linux ---- */
  { key: "df", os: "Linux", where: "df -h, then du -sh on what it points at",
    sees: "How full each mounted file system is, and then which directory inside it is responsible.",
    blind: "Deleted files a running process is still holding open, which occupy space that df counts and du cannot find." },
  { key: "systemctl", os: "Linux", where: "systemctl status <service>",
    sees: "Whether the service is running, enabled at boot, and the last few lines of why it stopped.",
    blind: "Anything before this boot. For that you want the journal, which keeps what the status summary has already scrolled past." },
  { key: "journalctl", os: "Linux", where: "journalctl -u <service> -b",
    sees: "Everything that service has said this boot, in order, including the line before it gave up.",
    blind: "What a service never got as far as saying. A unit that failed to parse its own config may say very little." },
  { key: "lsl", os: "Linux", where: "ls -l on the file, and id on the user",
    sees: "Owner, group and mode on one side; which groups the user is actually in on the other. The answer is the gap between them.",
    blind: "Anything above the file — a directory the user cannot traverse refuses a file they can perfectly well read." },
  { key: "fstab", os: "Linux", where: "cat /etc/fstab, and lsblk beside it",
    sees: "What the machine is told to mount at boot, from where, and whether those devices exist.",
    blind: "Whether it worked. This is the instruction, not the outcome; the outcome is in the journal." },
  { key: "groups", os: "Linux", where: "id, and getent group sudo",
    sees: "Exactly which groups this account belongs to, and who is in the administrative one.",
    blind: "What the account is permitted to do beyond group membership, which can be granted more narrowly elsewhere." },
  { key: "apt", os: "Linux", where: "the package manager's own output, read in full",
    sees: "What it wants to install, remove or hold back, and which dependency it cannot satisfy.",
    blind: "Whether doing what it suggests is safe. It will happily offer to remove half the desktop to resolve one conflict." },
  { key: "top", os: "Linux", where: "top, sorted by CPU",
    sees: "What is consuming the machine right now, by process and by user.",
    blind: "Anything that has already finished. A machine that was slow an hour ago looks perfectly healthy here." }
];

export function toolByKey(k) {
  return TOOLS.filter(function (t) { return t.key === k; })[0] || null;
}

/* What the tool's output MEANS. The second graded call. */
export const READINGS = [
  { key: "nobackup", label: "The last successful backup is months old, and the disk it used is not attached" },
  { key: "keyunescrowed", label: "The disk is encrypted and the recovery key was never recorded anywhere the organisation can reach" },
  { key: "stalecred", label: "A saved credential is the OLD password, and it is being offered on every attempt" },
  { key: "blockedapp", label: "The app was refused because it is unsigned, and the refusal is recorded" },
  { key: "excluded", label: "The volume has been excluded from the index, so search is not looking at it at all" },
  { key: "oneprocess", label: "A single process is holding the machine; everything else is idle" },
  { key: "fullroot", label: "The root file system is full, and one directory accounts for nearly all of it" },
  { key: "unitfailed", label: "The service failed to start, and the log names the line of config it choked on" },
  { key: "notinGroup", label: "The account is simply not in the group that grants it, and the refusal is correct" },
  { key: "wrongowner", label: "The file's owner and mode do not permit this user, and that is the file's fault rather than the user's" },
  { key: "badfstab", label: "An entry names a device that does not exist, and the boot stopped waiting for it" },
  { key: "heldback", label: "The package manager is refusing because a dependency cannot be satisfied, and it says which" },
  { key: "nothingwrong", label: "Nothing in this output is abnormal" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const UNIXDESK_FAULTS = [
  /* ---------------- 1.8 — macOS ---------------- */
  {
    key: "tmnobackup", part: "a backup that stopped months ago", objective: "1.8",
    hint: "The backup software is installed, configured and reporting nothing, and it last succeeded months ago. Ask what it was pointed AT and where that thing physically is now \u2014 the desk was rearranged in the same period.",
    os: "macOS", tool: "timemachine", reading: "nobackup",
    root: "Time Machine last completed a backup months ago. The external disk it was pointed at was unplugged when the desk was rearranged and never plugged back in, and the machine has been reminding nobody ever since.",
    observable: "a laptop with a failed disk and a backup history that stops long before the work that matters",
    symptoms: ["It's been backing up the whole time", "There's a little icon at the top",
      "I've never had a problem with it"],
    fixes: "Recover what can be recovered first, then put the backup somewhere that cannot be unplugged by rearranging a desk — a network destination, or a disk that lives with the machine. Then check that a restore actually works, because a backup nobody has restored from is a hope.",
    wrongReflex: "the recovery software",
    wrongWhy: "No recovery tool invents data that was never copied. The machine is not failing to restore a backup, it is failing to have one, and every hour spent on recovery software is an hour not spent telling the customer the truth.",
    evidence: "A last-successful-backup date months old, against a destination disk that is not attached",
    prevent: "Back up to somewhere that does not depend on somebody remembering a cable, and alert on machines whose last backup is over a week old",
    blame: "Recovery software that is not working properly"
  },
  {
    key: "fvlocked", part: "an encrypted disk with no reachable key", objective: "1.8",
    hint: "The data is not lost, damaged or deleted; it is unreadable, which is the encryption doing exactly what it was turned on to do. Ask what the one thing is that can open it besides the password, and what happened to that when the machine was set up.",
    os: "macOS", tool: "filevault", reading: "keyunescrowed",
    root: "FileVault was turned on by the user when the machine was set up, and the recovery key was shown once and written down nowhere. The user has forgotten the password. The data is intact, encrypted, and unreachable by anybody including its owner.",
    observable: "a machine that will not accept the only password its owner remembers, with an encrypted disk and no recorded key",
    symptoms: ["I know my password", "It worked on Friday",
      "Can't you just reset it like you do on Windows?"],
    fixes: "Establish whether the key was escrowed anywhere at all — the organisation's management system, an Apple account, or a printout. If it was not, the honest answer is that the data is gone and the machine can be erased and rebuilt. Say that plainly and early.",
    wrongReflex: "reset the password",
    wrongWhy: "A password reset on an encrypted volume gives you a machine you can log into and a disk you still cannot read. On Windows with an administrator to hand this reflex is right often enough to be a habit, and here it destroys the last chance of the user remembering the real one.",
    evidence: "FileVault reported on, with no recovery key recorded in any place the organisation controls",
    prevent: "Turn encryption on centrally so the key is escrowed at the moment it is created — an encrypted disk whose key lives on a sticky note is not really encrypted, and one whose key lives nowhere is a disk you have thrown away",
    blame: "A password that has stopped working"
  },
  {
    key: "keychainstale", part: "a saved password that is the old one", objective: "1.8",
    hint: "Something is offering the OLD password to the server over and over, which is why the account keeps locking \u2014 the user is not typing it. Ask what on a Mac stores credentials on the user's behalf and was never told about last week's change.",
    os: "macOS", tool: "keychain", reading: "stalecred",
    root: "The user changed their account password on a Windows machine last week. The Mac's login keychain still holds the previous one and offers it to the mail server every few minutes, which is what is prompting them and what is locking the account out.",
    observable: "a machine that prompts for the same password repeatedly and locks the account out shortly afterwards",
    symptoms: ["It keeps asking me for my password", "I type it in and it asks again",
      "My account keeps getting locked"],
    fixes: "Update the stored item in the keychain — or delete it and let it be saved fresh on the next successful connection. Then find every other thing holding the old one, because a phone is usually doing the same.",
    wrongReflex: "reset the password again",
    wrongWhy: "Another reset gives the keychain a third password to be wrong about, and the account will lock again within the hour. The credential being rejected is not the one the user is typing.",
    evidence: "A keychain item whose modification date is older than the password change, being offered repeatedly",
    prevent: "When a password changes, name the places that store it — mail on the phone, the keychain, the saved wireless — as part of the change rather than as a fault report the next day",
    blame: "An account that keeps locking itself"
  },
  {
    key: "gatekeeper", part: "an unsigned application being refused", objective: "1.8",
    hint: "The refusal happened once, in a dialog that was dismissed, and it names why. This protection is working, so ask what it checks about an application before it will run one \u2014 and what a small vendor might not have done.",
    os: "macOS", tool: "privsec", reading: "blockedapp",
    root: "The department's plotter utility comes from a small vendor and is not signed by an identified developer. macOS refused to open it and said so once, in a dialog the user dismissed. The protection is doing precisely its job.",
    observable: "one application that refuses to open on every Mac in the department, while everything else runs",
    symptoms: ["It just bounces and disappears", "It worked on the old machines",
      "The supplier says it's fine"],
    fixes: "Allow that specific application, from the Privacy & Security page, having first confirmed with the vendor that the copy you have is the copy they published. One application, allowed deliberately, with the decision recorded.",
    wrongReflex: "turn the protection off entirely",
    wrongWhy: "Allowing anything from anywhere fixes this application and every future piece of malware the user is talked into downloading. It is the Windows habit of switching off the thing that is complaining, applied where the thing complaining is the only judgement the machine has.",
    evidence: "A block recorded against that one application for being unsigned, on machines where everything signed opens normally",
    prevent: "Get the vendor to sign and notarise their build, and until they do, allow it by management policy rather than by switching the protection off on each machine",
    blame: "An application that is not compatible with these machines"
  },
  {
    key: "spotlightvol", part: "a volume the index was told to skip", objective: "1.8",
    hint: "The files are there and search reports nothing, silently and consistently, for one volume only. Ask what list a volume can be put on that tells search to leave it alone, and who would have done that during a migration.",
    os: "macOS", tool: "spotlight", reading: "excluded",
    root: "The shared project volume was added to Spotlight's privacy list, probably to stop it churning during a migration. Search now returns nothing from it, correctly and silently, and the files are all there.",
    observable: "a search that returns nothing from one volume while finding everything on the internal disk",
    symptoms: ["Search is broken on this Mac", "I can open the file if I click through to it",
      "It finds things on my desktop fine"],
    fixes: "Take the volume off the privacy list and let it index. Warn the user it will be incomplete for a while, because a half-built index looks exactly like the fault they just reported.",
    wrongReflex: "reinstall the operating system",
    wrongWhy: "A rebuild produces a machine whose search works, having spent a day, and teaches nobody that there is a list of places search has been told to ignore. It is the reimage reflex on a platform where it costs more.",
    evidence: "The volume present in Spotlight's privacy list, on a machine that searches every other location correctly",
    prevent: "Record exclusions when they are made and review them at the end of whatever caused them, because an exclusion added for a migration outlives the migration by years",
    blame: "A search feature that has stopped working"
  },
  {
    key: "beachball", part: "one process holding the whole machine", objective: "1.8",
    hint: "One application is stuck and the machine under it is idle, so nothing here is overloaded. The more urgent half of this ticket is the corruption \u2014 ask what the user has been doing three times a week to escape, and what that does to open files.",
    os: "macOS", tool: "activitymon", reading: "oneprocess",
    root: "One application is pinned and unresponsive; the machine underneath it is idle. The user has been holding the power button to get out of it, three times a week, and the file corruption they are now also reporting is the consequence of that rather than of the original fault.",
    observable: "a machine that freezes in one application while everything else continues, followed by files that will not open",
    symptoms: ["The whole thing locks up", "I have to hold the button in",
      "Now some of my files won't open either"],
    fixes: "End that one process — from Activity Monitor, or Force Quit — and leave the machine running. Then find out why it hangs. And stop the power-button habit, because that is what is damaging the files.",
    wrongReflex: "hold the power button",
    wrongWhy: "It works, which is the whole trouble. Cutting power to a machine mid-write is how the second fault got created, and the user has been taught to do it by every time it appeared to help.",
    evidence: "One process unresponsive at high CPU with the rest of the machine idle, on a machine whose file damage began after the freezes",
    prevent: "Show the user Force Quit and Activity Monitor before you leave. The habit is the fault worth fixing; the application hang is just the thing that started it",
    blame: "A machine that keeps freezing completely"
  },

  /* ---------------- 1.9 — the Linux client desktop ---------------- */
  {
    key: "fullroot", part: "a root file system with nothing left", objective: "1.9",
    hint: "Several unrelated things started failing at once, and the common factor is that each of them needed to WRITE. Ask what fills up when a service starts complaining every few seconds and nothing is trimming what it writes.",
    os: "Linux", tool: "df", reading: "fullroot",
    root: "The root file system is full. A log directory has grown to fill it, because a service has been writing an error every few seconds since a configuration change and nothing is rotating it. Everything that needs to write anything is now failing, in unrelated-looking ways.",
    observable: "a desktop where saving fails, the session will not start cleanly, and half a dozen unconnected things break at once",
    symptoms: ["Everything's broken", "It won't let me save anything",
      "It started this morning, all at once"],
    fixes: "Find the directory that grew, deal with what is filling it rather than only with the size, and get rotation working. Deleting the logs buys hours; fixing what is writing them is the ticket.",
    wrongReflex: "add a bigger disk",
    wrongWhy: "More space delays the same failure. Something is writing an error several times a second, and it will fill whatever it is given — the size of the disk was never the variable.",
    evidence: "The root file system at capacity with one log directory accounting for nearly all of it, growing while you watch",
    prevent: "Alert on file systems above 85% and make sure log rotation is actually configured for the services this build runs — a full disk presents as six unrelated faults and gets diagnosed six times",
    blame: "A machine that has generally stopped working"
  },
  {
    key: "unitfailed", part: "a service that will not start after an edit", objective: "1.9",
    hint: "It was edited yesterday and has not started since, and the reboot is a coincidence standing where a cause should be. Ask what the service says about ITSELF when you ask it, and read as far as the line it names.",
    os: "Linux", tool: "systemctl", reading: "unitfailed",
    root: "The service was edited yesterday and has not started since. It fails immediately, and its status output names the line of configuration it could not parse. Nobody has read that far, because the machine also happened to be rebooted and the reboot got the blame.",
    observable: "a service that fails within a second of every start attempt, on a machine that is otherwise entirely healthy",
    symptoms: ["It stopped working after the reboot", "The reboot broke it",
      "It's been fine for two years"],
    fixes: "Read the status output to the end, correct the line it names, and start it. Then find out why a configuration change went out without being tested, because that is the fault that will recur.",
    wrongReflex: "reboot it again",
    wrongWhy: "The reboot is the thing that exposed the change, not the thing that caused it. The service would have failed at the next restart whenever that came, and rebooting a second time produces the same second of failure.",
    evidence: "A service failing within a second of each start, with its own status output naming the configuration line",
    prevent: "Validate configuration before it is deployed and restart the service at the time of the change, so the failure lands next to the edit instead of next to a reboot weeks later",
    blame: "A reboot that has broken something"
  },
  {
    key: "notsudo", part: "an account that is not in the admin group", objective: "1.9",
    hint: "Nothing is broken and nothing is misconfigured \u2014 the refusal is correct, and the fix is a decision rather than a repair. Ask what membership grants administrative rights here, and who is supposed to authorise adding somebody to it.",
    os: "Linux", tool: "groups", reading: "notinGroup",
    root: "The new starter cannot run anything administrative. They are not in the group that grants it, which is correct — nobody added them, because nobody decided they should be added. The system is refusing them exactly as designed.",
    observable: "a user refused on every administrative command, on a machine where the same commands work for their colleagues",
    symptoms: ["It says I'm not allowed", "It works for Priya",
      "Just give me admin like on my old machine"],
    fixes: "Decide whether this person should have it, get that decision from whoever owns it, and then add them to the group. The technical step is ten seconds; the part that matters is that somebody with the authority to say yes said yes.",
    wrongReflex: "run everything as root instead",
    wrongWhy: "Logging in as root removes the refusal and the reason for it in one move, and leaves a desktop where every mistake is unrecoverable. It is the Windows habit of clicking through the prompt, on a system where the prompt is the last line of defence.",
    evidence: "The account absent from the administrative group, on a machine where members of that group are not refused",
    prevent: "Make group membership part of the joining process, so this arrives as a request before the person starts rather than as a fault on their first morning",
    blame: "A user account that was set up wrongly"
  },
  {
    key: "permdenied", part: "a file whose owner and mode refuse this user", objective: "1.9",
    hint: "The refusal is correct: the files arrived carrying an owner and a mode from somewhere else. Ask what would give the department the access it needs WITHOUT giving it to everybody who can reach the machine.",
    os: "Linux", tool: "lsl", reading: "wrongowner",
    root: "Files copied from a removable disk carry the owner and mode they had there. The department cannot write to them, and the refusal is correct: the files belong to somebody else and permit nobody else to write.",
    observable: "a folder of files that everybody can read and nobody can edit, alongside files created locally that work normally",
    symptoms: ["It says permission denied", "I can open it, I just can't save it",
      "The new ones are fine"],
    fixes: "Set ownership and mode to match what the department needs — typically a shared group with group write — rather than making them world-writable. And fix the copying step, because the next batch will arrive the same way.",
    wrongReflex: "make everything readable and writable by everyone",
    wrongWhy: "chmod 777 clears the symptom and every access control on the folder with it, permanently, on files nobody will ever revisit. It is the single most repeated piece of damage done by technicians who learned on Windows.",
    evidence: "Owner and mode on the copied files permitting only their original owner, against locally created files that behave normally",
    prevent: "Copy with the ownership and mode the destination needs, or fix them as part of the copy, so a removable disk cannot dictate permissions on a shared folder",
    blame: "Files that were copied across corrupted"
  },
  {
    key: "badfstab", part: "a mount entry naming a device that is gone", objective: "1.9",
    hint: "The machine is not failing to boot, it is waiting for something and then giving up, which is a different fault with a much smaller fix. Ask what list it consults at boot time about disks, and whether everything on that list still exists.",
    os: "Linux", tool: "fstab", reading: "badfstab",
    root: "An entry in the boot-time mount table names a disk that was removed. The machine waits for it, gives up, and drops to an emergency prompt — which reads, to everybody who sees it, as a machine that will not boot.",
    observable: "a machine that stops at a maintenance prompt on every boot, on hardware that is entirely healthy",
    symptoms: ["It won't boot any more", "It's asking for a root password",
      "We took the old drive out last week"],
    fixes: "Correct or comment out the entry, mark genuinely optional mounts as such, and reboot to prove it. Then say plainly that the machine was never broken, so nobody quietly replaces it.",
    wrongReflex: "reinstall the operating system",
    wrongWhy: "A rebuild fixes it, loses everything on the machine, and takes a day — for one wrong line in one file that the emergency prompt exists specifically to let you edit. The prompt is the recovery tool, and it looks like the fault.",
    evidence: "A mount entry naming a device that is absent from the block-device list, with the boot stopping while it waits for it",
    prevent: "Mark non-essential mounts as optional so their absence delays nothing, and take the entry out at the same time as the disk rather than later",
    blame: "A machine that will not boot at all"
  },
  {
    key: "pkgheld", part: "an install refused by a dependency", objective: "1.9",
    hint: "The manager is explaining itself clearly and then proposing something enormous. Read what it says it cannot satisfy and where the conflicting version came from \u2014 accepting the proposal is agreeing to a fix nobody has sized.",
    os: "Linux", tool: "apt", reading: "heldback",
    root: "The package will not install because a dependency cannot be satisfied — something already on the machine, from a third-party repository, conflicts with the version it needs. The manager says exactly this, and then offers to remove a large part of the desktop to resolve it.",
    observable: "an installation that refuses cleanly, naming a conflict, and offers a removal list far larger than what was asked for",
    symptoms: ["It won't install", "It says something about dependencies",
      "Shall I just say yes to the removal?"],
    fixes: "Read what it proposes before agreeing to any of it. Resolve the conflict at its source — the third-party repository — rather than accepting a removal list with the desktop environment in it.",
    wrongReflex: "accept whatever it offers to remove",
    wrongWhy: "It is not a warning that can be clicked past. The manager is describing what it would have to destroy, and saying yes has ended more Linux desktops than any fault on this track.",
    evidence: "A named unsatisfiable dependency, against a proposed removal list containing packages nothing asked to touch",
    prevent: "Keep third-party repositories to what is genuinely needed and pin them, because most dependency conflicts on a client desktop arrive from outside the distribution",
    blame: "A package manager that is not working properly"
  }
];

/* =====================================================================
   The machine, and the output
   ===================================================================== */
export function buildUnixdesk(r, fault) {
  var u = {
    host: (fault.os === "macOS" ? "MBP-" : "LNX-") + r.int(1000, 9999),
    os: fault.os,
    release: fault.os === "macOS"
      ? r.pick(["macOS 14 Sonoma", "macOS 15 Sequoia"])
      : r.pick(["Ubuntu 22.04 LTS", "Ubuntu 24.04 LTS", "Fedora Workstation 40"]),
    months: r.int(4, 19),
    volume: r.pick(["Projects", "Studio-Share", "Archive-2019"]),
    app: r.pick(["PlotterUtil", "SurveyBridge", "KilnControl"]),
    vendor: r.pick(["Marchant Instruments", "Halden Systems", "Orrell Design"]),
    proc: r.pick(["InDesign", "Sketch", "Ableton Live", "Final Cut Pro"]),
    cpu: r.int(96, 100),
    service: r.pick(["nginx", "cups", "postgresql", "smbd"]),
    line: r.int(11, 84),
    logdir: r.pick(["/var/log/journal", "/var/log/" , "/var/lib/app/logs"]),
    logGb: r.int(38, 210),
    diskGb: r.pick([64, 120, 250]),
    dev: r.pick(["/dev/sdb1", "/dev/sdc2", "UUID=9f2c-41ab"]),
    mount: r.pick(["/mnt/archive", "/srv/old-data", "/media/backup"]),
    pkg: r.pick(["libreoffice", "gimp", "wireshark", "virtualbox"]),
    dep: r.pick(["libssl3", "python3-gi", "libqt5core5a"]),
    removes: r.int(41, 188),
    user: r.pick(["j.okafor", "s.beaumont", "r.iqbal", "t.nowak"]),
    colleague: r.pick(["Priya", "Dan", "Marta"]),
    files: r.int(60, 900)
  };
  u.logPct = 100;
  u.freeMb = r.int(0, 12);
  return u;
}

/* The output the RIGHT tool produces on this ticket. */
export function output(G) {
  var u = G.unixdesk;
  var out = {
    tmnobackup:
      "Time Machine\n" +
      "  Latest backup . . . . : " + u.months + " months ago\n" +
      "  Backup disk . . . . . : “TM-Backup” — not connected\n" +
      "  Next backup . . . . . : when the disk is connected\n" +
      "  (the menu bar icon has been showing this the whole time)",
    fvlocked:
      "Privacy & Security → FileVault\n" +
      "  FileVault . . . . . . : On\n" +
      "  Encrypted by  . . . . : the user, at first setup\n" +
      "  Recovery key  . . . . : created — shown once, not escrowed\n" +
      "  Institutional key . . : none on this machine",
    keychainstale:
      "Keychain Access → login\n" +
      "  Item . . . . . . . . : Exchange account (" + u.user + ")\n" +
      "  Kind . . . . . . . . : Internet password\n" +
      "  Modified . . . . . . : 9 days ago\n" +
      "  (the account password was changed 4 days ago, on a Windows machine)",
    gatekeeper:
      "Privacy & Security\n" +
      "  “" + u.app + "” was blocked from use because it is not from an\n" +
      "  identified developer.                       [ Open Anyway ]\n" +
      "  Allow applications from . : App Store and identified developers\n" +
      "  (published by " + u.vendor + ", unsigned)",
    spotlightvol:
      "Spotlight → Search Privacy\n" +
      "  Prevent Spotlight from searching these locations:\n" +
      "    " + u.volume + "  (volume)\n" +
      "  Indexing . . . . . . : complete\n" +
      "  (every other location indexes and searches normally)",
    beachball:
      "Activity Monitor — CPU, sorted by usage\n" +
      "  " + u.proc + "        " + u.cpu + "%   (Not Responding)\n" +
      "  WindowServer      3%\n" +
      "  kernel_task       2%\n" +
      "  Idle             " + (100 - u.cpu - 5) + "%\n" +
      "  (the machine underneath it is doing nothing)",
    fullroot:
      "$ df -h /\n" +
      "  Filesystem  Size  Used Avail Use% Mounted on\n" +
      "  /dev/sda2   " + u.diskGb + "G  " + u.diskGb + "G  " + u.freeMb + "M 100% /\n" +
      "$ du -sh " + u.logdir + "\n" +
      "  " + u.logGb + "G   " + u.logdir + "\n" +
      "  (and still growing)",
    unitfailed:
      "$ systemctl status " + u.service + "\n" +
      "  Active: failed (Result: exit-code)\n" +
      "  Process: ExecStart=… (code=exited, status=1/FAILURE)\n" +
      "  " + u.service + ": unknown directive on line " + u.line + " of its configuration\n" +
      "  (failed 0.4s after each start attempt)",
    notsudo:
      "$ id " + u.user + "\n" +
      "  uid=1043(" + u.user + ") gid=1043(" + u.user + ") groups=1043(" + u.user + "),100(users)\n" +
      "$ getent group sudo\n" +
      "  sudo:x:27:" + u.colleague.toLowerCase() + ",admin-svc\n" +
      "  (the account is not in it)",
    permdenied:
      "$ ls -l\n" +
      "  -rw-r--r--  1 1005 1005   " + u.files + "  return-2024.ods\n" +
      "  -rw-r--r--  1 1005 1005   " + (u.files + 40) + "  return-2023.ods\n" +
      "  -rw-rw-r--  1 " + u.user + " finance  " + (u.files + 12) + "  notes-local.ods\n" +
      "  (uid 1005 does not exist on this machine)",
    badfstab:
      "$ cat /etc/fstab\n" +
      "  " + u.dev + "   " + u.mount + "   ext4   defaults   0 2\n" +
      "$ lsblk\n" +
      "  sda    " + u.diskGb + "G\n" +
      "  └─sda2  " + u.diskGb + "G  /\n" +
      "  (" + u.dev + " is not present)",
    pkgheld:
      "$ install " + u.pkg + "\n" +
      "  The following packages have unmet dependencies:\n" +
      "    " + u.pkg + " : Depends: " + u.dep + " but it is not going to be installed\n" +
      "  The following packages will be REMOVED:\n" +
      "    " + u.removes + " packages, including the desktop environment\n" +
      "  Do you want to continue? [Y/n]"
  }[G.fault.key];
  return out || "";
}

/* Five tools offered, all from the platform the ticket is on. Offering a
   Linux command in front of a Mac would make the answer findable by
   elimination, which grades recognition instead of judgement. */
export function unixdeskTools(G, shuffle) {
  var here = TOOLS.filter(function (t) { return t.os === G.fault.os; });
  var right = here.filter(function (t) { return t.key === G.fault.tool; });
  if (!right.length) {
    throw new Error('unixdesk: fault "' + G.fault.key + '" names tool "' + G.fault.tool +
      '", which is not a ' + G.fault.os + " tool.");
  }
  var wrong = shuffle(here.filter(function (t) { return t.key !== G.fault.tool; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (t) {
    var iso = t.key === G.fault.tool;
    return {
      key: t.key, label: t.where, mins: iso ? 2 : 3, isolating: iso,
      result: iso ? output(G) : t.blind
    };
  });
}

export function machineRows(G) {
  var u = G.unixdesk;
  return [
    { k: "Host name", v: u.host, bad: false },
    { k: "Operating system", v: u.release, bad: false },
    { k: "Managed", v: G.fault.os === "macOS"
      ? "enrolled, but the fault predates enrolment"
      : "built from the department's own image", bad: false },
    { k: "Who else has it", v: "nobody — this is one machine", bad: false },
    { k: "Your platform", v: "you support Windows all day and this is not Windows", bad: true }
  ];
}

export function correctTool(fault) { return fault.tool; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is abnormal, and it is the whole ticket. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this output says. " + fault.wrongWhy +
    " Read it again, on its own terms rather than by what the same words would mean on Windows.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const UNIXDESK_FACTS = [
  ["The reflex is translation, not ignorance",
    "Nobody fails these two objectives by not having heard of Time Machine. They fail by reaching for whatever " +
      "occupies the same slot in Windows and being confidently wrong about what it does."],
  ["chmod 777 is not a fix",
    "It clears the symptom and every access control on the folder with it, permanently, on files nobody will " +
      "revisit. Set the ownership and the group the work actually needs instead."],
  ["Permission denied is usually correct",
    "On Linux the refusal is normally the system working. Ask whether this account SHOULD have it and get that " +
      "decided — running as root removes the refusal and the reason for it at the same time."],
  ["An emergency prompt is a recovery tool",
    "A machine that stops at a maintenance prompt because one line of the mount table names a disk that is gone " +
      "is not a machine that will not boot. The prompt exists so you can fix that line."],
  ["Encryption without an escrowed key is a disk you have thrown away",
    "FileVault will confirm a recovery key exists. It cannot tell you whether anybody can reach it, and a key " +
      "shown once at setup and written down nowhere is the same as no key at all."],
  ["Holding the power button is the second fault",
    "It ends the freeze, so the user learns to do it, and cutting power mid-write is what damages the files they " +
      "report a fortnight later. End the one process instead — the machine underneath it is idle."],
  ["Read what the package manager proposes",
    "It is not a warning to click past. When it offers to remove a hundred and eighty packages to resolve one " +
      "conflict, it is telling you precisely what saying yes would cost."]
];
