/* =====================================================================
   Field Service Center — Core 2: scripting, remote access, and AI

   Objectives 4.8, "explain the basics of scripting", 4.9, "use remote
   access technologies", and 4.10, "explain basic concepts related to
   artificial intelligence".

   THREE OBJECTIVES, ONE THEME: TOOLS THAT MULTIPLY WHATEVER YOU GIVE THEM.
   A script, a remote session and a language model all take one person's
   decision and apply it at a scale where being wrong is expensive. That is
   the whole reason 4.8 asks about UNINTENDED CONSEQUENCES by name, and it
   is why these three sit together here.

   4.8 IS NOT "CAN YOU WRITE CODE". The objective is about knowing what a
   script is for, what the common file types are, and — the part with the
   marks in it — what happens when one goes wrong. A script that does the
   right thing to the wrong set of machines is not a small mistake made
   quickly; it is a large mistake made instantly, everywhere, before anybody
   can stop it.

   4.9 IS ABOUT CHOOSING THE RIGHT ACCESS AND CLOSING IT AFTERWARDS. RDP,
   VPN, SSH, remote monitoring and management, third-party tools, and the
   consent of the person whose screen it is. Most of these tickets are about
   an access that was opened for a good reason and never closed.

   4.10 IS NEW, AND THE EXAM'S ANGLE ON IT IS PRACTICAL RATHER THAN
   PHILOSOPHICAL: what these systems are for, what they get wrong, and what
   you must not put into them. A model that produces a confident, fluent,
   completely wrong command is not malfunctioning — that is the failure mode
   of the technology, and a technician who does not know that will run it.
   ===================================================================== */

export const CHECKS = [
  { key: "scriptread", where: "The script itself, read before it runs",
    sees: "What it does, to what, and whether the target is what somebody thinks it is.",
    blind: "What it will do at scale. That is arithmetic on top of what you read here." },
  { key: "scripttarget", where: "What the script was actually pointed at",
    sees: "The collection, group or list it will run against, and how many members that has today.",
    blind: "How that list is built. A group that grows on its own is a different risk from a typed list." },
  { key: "scripttype", where: "The file type, and what will interpret it",
    sees: "Whether it is a shell script, a batch file, PowerShell, Python or JavaScript — and what that implies about where it runs.",
    blind: "What it contains. The extension tells you the interpreter, not the intent." },
  { key: "scriptlog", where: "What the script did when it ran — its own output",
    sees: "How many objects it touched, how many succeeded, and what it reported at the end.",
    blind: "What the change means. It counts operations rather than consequences." },
  { key: "remotecfg", where: "The remote access in use — what kind, and how it is exposed",
    sees: "RDP, VPN, SSH, RMM or a third-party tool, and what stands between it and the internet.",
    blind: "Whether it is needed any more, which is the question behind half of these." },
  { key: "sessionlog", where: "Who has connected remotely, when, and from where",
    sees: "Every session with its origin, including the ones nobody expected.",
    blind: "What was done in them, unless the tool records it — and most do not by default." },
  { key: "consent", where: "Whether the person at the machine knew and agreed",
    sees: "How the session was initiated, and whether the user was asked or merely informed.",
    blind: "Nothing technical. It is the difference between support and surveillance." },
  { key: "accountsstill", where: "The accounts and tools that still have access",
    sees: "Former suppliers, ex-employees and trial software that can still reach in.",
    blind: "Whether anybody has used them, which is the session log and is a worse question." },
  { key: "aioutput", where: "What the assistant actually produced, read line by line",
    sees: "The suggestion in full, including the parts that are confidently wrong.",
    blind: "Whether it is right. Fluency and correctness are unrelated here, which is the whole point." },
  { key: "aiinput", where: "What was typed into the assistant",
    sees: "Whether customer data, credentials or internal detail went into a third-party service.",
    blind: "Where it went afterwards, which is somebody else's system and somebody else's terms." },
  { key: "aiterms", where: "What the service does with what is put into it",
    sees: "Retention, training use, and where the data is processed.",
    blind: "Nothing — and almost nobody has read it, which is why it is a check rather than a formality." },
  { key: "verifysrc", where: "The vendor's own documentation, against the suggestion",
    sees: "Whether the command, the flag or the procedure exists at all.",
    blind: "Nothing. It is the check that costs two minutes and settles it." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "wrongtarget", label: "The script is correct and it is pointed at more machines than anybody intended" },
  { key: "notestrun", label: "It was run against everything without ever being run against one" },
  { key: "wrongtype", label: "The file type is not what will run in this environment" },
  { key: "noerrorhandling", label: "It carries on after a failure, so a partial run looks exactly like a complete one" },
  { key: "creds", label: "The credentials are written into the script, in a place people can read" },
  { key: "exposedrdp", label: "The remote access is published straight to the internet" },
  { key: "stillhasaccess", label: "Somebody who no longer works with you can still connect" },
  { key: "noconsent", label: "The session was opened without the person at the machine agreeing to it" },
  { key: "unattended", label: "The tool allows unattended access, and nobody decided that it should" },
  { key: "confidentwrong", label: "The suggestion is fluent, confident and describes something that does not exist" },
  { key: "dataleak", label: "Customer data was typed into a third-party service" },
  { key: "trainedon", label: "What is put into this service may be retained and used, and the terms say so" },
  { key: "execblocked", label: "The script is being refused by policy, and the refusal is a setting rather than a fault" },
  { key: "nosessionrecord", label: "The tool records who connected and nothing about what they did" },
  { key: "keysnotused", label: "The access is protected by a password alone, on a service the whole internet can reach" },
  { key: "cannotexplain", label: "The change was made from an instruction nobody in the room understands" },
  { key: "bias", label: "The tool is systematically wrong about one group, in the same direction every time" },
  { key: "iprisk", label: "Material of unclear origin has been put into something the customer will own" },
  { key: "nothingwrong", label: "This was done correctly" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

export const SCRIPTAI_FAULTS = [
  /* ---------------- 4.8 — scripting ---------------- */
  {
    key: "wrongtarget", part: "a correct script pointed at the wrong collection", objective: "4.8",
    hint: "The script did what it was written to do, correctly, on every machine it was given. Reading the code again examines the half that worked \u2014 ask what it was AIMED at, and who widened that months ago for something else.",
    check: "scripttarget", reading: "wrongtarget",
    root: "The script removes an old application and it does that perfectly. It was pointed at a device collection that somebody had widened months ago for an unrelated reason, so it ran against every machine in the company rather than the twelve it was written for.",
    observable: "a correct script that ran successfully against several hundred more machines than anybody intended",
    symptoms: ["The script worked fine", "It was only meant to do the design team",
      "It says 400-odd machines"],
    fixes: "Establish what was removed from where, restore what is needed, and then fix the collection. The script is not the fault and rewriting it will not stop this — the target is the fault.",
    wrongReflex: "review the script",
    wrongWhy: "It will be correct, because it was correct. The error is in what it was aimed at, and reading the code again is looking at the half that worked.",
    evidence: "A successful run against a collection several hundred larger than the intended twelve",
    prevent: "Make a script state its target count and require a confirmation before it acts, because “how many is this about to touch” is the question nobody asks and the one that matters",
    blame: "A script that had a bug in it"
  },
  {
    key: "notestrun", part: "a script that was never run against one machine", objective: "4.8",
    hint: "It was read carefully, and reading finds the errors you already know to look for. Ask what running it once against one machine would have found that no amount of reading could, and what rule follows from that.",
    check: "scriptlog", reading: "notestrun",
    root: "The script was written on Friday and run against the whole estate on Monday morning. It had never been run against a single machine, so a mistake that would have been obvious in one place became a mistake in four hundred, simultaneously, before anybody was at their desk.",
    observable: "a first execution of a new script against the entire estate",
    symptoms: ["I checked it over carefully", "It looked right",
      "It's done it to all of them"],
    fixes: "Deal with the damage, then adopt the rule: one machine, then a pilot group, then the estate. A script is a way of making a decision at scale and the scale is the part that needs the caution.",
    wrongReflex: "read it more carefully next time",
    wrongWhy: "It was read carefully. Reading is how you find the errors you already know to look for, and running it against one machine is how you find the ones you do not.",
    evidence: "A script's first ever execution against the entire estate, with no single-machine or pilot run before it",
    prevent: "One, then some, then all — as a standing rule with no exceptions, because the exception is always the change that seemed too simple to pilot",
    blame: "A script that was not written carefully enough"
  },
  {
    key: "wrongtype", part: "a script that cannot run where it was sent", objective: "4.8",
    hint: "The deployment reported success on every machine because the file ARRIVED, which is all the tool was ever checking. Ask what was supposed to interpret it at the other end, and whether that thing exists on a Windows fleet.",
    check: "scripttype", reading: "wrongtype",
    root: "A shell script was written for the Linux machines and pushed to the Windows fleet by a tool that does not care about file types. Nothing ran, nothing errored usefully, and the deployment reported success on every machine because the file arrived.",
    observable: "a deployment reporting complete success on machines where nothing was executed at all",
    symptoms: ["It says it deployed to all of them", "Nothing's actually changed",
      "There's no error anywhere"],
    fixes: "Send the right kind of script for the platform, and make the tool report whether it EXECUTED rather than whether it delivered. A file that arrived and did nothing reports as a success in most deployment systems.",
    wrongReflex: "redeploy it",
    wrongWhy: "It will arrive again, do nothing again, and report success again. The distinction that matters is between delivered and executed, and the tool is only reporting one of them.",
    evidence: "A shell script deployed to Windows endpoints, with delivery reported as success and no execution recorded anywhere",
    prevent: "Report execution rather than delivery, because a deployment tool's definition of success is usually that the file got there",
    blame: "A deployment tool that is not working properly"
  },
  {
    key: "noerrorhandling", part: "a script that keeps going after it fails", objective: "4.8",
    hint: "A third of the machines are wrong and the script reported success on all of them. Ask what the second step did when the first step failed, and what any script that carries on regardless makes a partial run look identical to.",
    check: "scriptlog", reading: "noerrorhandling",
    root: "The script copies a configuration file and then restarts a service. On a third of the machines the copy failed — a lock, a permission, a missing folder — and the script restarted the service anyway, because it does not check whether the previous step worked.",
    observable: "a third of the estate restarted onto a configuration that was never actually copied to them",
    symptoms: ["The script ran on all of them", "It didn't report any errors",
      "Some of them have gone wrong"],
    fixes: "Fix the machines, then fix the script so a failed step stops it and reports. A script that continues after a failure produces a partial run that is indistinguishable from a complete one.",
    wrongReflex: "run it again",
    wrongWhy: "It will fail on the same third for the same reasons and restart their services a second time. The failure is being ignored rather than being absent, and repetition ignores it again.",
    evidence: "Copy failures on a third of the machines, with the subsequent service restart executed on all of them regardless",
    prevent: "Make a failed step stop the script and report — this is what the objective means by unintended consequences, and a partial run that reports success is the most expensive shape of it",
    blame: "Machines that behaved inconsistently"
  },
  {
    key: "creds", part: "a password written into a script", objective: "4.8",
    hint: "Restricting the share fixes one copy of this. Ask what is actually written into line four, where else it has already been copied to by people who needed the same thing, and what would have to change for none of that to matter.",
    check: "scriptread", reading: "creds",
    root: "The script needs an administrative credential and it has one, typed into line four. The script lives on a share that everybody can read, and it has been copied into three other scripts by people who needed the same thing to work.",
    observable: "an administrative credential in plain text in a script on a readable share, copied into three others",
    symptoms: ["It has to log in to do the job", "It's on the internal share",
      "A few of us have copied that bit"],
    fixes: "Take the credential out, use a managed account and a proper secret store or the platform's own credential handling, and rotate the password — it must be treated as known. Then find the copies.",
    wrongReflex: "restrict the share's permissions",
    wrongWhy: "The password has been readable for however long, and it has already been copied into three other files that are somewhere else. Locking the door now does not un-know what has been read.",
    evidence: "A plain-text administrative credential in a script on a general-readable share, duplicated into three further scripts",
    prevent: "Never put a credential in a script — use the platform's credential handling — and treat any password that has ever been in one as compromised the moment you find it",
    blame: "A share whose permissions are too open"
  },

  /* ---------------- 4.9 — remote access ---------------- */
  {
    key: "exposedrdp", part: "remote access published to the internet", objective: "4.9",
    hint: "It is being attempted continuously from all over the world, so it has already been found. Changing the port changes which number gets tried \u2014 ask what should stand in front of that service so it is not on the internet at all.",
    check: "remotecfg", reading: "exposedrdp",
    root: "Remote desktop is reachable from the internet so that two people can work from home. There is no VPN, no gateway and no second factor, and the connection log shows a steady stream of attempts from addresses all over the world.",
    observable: "remote desktop answering directly from the internet, with continuous authentication attempts against it",
    symptoms: ["It's how we work from home", "It's got a strong password",
      "It's been like that for ages"],
    fixes: "Put it behind a VPN or a proper gateway with multi-factor, and close the direct exposure. Then check whether it has already been reached, because “ages” is a long time to be tried continuously.",
    wrongReflex: "change the port it listens on",
    wrongWhy: "It reduces the noise from indiscriminate scanning and stops nothing that is actually looking. The service is still published; it is now published somewhere marginally less obvious.",
    evidence: "Remote desktop answering on the internet-facing side with no gateway, no VPN and no second factor",
    prevent: "Provide a supported remote working route, because this is always somebody solving a real problem with the only tool they had",
    blame: "A remote desktop password that needs to be stronger"
  },
  {
    key: "stillhasaccess", part: "access that outlived the relationship", objective: "4.9",
    hint: "The firm's reputation is not the question and never was. Ask what is still installed, still checking in, and still capable of unattended access fourteen months after the contract ended \u2014 and who is accountable for it today.",
    check: "accountsstill", reading: "stillhasaccess",
    root: "The remote monitoring agent installed by the previous IT supplier is still on every machine, still checking in, and still capable of unattended access. That contract ended fourteen months ago.",
    observable: "a former supplier's remote access agent active on the whole estate more than a year after the contract ended",
    symptoms: ["That's from the old company", "It's just monitoring, isn't it",
      "Nobody ever took it off"],
    fixes: "Remove the agent from every machine, verify it is gone, and check the session history for the period since the contract ended. Then make removing supplier access part of ending a contract.",
    wrongReflex: "leave it, they are a reputable firm",
    wrongWhy: "Reputation is not the question. Nobody at that company has any current reason to hold unattended access to this estate, and their own staff turnover is not something anybody here can see.",
    evidence: "A previous supplier's agent checking in from every machine, fourteen months after the contract ended",
    prevent: "Make removing every form of supplier access a named step in ending a contract, verified rather than assumed — this is the most commonly forgotten access in small organisations",
    blame: "A previous IT supplier who is perfectly trustworthy"
  },
  {
    key: "noconsent", part: "a session the user did not agree to", objective: "4.9",
    hint: "The tool allows a silent connection, which is why this happened, and it is not why it was wrong. Ask what the person at the machine is entitled to know and to agree to before their screen starts moving.",
    check: "consent", reading: "noconsent",
    root: "The technician connected to the user's machine to look at a fault while the user was away from the desk. The tool allows it silently. The user came back to find their screen moving and documents open, and has raised it as a complaint.",
    observable: "a remote session established on an occupied desk with no notification and no agreement",
    symptoms: ["I was only looking at the fault", "The tool lets you connect silently",
      "They came back while I was in it"],
    fixes: "Ask before connecting, every time, and configure the tool to announce a session rather than to hide it. Silent access has legitimate uses on servers and unattended machines; somebody's own desk is not one of them.",
    wrongReflex: "explain that it was only for support",
    wrongWhy: "Intent is invisible from the user's chair. What they experienced was their screen moving on its own, and the objection is to that rather than to what you were doing.",
    evidence: "A silent session on an occupied workstation with no prompt, no notification and no prior agreement",
    prevent: "Configure attended tools to require consent, and keep silent access for servers and unattended machines where nobody's own screen is involved",
    blame: "A user who has overreacted to being helped"
  },
  {
    key: "unattended", part: "unattended access nobody decided on", objective: "4.9",
    hint: "This was the installer's default and nobody chose it, which is the finding. Ask what capability every technician now holds over every machine, and who would have had to approve that if anybody had been asked.",
    check: "remotecfg", reading: "unattended",
    root: "The support tool was installed with unattended access enabled, because that was the default in the installer. Every technician can connect to any machine at any time without anybody knowing, and no decision was ever taken that this should be so.",
    observable: "unattended access to every workstation, enabled by an installer default and never reviewed",
    symptoms: ["It just came like that", "It's handy for out of hours",
      "Nobody set it up deliberately"],
    fixes: "Decide, deliberately, which machines need unattended access and turn it off everywhere else. Then log and review the sessions. A capability that arrived as a default is a capability nobody has weighed.",
    wrongReflex: "leave it, it is useful",
    wrongWhy: "It is useful, and that is not the same as its having been decided. The point of this objective is that remote access is chosen and bounded rather than inherited from an installer's default.",
    evidence: "Unattended access enabled fleet-wide by installation default, with no record of a decision and no session review",
    prevent: "Review what a support tool enables by default at installation, because the defaults are chosen for the convenience of the vendor's largest customer rather than for you",
    blame: "A support tool that came configured that way"
  },

  /* ---------------- 4.10 — artificial intelligence ---------------- */
  {
    key: "confidentwrong", part: "a confident answer that describes nothing real", objective: "4.10",
    hint: "It is well formed, correctly explained, entirely plausible, and uses a flag that has never existed. Asking again produces another fluent answer \u2014 ask what you should have compared it against before running it.",
    check: "verifysrc", reading: "confidentwrong",
    root: "An assistant produced a command to fix the fault. It is well formed, correctly explained, entirely plausible, and uses a flag that has never existed in that tool. It was run, and it did something else instead.",
    observable: "a command that ran and did something unintended, using an option the vendor's documentation does not contain",
    symptoms: ["It gave me the exact command", "It explained what each part did",
      "That flag isn't in the manual"],
    fixes: "Check anything a model gives you against the vendor's own documentation before you run it — two minutes, and it settles it. Then repair what the command actually did.",
    wrongReflex: "ask it again for a better command",
    wrongWhy: "It will produce another fluent, confident, plausible answer, and the same reasoning that produced the first one. Fluency is what these systems are good at, and it is unrelated to whether the thing exists.",
    evidence: "A command flag absent from the vendor's documentation, in a response that explained it in detail",
    prevent: "Verify against the primary source before running anything, and treat confidence as carrying no information at all — this is the failure mode of the technology rather than a malfunction of it",
    blame: "An AI tool that gave incorrect information"
  },
  {
    key: "dataleak", part: "customer data typed into a third-party service", objective: "4.10",
    hint: "Deleting the conversation removes your copy of it. Ask what left the organisation the moment it was pasted \u2014 names, hostnames, addresses and a credential \u2014 and what has to happen about the last of those today.",
    check: "aiinput", reading: "dataleak",
    root: "A technician pasted a log into an assistant to get help reading it. The log contains customer names, internal hostnames, addresses and a section of a configuration file with a credential in it. All of it has left the organisation.",
    observable: "customer data and a credential pasted into a public assistant to get help with a fault",
    symptoms: ["I just wanted help reading the log", "It's only a log file",
      "There's a password in it, actually"],
    fixes: "Treat the credential as compromised and rotate it, record what was disclosed, and follow the organisation's process. Then say what may and may not be pasted into these tools, because “anything you would not email to a stranger” is a rule people can actually apply.",
    wrongReflex: "delete the conversation",
    wrongWhy: "It removes what you can see. Whether the service retained it, and for how long, is governed by its terms rather than by the delete button, and the credential has been outside the organisation either way.",
    evidence: "Customer identifiers, internal hostnames and a credential present in text submitted to a third-party service",
    prevent: "Give people a rule they can apply at speed — nothing goes in that you would not email to a stranger — and provide a tool that is approved for the work, because the need to understand a log is entirely legitimate",
    blame: "An AI service that has kept confidential information"
  },
  {
    key: "trainedon", part: "terms nobody read before pasting", objective: "4.10",
    hint: "Banning the tools answers a different question than the one in front of you. Ask what the TERMS of this particular service say happens to what is submitted, and what months of the organisation's work has therefore been fed into.",
    check: "aiterms", reading: "trainedon",
    root: "The department has been using a free assistant for months. Its terms say that submissions may be retained and used to improve the service. Nobody read them, nobody approved the tool, and it has had a steady diet of the organisation's work.",
    observable: "months of company material submitted to a service whose terms permit retention and reuse",
    symptoms: ["Everyone uses it", "It's free",
      "It's just for drafting emails"],
    fixes: "Establish what has gone in, get an approved tool with terms the organisation has actually read, and say clearly which one people should use. Then leave the free one to personal use on personal things.",
    wrongReflex: "ban AI tools",
    wrongWhy: "It is the announcement that follows every one of these, it is rarely enforceable, and it drives the same use onto personal devices where nobody can see it at all. The need is real and it needs a supported answer.",
    evidence: "Terms permitting retention and reuse of submissions, against months of company material submitted to that service",
    prevent: "Approve a tool, read its terms, and tell people which one to use — a prohibition moves this onto phones, where it continues and becomes invisible",
    blame: "Staff who have been using unapproved software"
  },

  /* =====================================================================
     LEVELLING PASS. Putting three objectives into one twelve-ticket track
     left 4.8 with five, 4.9 with four and 4.10 with three — the thinnest
     corner of the build. Six more, two per objective's shortfall, and each
     one chosen for a bullet the objective names that nothing else here
     covered: execution policy, session recording, key-based access, and the
     three things people actually get wrong about AI.
     ===================================================================== */

  /* ---- 4.8 ---- */
  {
    key: "execblocked", part: "a script the machine is refusing to run", objective: "4.8",
    hint: "Nothing is broken: a setting is refusing, deliberately, and saying so. Ask what that setting is for, and what setting it to unrestricted for the whole machine gives up permanently in order to run one script once.",
    check: "scripttype", reading: "execblocked",
    root: "The PowerShell script will not run and reports that running scripts is disabled on this system. That is the execution policy doing exactly what it is for, and the fix on the internet is to set it to unrestricted for the whole machine.",
    observable: "a script refused before it starts, on a machine where the same script runs from an administrator's session",
    symptoms: ["It won't even start", "It says scripts are disabled",
      "Someone said to set it to unrestricted"],
    fixes: "Sign the script, or scope the policy to what actually needs it — the current process, or remote-signed for the machine. Then get signing into whatever produces these scripts, because this will come up every time.",
    wrongReflex: "set the execution policy to unrestricted for the machine",
    wrongWhy: "It is the top answer everywhere and it removes the control permanently, on a machine, to run one script once. Nobody ever puts it back, and it is a change that outlives the reason for it by years.",
    evidence: "Execution refused by policy before the script runs at all, with no error from the script itself",
    prevent: "Sign the scripts the organisation runs, so the policy can stay where it is — the pressure to switch it off entirely comes from having nothing signed",
    blame: "A script that has something wrong with it"
  },

  /* ---- 4.9 ---- */
  {
    key: "nosessionrecord", part: "remote sessions nobody can account for", objective: "4.9",
    hint: "The tool records who connected and when, and both people agree about that part. Ask what it records about what was DONE, and what would have to have been switched on for this argument to be settleable at all.",
    check: "sessionlog", reading: "nosessionrecord",
    root: "A customer says a setting was changed during a support session and the technician says it was not. The tool records who connected and when, and nothing at all about what was done, because session recording is available and was never switched on.",
    observable: "a dispute about what happened in a support session, with a log that records only that it happened",
    symptoms: ["He says we changed it", "We've got the connection log",
      "It doesn't say what anyone did"],
    fixes: "Turn session recording on, and say plainly that this particular dispute cannot be settled from the evidence. Recording protects the technician at least as often as it protects the customer.",
    wrongReflex: "take the technician's word for it",
    wrongWhy: "It may well be true and it settles nothing, because the customer has no reason to accept it and nothing supports it. The absence of a record is the finding, and it will produce this argument again.",
    evidence: "Connection times and account names logged, with no record of any action taken in any session",
    prevent: "Enable session recording before you need it — it is the control that makes an accusation answerable, and it is always switched on after the first dispute rather than before",
    blame: "A customer who is mistaken about what happened"
  },
  {
    key: "keysnotused", part: "a password holding open a door to the internet", objective: "4.9",
    hint: "Longer passwords make each guess less likely to land on a service that permits unlimited guesses from the whole internet. Ask what could replace the password entirely, and what should stand in front of the service either way.",
    check: "remotecfg", reading: "keysnotused",
    root: "The Linux host is reachable over SSH from anywhere, with password authentication enabled and no second factor. It is being tried continuously by things working through common account names, and one of those accounts has a password somebody chose.",
    observable: "an internet-facing shell service accepting passwords, with continuous authentication attempts against it",
    symptoms: ["It's SSH, it's encrypted", "We need to get to it from outside",
      "The passwords are strong"],
    fixes: "Move to key-based authentication and turn password authentication off, put it behind a VPN or restrict it by source, and add a second factor. Encryption of the channel is not authentication of the person.",
    wrongReflex: "enforce longer passwords",
    wrongWhy: "It raises the cost of guessing and leaves a service the whole internet can attempt, indefinitely, at no cost to whoever is attempting it. The channel being encrypted is what makes people comfortable and it protects the wrong thing.",
    evidence: "Password authentication enabled on an internet-facing SSH service, against sustained attempts from many sources",
    prevent: "Make key-based authentication the standard for shell access and disable passwords on it, because “it's encrypted” is the sentence that keeps this open",
    blame: "Passwords that are not long enough"
  },

  /* ---- 4.10 ---- */
  {
    key: "cannotexplain", part: "a change nobody in the room understands", objective: "4.10",
    hint: "It worked, and nobody in the room can say what any of it did. Ask what you would do if it needed undoing, and what you owe the customer who is asking whether their system is safe.",
    check: "aioutput", reading: "cannotexplain",
    root: "The fault was fixed by following a procedure an assistant produced, step by step. It worked. Nobody can now say what any of it did, the customer is asking whether it is safe, and if it needs undoing there is nothing to undo it from.",
    observable: "a resolved fault whose remedy nobody present can explain or reverse",
    symptoms: ["It's working now", "I followed what it said",
      "I'm not really sure what that step did"],
    fixes: "Work out what was actually changed — reconstruct it from the machine rather than from the transcript — document it, and confirm each step was appropriate. Then adopt the rule: do not run a step you cannot explain.",
    wrongReflex: "close the ticket, it is fixed",
    wrongWhy: "Fixed and understood are different states, and only one of them can be reversed, documented or repeated. A remedy nobody can explain is a change that will be a mystery to whoever meets this machine next.",
    evidence: "A resolved fault with a multi-step remedy that nobody involved can account for line by line",
    prevent: "Treat an assistant's output as a suggestion to be understood before it is run, because the value of these tools is speed and the cost is a change nobody owns",
    blame: "A fault that has been fixed and can be closed"
  },
  {
    key: "bias", part: "a tool that is wrong about one group every time", objective: "4.10",
    hint: "It is not making a judgement about people, and it is producing the same wrong answer about the same two sites every time. Ask what it learned from, and what a systematic error in one direction is called.",
    check: "aioutput", reading: "bias",
    root: "The triage assistant sorts incoming tickets by urgency. Tickets from the two smallest sites are consistently placed lower than identical tickets from head office, because what it learned from was years of a queue where the smaller sites were always dealt with last.",
    observable: "identical tickets scored consistently lower from two sites than from a third",
    symptoms: ["The branches always say they wait longer", "The tool's objective, it's not personal",
      "It's the same fault, same wording"],
    fixes: "Test it deliberately — the same ticket text from each site — and take the result to whoever owns the tool. A system that learned from a biased queue reproduces the bias, faithfully, and calls it a priority score.",
    wrongReflex: "trust the score, it is not making a judgement about people",
    wrongWhy: "It is reproducing exactly the judgement its training data contained, with the appearance of impartiality on top. That appearance is what makes this worse than the human queue it replaced, not better.",
    evidence: "Identical ticket text scored materially lower from the smaller sites, reproducibly, across repeated tests",
    prevent: "Test these tools with matched inputs that differ only by the thing you are worried about — it takes twenty minutes and it is the only way this is ever visible",
    blame: "Branch staff who feel they are treated differently"
  },
  {
    key: "iprisk", part: "material of unclear origin in a customer's deliverable", objective: "4.10",
    hint: "It was handed to the customer as work product, and everybody does this. Ask where the material came from and what may be claimed over it \u2014 then ask who carries that risk once the customer owns the deliverable.",
    check: "aiterms", reading: "iprisk",
    root: "A configuration script and a page of documentation were generated by an assistant and handed to the customer as work product. Where that material came from, and what may be claimed over it, is not something anybody can currently answer.",
    observable: "generated material delivered as work product, with no record of what produced it or on what terms",
    symptoms: ["It saved us a day", "It's only a script and some docs",
      "The customer owns it now, presumably"],
    fixes: "Establish what the organisation's position is on generated material in deliverables, record what was produced by what, and get the customer's contract to say something about it. This is a legal question rather than a technical one and it needs an answer before the next deliverable, not after.",
    wrongReflex: "carry on, everybody does this",
    wrongWhy: "It is true and it is not a position. The exposure sits with whoever delivered it, the customer has not been told, and “everybody does it” is the answer that guarantees nobody looked at the contract.",
    evidence: "Generated configuration and documentation delivered as work product, with no provenance recorded and no contractual position",
    prevent: "Decide the organisation's position on generated material and write it down, because the alternative is that it is decided for you by whoever raises it first",
    blame: "A deliverable that was produced very efficiently"
  }
];

export function buildScriptai(r, fault) {
  var s = {
    org: r.pick(["a design practice", "a small manufacturer", "a charity", "a wholesaler"]),
    intended: 12,
    actual: r.int(280, 460),
    fleet: r.int(300, 480),
    third: 0,
    line: 4,
    copies: 3,
    months: r.int(11, 16),
    attempts: r.int(2400, 14000),
    sources: r.int(180, 900),
    flag: r.pick(["--repair-all", "/rebuildindex", "--force-sync"]),
    tool: r.pick(["the storage tool", "the mail utility", "the imaging tool"]),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    weeks: r.int(8, 30),
    sshTries: r.int(3000, 21000),
    accounts: r.pick(["root, admin, oracle, ubuntu", "root, test, git, deploy",
      "root, admin, postgres, jenkins"]),
    sessions: r.int(40, 210),
    lowerBy: r.int(2, 4),
    sites: 2,
    tickets: r.int(600, 2600)
  };
  s.third = Math.round(s.fleet / 3);
  return s;
}

export function output(G) {
  var s = G.scriptai;
  var out = {
    wrongtarget:
      "What the script was pointed at\n" +
      "  Intended  . . . . . . : the design team, " + s.intended + " machines\n" +
      "  Collection used . . . : widened months ago for something unrelated\n" +
      "  Members today . . . . : " + s.actual + "\n" +
      "  Ran successfully on . : all " + s.actual + " of them",
    notestrun:
      "Execution history for this script\n" +
      "  Written . . . . . . . : Friday\n" +
      "  Run against one machine : never\n" +
      "  Run against a pilot group : never\n" +
      "  First execution . . . : Monday 07:40, the whole estate, " + s.fleet + " machines",
    wrongtype:
      "The file, and what would run it\n" +
      "  Script type . . . . . : a shell script, written for Linux\n" +
      "  Deployed to . . . . . : the Windows fleet\n" +
      "  Delivery reported . . : success on every machine\n" +
      "  Execution recorded  . : none, anywhere",
    noerrorhandling:
      "What the script did, step by step\n" +
      "  Step 1 — copy the configuration : failed on " + s.third + " of " + s.fleet + "\n" +
      "  Error handling  . . . : none — the script does not check\n" +
      "  Step 2 — restart the service  . : executed on all " + s.fleet + "\n" +
      "  Reported at the end . : completed",
    creds:
      "The script, read from the top\n" +
      "  Line " + s.line + "  . . . . . . . . : an administrative password, in plain text\n" +
      "  Script location . . . : an internal share, readable by everyone\n" +
      "  Copied into . . . . . : " + s.copies + " other scripts, by " + s.copies + " other people\n" +
      "  Password changed since : no",
    exposedrdp:
      "Remote access configuration\n" +
      "  Method  . . . . . . . : remote desktop, published directly\n" +
      "  VPN or gateway  . . . : none\n" +
      "  Second factor . . . . : none\n" +
      "  Attempts in the log . : " + s.attempts + " a day, from " + s.sources + " sources",
    stillhasaccess:
      "What still has access\n" +
      "  Agent . . . . . . . . : the previous supplier's remote monitoring tool\n" +
      "  Installed on  . . . . : every machine\n" +
      "  Still checking in . . : yes\n" +
      "  Unattended access . . : enabled\n" +
      "  Contract ended  . . . : " + s.months + " months ago",
    noconsent:
      "How the session was started\n" +
      "  Machine . . . . . . . : an occupied desk\n" +
      "  Prompt shown to the user : none\n" +
      "  Agreement beforehand  : none\n" +
      "  User returned . . . . : mid-session, to a moving screen and open documents",
    unattended:
      "What the support tool permits\n" +
      "  Unattended access . . : enabled on every workstation\n" +
      "  Enabled by  . . . . . : the installer's default\n" +
      "  Decision recorded . . : none\n" +
      "  Session logging and review : neither",
    confidentwrong:
      "The suggestion, against the documentation\n" +
      "  Command given . . . . : " + s.tool + " " + s.flag + "\n" +
      "  Explanation given . . : detailed, and internally consistent\n" +
      "  In the vendor's documentation : that flag does not exist and never has\n" +
      "  What actually happened when it ran : something else entirely",
    dataleak:
      "What was submitted\n" +
      "  Content . . . . . . . : a log file, pasted in full\n" +
      "  Contains  . . . . . . : customer names, internal hostnames, site addresses\n" +
      "  Also contains . . . . : a section of configuration including a credential\n" +
      "  Service . . . . . . . : a public assistant, outside the organisation",
    trainedon:
      "The service's own terms\n" +
      "  Approved by the organisation : no\n" +
      "  Terms say . . . . . . : submissions may be retained and used to improve the service\n" +
      "  Read by anybody here  : no\n" +
      "  In use for  . . . . . : about " + s.weeks + " weeks, across the department",
    execblocked:
      "Why the script will not run\n" +
      "  Reported  . . . . . . : running scripts is disabled on this system\n" +
      "  Cause . . . . . . . . : the execution policy, applied at the security review\n" +
      "  Machine-wide setting  : restricted\n" +
      "  The advice online . . : set it to unrestricted, for the whole machine, permanently",
    nosessionrecord:
      "What the support tool recorded\n" +
      "  Who connected . . . . : recorded, with a timestamp\n" +
      "  What was done . . . . : nothing at all\n" +
      "  Session recording . . : available in this product, never switched on\n" +
      "  Sessions since install: " + s.sessions,
    keysnotused:
      "How the host is reached\n" +
      "  Service . . . . . . . : reachable from any address on the internet\n" +
      "  Authentication  . . . : password, no second factor\n" +
      "  Key authentication  . : available, not configured\n" +
      "  Attempts in the log . : " + s.sshTries + ", working through " + s.accounts,
    cannotexplain:
      "What was done, and what is known about it\n" +
      "  Source of the steps . : an assistant, followed line by line\n" +
      "  Outcome . . . . . . . : the fault is fixed\n" +
      "  Understood by anybody : no\n" +
      "  Way to reverse it . . : none recorded",
    bias:
      "How the triage assistant is scoring\n" +
      "  Tickets scored  . . . : " + s.tickets + "\n" +
      "  From the two smallest sites : placed " + s.lowerBy +
        " bands lower than identical tickets from head office\n" +
      "  Direction of the error : the same way, every time\n" +
      "  Trained on  . . . . . : years of a queue where those " + s.sites +
        " sites were always dealt with last",
    iprisk:
      "What was handed to the customer\n" +
      "  Deliverable . . . . . : a configuration script and a page of documentation\n" +
      "  Produced by . . . . . : an assistant\n" +
      "  Where the material came from : not answerable\n" +
      "  What may be claimed over it  : not answerable"
  }[G.fault.key];
  /* A blank readout is an isolating tool that runs, satisfies the gate and
     shows the student nothing. Six faults added in a levelling pass had no
     entry here and shipped exactly that, because `return out || ""` turned a
     missing case into an empty panel. It throws now. */
  if (!out) {
    throw new Error('scriptai: fault "' + G.fault.key + '" has no bench readout in output(). ' +
      "Add one — the isolating tool for this fault currently renders an empty panel.");
  }
  return out;
}

export function scriptaiTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('scriptai: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var s = G.scriptai;
  var obj = String(G.fault.objective);
  return obj === "4.10"
    ? [
      { k: "Customer", v: s.org, bad: false },
      { k: "The tool", v: "working exactly as designed", bad: false },
      { k: "What it is good at", v: "producing fluent, confident, plausible text", bad: false },
      { k: "What that is unrelated to", v: "whether the thing it describes exists", bad: true },
      { k: "What is graded", v: "knowing that, and what you may put into it", bad: false }
    ]
    : obj === "4.9"
    ? [
      { k: "Customer", v: s.org, bad: false },
      { k: "The access", v: "was opened for a genuine reason", bad: false },
      { k: "Since then", v: "nobody has revisited whether it should still exist", bad: true },
      { k: "Who can use it", v: "more people, and for longer, than anybody decided", bad: true },
      { k: "What is graded", v: "choosing the right access, and closing it afterwards", bad: false }
    ]
    : [
      { k: "Customer", v: s.org, bad: false },
      { k: "Fleet", v: s.fleet + " machines, centrally managed", bad: false },
      { k: "The script", v: "does one thing, and does it correctly", bad: false },
      { k: "What a script is", v: "one decision, applied everywhere, instantly", bad: true },
      { k: "What is graded", v: "the unintended consequence, which is what the objective asks for", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "Something was, and at this scale that is expensive. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " These three objectives are about tools that multiply whatever you give them.";
}

export const SCRIPTAI_FACTS = [
  ["A script is one decision applied everywhere, instantly",
    "That is what the objective means by unintended consequences. A mistake made by hand affects one machine; the " +
      "same mistake in a script affects everything before anybody can stop it."],
  ["One, then some, then all",
    "One machine, then a pilot group, then the estate. Reading a script finds the errors you already know to look " +
      "for; running it against one machine finds the ones you do not."],
  ["Ask how many this is about to touch",
    "The commonest scripting disaster is a correct script pointed at a collection somebody widened months ago for " +
      "an unrelated reason. Reviewing the code again inspects the half that worked."],
  ["Delivered is not executed",
    "Most deployment tools report that the file arrived. A script that cannot run in that environment arrives " +
      "perfectly and reports success on every machine."],
  ["Never put a credential in a script",
    "And treat any password you find in one as already known — it has been readable for however long, and it has " +
      "usually been copied into other scripts by people who needed the same thing to work."],
  ["Most remote access faults are an access nobody closed",
    "A former supplier's agent, an installer's unattended default, a port opened so somebody could work from " +
      "home. All three were opened for a genuine reason and none was ever revisited."],
  ["Fluency and correctness are unrelated",
    "A model producing a confident, well-explained command for a flag that has never existed is not " +
      "malfunctioning — that is the failure mode of the technology. Check the vendor's documentation before you " +
      "run it, and put nothing in that you would not email to a stranger."]
];
