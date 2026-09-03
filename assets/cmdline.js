/* =====================================================================
   Field Service Center — Core 2: the command line

   Objective 1.5, "use the appropriate Microsoft command-line tool", and the
   word doing the work in that sentence is APPROPRIATE. Nobody fails this
   objective by not knowing what ipconfig does. They fail it by reaching for
   the command they are comfortable in, reading output that looks like an
   answer, and acting on it.

   SO THE TRACK GRADES THREE THINGS, IN ORDER.

     1. WHICH COMMAND. One of eleven, and the others are not nonsense —
        every one is a real tool that a working technician runs, and on the
        wrong ticket each of them returns something plausible.

     2. WHAT THE OUTPUT ACTUALLY SAYS. This is the half that is skipped.
        `sfc /scannow` reporting that it found and repaired files is not the
        same as reporting it found none, and the difference decides whether
        there is a second fault underneath.

     3. WHETHER IT NEEDED ADMINISTRATOR. A command that silently did less
        because it was run in a normal prompt is the most dangerous output
        on this track: it looks like a clean result.

   THE OUTPUT IS GENERATED FROM THE TICKET. Every figure a student reads —
   the address, the sector count, the corrupt-file count, the policy that
   applied — comes from the machine this ticket dealt. There is no fixed
   transcript to memorise, which is the point.
   ===================================================================== */

/* =====================================================================
   The commands

   `needsAdmin` is a graded property rather than a note, because "run it as
   administrator" is the single most common reason a correct command
   returned a wrong answer.
   ===================================================================== */
export const COMMANDS = [
  { key: "ipconfig", cmd: "ipconfig /all", needsAdmin: false,
    sees: "Every adapter, its address, how it got one, the DNS servers it was told to use, and its MAC.",
    blind: "Whether any of that is reachable. An address is a claim, not a connection." },
  { key: "ping", cmd: "ping", needsAdmin: false,
    sees: "Whether something answers, and how long it takes. The fastest way to separate 'no route' from 'slow route'.",
    blind: "Why. And a device that does not answer a ping is not necessarily down — plenty are configured not to reply." },
  { key: "nslookup", cmd: "nslookup", needsAdmin: false,
    sees: "What a name resolves to, and which server answered. It separates a name problem from a network problem in one line.",
    blind: "Whether the address it returned is the right one, or whether anything is listening on it." },
  { key: "tracert", cmd: "tracert", needsAdmin: false,
    sees: "Every hop between here and there, and where the delay or the wall is.",
    blind: "It is slow, and a hop that does not reply is usually a device configured not to, rather than a fault." },
  { key: "netstat", cmd: "netstat -ano", needsAdmin: false,
    sees: "Every connection and listening port, with the process ID that owns it.",
    blind: "It names a number, not a program. The ID has to be looked up before it means anything." },
  { key: "sfc", cmd: "sfc /scannow", needsAdmin: true,
    sees: "Whether protected system files differ from what Windows expects, and repairs them from the local store.",
    blind: "It cannot repair anything if the local store itself is damaged, which is when DISM comes first." },
  { key: "dism", cmd: "DISM /Online /Cleanup-Image /RestoreHealth", needsAdmin: true,
    sees: "Whether the component store Windows repairs FROM is itself intact, and repairs it from Windows Update.",
    blind: "It is the layer under sfc. Running it when sfc would have done is slow rather than wrong." },
  { key: "chkdsk", cmd: "chkdsk /f /r", needsAdmin: true,
    sees: "File-system errors and unreadable sectors, and recovers what it can from the bad ones.",
    blind: "It takes hours on a large disk, it needs the volume locked, and it is not a health check — SMART is." },
  { key: "gpupdate", cmd: "gpupdate /force", needsAdmin: false,
    sees: "Policy re-applied now rather than at the next refresh.",
    blind: "It tells you it applied, never WHAT applied. That is gpresult's job." },
  { key: "gpresult", cmd: "gpresult /r", needsAdmin: false,
    sees: "Which policies actually reached this user and this machine, and which were filtered out.",
    blind: "It reports the result, not the reason a policy was written." },
  { key: "sysinfo", cmd: "systeminfo", needsAdmin: false,
    sees: "Build, install date, uptime, domain, memory and every hotfix on the machine, in one screen.",
    blind: "Nothing about whether any of it is working." }
];

export function commandByKey(k) {
  return COMMANDS.filter(function (c) { return c.key === k; })[0] || null;
}

/* What the output MEANS. The second graded call, and the one people skip. */
export const READINGS = [
  { key: "apipa",     label: "It never got an address from the server — that is a self-assigned one" },
  { key: "resolves",  label: "The name resolves correctly; the problem is not DNS" },
  { key: "staledns",  label: "The name resolves to an address nothing is listening on any more" },
  { key: "noroute",   label: "Nothing is answering, and it stops at the same hop every time" },
  { key: "repaired",  label: "It found damaged files and repaired them — something caused that" },
  { key: "cantrepair",label: "It found damage and could not repair it; the source it repairs from is damaged too" },
  { key: "clean",     label: "It found nothing wrong, which rules this out rather than fixing anything" },
  { key: "reallocs",  label: "The disk is remapping sectors — the file system is a symptom, not the fault" },
  { key: "filtered",  label: "The policy exists and was filtered out before it reached this machine" },
  { key: "notadmin",  label: "It did less than it says, because it was not run as administrator" },
  { key: "portheld",  label: "Something is already holding the port, and it names the process that has it" },
  { key: "refreshok", label: "Policy refreshed without error, and the setting still is not there" },
  { key: "buildbehind", label: "The machine is on a build the software does not support" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const CMDLINE_FAULTS = [
  {
    key: "noaddress", part: "a machine that never got an address", objective: "1.5",
    hint: "The address the machine is using was not given to it by anything \u2014 it made it up because nobody answered. Ask what is supposed to answer, and note that a stack broken enough to need a driver could not have made up an address either.",
    cmd: "ipconfig", reading: "apipa", admin: false,
    root: "The machine is on a 169.254 address, which Windows assigns itself when no DHCP server answered. Nothing about the network stack is broken; nothing gave it a lease.",
    observable: "one machine with no network at all, on a floor where everybody else is working normally",
    symptoms: ["I've got no internet at all", "Everyone else seems fine",
      "It was working when I left on Friday"],
    fixes: "Find out why no lease came back — cable, port, VLAN or an exhausted scope — and fix that. Renewing on the client just asks the same silent server again.",
    wrongReflex: "reinstall the network driver",
    wrongWhy: "The adapter is working. It asked for an address and assigned itself one when nothing replied, which is the stack doing exactly what it should. A driver cannot make a server answer.",
    evidence: "An IPv4 address starting 169.254 with no DHCP server listed at all",
    blame: "A network adapter driver that has failed",
    prevent: "Get scope exhaustion and failed leases onto the monitoring, so an empty DHCP scope raises an alert rather than ten calls from one floor"
  },
  {
    key: "dnsstale", part: "a name pointing at the old server", objective: "1.5",
    hint: "The name resolves, immediately and cleanly, so the naming is working perfectly. Ask what it resolved TO and whether anything is listening there \u2014 a correct answer to the wrong address looks exactly like a correct answer.",
    cmd: "nslookup", reading: "staledns", admin: false,
    root: "The application server moved and its DNS record still names the old address. The name resolves perfectly and resolves to somewhere nothing is listening.",
    observable: "an application that times out for everybody, on a network where everything else works",
    symptoms: ["It just spins and then times out", "The website's fine",
      "They moved that server at the weekend"],
    fixes: "Correct the record, and shorten its lifetime while the migration is in progress. Then flush the clients that cached the old answer rather than waiting them out.",
    wrongReflex: "the application",
    wrongWhy: "The application is running and answering on its new address. Reinstalling the client on forty desks would fix nothing, because every one of them is being sent to the same wrong place.",
    evidence: "A name resolving successfully to an address that answers nothing",
    blame: "An application that needs reinstalling",
    prevent: "Shorten the record's lifetime BEFORE a migration rather than after it, so the day a server moves the old answer expires in minutes instead of a day"
  },
  {
    key: "sfcrepaired", part: "system files that had been damaged", objective: "1.5",
    hint: "Read the last line properly: it says it found damage and put it back. That is the half you can see \u2014 ask what damaged protected system files in the first place, because nothing on this ticket has answered that yet.",
    cmd: "sfc", reading: "repaired", admin: true,
    root: "Protected system files were damaged and the scan repaired them from the local store. The repair is the easy half; what damaged them is the ticket.",
    observable: "a machine misbehaving in several unrelated ways at once, on a scan that finds and fixes real damage",
    symptoms: ["All sorts of odd things", "It's not one thing, it's everything",
      "It keeps shutting down when the cleaner's in"],
    fixes: "The files are repaired. Now find the cause — unclean shutdowns, failing storage, or something writing where it should not — because repaired files that are damaged again next week are a symptom you have treated twice.",
    wrongReflex: "call it fixed",
    wrongWhy: "A repair that works is the most convincing wrong place to stop. Files do not corrupt themselves, and the thing that corrupted them is still doing it.",
    evidence: "A scan reporting corrupt files found AND successfully repaired, on a machine with no other explanation offered",
    blame: "A machine that has already been put right",
    prevent: "Find what is corrupting the files — unclean shutdowns, failing storage, something writing where it should not — because a repair you run twice is a diagnosis you never did"
  },
  {
    key: "dismfirst", part: "a repair that cannot repair itself", objective: "1.5",
    hint: "It found the damage and could not repair it, and running the same command again will reach for the same source. Ask where the repair copies COME from, and what it means when that store is damaged too.",
    cmd: "dism", reading: "cantrepair", admin: true,
    root: "The file scan found damage and could not fix it, because the component store it repairs FROM is damaged as well. There is a layer under this one and it has to go first.",
    observable: "a system file scan that runs to the end, reports damage, and says it could not repair it",
    symptoms: ["I ran the scan like it said online", "It found things and couldn't fix them",
      "I've run it three times"],
    fixes: "Repair the component store from Windows Update first, then run the file scan again. Running the file scan a fourth time will produce the same sentence, because it is reading from something that is itself broken.",
    wrongReflex: "run it again",
    wrongWhy: "Repetition is the natural response to a tool that failed, and it is exactly wrong here. The tool did not fail; it correctly reported that its own source is unusable.",
    evidence: "A scan finding corruption it was unable to repair, rather than finding none",
    blame: "A repair tool that keeps failing",
    prevent: "Put the order in the team's own notes: DISM when SFC finds damage it cannot repair. It is the most repeated wasted hour on this objective"
  },
  {
    key: "diskbad", part: "a disk remapping sectors underneath", objective: "1.5",
    hint: "The check fixes them and they come back, so the fixing is not the problem \u2014 something keeps producing them. Ask what sits underneath a file system and what its own health page has been quietly recording.",
    cmd: "chkdsk", reading: "reallocs", admin: true,
    root: "The file-system check keeps finding and fixing errors, and they come back. The errors are downstream of a drive that is quietly remapping unreadable sectors.",
    observable: "file-system errors that are repaired and return within days, on the same machine",
    symptoms: ["It fixed it and now it's back", "It's getting slower",
      "Sometimes a file just won't open"],
    fixes: "Stop repairing the symptom. Get the data off, replace the drive, and restore. Every further check on a failing disk is hours of reading that make the failure worse.",
    wrongReflex: "run the check again",
    wrongWhy: "The check is doing its job perfectly and will keep doing it until the disk stops responding altogether. Repairing a file system on a dying drive is bailing out a boat with a hole in it.",
    evidence: "File-system errors recurring after a clean repair, against a reallocated-sector count that is climbing",
    blame: "A file system that needs repairing again",
    prevent: "Alert on the reallocated-sector count rather than on the file-system errors, so the drive is replaced before the errors start"
  },
  {
    key: "policyfiltered", part: "a policy that never reached the machine", objective: "1.5",
    hint: "The policy exists, it is linked, and it did not apply here. A refresh recalculates exactly the same sum, so ask what decides whether a linked policy applies to a particular machine.",
    cmd: "gpresult", reading: "filtered", admin: false,
    root: "The policy exists, is linked, and was filtered out for this machine by a security group it is not a member of. Forcing a refresh applies exactly the same set again.",
    observable: "one machine missing a setting that every comparable machine has, after a policy refresh that reports success",
    symptoms: ["The drive mapping isn't there", "Everyone else has it",
      "I've told it to update the policy about six times"],
    fixes: "Put the machine in the group the policy filters on, then refresh. The refresh was never the problem — it was applying the right answer to the wrong question.",
    wrongReflex: "force a policy update",
    wrongWhy: "gpupdate reports that it applied policy, and it did. It applied the policies that reach this machine, which is the set that has never included this one.",
    evidence: "The policy listed as filtered out under a named security group, rather than absent from the list",
    blame: "A policy refresh that is not running",
    prevent: "Record which security group each policy filters on, beside the policy, so the next missing setting is a two-minute check instead of six forced refreshes"
  },
  {
    key: "portinuse", part: "a service that cannot take its port", objective: "1.5",
    hint: "The service is installed correctly and cannot claim what it needs to start. Reinstalling would put back the same thing wanting the same thing \u2014 ask what is already holding it, and how you would find out what that is.",
    cmd: "netstat", reading: "portheld", admin: false,
    root: "The service will not start because something else is already listening on the port it wants. The service log says only that it could not bind.",
    observable: "a service that fails to start every time, on a machine with nothing else obviously wrong",
    symptoms: ["The service just won't start", "It worked before we installed the other thing",
      "The log doesn't really say why"],
    fixes: "Find the process holding the port and decide which of the two should have it. Moving one of them is a configuration change; stopping the wrong one is an outage somewhere else.",
    wrongReflex: "reinstall the service",
    wrongWhy: "A reinstall puts back a service that will ask for the same port and be refused in the same way. Nothing about the installation is damaged.",
    evidence: "The port in a listening state against a process ID that is not the service being started",
    blame: "A service installation that is damaged",
    prevent: "Keep a register of which service owns which port on this machine, so the next installation is checked against it rather than discovered by a service that will not start"
  },
  {
    key: "notadminrun", part: "a command that quietly did less", objective: "1.5",
    hint: "Read the output from the TOP rather than the bottom. Something refused at the first line and everything after it is the sound of a tool that never started, so ask what that tool requires before it will run at all.",
    cmd: "sfc", reading: "notadmin", admin: false,
    root: "The scan was run in an ordinary prompt. It refused at the start, the message scrolled past, and the technician read the end of the output as a result.",
    observable: "a scan that appears to have completed and changed nothing at all",
    symptoms: ["I ran the scan and it didn't help", "It seemed to finish",
      "The machine's still doing it"],
    fixes: "Run it again from an elevated prompt and read the FIRST line as well as the last. Then decide what the real result means.",
    wrongReflex: "escalate the fault",
    wrongWhy: "Handing this on says the scan came back clean, which is not what happened — the scan never ran. The next person starts from a false negative you gave them.",
    evidence: "A scan ending without a result line at all, having refused elevation at the start",
    blame: "A fault that belongs with somebody else",
    prevent: "Put “run it elevated, and read the first line” in the runbook, because this one gets reported as a clean result and poisons the next person's diagnosis"
  },
  {
    key: "pingfine", part: "a network that is not the problem", objective: "1.5",
    hint: "Nothing here is failing. Every reply comes back promptly with no loss, which does not repair anything \u2014 ask what that result rules OUT, and what is therefore left to look at rather than who to hand it to.",
    cmd: "ping", reading: "clean", admin: false,
    root: "The complaint arrived as a network fault and the network is fine. Every reply comes back promptly with no loss, which does not fix anything — it takes a whole domain off the list.",
    observable: "a slow application on a machine whose network answers immediately and consistently",
    symptoms: ["The network's terrible today", "Everything's slow",
      "It must be the internet"],
    fixes: "Say plainly that the network is clear and move on to the machine itself. A negative result is worth stating out loud, because otherwise the next person tests it again.",
    wrongReflex: "escalate to the network team",
    wrongWhy: "Handing a clean network to the network team costs them an afternoon proving what you already proved. Ruling a domain out is a finding, and it belongs in the ticket rather than in somebody else's queue.",
    evidence: "Consistent low-latency replies with zero loss, on the machine that is reporting the fault",
    blame: "A network that is too slow",
    prevent: "Write the clean result into the ticket. A domain ruled out and not recorded is a domain the next person tests again at the customer's expense"
  },
  {
    key: "hopwall", part: "a route that stops at the same place", objective: "1.5",
    hint: "It dies at the same hop every time, so this is repeatable and locatable rather than flaky. Look at WHOSE equipment that hop is, and ask what your own site's firewall could possibly have to do with a device at the far end.",
    cmd: "tracert", reading: "noroute", admin: false,
    root: "The path to the branch office dies at the same hop on every attempt, and that hop is the far end's own edge device rather than anything on this site.",
    observable: "one destination unreachable while everything else works, from every machine on the floor",
    symptoms: ["We can't get to the other office", "Everything else is fine",
      "They say it's our end"],
    fixes: "Take the trace to the other site's provider with the hop named. It is not your network and the evidence says where it stops, which is what turns a disagreement into a ticket somebody else can act on.",
    wrongReflex: "the local firewall",
    wrongWhy: "A local rule would stop the traffic here, at the first hop. This one crosses the internet and dies at the far end, which puts it past everything you administer.",
    evidence: "A trace reaching the same distant hop every time and going no further",
    blame: "A local firewall that is blocking it",
    prevent: "Keep the trace, with the hop named, on the ticket — so the conversation with the far site's provider starts from evidence rather than from two people blaming each other"
  },

  /* ---------------------------------------------------------------------
     TWO MORE, ON THE LAST TWO COMMANDS THAT WERE ON THE BENCH AND NEVER
     THE ANSWER.

     `gpupdate` and `systeminfo` were both offered as wrong options on every
     one of the other ten tickets. A command that can only ever be wrong is
     one a student learns to stop reading, which is the opposite of what an
     eleven-command bench is for.
     --------------------------------------------------------------------- */
  {
    key: "refreshedanyway", part: "a refresh that worked and changed nothing", objective: "1.5",
    hint: "The command reported success and it was telling the truth. Ask what it is reporting success AT — applying what reaches this machine is not the same claim as applying what somebody wrote — and then ask what would have to be true for a correct policy to reach nothing.",
    cmd: "gpupdate", reading: "refreshok", admin: false,
    root: "The drive mapping was added to a policy that afternoon and the technician forced a refresh, which completed with no errors. It refreshed the policies that apply to this machine, and the new one is linked to an organisational unit this machine is not in.",
    observable: "a policy refresh completing cleanly on a machine the new setting never reaches",
    symptoms: ["I forced a refresh and it said it worked", "The policy is definitely there",
      "It works for the person next to me"],
    fixes: "Believe the success message — it refreshed correctly — and stop treating it as evidence the setting arrived. Then check where this machine actually sits and what is linked there, because a refresh applies what reaches it and nothing else.",
    wrongReflex: "run the refresh again, and then reboot",
    wrongWhy: "It will succeed again, for the same reason, and the reboot will not change which policies are linked to where this machine lives. Repeating a command that already reported success is the most common way an hour goes missing.",
    evidence: "A clean policy refresh on a machine whose container the new policy is not linked to",
    blame: "A policy refresh that is not working",
    prevent: "Read a refresh as “what reaches this machine has been reapplied” rather than as “the setting is now here”, because the two sentences differ by exactly the thing that is usually wrong"
  },
  {
    key: "buildmismatch", part: "a machine on a build the software will not run on", objective: "1.5",
    hint: "Everybody is looking at the installer and the installer is fine — it runs on the machine next to this one. Ask what is different about the MACHINE rather than about the software, and note that the answer is a number nobody looks up until they have wasted an afternoon.",
    cmd: "sysinfo", reading: "buildbehind", admin: false,
    root: "The application refuses to install with an error nobody can find. It requires a minimum Windows build, and this machine has been out of the office long enough that its feature update has never been applied — it is several versions behind the rest of the floor.",
    observable: "one machine refusing an install that works everywhere else on the same floor",
    symptoms: ["The installer must be corrupt", "It worked on everyone else's",
      "This machine has always been awkward"],
    fixes: "Get the machine onto the supported build, which means the feature update it has been missing, then install. It is worth saying plainly that the installer was never the problem, because somebody has downloaded it three times.",
    wrongReflex: "download the installer again",
    wrongWhy: "The installer is fine and has been proved fine on every other machine on the floor. Re-downloading it tests the one thing already known to be good and leaves the actual requirement unread.",
    evidence: "An operating system build below the application's stated minimum, on the one machine that refuses it",
    blame: "An installer that keeps arriving corrupt",
    prevent: "Check the build against the requirement before the third download, because “works on the machine next to it” means the difference is the machine and the build is the first number to look at"
  }
];

/* =====================================================================
   The transcript

   Generated from the ticket, so nothing here is a fixed screen to
   memorise: the address, the counts and the names are this machine's.
   ===================================================================== */
export function buildCmdline(r, fault) {
  var oct = r.int(2, 250);
  var c = {
    host: r.pick(["WKS-", "DESK-", "LT-"]) + r.int(1000, 9999),
    subnet: "10." + r.int(10, 60) + "." + r.int(1, 40),
    apipa: "169.254." + r.int(2, 254) + "." + oct,
    server: r.pick(["appsrv01", "finance-app", "ledger", "quotes-svc"]),
    oldIp: null, newIp: null,
    corrupt: r.int(3, 41),
    reallocs: r.int(180, 2400),
    port: r.pick([8080, 5432, 1433, 3306, 9000]),
    pid: r.int(1200, 9800),
    holder: r.pick(["node.exe", "java.exe", "httpd.exe", "sqlservr.exe"]),
    policy: r.pick(["Map Finance Drive", "Deploy Printer FIN-02",
      "Restrict Removable Media", "Set Proxy Configuration"]),
    group: r.pick(["FIN-Workstations", "Floor2-Desktops", "Managed-Clients"]),
    build: r.pick(["19045", "22000", "22621"]),
    needBuild: "22631",
    hotfix: r.int(2, 9),
    hop: r.int(7, 13),
    hopName: r.pick(["edge-gw.branch", "core1.branch", "wan-rtr.branch"]),
    ms: r.int(2, 14),
    branch: r.pick(["the Dunmore branch", "the northern depot", "the second site"])
  };
  c.ip = c.subnet + "." + oct;
  c.oldIp = c.subnet + "." + r.int(200, 240);
  c.newIp = "10." + r.int(61, 90) + "." + r.int(1, 40) + "." + r.int(10, 90);
  c.dns = c.subnet + ".1";
  return c;
}

/* The output the RIGHT command produces on this ticket. */
export function transcript(G) {
  var c = G.cmdline, f = G.fault.key;
  var out = {
    noaddress: "Ethernet adapter Ethernet:\n" +
      "   Autoconfiguration IPv4 Address . : " + c.apipa + "(Preferred)\n" +
      "   Subnet Mask . . . . . . . . . . : 255.255.0.0\n" +
      "   DHCP Enabled. . . . . . . . . . : Yes\n" +
      "   DHCP Server . . . . . . . . . . : \n" +
      "   Default Gateway . . . . . . . . : ",
    dnsstale: "Server:  dc01." + c.subnet + ".1\n" +
      "Name:    " + c.server + ".corp.local\n" +
      "Address: " + c.oldIp + "\n\n" +
      "(the service now answers on " + c.newIp + ")",
    sfcrepaired: "Beginning verification phase of system scan.\n" +
      "Verification 100% complete.\n\n" +
      "Windows Resource Protection found corrupt files and successfully repaired them.\n" +
      "  " + c.corrupt + " files repaired.",
    dismfirst: "Beginning verification phase of system scan.\n" +
      "Verification 100% complete.\n\n" +
      "Windows Resource Protection found corrupt files but was unable to fix some of them.\n" +
      "  " + c.corrupt + " files could not be repaired.",
    diskbad: "Stage 1: Examining basic file system structure ...\n" +
      "  File verification completed.\n" +
      "Stage 4: Looking for bad clusters in user file data ...\n" +
      "  " + c.reallocs + " sectors reallocated by the drive since the last check.\n" +
      "  Errors found and corrected. (Third time this month.)",
    policyfiltered: "USER SETTINGS\n" +
      "  Applied Group Policy Objects\n" +
      "    Default Domain Policy\n" +
      "  The following GPOs were not applied because they were filtered out\n" +
      "    " + c.policy + "\n" +
      "      Filtering: Denied (Security) — not a member of " + c.group,
    portinuse: "  Proto  Local Address        State        PID\n" +
      "  TCP    0.0.0.0:" + c.port + "          LISTENING    " + c.pid + "\n" +
      "  (" + c.pid + " is " + c.holder + ", which is not the service you are starting)",
    notadminrun: "You must be an administrator running a console session in order to\n" +
      "use the sfc utility.\n\n" +
      "(and then nothing else — the scan never began)",
    pingfine: "Reply from " + c.dns + ": bytes=32 time=" + c.ms + "ms TTL=128\n" +
      "Reply from " + c.dns + ": bytes=32 time=" + c.ms + "ms TTL=128\n" +
      "Reply from " + c.dns + ": bytes=32 time=" + (c.ms + 1) + "ms TTL=128\n\n" +
      "    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)",
    hopwall: "  " + (c.hop - 2) + "    " + c.ms + " ms   " + c.ms + " ms   isp-core\n" +
      "  " + (c.hop - 1) + "    " + (c.ms + 9) + " ms   " + (c.ms + 8) + " ms   " + c.hopName + "\n" +
      "  " + c.hop + "     *        *        Request timed out.\n" +
      "  " + (c.hop + 1) + "     *        *        Request timed out.",
    refreshedanyway:
      "Updating policy...\n\n" +
      "Computer Policy update has completed successfully.\n" +
      "User Policy update has completed successfully.\n\n" +
      "(no errors, no warnings — and the setting is still not there)",
    buildmismatch:
      "Host Name:                 " + c.host + "\n" +
      "OS Name:                   Microsoft Windows 11 Pro\n" +
      "OS Version:                10.0." + c.build + " N/A Build " + c.build + "\n" +
      "System Type:               x64-based PC\n" +
      "Hotfix(s):                 " + c.hotfix + " Hotfix(s) Installed.\n\n" +
      "(the application requires build " + c.needBuild + " or later)"
  }[f];
  /* THROWS RATHER THAN RETURNING AN EMPTY STRING. Same shape as the defect
     that shipped six blank benches on the scripting track: the student runs
     the right command and reads an empty pane, and nothing reports it. */
  if (!out) {
    throw new Error('cmdline: fault "' + f + '" has no transcript. Add one — the correct ' +
      "command for this fault currently prints nothing.");
  }
  return out;
}

export function cmdlineTools(G, shuffle) {
  var right = COMMANDS.filter(function (c) { return c.key === G.fault.cmd; });
  var wrong = shuffle(COMMANDS.filter(function (c) { return c.key !== G.fault.cmd; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (c) {
    var iso = c.key === G.fault.cmd;
    return {
      key: c.key, label: c.cmd, mins: iso ? 2 : 3, isolating: iso,
      needsAdmin: c.needsAdmin,
      result: iso ? transcript(G) : c.blind
    };
  });
}

export function machineRows(G) {
  var c = G.cmdline;
  return [
    { k: "Host name", v: c.host, bad: false },
    { k: "Address", v: G.fault.key === "noaddress" ? c.apipa : c.ip,
      bad: G.fault.key === "noaddress" },
    { k: "DNS server", v: c.dns, bad: false },
    { k: "Prompt used", v: G.fault.admin ? "Administrator" : "Standard user",
      bad: !G.fault.admin && commandByKey(G.fault.cmd).needsAdmin }
  ];
}

export function correctCommand(fault) { return fault.cmd; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this output says. " + fault.wrongWhy +
    " Read it again — and read the FIRST line as well as the last.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const CMDLINE_FACTS = [
  ["169.254 is not an address, it is a failure",
    "Windows assigns itself one when no DHCP server answered. The stack is working perfectly; nothing gave it a " +
      "lease. Renewing asks the same silent server the same question."],
  ["DISM before SFC, when SFC cannot repair",
    "sfc repairs from a local component store. If that store is damaged too, sfc will find corruption and fail to " +
      "fix it however many times you run it. DISM repairs the store; then sfc works."],
  ["A repair that worked is not a diagnosis",
    "Files do not corrupt themselves. A scan that found and fixed real damage has treated the symptom, and the " +
      "thing that caused it — unclean shutdowns, a failing disk, something writing where it should not — is still there."],
  ["gpupdate says it applied. gpresult says what.",
    "Forcing a refresh re-applies the set of policies that reach this machine. If the one you want is filtered out " +
      "by group membership, it will be filtered out again, faster."],
  ["chkdsk is a repair, not a health check",
    "It fixes the file system. A drive remapping sectors will damage the file system again next week, and every " +
      "further full check reads the whole surface of a disk that is already failing."],
  ["Read the first line",
    "A command refused for elevation prints its refusal at the START and then stops. Scroll to the bottom, see no " +
      "errors, and you will report a clean result for a scan that never ran."],
  ["A clean result is a finding",
    "Ruling a domain out is worth saying out loud and writing down. Otherwise the next person tests exactly the " +
      "same thing, and the customer pays for it twice."]
];
