/* =====================================================================
   Field Service Center — Core 2: troubleshooting PC security problems

   Objective 3.4, "troubleshoot common personal computer (PC) security
   issues".

   THIS IS THE OBJECTIVE ABOUT SYMPTOMS THAT LOOK THE SAME AND ARE NOT. Its
   own list is deliberately ambiguous: pop-ups, certificate warnings,
   redirection, desktop alerts, false alerts about protection, altered or
   renamed files, unwanted notifications, and update failures. Every single
   one of those has an innocent explanation that is common, and a malicious
   explanation that is serious, and they present identically at the desk.

   SO THE SKILL BEING GRADED IS DISCRIMINATION, NOT DETECTION. Two tickets
   here are a user reporting that files have been renamed. One is the first
   hour of a ransomware event. The other is a sync client that has hit a
   conflict and appended a machine name to forty files, which is a nuisance
   and nothing else. A technician who treats both as the first will
   quarantine a department for no reason; one who treats both as the second
   will lose a day of the business.

   THE OTHER HALF: WHAT THE CLEAN-UP LEFT BEHIND. Several of these are
   machines that were cleaned successfully and are still not right — a proxy
   the malware set that removal did not clear, a hosts file still pointing
   the update servers at nowhere, a certificate still in the trusted root
   store. The infection is gone and its configuration is not, which is the
   most commonly missed half of a removal.

   ONE STANDING RULE ON THIS TRACK: A WARNING THAT ARRIVES WITH A PHONE
   NUMBER IS NOT FROM YOUR COMPUTER.
   ===================================================================== */

export const CHECKS = [
  { key: "notifperms", where: "What has been granted permission to raise notifications",
    sees: "Every site and application allowed to push a notification, and when it was granted.",
    blind: "What they will say. Permission is the mechanism; the content is whatever the holder likes." },
  { key: "installed", where: "What has been installed, and when, and alongside what",
    sees: "The installation dates, which cluster — one deliberate install and three that came with it.",
    blind: "Whether any of it is malicious. Bundled and unwanted is not the same as hostile, and the objective distinguishes." },
  { key: "filetimeline", where: "What happened to the files — by timestamp, and by which process",
    sees: "The order things changed in and what did the changing, which is what separates the two explanations.",
    blind: "What the files contain now, which needs opening one." },
  { key: "syncclient", where: "The synchronisation client's own status and conflict record",
    sees: "Conflicts, renames and duplicates it has created, with its reasons, which are mundane and documented.",
    blind: "Anything that is not the sync client. It reports only its own work." },
  { key: "proxyset", where: "The proxy configuration, and whether anything is set at the system level",
    sees: "What was set, at which level, and whether removal cleared it.",
    blind: "Why. This is residue, and residue does not explain itself." },
  { key: "hostsfile", where: "The hosts file, and what it overrides",
    sees: "Names being answered locally with addresses of somebody's choosing, including update and security servers.",
    blind: "DNS itself, which is the other place the same trick is played." },
  { key: "dnscfg", where: "Which DNS servers this machine is using, and what they answer",
    sees: "Whether resolution has been pointed somewhere, and what that somewhere returns for ordinary names.",
    blind: "Anything in the browser, which can redirect without touching resolution at all." },
  { key: "rootstore", where: "The trusted root certificate store",
    sees: "Every authority this machine will believe, including anything added that should not be there.",
    blind: "What is being intercepted. The certificate is the capability." },
  { key: "updatelog", where: "The update service, and what is stopping it",
    sees: "Whether it is running, whether it is reaching anything, and the specific error it is failing on.",
    blind: "Whether it was stopped deliberately, which is the question that matters here." },
  { key: "localadmins", where: "The local accounts and who is in the administrators group",
    sees: "Accounts nobody created, and membership nobody granted, with creation dates.",
    blind: "What they have done. That is the event log." },
  { key: "persistence", where: "What is set to run automatically — tasks, services, run keys",
    sees: "Everything scheduled to start, including the entry that puts it all back an hour after you leave.",
    blind: "Whether it is malicious. Plenty of legitimate software lives here too." },
  { key: "avstate", where: "The protection product's own state and its recent history",
    sees: "Whether it is running, current, and what it has actually reported — as opposed to what is on screen.",
    blind: "Anything it never saw. A clean history is not the same as a clean machine." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "sitenotifs", label: "A website was granted permission to raise notifications, and it is using it" },
  { key: "bundledpup", label: "It came bundled with something the user installed deliberately, on the same day" },
  { key: "encrypting", label: "Files are being rewritten in order by one process — this is happening now" },
  { key: "syncconflict", label: "The synchronisation client renamed them, said so, and this is a conflict rather than an attack" },
  { key: "proxyresidue", label: "The malware is gone and the proxy it set is still there" },
  { key: "hostsblocked", label: "The hosts file is answering the update and security names with nowhere" },
  { key: "dnschanged", label: "Name resolution has been pointed at a server of somebody else's choosing" },
  { key: "roguecert", label: "An authority has been added to the trusted store, so intercepted traffic looks fine" },
  { key: "svcstopped", label: "The update service has been disabled rather than being broken" },
  { key: "newadmin", label: "An account nobody created is in the administrators group" },
  { key: "reinstalls", label: "Something scheduled is putting it back, which is why cleaning it keeps not working" },
  { key: "avlying", label: "The alert is not from the protection product — the real one has nothing to say" },
  { key: "nothingwrong", label: "This is ordinary behaviour and not a security problem" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

export const PCSEC_FAULTS = [
  {
    key: "sitenotifs", part: "notifications a website was invited to send", objective: "3.4",
    hint: "They appear with the browser CLOSED, which sounds like malware and is actually the strongest clue that it is not. Ask what has been granted standing permission to put a message on this desktop, and when the user pressed Allow to make a prompt go away.",
    check: "notifperms", reading: "sitenotifs",
    root: "Alerts appear at the corner of the desktop even with the browser closed, warning about infections and prize draws. A website asked to send notifications months ago, the user pressed Allow to make the prompt go away, and it has been sending them ever since.",
    observable: "desktop alerts appearing with no browser open, on a machine whose protection reports nothing at all",
    symptoms: ["It pops up even when I'm not on the internet", "It says I've got viruses",
      "It's been doing it for weeks"],
    fixes: "Revoke the notification permission for that site in the browser and clear the rest of the list. Then show the user what the Allow prompt actually agrees to, because it is asked constantly and nobody reads it.",
    wrongReflex: "run a full malware scan",
    wrongWhy: "It will come back clean, take an hour, and convince everybody the machine is fine while the alerts keep arriving. Nothing is installed — a permission was granted, and permissions are not what scanners look for.",
    evidence: "A website holding notification permission, granted months ago, with the protection product's history empty",
    prevent: "Set the browser's notification permission to ask-or-block by policy, because the prompt appears on ordinary sites and Allow is how people make it go away",
    blame: "A virus the antivirus keeps missing"
  },
  {
    key: "bundledpup", part: "three things installed on the day one was", objective: "3.4",
    hint: "Three things arrived on the same afternoon as one thing the user genuinely wanted. Ask what was ticked by default in that installer, and whether anything here got onto the machine without somebody clicking Next.",
    check: "installed", reading: "bundledpup",
    root: "A browser toolbar, a system optimiser and a search extension all arrived on the same afternoon as a free file converter the user genuinely wanted. The installer offered them pre-ticked and declining took three extra clicks.",
    observable: "several unwanted programs sharing one installation date with something the user did choose",
    symptoms: ["I only installed one thing", "Now there's all this other stuff",
      "It keeps telling me my PC is slow"],
    fixes: "Remove all of it including the thing that brought it, and reinstall that from the vendor if it is genuinely needed. The installation dates are the finding — one afternoon, four programs.",
    wrongReflex: "reimage the machine",
    wrongWhy: "Disproportionate for unwanted software that uninstalls normally, and it teaches nothing about how it arrived. This is a category the objective deliberately distinguishes from malware, and the remedy is proportionate to that.",
    evidence: "Three unwanted programs sharing an installation timestamp with a utility the user deliberately installed",
    prevent: "Take local install rights off the standard build and provide the handful of utilities people actually go looking for",
    blame: "A machine that has become infected with viruses"
  },
  {
    key: "encrypting", part: "files being rewritten while you watch", objective: "3.4",
    hint: "Read the timeline rather than the alarm: files changing in order, several a second, all from one process on one workstation, and still going. The most urgent action is not a scan \u2014 ask what would stop it in the next thirty seconds.",
    check: "filetimeline", reading: "encrypting",
    root: "Files on the share are being renamed and are no longer opening. The timeline shows them changing in order, steadily, several a second, all by one process on one workstation, and it is still going.",
    observable: "files across a share being rewritten in sequence by a single process, continuing while you look at it",
    symptoms: ["The files have all got funny names", "It's getting worse as we speak",
      "Sarah's still working, should she stop?"],
    fixes: "Isolate that workstation immediately — network cable out, wireless off — before anything else, then follow the incident process. Every second it stays connected is more files.",
    wrongReflex: "run a scan on the file server",
    wrongWhy: "The server is doing what it is told by a client that is authenticated and authorised. Scanning it while the client keeps writing is watching the fire from inside the building.",
    evidence: "Sequential rewrites by a single process from one workstation, still in progress",
    prevent: "Alert on mass file modification rates on the shares — this is a distinctive pattern and the difference between minutes and hours is most of the damage",
    blame: "A file server that has developed a fault"
  },
  {
    key: "syncconflict", part: "renamed files that are not an attack", objective: "3.4",
    hint: "Forty files, a machine name and a date appended, and every one of them recorded somewhere as a conflict. Ask what does that renaming deliberately, and what two people editing the same files in two places would produce.",
    check: "syncclient", reading: "syncconflict",
    root: "Forty files in the shared folder have had a machine name and a date appended, and two people are alarmed. The synchronisation client did it, deliberately, because the same files were edited in two places at once, and it has recorded every one as a conflict.",
    observable: "files renamed with a machine name and a date, all readable, all recorded as conflicts by the sync client",
    symptoms: ["Everything's been renamed", "Is this that ransomware?",
      "They all still open, though"],
    fixes: "Reconcile the conflicting copies, keep the right one, and explain what happened — including that the files opening normally is the thing that distinguishes this from the frightening version.",
    wrongReflex: "declare an incident and disconnect the department",
    wrongWhy: "It is the safe-looking move and it stops a department working for the rest of the day over a sync conflict. The discrimination between this and the serious version is what this objective is for, and it takes one look at whether the files open.",
    evidence: "Renames carrying a machine name and date, logged as conflicts by the sync client, with every file opening normally",
    prevent: "Teach the difference explicitly — files that still open are not encrypted — because the alternative is either a panicked shutdown or a shrug, and the shrug is worse",
    blame: "Ransomware that has started encrypting the shared folder"
  },
  {
    key: "proxyresidue", part: "a proxy the removal did not clear", objective: "3.4",
    hint: "The cleaning worked \u2014 the program is gone and the machine has had no internet since, which is a clue about what it LEFT rather than what it is still doing. Ask what a piece of malware sets so that traffic comes to it, and whether removing the program removes the setting.",
    check: "proxyset", reading: "proxyresidue",
    root: "The machine was cleaned successfully last week and has had no internet since. The malware had set a system-level proxy pointing at itself; the removal took the program and left the setting, so everything is being sent to a service that no longer exists.",
    observable: "a machine with no web access after a successful malware removal, with the network otherwise entirely normal",
    symptoms: ["You cleaned it and now there's no internet", "It says the proxy isn't responding",
      "It was working before you touched it"],
    fixes: "Clear the proxy at both the system and browser levels and reset the network stack. This is the residue half of a removal and it is the half that gets missed.",
    wrongReflex: "reinstall the network adapter driver",
    wrongWhy: "The adapter is fine, has an address, and reaches everything except what is being sent through a proxy that is not there. Non-browser traffic working is the tell, and it is sitting right there.",
    evidence: "A system-level proxy still configured after removal, with non-proxied traffic working normally",
    prevent: "Add proxy, hosts, DNS and certificate checks to the end of every removal — the malware leaving is only half of a clean machine",
    blame: "A technician who broke the network while cleaning the machine"
  },
  {
    key: "hostsblocked", part: "a hosts file pointing the update servers at nowhere", objective: "3.4",
    hint: "Updates and definition downloads both fail, and both are names belonging to security vendors. Ask what on a Windows machine can answer a name before DNS is ever asked, and why an infection would want those particular names to go nowhere.",
    check: "hostsfile", reading: "hostsblocked",
    root: "Updates have failed since the machine was cleaned, and so has the protection product's definition download. The hosts file carries dozens of entries sending the vendors' update names to a dead address — put there by the infection to keep itself alive, and left behind.",
    observable: "update and definition downloads failing on a cleaned machine whose general internet access is fine",
    symptoms: ["It won't update since you cleaned it", "Everything else works",
      "The antivirus says its definitions are old"],
    fixes: "Clear the entries, flush the resolver, and confirm updates run. Then re-scan with current definitions, because everything since the infection was scanned with definitions it had already blocked.",
    wrongReflex: "reinstall the operating system",
    wrongWhy: "It fixes it, over a day, for what is a handful of lines in one text file. It also destroys the evidence of what the infection was doing, which is worth keeping.",
    evidence: "Hosts entries redirecting vendor update and security names, on a machine whose other traffic resolves normally",
    prevent: "Check the hosts file as a standing step after any removal, because blocking security updates is one of the first things a persistent infection does",
    blame: "Windows Update that has broken itself"
  },
  {
    key: "dnschanged", part: "resolution pointed somewhere of somebody's choosing", objective: "3.4",
    hint: "The names resolve, quickly, to somewhere they should not \u2014 so the answering is working and the answerer is wrong. Ask which servers this machine is asking, and whether anybody here configured them.",
    check: "dnscfg", reading: "dnschanged",
    root: "Searches end up somewhere unfamiliar and some sites go to pages that are not theirs. The machine's DNS servers were changed to addresses nobody here configured, so ordinary names are being answered by somebody else's server.",
    observable: "redirection affecting every browser on the machine, including one installed fresh",
    symptoms: ["It's not the browser, I tried a different one", "The search goes somewhere odd",
      "The address looks right when I type it"],
    fixes: "Put resolution back to the organisation's servers or to DHCP, flush the resolver, and check the router as well — the same trick is played there and it survives everything done to the machine.",
    wrongReflex: "reset the browser",
    wrongWhy: "It has already been tried, twice, and a second browser did the same thing. That is the finding: what affects every browser equally is below all of them.",
    evidence: "DNS servers set to addresses nobody configured, with redirection reproducing in a freshly installed browser",
    prevent: "Alert on clients using resolvers other than the organisation's, because this change is invisible from the desktop and survives every browser-level remedy",
    blame: "A browser that has been hijacked"
  },
  {
    key: "roguecert", part: "an authority the machine has been told to trust", objective: "3.4",
    hint: "There are no warnings, and that is what should worry you. Ask what would have to be true for intercepted traffic to look perfectly legitimate to every browser, and what was added a month ago that could make it true.",
    check: "rootstore", reading: "roguecert",
    root: "There are no certificate warnings, which is the problem. A certificate authority was added to the trusted root store by something installed a month ago, so traffic being intercepted and re-signed by it looks entirely legitimate to every browser on the machine.",
    observable: "an added root authority on a machine where intercepted traffic raises no warning at all",
    symptoms: ["Everything looks normal", "There aren't any warnings",
      "Someone said our traffic was being read"],
    fixes: "Remove the authority, find what installed it, and treat everything done on that machine since as observed. Then check whether it went out to other machines the same way.",
    wrongReflex: "nothing — there are no warnings",
    wrongWhy: "The absence of warnings is exactly what the added authority buys. It is the one fault on this objective whose symptom is that everything looks correct.",
    evidence: "A root certificate authority in the trusted store that no administrator added, dated to a recent installation",
    prevent: "Monitor the trusted root store for additions, because a rogue authority is silent by design and removes the browser's ability to tell anybody anything",
    blame: "Nothing — there are no security warnings at all"
  },
  {
    key: "svcstopped", part: "an update service that was switched off", objective: "3.4",
    hint: "It reports itself up to date and has installed nothing for months, which is the machine telling the truth about a smaller world. Ask what state the update service is in \u2014 not failing, not broken \u2014 and what date that state was set.",
    check: "updatelog", reading: "svcstopped",
    root: "The machine reports itself up to date and has installed nothing for months. The update service is set to disabled — not broken, not failing, disabled — and the change dates to the day the machine was infected.",
    observable: "a machine that has installed no updates for months and reports no errors about it",
    symptoms: ["It says everything's fine", "It hasn't updated since March",
      "There's no error message"],
    fixes: "Set the service back to automatic, start it, and let it catch up. Then treat the machine as compromised for the period since, because something disabled it deliberately and it was not the user.",
    wrongReflex: "run the update troubleshooter",
    wrongWhy: "It is the right first move for a service that is failing and this one is not failing. It was told to stop, and a troubleshooter looking for faults finds none, which sends everybody back to the beginning.",
    evidence: "The update service disabled rather than erroring, with the change dating to the infection",
    prevent: "Alert on machines that have not reported an update in thirty days — a silently disabled service produces no error and no complaint until an audit",
    blame: "Windows Update that has silently stopped working"
  },
  {
    key: "newadmin", part: "an administrator nobody created", objective: "3.4",
    hint: "It was created at two in the morning three weeks ago, with a name designed to be skipped over in a list. Deleting it answers the account and not the question \u2014 ask what its existence tells you about what else happened that night.",
    check: "localadmins", reading: "newadmin",
    root: "There is a local account on the machine that nobody in IT created, in the administrators group, with a name close enough to a service account to be skipped over in a list. It was created three weeks ago at two in the morning.",
    observable: "a local administrator account with no owner, created outside working hours",
    symptoms: ["That's probably one of ours", "It looks like a system account",
      "Nobody's had any trouble"],
    fixes: "Do not delete it yet — record it, check what it has done, and follow the incident process. Then remove it, and rotate the credentials it could have reached. This is evidence before it is a fault.",
    wrongReflex: "delete it and move on",
    wrongWhy: "It is the tidy instinct and it destroys the timeline. How it was created and what it did are the questions, and deleting the account removes the thread before anybody has pulled it.",
    evidence: "A local administrator account with no owner in IT, created outside working hours, named to resemble a service account",
    prevent: "Alert on local administrator group changes across the estate — this is a quiet, deliberate, high-value change and nothing else will report it",
    blame: "An account that is probably one of ours"
  },
  {
    key: "reinstalls", part: "something scheduled to put it all back", objective: "3.4",
    hint: "The cleaning has worked perfectly three times, which means the cleaning is not what is failing. Ask what is bringing it back every few hours, and where something would live so that it survives a clean.",
    check: "persistence", reading: "reinstalls",
    root: "The machine has been cleaned three times and is reinfected within a day each time. A scheduled task, created by the original infection, runs every few hours and downloads it again. The cleaning has been working perfectly and has never touched the thing that reinstates it.",
    observable: "a machine that reinfects on a regular interval after each successful clean, with no new user action",
    symptoms: ["We've cleaned it three times", "It comes back the next day",
      "He hasn't done anything new"],
    fixes: "Find and remove the persistence — the task, the service, the run key — as part of the clean rather than after it. Then clean again and watch for the interval to pass without a return.",
    wrongReflex: "clean it again more thoroughly",
    wrongWhy: "The cleaning is not the weak part; it has succeeded every time. Something schedules the reinstall, and thoroughness applied to the wrong layer is the definition of this trap.",
    evidence: "A scheduled task created at the time of the original infection, running on the interval at which the machine reinfects",
    prevent: "Make checking scheduled tasks, services and run keys part of the removal, because a clean that leaves the persistence is a clean that has to be done again on Thursday",
    blame: "Malware that is too advanced to be removed"
  },
  {
    key: "avlying", part: "an alert that is not from the protection product", objective: "3.4",
    hint: "The real protection product is running, current, and has reported nothing, so you already have a second opinion. Ask what the red window actually IS and when it arrived \u2014 and note that ringing the number is speaking to whoever wrote it.",
    check: "avstate", reading: "avlying",
    root: "A red window says the machine is critically infected and gives a support number to call. The real protection product is running, current, and has reported nothing. The window belongs to a program installed last week that is pretending to be a security product.",
    observable: "an alarming infection warning with a telephone number, on a machine whose actual protection reports nothing",
    symptoms: ["It says there are 312 threats", "There's a number to ring",
      "It won't let me close it"],
    fixes: "Remove the program raising it, and tell the user the one rule worth remembering: a warning that gives you a phone number is not from your computer. Then check whether anybody rang it.",
    wrongReflex: "ring the number to see what they say",
    wrongWhy: "The number is the product. Ringing it puts a person on the phone whose entire job is to be given remote access, and technicians do this out of curiosity more often than anybody admits.",
    evidence: "The genuine protection product reporting nothing, against an alert raised by a program installed the previous week",
    prevent: "Teach the phone-number rule as a one-line piece of user training — it is ten seconds long and it covers this whole family of attacks",
    blame: "An antivirus product that has found hundreds of threats"
  }
];

export function buildPcsec(r, fault) {
  var p = {
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    dept: r.pick(["finance", "operations", "clinical records", "sales"]),
    files: r.int(180, 2400),
    rate: r.int(3, 14),
    conflicts: r.int(22, 61),
    machineName: r.pick(["DESK-4417", "LT-2290", "WKS-8813"]),
    weeks: r.int(2, 9),
    months: r.int(3, 8),
    site: r.pick(["a free file converter", "a free PDF tool", "a free media player"]),
    extras: 3,
    threats: r.int(180, 412),
    hostsLines: r.int(24, 90),
    cleanTimes: 3,
    hours: r.int(3, 8),
    acct: r.pick(["svc_updt", "sys_helper", "wsus_task"]),
    when: r.pick(["02:14", "03:40", "01:55"]),
    dns: r.pick(["185.94.", "45.63.", "91.203."]),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"])
  };
  return p;
}

export function output(G) {
  var p = G.pcsec;
  var out = {
    sitenotifs:
      "Notification permissions\n" +
      "  Granted to  . . . . . : a website, " + p.months + " months ago\n" +
      "  Permission  . . . . . : show notifications\n" +
      "  Browser open  . . . . : not required — these arrive regardless\n" +
      "  Protection product's history : nothing, ever",
    bundledpup:
      "Installed programs, by date\n" +
      "  " + p.site + "  . . : installed deliberately, 14:20\n" +
      "  A browser toolbar . . : 14:20\n" +
      "  A system optimiser  . : 14:21\n" +
      "  A search extension  . : 14:21\n" +
      "  (all four arrived in the same installer, pre-ticked)",
    encrypting:
      "The files, by timestamp and by process\n" +
      "  Rate  . . . . . . . . : about " + p.rate + " files a second, in order\n" +
      "  Modified so far . . . : " + p.files + "\n" +
      "  Written by  . . . . . : one process, on " + p.machineName + "\n" +
      "  Still running . . . . : YES, as you read this",
    syncconflict:
      "The synchronisation client\n" +
      "  Conflicts recorded  . : " + p.conflicts + "\n" +
      "  Renamed to  . . . . . : “<name> (" + p.machineName + " conflicted copy 2026-08-28)”\n" +
      "  Reason  . . . . . . . : the same files edited in two places at once\n" +
      "  Every renamed file  . : opens normally",
    proxyresidue:
      "Proxy configuration\n" +
      "  System-level proxy  . : set, pointing at 127.0.0.1:" + (8000 + p.rate) + "\n" +
      "  Set by  . . . . . . . : the infection, before removal\n" +
      "  Removed with it . . . : no\n" +
      "  Non-proxied traffic . : working normally",
    hostsblocked:
      "The hosts file\n" +
      "  Entries . . . . . . . : " + p.hostsLines + "\n" +
      "  Pointing at . . . . . : 0.0.0.0\n" +
      "  Names covered . . . . : the OS update servers and every major security vendor\n" +
      "  Everything else . . . : resolves normally",
    dnschanged:
      "Name resolution\n" +
      "  DNS servers . . . . . : " + p.dns + r0(p) + " and " + p.dns + (r0(p) + 1) + "\n" +
      "  Configured by . . . . : nobody here\n" +
      "  Reproduces in a freshly installed browser : yes\n" +
      "  Router's own DNS  . . : worth checking too, and not yet checked",
    roguecert:
      "Trusted root certificate store\n" +
      "  Authorities added by an administrator : none\n" +
      "  Authorities present that should not be : one\n" +
      "  Added . . . . . . . . : " + p.weeks + " weeks ago, with a software installation\n" +
      "  Certificate warnings seen by the user : none, which is the point",
    svcstopped:
      "The update service\n" +
      "  Status  . . . . . . . : Disabled\n" +
      "  Errors  . . . . . . . : none — it is not failing, it is off\n" +
      "  Last update installed : " + p.months + " months ago\n" +
      "  Changed . . . . . . . : the day the machine was infected",
    newadmin:
      "Local accounts\n" +
      "  " + p.acct + " . . . : member of Administrators\n" +
      "  Created . . . . . . . : " + p.weeks + " weeks ago, at " + p.when + "\n" +
      "  Created by  . . . . . : not by anybody in IT\n" +
      "  Named  . . . . . . . : closely enough to a service account to be skipped in a list",
    reinstalls:
      "What is scheduled to run\n" +
      "  Task  . . . . . . . . : created at the time of the original infection\n" +
      "  Runs  . . . . . . . . : every " + p.hours + " hours\n" +
      "  Does  . . . . . . . . : downloads and runs the payload again\n" +
      "  Machine cleaned . . . : " + p.cleanTimes + " times, successfully, each time",
    avlying:
      "The protection product, and the thing on screen\n" +
      "  Genuine product . . . : running, definitions current, nothing detected\n" +
      "  The red window  . . . : from a program installed " + p.weeks + " weeks ago\n" +
      "  Claims  . . . . . . . : " + p.threats + " critical threats\n" +
      "  Offers  . . . . . . . : a telephone number"
  }[G.fault.key];
  return out || "";
}

function r0(p) { return 10 + (p.rate % 40); }

export function pcsecTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('pcsec: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var p = G.pcsec;
  return [
    { k: "Machine", v: p.host + ", " + p.dept, bad: false },
    { k: "The symptom", v: "is on this objective's own list, and so is its innocent twin", bad: true },
    { k: "Innocent explanation", v: "exists, is common, and looks identical from the desk", bad: false },
    { k: "Serious explanation", v: "also exists, and costs a day of the business if missed", bad: false },
    { k: "What is graded", v: "telling them apart, on evidence", bad: false }
  ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "On this ticket it is not ordinary, and the evidence says which. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Both explanations exist for this symptom — the question is which one the evidence supports.";
}

export const PCSEC_FACTS = [
  ["Every symptom on this objective has an innocent twin",
    "Renamed files are ransomware or a sync conflict. Pop-ups are malware or a granted notification permission. " +
      "Update failures are an infection or a paused setting. The skill is discrimination, and the evidence " +
      "distinguishes them in about a minute."],
  ["Files that still open are not encrypted",
    "It is the fastest discrimination on this whole objective and it separates an incident from a nuisance. Ask " +
      "it before disconnecting a department."],
  ["A removal is only half a clean machine",
    "Proxy settings, hosts entries, DNS servers, trusted certificates, scheduled tasks and new accounts all " +
      "survive the removal of the thing that made them. Most “you broke it while cleaning it” tickets are this."],
  ["Reinfection on a regular interval is persistence, not weak cleaning",
    "A machine that comes back within a day, three times, with no new user action, has something scheduled. " +
      "Cleaning harder is thoroughness applied to the wrong layer."],
  ["Disabled is not broken",
    "An update service that was switched off produces no error, no complaint and no alert. A troubleshooter " +
      "looking for faults finds none and sends everybody back to the start."],
  ["No warnings can be the symptom",
    "A certificate authority added to the trusted store buys silence — that is what it is for. It is the one " +
      "fault here whose presentation is that everything looks correct."],
  ["A warning with a phone number is not from your computer",
    "Ten seconds to teach, covers a whole family of attacks, and it applies to technicians too — ringing it out " +
      "of curiosity puts somebody on the line whose job is to be granted remote access."]
];
