/* =====================================================================
   Field Service Center — Core 2: Windows settings, and the client's network

   Objectives 1.6, "configure Microsoft Windows settings", and 1.7,
   "configure Microsoft Windows networking features on a client/desktop".

   THESE TWO SIT TOGETHER BECAUSE THE CALLS DO. Nobody rings up with a 1.6
   problem. They ring up because the printer has vanished, or the laptop has
   no internet at this desk but had some at the last one, or search cannot
   find a file they are looking straight at. Every one of those is a setting
   that is exactly where somebody left it, doing exactly what it says.

   WHAT THIS TRACK GRADES, AND IN WHAT ORDER.

     1. WHICH PAGE. Twelve of them, and none of the eleven wrong ones are
        nonsense — each is a real page a technician opens, and on the wrong
        ticket each shows something true and useless. Opening six pages and
        finding the answer in the sixth is not diagnosis, it is browsing.

     2. WHAT THE PAGE SAYS. The second graded call, and the harder one. A
        static address is not a fault; a static address belonging to the
        building the laptop used to live in is. Metered is not a fault; it
        is a deliberate setting doing its job, and the fault is that nobody
        knew it was on.

     3. WHAT TO CHANGE — and it is nearly always ONE setting. The reflex on
        this track is to reinstall, reset the stack, or rebuild the profile,
        and every one of those would also work, at forty times the cost, and
        teach the student nothing about where the setting lives.

   NOTHING HERE IS BROKEN. That is the through-line of both objectives. Every
   one of these twelve machines is working perfectly and configured wrongly,
   and the difference between those two sentences is most of what separates a
   technician from somebody who reimages.

   THE READOUTS ARE GENERATED FROM THE TICKET. The addresses, the dates, the
   rule names and the program names come from the machine this ticket dealt,
   so there is no fixed screen to memorise.
   ===================================================================== */

/* =====================================================================
   The pages

   `where` is the click path, because knowing that a thing exists and not
   knowing where it lives is how six pages get opened. It is written the way
   a technician says it out loud.
   ===================================================================== */
export const PANELS = [
  { key: "adapterip", where: "ncpa.cpl \u2192 the adapter \u2192 Properties \u2192 Internet Protocol Version 4",
    sees: "Whether the address and the DNS servers were handed out or typed in, and what they are.",
    blind: "Whether any of it is correct for the network the machine is plugged into now." },
  { key: "adapterpower", where: "Device Manager \u2192 the adapter \u2192 Power Management",
    sees: "Whether Windows is allowed to switch the network adapter off to save power.",
    blind: "Anything about addressing. A machine can hold a perfect configuration on an adapter that is asleep." },
  { key: "netprofile", where: "Settings \u2192 Network & internet \u2192 the connection \u2192 Network profile type",
    sees: "Whether Windows is treating this network as private or public, which decides what the machine will answer.",
    blind: "Whether the machine can reach anything. Profile governs what finds IT, not what it can find." },
  { key: "netstatus", where: "Settings \u2192 Network & internet \u2192 the connection \u2192 Metered connection",
    sees: "Whether Windows has been told to be careful with this connection, and how much it has used.",
    blind: "Speed, and reachability. A metered connection is not a slow one — it is a restrained one." },
  { key: "proxy", where: "Settings \u2192 Network & internet \u2192 Proxy",
    sees: "Whether traffic is being sent somewhere before it leaves, automatically or by hand.",
    blind: "Whether the proxy it names is still there. Windows will point at a dead proxy indefinitely." },
  { key: "sharing", where: "Control Panel \u2192 Network and Sharing Centre \u2192 Advanced sharing settings",
    sees: "Discovery and file-and-printer sharing, per profile, which is the half of the printer question people forget.",
    blind: "The firewall rules underneath it, which can block the same traffic for a different reason." },
  { key: "firewall", where: "Windows Defender Firewall \u2192 Advanced settings \u2192 Inbound Rules",
    sees: "Every rule, which profile it applies to, and whether it allows or blocks — with the program named.",
    blind: "Anything happening before the traffic arrives. A rule cannot block what never got here." },
  { key: "datetime", where: "Settings \u2192 Time & language \u2192 Date & time",
    sees: "The clock, the time zone, whether both are set automatically, and when the machine last synchronised.",
    blind: "Nothing about the network — but a clock far enough out will look exactly like a network fault." },
  { key: "defaults", where: "Settings \u2192 Apps \u2192 Default apps",
    sees: "Which application opens which file type and which protocol, per user.",
    blind: "Whether the application it names still works. A default pointing at a broken program fails the same way." },
  { key: "winupdate", where: "Settings \u2192 Windows Update \u2192 Advanced options",
    sees: "Whether updates are paused, until when, the active hours, and whether it is being held on a policy.",
    blind: "Whether an update that DID install is the fault. This page is about what has not happened yet." },
  { key: "indexing", where: "Control Panel \u2192 Indexing Options",
    sees: "Which locations are indexed, how many items are in the index, and whether it is still building.",
    blind: "Whether the file is there at all. An index cannot list what does not exist." },
  { key: "poweropts", where: "Control Panel \u2192 Power Options \u2192 Change plan settings \u2192 Advanced",
    sees: "What the machine does when it is left alone, separately on battery and on mains.",
    blind: "Why the machine is being left alone. A long job and an idle desk look identical from here." }
];

export function panelByKey(k) {
  return PANELS.filter(function (p) { return p.key === k; })[0] || null;
}

/* What the page MEANS. The second graded call, and the one people skip —
   they open the right page, look straight at the setting, and read it as
   normal because it is a setting rather than an error. */
export const FINDINGS = [
  { key: "wrongsubnet", label: "The address was typed in by hand, and it belongs to a different site" },
  { key: "deadDns", label: "The addressing is fine; the DNS servers were typed in and one of them no longer exists" },
  { key: "nicsleeps", label: "Windows is allowed to power the adapter down to save energy, and it does" },
  { key: "publicprofile", label: "The network is on the Public profile, so the machine answers nobody by design" },
  { key: "metered", label: "The connection is marked metered, so Windows is deliberately holding things back" },
  { key: "proxyset", label: "A proxy is configured and switched on, and it points at something that is gone" },
  { key: "sharingoff", label: "File and printer sharing is switched off for the profile this network is on" },
  { key: "inboundblock", label: "An inbound rule is blocking it, and the rule names the program" },
  { key: "clockskew", label: "The clock is further out than the domain will tolerate" },
  { key: "defaultwrong", label: "That file type is set to open with a different application" },
  { key: "updatespaused", label: "Updates are paused until a date somebody set and nobody remembers" },
  { key: "notindexed", label: "The folder they are searching is not one of the indexed locations" },
  { key: "sleeponac", label: "The plan is set to sleep on mains power, and the work runs overnight" },
  { key: "nothingwrong", label: "Nothing on this page is set incorrectly" }
];

export function findingByKey(k) {
  return FINDINGS.filter(function (f) { return f.key === k; })[0] || null;
}

/* =====================================================================
   The calls

   Six on 1.7 and six on 1.6. Every one of these machines is working.
   ===================================================================== */
export const WINSETTINGS_FAULTS = [
  /* ---------------- 1.7 — the client's own networking ---------------- */
  {
    key: "staticleft", part: "an address left behind by an office move", objective: "1.7",
    hint: "The port is live and the machine is talking to nobody, which is what a correctly wired machine looks like when it believes it lives somewhere else. Compare the address it is using with the range everything around it is using, and ask who typed it.",
    panel: "adapterip", finding: "wrongsubnet",
    root: "The machine has a hand-typed static address, and it is the address it was given at the site it used to be at. It is plugged into a working port on a working network and talking to nobody, because it believes it lives somewhere else.",
    observable: "one machine with no network at all, at a desk where the machine before it worked",
    symptoms: ["It's been dead since the move", "The port must be broken",
      "The one that was here before worked fine"],
    fixes: "Put the adapter back to obtaining an address automatically, unless there is a documented reason it holds a static one \u2014 and if there is, correct the address to this subnet and record it where the next move will find it.",
    wrongReflex: "the network port",
    wrongWhy: "The port is fine and the cable is fine. The machine is not asking for anything, because somebody already told it what its address is, and a machine with a static address does not notice that it has moved.",
    evidence: "A hand-typed address on a subnet that no machine on this floor is on, with everything else on the page filled in to match it",
    blame: "A network port that has failed",
    prevent: "Get the static addresses that genuinely need to exist into a reservation on the DHCP server instead, so the address follows the machine rather than the desk"
  },
  {
    key: "handdns", part: "DNS servers somebody typed in", objective: "1.7",
    hint: "Everything works and everything is slow to start, and that pause is a constant length rather than a random one \u2014 a slow line is not tidy like that. Ask what has to answer before anything can begin, and what happens while something waits for a machine that is gone.",
    panel: "adapterip", finding: "deadDns",
    root: "The address is handed out by DHCP and correct. The DNS servers underneath it were typed in by hand years ago, and the first of the two was decommissioned last month. Every lookup waits for the dead one to time out before the second answers.",
    observable: "a machine where everything works and everything takes about fifteen seconds to start working",
    symptoms: ["It's so slow to load anything", "Once it's up it's fine",
      "It's only this machine"],
    fixes: "Clear the hand-typed servers and let the adapter take DNS from DHCP with everything else. If a machine genuinely needs its own resolvers, both of them have to be alive and both have to be recorded.",
    wrongReflex: "the internet connection",
    wrongWhy: "The connection is not slow \u2014 the pause is identical every time, which is what a timeout looks like and what congestion never does. Bandwidth varies; a timeout is a stopwatch.",
    evidence: "Two DNS servers entered by hand where the address itself came from DHCP, the first of them not answering at all",
    blame: "An internet connection that has gone slow",
    prevent: "Hand out DNS with the lease, and treat a hand-typed resolver as something that needs a documented reason \u2014 otherwise it outlives the server it names"
  },
  {
    key: "nicpowersave", part: "an adapter Windows is allowed to switch off", objective: "1.7",
    hint: "It is reachable when the user is at it and unreachable when they are not, which is a pattern about the PERSON rather than the software. Ask what Windows is permitted to switch off on an idle machine, and where that permission is set.",
    panel: "adapterpower", finding: "nicsleeps",
    root: "The adapter's power management permits Windows to turn it off to save energy, and after a quiet spell it does. The machine looks perfectly connected until something tries to reach IT, and then it is not there until the user touches the keyboard.",
    observable: "a machine that is unreachable whenever nobody is sitting at it, and reachable the moment somebody is",
    symptoms: ["Remote support can never get on it", "It's always fine when I'm here",
      "It drops the mapped drives if I go to lunch"],
    fixes: "Clear the permission to turn the adapter off on machines that have to be reachable while idle. It is a laptop setting that ships on and costs nothing on a laptop; on a desk machine somebody remotes into, it is the whole fault.",
    wrongReflex: "the remote access software",
    wrongWhy: "The software works perfectly whenever the machine is awake, which is every time anybody has tested it. It is being blamed for the one condition nobody can be present for.",
    evidence: "Permission granted for the computer to turn this device off, on a machine whose complaint is that it is only unreachable when unattended",
    blame: "Remote access software that has stopped working",
    prevent: "Set the adapter power policy in the standard build for desk machines, so this is decided once rather than found once per machine"
  },
  {
    key: "publicnet", part: "a network Windows believes is public", objective: "1.7",
    hint: "Nothing is denying anybody: the machine is declining to answer at all. Ask what Windows changes about a connection depending on where it thinks that connection is, and which of those settings is exactly wrong in an office.",
    panel: "netprofile", finding: "publicprofile",
    root: "The connection is on the Public profile. Windows is doing exactly what that means \u2014 not announcing itself, not answering discovery, not sharing \u2014 and the office network it is sitting on is the one place that behaviour is wrong.",
    observable: "a machine that can reach everything and that nothing else can see, on a network where every other machine is visible",
    symptoms: ["Nobody can get to my shared folder", "I can see theirs",
      "It started when I reconnected to the wi-fi"],
    fixes: "Set the profile to Private for this network. It is one switch, and it is the switch that decides whether Windows behaves like a machine on its own network or a machine in a coffee shop.",
    wrongReflex: "the share permissions",
    wrongWhy: "The permissions are correct and would work the moment the machine answered at all. Nothing is reaching the share to be refused by them, which is why changing them looks like it did nothing.",
    evidence: "The network profile set to Public on the office connection, with the share itself correctly permissioned",
    blame: "Share permissions that were set wrongly",
    prevent: "Make the office networks Private by policy rather than by whoever clicked through the prompt, because that prompt defaults to the safe answer and the safe answer is wrong here"
  },
  {
    key: "meteredlink", part: "a connection marked as metered", objective: "1.7",
    hint: "Three unrelated services are all quietly deferring, none of them reporting an error, which is not what three failures look like. Ask what one flag on a connection tells Windows to hold back, and where it would have been set.",
    panel: "netstatus", finding: "metered",
    root: "Somebody marked this connection metered, probably while tethered, and it stayed. Windows is now deferring updates, holding back sync and not fetching drivers, all of it deliberately and none of it reported as a failure.",
    observable: "a machine that has quietly stopped updating and stopped syncing, on a connection that is not slow",
    symptoms: ["It says everything's up to date but it isn't", "My files aren't syncing",
      "It's been like it since I worked from the hotel"],
    fixes: "Turn metered off for this network. Then let it catch up before you leave, because a machine that has been restrained for six weeks has six weeks of work to do and the user will report THAT as the fault.",
    wrongReflex: "the update service",
    wrongWhy: "The service is running and doing what it was told. Restarting it, resetting its cache and clearing the download folder all produce the same result, because none of them countermand the instruction.",
    evidence: "The connection set as metered, against an update history that stops on the day the machine last connected somewhere else",
    blame: "An update service that has stopped running",
    prevent: "Alert on machines that have not reported an update in thirty days, so a restrained machine surfaces as a number rather than as a user noticing"
  },
  {
    key: "oldproxy", part: "a proxy that outlived the project", objective: "1.7",
    hint: "Half the machine works perfectly and half reaches nothing, and the split is not random \u2014 it follows one setting. Ask what only some traffic is being routed through, and whether the thing it names still exists.",
    panel: "proxy", finding: "proxyset",
    root: "A proxy was configured by hand for a project that ended, and the server it names was retired. Anything the browser sends goes to a machine that is not there; anything that bypasses the proxy works perfectly, which is why half the machine works.",
    observable: "a machine where web pages fail and everything that is not a web page is fine",
    symptoms: ["The internet's down", "But my email's working",
      "It was fine before Christmas"],
    fixes: "Turn the manual proxy off and let the machine reach out directly, or point it at the proxy the organisation actually runs. Then check the browser's own settings too, because they can carry a second copy of this.",
    wrongReflex: "the internet connection",
    wrongWhy: "The connection is up, and the mail client proves it every few minutes. Only the traffic that has been told to go somewhere else is failing, which is the opposite of a connection fault.",
    evidence: "A manual proxy switched on and pointing at a host that does not answer, on a machine whose non-browser traffic works",
    blame: "An internet connection that is down",
    prevent: "Configure proxies by policy, never by hand on the machine, so retiring the proxy retires the setting with it"
  },

  /* ---------------- 1.6 — configuring Windows itself ---------------- */
  {
    key: "clockdrift", part: "a clock outside what the domain will tolerate", objective: "1.6",
    hint: "The password is right and the logon is refused, so read the failure as a refusal to TRUST rather than a refusal to recognise. Ask what domain authentication compares besides the credential, and how far apart the two are allowed to be.",
    panel: "datetime", finding: "clockskew",
    root: "The machine's clock has drifted past the five minutes domain authentication allows. Every ticket it is issued is refused as out of date, so the logon fails and the message it fails with says nothing about time at all.",
    observable: "a machine that will not log a domain user on, while the same user logs on to the machine beside it",
    symptoms: ["It says my password's wrong", "It works on Sarah's machine",
      "I've reset the password twice"],
    fixes: "Set time and time zone to synchronise automatically and force a sync, then find out why it drifted \u2014 a flat CMOS cell, a machine that never sees the time server, or an automatic setting somebody turned off.",
    wrongReflex: "reset the password",
    wrongWhy: "The password is correct and has been reset twice to prove it. Authentication is refusing the machine's ticket rather than the user's credentials, and no number of resets changes the clock.",
    evidence: "A system clock out by more than five minutes against a logon that fails only on this machine",
    blame: "A password that is being rejected",
    prevent: "Point every machine at the domain's own time source by policy and alert on drift \u2014 a clock is the one fault that presents as somebody else's problem"
  },
  {
    key: "defaultapp", part: "a file type opening in the wrong application", objective: "1.6",
    hint: "It opens, it displays perfectly, and it will not keep what is typed in. That is not a broken application \u2014 ask which application is opening it, and what that one was built to do.",
    panel: "defaults", finding: "defaultwrong",
    root: "The department's forms are meant to open in the application that can fill them in. On this machine the file type is associated with the viewer that came with the browser, which displays them perfectly and cannot save what is typed into them.",
    observable: "a user who can open the forms and cannot save them, on a machine where the forms open instantly",
    symptoms: ["It won't let me save it", "It opens fine",
      "I've done them like this for years"],
    fixes: "Set the association for that file type back to the application the work needs, for this user. Check whether it changed because something was installed or updated, because an application that grabs a file type on install will do it again on the next machine.",
    wrongReflex: "reinstall the forms application",
    wrongWhy: "The application is installed and works when it is opened directly \u2014 the user can drag the file into it and everything is fine. Nothing about it is damaged; it is simply not the thing being asked.",
    evidence: "The file type associated with the viewer, while the application the work needs is installed and opens the same file correctly",
    blame: "An application that needs reinstalling on this machine",
    prevent: "Set the file associations in the build and reapply them by policy, because an application update is allowed to claim a file type and will"
  },
  {
    key: "updatepause", part: "updates paused and forgotten", objective: "1.6",
    hint: "The machine says it is up to date and the compliance scan says it is not, and both are telling the truth about different things. Ask what the machine has been PERMITTED to fetch, and who set that and when.",
    panel: "winupdate", finding: "updatespaused",
    root: "Updates were paused to get through a deadline and never resumed. The machine reports itself as up to date, which is true of what it has been permitted to fetch, and it has now missed enough that it is failing the compliance scan.",
    observable: "a machine flagged as out of compliance that reports itself fully up to date",
    symptoms: ["It says I'm up to date", "Security keep emailing me",
      "I might have clicked something in March"],
    fixes: "Resume updates, let it catch up, and reboot it properly rather than leaving the user to. Then agree how a genuine deadline gets handled next time, because the pause existed for a real reason and forbidding it just moves the problem.",
    wrongReflex: "reinstall Windows",
    wrongWhy: "Nothing is damaged. A machine that has been told not to update is not a broken machine, and rebuilding it to fix a paused setting is a day's work to undo one click.",
    evidence: "A pause-until date in the past few weeks against an update history that stops on the day it was set",
    blame: "A machine that has fallen too far behind to recover",
    prevent: "Cap how long updates can be paused by policy, so a deadline buys days rather than months and the machine resumes without anybody remembering to"
  },
  {
    key: "searchindex", part: "a folder the index does not cover", objective: "1.6",
    hint: "The files are there and search honestly reports finding none of them, so search is not broken \u2014 it is answering about a smaller world than you assumed. Ask what defines that world, and whether this folder is inside it.",
    panel: "indexing", finding: "notindexed",
    root: "Search returns nothing from the department's folder, and the files are sitting there. The location is not one of the indexed ones, so search is looking only at what it has been told to look at and honestly reporting that it found none of it.",
    observable: "a search that returns nothing from a folder whose files are visibly present",
    symptoms: ["Search is broken", "I can see the file right there",
      "It finds things in my documents"],
    fixes: "Add the location to the indexed places and let it build, and warn the user it will be incomplete until it does. Where the folder is a network share, the index has to be built at the server end \u2014 a client cannot index somebody else's disk.",
    wrongReflex: "rebuild the search index",
    wrongWhy: "A rebuild does exactly what the index already did, thoroughly and slowly, over the same set of locations. It will finish, it will look like it worked, and the folder will still not be in it.",
    evidence: "The folder absent from the indexed locations, on a search that returns results correctly from every location that is listed",
    blame: "A search index that needs rebuilding",
    prevent: "Put the department's working folders into the indexed locations in the build, so search covers where the work is rather than where the profile is"
  },
  {
    key: "sleepjob", part: "a machine sleeping through the overnight job", objective: "1.6",
    hint: "It works on the mornings somebody left something running and fails on the mornings they did not. Ask what the machine does when nobody has touched it for twenty minutes, and whether a scheduled job counts as somebody touching it.",
    panel: "poweropts", finding: "sleeponac",
    root: "The overnight export finishes on the mornings the user leaves something running and fails on the mornings they do not. The power plan sleeps the machine after twenty minutes idle on mains, and an unattended job with no user input looks exactly like an idle desk.",
    observable: "a scheduled job that completes on some nights and is found half-finished on others",
    symptoms: ["It only works sometimes", "It definitely ran, it's just not finished",
      "Tuesdays are always fine"],
    fixes: "Stop the machine sleeping on mains, or give the task permission to wake it and keep it awake. Then check the job actually recovers from being interrupted, because it has been stopped mid-write repeatedly and nobody has looked at what that left behind.",
    wrongReflex: "the scheduled task",
    wrongWhy: "The task is configured correctly and starts every night on time. It stops because the machine underneath it stops, and rewriting a task that is already running is work spent on the wrong layer.",
    evidence: "A sleep timer on mains power that matches the gap between the job's last log line and the morning",
    blame: "A scheduled task that is misconfigured",
    prevent: "Give machines that run unattended work a power plan that says so, rather than the laptop-shaped default every machine ships with"
  },
  {
    key: "fwinbound", part: "an inbound rule nobody remembers writing", objective: "1.6",
    hint: "One machine out of the whole floor, one application out of all of them. That pair of facts points at something specific and local that names the program by name \u2014 ask what on a Windows machine holds a list like that.",
    panel: "firewall", finding: "inboundblock",
    root: "The line-of-business client cannot reach its server from this machine and can from every other. An inbound block rule naming the program is sitting in the firewall, added by an installer or a policy that has since been changed.",
    observable: "one machine that cannot reach a server the rest of the floor reaches normally",
    symptoms: ["It can't connect to the database", "Everyone else is on it",
      "It's never worked on this machine"],
    fixes: "Find the rule, confirm what it is for, and remove or scope it. Do not switch the firewall off to prove it is the firewall \u2014 test with the rule disabled, because a technician who turns the firewall off to diagnose is a technician who leaves it off.",
    wrongReflex: "the application",
    wrongWhy: "The application is the same build that works on forty other machines and its configuration matches theirs. What is different is on this machine and outside the application entirely.",
    evidence: "A block rule naming the program, active on the profile this network is using, against an application whose configuration matches the machines that work",
    blame: "An application that is faulty on this one machine",
    prevent: "Manage the rules that matter by policy, so a rule an installer added locally is overwritten at the next refresh rather than inherited forever"
  }
];

/* =====================================================================
   The machine, and the readout

   Generated from the ticket. The addresses, the dates and the program names
   are this machine's, so nothing here is a screen to memorise.
   ===================================================================== */
export function buildWinsettings(r, fault) {
  var oct = r.int(20, 240);
  var w = {
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    here: "10." + r.int(10, 40) + "." + r.int(1, 20),
    there: "10." + r.int(60, 90) + "." + r.int(1, 20),
    oct: oct,
    deadDns: null,
    liveDns: null,
    proxyHost: r.pick(["proxy-old", "websense01", "cache-gw", "filter-legacy"]),
    proxyPort: r.pick([3128, 8080, 8888]),
    program: r.pick(["LedgerClient.exe", "StockControl.exe", "CaseWorks.exe", "DispatchUI.exe"]),
    ruleName: r.pick(["Block LedgerClient (inbound)", "LOB client \u2014 inbound block",
      "Legacy rule \u2014 do not remove", "App isolation (inbound)"]),
    skewMin: r.int(9, 47),
    pausedWeeks: r.int(3, 11),
    folder: r.pick(["\\\\fileserv\\Finance\\Returns", "D:\\Department\\Cases",
      "\\\\fileserv\\Ops\\Dispatch"]),
    ext: r.pick([".pdf", ".xlsm", ".docm"]),
    wantApp: r.pick(["Adobe Acrobat", "Excel", "Word"]),
    gotApp: r.pick(["Edge", "the browser's built-in viewer", "Notepad"]),
    sleepMins: r.pick([15, 20, 30]),
    jobHour: r.pick(["01:10", "02:40", "23:50"]),
    idxCount: r.int(38000, 220000),
    usedGb: r.int(2, 34)
  };
  w.ip = w.there + "." + oct;                 // the address it is holding
  w.should = w.here + "." + r.int(20, 240);   // an address on this subnet
  w.gw = w.here + ".1";
  w.deadDns = w.there + ".10";
  w.liveDns = w.here + ".10";
  /* The pause ran out somewhere in the recent past, which is what makes it
     invisible: the page says "paused until" a date nobody looks at. */
  w.pausedUntil = "in " + r.pick(["four", "six", "nine"]) + " days";
  return w;
}

/* What the RIGHT page shows on this ticket. */
export function readout(G) {
  var w = G.winsettings;
  var out = {
    staticleft:
      "Internet Protocol Version 4 (TCP/IPv4) Properties\n" +
      "  ( ) Obtain an IP address automatically\n" +
      "  (\u2022) Use the following IP address:\n" +
      "        IP address . . . . . : " + w.ip + "\n" +
      "        Subnet mask  . . . . : 255.255.255.0\n" +
      "        Default gateway  . . : " + w.there + ".1\n" +
      "  (this floor is " + w.here + ".0/24, gateway " + w.gw + ")",
    handdns:
      "Internet Protocol Version 4 (TCP/IPv4) Properties\n" +
      "  (\u2022) Obtain an IP address automatically\n" +
      "  ( ) Obtain DNS server address automatically\n" +
      "  (\u2022) Use the following DNS server addresses:\n" +
      "        Preferred DNS server : " + w.deadDns + "   (no response)\n" +
      "        Alternate DNS server : " + w.liveDns + "   (answers normally)",
    nicpowersave:
      "Adapter \u2192 Power Management\n" +
      "  [\u2713] Allow the computer to turn off this device to save power\n" +
      "  [\u2713] Allow this device to wake the computer\n" +
      "  [ ] Only allow a magic packet to wake the computer",
    publicnet:
      "Network profile type\n" +
      "  ( ) Private   \u2014 your device is discoverable on the network\n" +
      "  (\u2022) Public    \u2014 your device is not discoverable\n" +
      "  (this is the office network, " + w.here + ".0/24)",
    meteredlink:
      "Metered connection\n" +
      "  Set as metered connection . . . . . . : On\n" +
      "  Data used in the last 30 days . . . . : " + w.usedGb + " GB\n" +
      "  (Windows defers updates, driver downloads and sync on a metered link)",
    oldproxy:
      "Manual proxy setup\n" +
      "  Use a proxy server . . . . : On\n" +
      "  Address  . . . . . . . . . : " + w.proxyHost + "." + "corp.local\n" +
      "  Port . . . . . . . . . . . : " + w.proxyPort + "\n" +
      "  [\u2713] Don't use the proxy server for local addresses\n" +
      "  (" + w.proxyHost + " does not resolve; it was retired)",
    clockdrift:
      "Date & time\n" +
      "  System clock . . . . . . . : " + w.skewMin + " minutes ahead of the domain controller\n" +
      "  Set time automatically . . : Off\n" +
      "  Set time zone automatically: Off\n" +
      "  Last successful sync . . . : never\n" +
      "  (the domain tolerates five minutes)",
    defaultapp:
      "Default apps \u2014 by file type\n" +
      "  " + w.ext + "  \u2192  " + w.gotApp + "\n" +
      "  (" + w.wantApp + " is installed, and opens the same file correctly when launched directly)",
    updatepause:
      "Windows Update \u2192 Advanced options\n" +
      "  Pause updates . . . . . . : Paused until a date " + w.pausedUntil + "\n" +
      "  Last update installed . . : " + w.pausedWeeks + " weeks ago\n" +
      "  (the page reports “You're up to date” while a pause is in force)",
    searchindex:
      "Indexing Options\n" +
      "  " + w.idxCount + " items indexed. Indexing complete.\n" +
      "  Included locations:\n" +
      "    Users  \u2014 default\n" +
      "    Start Menu\n" +
      "    Internet Explorer History\n" +
      "  (" + w.folder + " is not listed)",
    sleepjob:
      "Power Options \u2192 Advanced settings\n" +
      "  Sleep after \u2014 On battery . : " + w.sleepMins + " minutes\n" +
      "  Sleep after \u2014 Plugged in  : " + w.sleepMins + " minutes\n" +
      "  Allow wake timers  . . . . : Disabled\n" +
      "  (the job starts at " + w.jobHour + " and its log stops " + w.sleepMins +
      " minutes later)",
    fwinbound:
      "Inbound Rules \u2014 filtered to this program\n" +
      "  Name . . . . : " + w.ruleName + "\n" +
      "  Program  . . : " + w.program + "\n" +
      "  Profile  . . : Domain, Private\n" +
      "  Enabled  . . : Yes\n" +
      "  Action . . . : Block"
  }[G.fault.key];
  return out || "";
}

/* Five pages offered: the one that answers it, and four that do not. */
export function winsettingsTools(G, shuffle) {
  var right = PANELS.filter(function (p) { return p.key === G.fault.panel; });
  if (!right.length) {
    throw new Error('winsettings: fault "' + G.fault.key + '" names panel "' + G.fault.panel +
      '", which is not one of the twelve.');
  }
  var wrong = shuffle(PANELS.filter(function (p) { return p.key !== G.fault.panel; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (p) {
    var iso = p.key === G.fault.panel;
    return {
      key: p.key, label: p.where, mins: iso ? 2 : 3, isolating: iso,
      result: iso ? readout(G) : p.blind
    };
  });
}

export function machineRows(G) {
  var w = G.winsettings;
  return [
    { k: "Host name", v: w.host, bad: false },
    { k: "This floor", v: w.here + ".0/24, gateway " + w.gw, bad: false },
    { k: "Address held", v: G.fault.key === "staticleft" ? w.ip + "  (static)" : w.should,
      bad: G.fault.key === "staticleft" },
    { k: "Signed in as", v: "a standard domain user, with an administrator to hand", bad: false },
    { k: "Everything else on the floor", v: "working normally", bad: false }
  ];
}

export function correctPanel(fault) { return fault.panel; }
export function correctFinding(fault) { return fault.finding; }

export function findingWhy(fault, chosen) {
  if (chosen === fault.finding) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is a setting rather than an error, which is exactly why it reads as normal \u2014 " +
      "and it is the fault. " + fault.root;
  }
  var f = findingByKey(chosen);
  if (!f) return "";
  return "That is not what this page says. " + fault.wrongWhy +
    " Read the page again, and read what the setting MEANS rather than whether it looks unusual.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const WINSETTINGS_FACTS = [
  ["A setting is not an error",
    "Nothing on this track is broken. Every one of these machines is doing precisely what it was configured to do, " +
      "which is why none of them report a fault and why reimaging fixes all of them at forty times the cost."],
  ["Static addresses do not know they have moved",
    "A machine given an address by hand keeps it through an office move, a subnet change and a re-cable. DHCP " +
      "notices; a typed-in address cannot. If a machine must hold one, it belongs in a reservation, not on the desk."],
  ["Public and Private decide who can reach YOU",
    "The profile does not affect what the machine can get to, which is why the user says the internet is fine. It " +
      "decides what the machine answers \u2014 discovery, sharing, and the rules attached to them."],
  ["Metered is an instruction, not a fault",
    "Windows on a metered link defers updates, drivers and sync, silently and on purpose. It will report itself up " +
      "to date the whole time, because it is up to date with everything it was permitted to fetch."],
  ["Five minutes",
    "Domain authentication refuses tickets outside about five minutes of clock skew, and the failure it produces " +
      "reads as a bad password. Two password resets and a phone call later, nobody has looked at the clock."],
  ["A timeout is a stopwatch",
    "A pause that is the same length every single time is something waiting to give up. Congestion varies. If the " +
      "delay is identical on every attempt, stop looking at bandwidth and start looking at what is not answering."],
  ["Do not turn the firewall off to test the firewall",
    "Disable the single rule instead. Switching the firewall off proves nothing you could not prove more narrowly, " +
      "and the machines it gets left off on are the ones nobody ever revisits."]
];
