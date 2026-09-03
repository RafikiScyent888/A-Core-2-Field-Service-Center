/* =====================================================================
   Field Service Center — Core 2: the objective thread

   A ticket is not an exercise in a vacuum. At every step it is sitting on
   a specific line of the exam, and this file says which line and why, in
   the student's own language rather than the objective's.

   Core 1's version of this file was 956 lines of Core 1 objectives and
   could not be ported — the numbering is different, the domains are
   different, and half of what it narrates is a part being ordered. This is
   written fresh against 220-1202.

   TWO PIECES.

   SPINE is the objective a track lives on, narrated step by step. Keyed by
   the primary objective, so two tracks on the same objective share one
   spine and cannot drift apart.

   CROSSES are the moments a ticket touches a DIFFERENT objective than the
   one it lives on — which on Core 2 is most of the interesting ones,
   because a malware call is a 2.4 diagnosis with a 3.4 procedure and a 4.1
   documentation duty, and pretending otherwise teaches a student to answer
   only the question they were expecting.
   ===================================================================== */

import { OBJECTIVES } from "./syllabus.js";

export { OBJECTIVES };

/* Narration per objective, per step. Only objectives that something is
   BUILT against need an entry; `threadFor` returns null for the rest and
   the page simply does not draw a band, which is correct — an objective
   with no exercise has nothing to say about a step. */
const SPINE = {
  /* ---- 1.1, 1.2, 1.3 — choosing and deploying an operating system ---- */
  "1.3": {
    identify: { obj: "1.3",
      line: "1.3 is comparing Windows editions, and the comparison only ever matters attached to a " +
        "requirement. Before anything else, work out what this customer actually needs the machines to DO." },
    theory: { obj: "1.3",
      line: "Now the editions themselves. Domain join, Group Policy, BitLocker and hosting a remote " +
        "session are the four lines Home sits behind, and every one of them is a thing somebody needs." },
    test: { obj: "1.3",
      line: "One screen settles it. winver takes a minute and ends every argument about what a machine " +
        "is licensed to do — and it says nothing about what has been switched on, which is the trap." },
    plan: { obj: "1.3",
      line: "An edition is a licence, so the remedy is a purchase and an in-place upgrade. Say so only " +
        "when the capability is genuinely absent rather than merely unconfigured." },
    verify: { obj: "1.3",
      line: "Confirm the capability is there AND turned on. An edition upgrade that nobody configured " +
        "leaves the customer exactly where they started, holding a more expensive licence." }
  },
  "1.2": {
    identify: { obj: "1.2",
      line: "1.2 is installations and upgrades. The first question is not which path — it is what has to " +
        "survive: the data, the applications, or neither." },
    theory: { obj: "1.2",
      line: "Five paths, and the office calls all of them 'the upgrade'. In-place, clean, repair, reset " +
        "and image differ entirely in what they keep, and that difference is the whole objective." },
    test: { obj: "1.2",
      line: "Read the log the failed attempt already wrote. It names the check that stopped it, which is " +
        "cheaper than guessing and far cheaper than trying again with fresh media." },
    plan: { obj: "1.2",
      line: "Pick the smallest path that meets the requirement. A clean install always works and always " +
        "costs a day of restoring, which is what makes it the wrong answer wherever something smaller fits." },
    verify: { obj: "1.2",
      line: "Confirm what came back as well as what went on. The applications are the half that gets " +
        "checked last and lost first." }
  },
  "1.1": {
    identify: { obj: "1.1",
      line: "1.1 is what operating systems are FOR. A call that arrives as 'this machine is wrong' is " +
        "sometimes a machine on the wrong platform entirely, and that is decided by what has to run on it." },
    theory: { obj: "1.1",
      line: "Workstation, mobile, embedded, appliance — each exists for a reason, and an embedded build " +
        "that is deliberately frozen is not an out-of-date desktop however the patching system reports it." },
    test: { obj: "1.1",
      line: "Read the software's own requirements, or the vendor's own support statement. Both are free " +
        "and both are the actual answer to a platform question." },
    plan: { obj: "1.1",
      line: "Changing platform is an enormous remedy and occasionally the only correct one. An exception " +
        "recorded in writing is the other half of this objective." },
    verify: { obj: "1.1",
      line: "Confirm the thing the person was hired to do can now be done, not that the machine boots." }
  },
  /* ---- 1.5 — the command line ---- */
  "1.5": {
    identify: { obj: "1.5",
      line: "1.5 is choosing the appropriate command-line tool, and the choosing happens here, before " +
        "a prompt is open. What the caller described narrows eleven commands to about two." },
    theory: { obj: "1.5",
      line: "A theory names what you expect the output to SAY. Running a command to see what happens is " +
        "not a test, it is a look — and it is how people end up reading a plausible answer to a question " +
        "they did not ask." },
    test: { obj: "1.5",
      line: "One command, once, and then read all of it. The first line matters as much as the last: a " +
        "tool refused for elevation prints its refusal at the top and then does nothing at all." },
    plan: { obj: "1.5",
      line: "Say what the output means before you say what to do. A repair that succeeded, a scan that " +
        "never ran and a policy filtered out all look like success if you only read the end." },
    verify: { obj: "1.5",
      line: "Confirm against the caller's complaint. And where the finding was that a domain is CLEAR, " +
        "write that down — otherwise the next person runs the same command for the same customer." }
  },
  /* ---- 1.6, 1.7 — configuring Windows, and the client's own network ---- */
  "1.6": {
    identify: { obj: "1.6",
      line: "1.6 is configuring Windows settings, and the first thing it asks of you is to believe the " +
        "caller's description of what the machine DOES while disbelieving their account of why. Nothing " +
        "on this ticket is broken." },
    theory: { obj: "1.6",
      line: "A theory here names a setting and where it lives. 'Windows is misconfigured' is not one; " +
        "'the file type is associated with the wrong application' is, because there is a page that " +
        "settles it in ten seconds." },
    test: { obj: "1.6",
      line: "One page. The objective is knowing where the setting lives, and opening six pages until you " +
        "recognise something is the habit this objective exists to replace." },
    plan: { obj: "1.6",
      line: "Change the one setting. There is always a bigger answer available — reset the app, rebuild " +
        "the profile, reimage the machine — and all of them work, which is precisely what makes them wrong." },
    verify: { obj: "1.6",
      line: "Confirm against what the caller could not do, with the caller doing it. And ask how the " +
        "setting got that way, because a setting that changed once on its own will change again." }
  },
  "1.7": {
    identify: { obj: "1.7",
      line: "1.7 is Windows networking on the client, and the word is CLIENT. Before anything else, " +
        "establish whether this is one machine or the floor — because the whole objective only applies " +
        "if the answer is one machine." },
    theory: { obj: "1.7",
      line: "Addressing, name resolution, the network's profile, what the adapter is allowed to do when " +
        "idle, and whether traffic is being sent somewhere first. Five places, and the symptom usually " +
        "narrows it to two." },
    test: { obj: "1.7",
      line: "Open the one page that separates them. Every other page will show you something true about " +
        "a machine that is working, which is the trap on a track where nothing is broken." },
    plan: { obj: "1.7",
      line: "One setting, and then the question of whether it should have been set by hand at all. Most " +
        "of these faults exist because somebody configured on the machine what belongs in the network." },
    verify: { obj: "1.7",
      line: "Confirm from the machine AND, where the complaint was that nobody could reach it, from " +
        "somewhere else. Half of this objective is about what the machine answers, not what it can find." }
  },

  /* ---- 1.8, 1.9 — the two platforms that are not Windows ---- */
  "1.8": {
    identify: { obj: "1.8",
      line: "1.8 says EXPLAIN the features and tools of macOS, and this is where explaining stops being a " +
        "list you can recite. Identify what the machine is doing before you decide what it is — and " +
        "notice how much of your instinct here is really about Windows." },
    theory: { obj: "1.8",
      line: "Eight tools, and the objective is knowing what each one is FOR. The trap is translation: " +
        "reaching for whatever fills the same slot in the system you know, and being confidently wrong " +
        "about what it does." },
    test: { obj: "1.8",
      line: "One tool. Every one of these is genuinely useful on the right ticket, which is what makes " +
        "opening four of them feel like progress." },
    plan: { obj: "1.8",
      line: "The remedy is nearly always narrower than the Windows reflex. Allow one application rather " +
        "than allowing everything; end one process rather than cutting the power." },
    verify: { obj: "1.8",
      line: "Confirm it, and then teach the habit — most of these calls come back because the user " +
        "learned a workaround that damages the machine a little more each time." }
  },
  "1.9": {
    identify: { obj: "1.9",
      line: "1.9 is identifying the features and tools of a Linux client. Start by establishing what was " +
        "actually observed, because on this platform a refusal, a full disk and a stopped service all " +
        "arrive described as “it's broken”." },
    theory: { obj: "1.9",
      line: "Space, services, permissions, mounts, packages and groups. Six places, and what the caller " +
        "said usually narrows it to one — provided you read “permission denied” as information rather " +
        "than as a fault." },
    test: { obj: "1.9",
      line: "One command, and then read all of it. Linux tools are unusually good at saying exactly what " +
        "is wrong, and unusually easy to run without reading the answer." },
    plan: { obj: "1.9",
      line: "The smallest correct change, and never the one that removes the protection. chmod 777 and " +
        "working as root both end the ticket and both leave the machine worse than you found it." },
    verify: { obj: "1.9",
      line: "Confirm the user can do the thing they could not, as themselves rather than as root — which " +
        "is the only test that distinguishes a fix from having switched the checks off." }
  },

  /* ---- 1.10, 1.11 — installing software, and the cloud suite ---- */
  "1.10": {
    identify: { obj: "1.10",
      line: "1.10 is installing applications according to REQUIREMENTS, and the word is plural: the " +
        "machine, the operating system, how the thing is distributed, and the business it lands in. " +
        "Start by establishing which of those four this call is actually about." },
    theory: { obj: "1.10",
      line: "Minimum against recommended, architecture, working space, distribution and the change " +
        "window. A theory here names which requirement was missed, not which vendor is at fault." },
    test: { obj: "1.10",
      line: "One check. Four of the five in front of you will confirm that some part of a working " +
        "deployment is working, which is what makes an afternoon disappear on a rollout day." },
    plan: { obj: "1.10",
      line: "The correct remedy is usually cheaper than the reflex — and the reflex on a deployment day " +
        "is to buy something. Bandwidth, hardware, a second licence. Read what the check said first." },
    verify: { obj: "1.10",
      line: "Verify with the people who have to use it, doing the work they actually do. An " +
        "installation that completes is not an installation that succeeded." }
  },
  "1.11": {
    identify: { obj: "1.11",
      line: "1.11 is the cloud productivity suite, and its whole difficulty is here in step one: it " +
        "rarely returns an error. It returns a quieter version of itself, and the user reports that as " +
        "broken software." },
    theory: { obj: "1.11",
      line: "Licensing, which account is signed in, what is actually on the device, what authentication " +
        "the client can do, and where access was granted. Five places, none of which announce " +
        "themselves." },
    test: { obj: "1.11",
      line: "Check the thing that would explain a QUIET failure. Reinstalling is the reflex here and it " +
        "reproduces the same experience an hour later, because nothing was ever broken." },
    plan: { obj: "1.11",
      line: "Configure the thing that was not configured. And where the answer offered is to lower a " +
        "control — exempt this user, share this one file — that is the answer to look at hardest." },
    verify: { obj: "1.11",
      line: "Confirm as the user, in the place they work. Half of these faults are invisible from a desk " +
        "inside the building, which is where they were signed off the first time." }
  },

  /* ---- 2.1, 2.9 — the measures, and the end of the machine's life ---- */
  "2.1": {
    identify: { obj: "2.1",
      line: "2.1 is what security measures are FOR, and the summarising has to survive contact with a " +
        "building. Establish what actually happened before you look at what is fitted — because " +
        "something is always fitted, and it is usually working." },
    theory: { obj: "2.1",
      line: "A theory here names a control and what it does not cover. “Security is bad here” is not " +
        "one; “the vestibule cannot count people, only badges” is, because there is a log that settles " +
        "it in a minute." },
    test: { obj: "2.1",
      line: "Go and look at the one thing that shows the gap. Four of the five in front of you will " +
        "show you a control doing its job correctly, which is what makes this objective hard to fail " +
        "safely." },
    plan: { obj: "2.1",
      line: "The remedy is rarely a purchase, and the reflex always is. A better reader does not stop " +
        "tailgating and more cameras do not lengthen retention." },
    verify: { obj: "2.1",
      line: "Verify by testing the control against the thing it is supposed to prevent, not by " +
        "confirming it is switched on. Those are different tests and only one of them has ever failed." }
  },
  "2.9": {
    identify: { obj: "2.9",
      line: "2.9 is destruction and disposal, and step one is establishing what was on it and where it " +
        "is now. Both answers get worse the longer nobody asks." },
    theory: { obj: "2.9",
      line: "Wipe, low-level format, standard format, degauss, shred, incinerate, or hand it to a " +
        "contractor. A theory names which was actually used, which is rarely what the paperwork says." },
    test: { obj: "2.9",
      line: "Check the record against the media. The single most common failure on this objective is " +
        "one method applied to every kind of disk." },
    plan: { obj: "2.9",
      line: "Where the units have gone, the honest remedy starts with telling somebody rather than " +
        "with fixing anything. That is the part of this objective people find hardest." },
    verify: { obj: "2.9",
      line: "Verified means per serial number, reconciled against the register. A certificate that " +
        "proves sixty things were destroyed proves nothing about your sixty things." }
  },

  /* ---- 2.2, 2.7 — the settings, and the posture built out of them ---- */
  "2.2": {
    identify: { obj: "2.2",
      line: "2.2 is configuring Windows' own security settings, and step one is establishing what a " +
        "person could actually do that they should not — as opposed to what the settings page says " +
        "about it." },
    theory: { obj: "2.2",
      line: "Permissions, accounts, consent, encryption. A theory names which of those governs the " +
        "thing that happened, and the commonest error on this objective is answering an encryption " +
        "question with a permissions answer, or the reverse." },
    test: { obj: "2.2",
      line: "Check the setting that governs THIS. Four of the five you can open are correctly " +
        "configured, and confirming that is how the hour goes." },
    plan: { obj: "2.2",
      line: "Change the setting that governs it, and only that one. Turning something off to stop it " +
        "complaining is how most of these machines got into this state." },
    verify: { obj: "2.2",
      line: "Verify by trying the thing that should now be refused, from where it was being done. " +
        "Reading the settings page back to yourself is not a test." }
  },
  "2.7": {
    identify: { obj: "2.7",
      line: "2.7 is hardening, so the ticket in front of you is one machine and the objective is four " +
        "hundred. Establish what happened here, then ask what the build decided long before today." },
    theory: { obj: "2.7",
      line: "Passwords, lockout, the local administrator, removable media, firmware, screen locks. A " +
        "theory here names what the standard build left open, not what this user did." },
    test: { obj: "2.7",
      line: "Check the thing that decided the blast radius. Patching and antivirus will both come back " +
        "clean on this track, and they are the two things everybody checks first." },
    plan: { obj: "2.7",
      line: "The remedy belongs in the build rather than on the machine. Fixing this one and leaving " +
        "the image alone means doing it again, at the rate the estate is rebuilt." },
    verify: { obj: "2.7",
      line: "Verify on a freshly built machine, not on the one you just fixed by hand. That is the " +
        "only test that distinguishes a hardened estate from a hardened afternoon." }
  },

  /* ---- 2.4, 2.6 — what it is, and getting rid of it ---- */
  "2.4": {
    identify: { obj: "2.4",
      line: "2.4 is the types of malware and what finds them, and identification starts with behaviour " +
        "rather than with a scan result. What the machine is DOING narrows eight possibilities to " +
        "about two before you open anything." },
    theory: { obj: "2.4",
      line: "Ransomware announces itself. A keylogger never will — its evidence is somewhere else " +
        "entirely, in accounts being used correctly by the wrong people. A rootkit's whole design is " +
        "that the system reports itself clean." },
    test: { obj: "2.4",
      line: "Look at the thing that separates them. And on a live infection the time this takes is " +
        "not neutral: it is still running while you look." },
    plan: { obj: "2.4",
      line: "The remedy follows from the identification, and the two most expensive wrong answers on " +
        "this objective — paying, and cleaning machines one at a time while it spreads — both come " +
        "from identifying it correctly and then stopping." },
    verify: { obj: "2.4",
      line: "Verify that it is gone AND that the way in is closed. Removing the thing without closing " +
        "the door is a visit you will make again." }
  },
  "2.6": {
    identify: { obj: "2.6",
      line: "2.6 is the removal PROCEDURE, so the diagnosis is largely done and the objective is what " +
        "you do about it. Step one of that procedure is still investigate and verify — a reported " +
        "symptom is a claim until you have seen it." },
    theory: { obj: "2.6",
      line: "The theory here is about the machine's state rather than the malware's name: is it still " +
        "connected, is System Restore on, were credentials typed on it, and can anything be trusted " +
        "that the running system says." },
    test: { obj: "2.6",
      line: "Establish the facts the procedure will turn on. Whether restore points exist, whether it " +
        "loads before Windows, and whether the customer has another machine all change how the next " +
        "step goes." },
    plan: { obj: "2.6",
      line: "Now build it, in order. The order IS this objective: quarantine second, System Restore " +
        "off before you clean and back on with a fresh point after, and educating the user as step " +
        "seven rather than as a remark on the way out." },
    verify: { obj: "2.6",
      line: "Verify before you reconnect, and reconnecting is itself a step with a reason. A machine " +
        "put back on the network because the conversation ended is not a machine that was cleared." }
  },

  /* ---- 2.3, 2.10 — wireless security, and the box it all runs on ---- */
  "2.3": {
    identify: { obj: "2.3",
      line: "2.3 is comparing wireless protocols and authentication methods, and the comparison only " +
        "means anything attached to a requirement. Establish who has to get on this network, and who " +
        "has to be able to stop getting on it." },
    theory: { obj: "2.3",
      line: "Protocol, cipher, and how somebody proves who they are. The distinction the exam wants is " +
        "that a shared key is not a credential — everybody who ever had it still has it." },
    test: { obj: "2.3",
      line: "Look at what the network is actually offering and what the clients actually negotiated. " +
        "Those are different numbers, and the second one is the one you are secured by." },
    plan: { obj: "2.3",
      line: "The right answer is almost never to turn the protection down until the old thing works. " +
        "It is to put the old thing somewhere on its own, where being weak costs only itself." },
    verify: { obj: "2.3",
      line: "Verify by looking at what each client negotiated after the change, not at what the access " +
        "point is now capable of. One device can still be dragging the rest down." }
  },
  "2.10": {
    identify: { obj: "2.10",
      line: "2.10 is the settings on a small network's own equipment, which in practice means one box " +
        "that is the router, the firewall, the wireless and the switch. Establish what is behind it, " +
        "because the answer is everything." },
    theory: { obj: "2.10",
      line: "Default credentials, what faces the internet, UPnP, forwarding, firmware. A theory here " +
        "names which of those is open, and the honest starting assumption on a box nobody has logged " +
        "into for years is more than one." },
    test: { obj: "2.10",
      line: "Open the page that decides it. One of the pages available is about performance rather " +
        "than security, and it is where people go when they are stuck." },
    plan: { obj: "2.10",
      line: "Watch for remedies that raise the cost of an attack slightly and leave the gap: a longer " +
        "administration password on an interface that should not be answering, a different port number " +
        "for a service that should not be published." },
    verify: { obj: "2.10",
      line: "Verify from the outside. Everything on this objective is about what the internet can " +
        "reach, and that cannot be checked from a chair inside the building." }
  },

  /* ---- 2.5, 2.11 — the approach, and where the doing happens ---- */
  "2.5": {
    identify: { obj: "2.5",
      line: "2.5 is comparing social engineering attacks, and step one is getting the account from the " +
        "person it happened to. That only works if they are not being blamed while they tell you, " +
        "which is a technique rather than a courtesy." },
    theory: { obj: "2.5",
      line: "Channel and target are what separate these. Phishing is email, vishing is voice, whaling " +
        "is aimed at somebody who can authorise the thing — and the remedy follows the difference." },
    test: { obj: "2.5",
      line: "Look at what identifies the approach: the headers, what the caller asked for, who signed " +
        "in. The display name is the part the attacker controls and the part everybody checks." },
    plan: { obj: "2.5",
      line: "The remedy is a change to a system, not an instruction to be careful. An instruction that " +
        "competes with somebody's job will lose, every week, quietly." },
    verify: { obj: "2.5",
      line: "Verify that the same approach now fails, and that the person who reported it would report " +
        "the next one. The second half is the one that decides how bad the next incident gets." }
  },
  "2.11": {
    identify: { obj: "2.11",
      line: "2.11 is the browser's own security settings, and most of what arrives as “the computer " +
        "has a virus” happened in a browser tab. Establish what was actually on screen before you " +
        "decide what it was." },
    theory: { obj: "2.11",
      line: "Downloads and their sources, extensions and their permissions, certificates, sync, " +
        "pop-ups and third-party content. A theory names which of those the incident came through." },
    test: { obj: "2.11",
      line: "Look at the setting that governs it. Several of these look identical from the user's " +
        "chair — a page pretending to be the machine and the machine itself are the classic pair." },
    plan: { obj: "2.11",
      line: "Configure the browser rather than instructing the user. Extensions by allow-list, sign-in " +
        "restricted to the organisation's accounts, content blocking as a control rather than a " +
        "preference." },
    verify: { obj: "2.11",
      line: "Verify in the browser the person actually uses, signed in as they are. Half of these " +
        "settings are per-profile, and a machine that is correct under your account proves nothing." }
  },

  /* ---- 2.8, 3.3 — mobile devices, before and after ---- */
  "2.8": {
    identify: { obj: "2.8",
      line: "2.8 is securing mobile devices, and the first question is not technical: whose phone is " +
        "this. Everything you are allowed to do to it follows from the answer, and from what was " +
        "agreed before anything happened." },
    theory: { obj: "2.8",
      line: "Enrolment, the lock, what a failed attempt costs, updates, encryption, and what happens " +
        "to devices that are not phones. A theory names which of those was never decided." },
    test: { obj: "2.8",
      line: "Four of the five things you can check are technical controls. One is what the user " +
        "actually signed, and on this objective that is frequently the one that decides the ticket." },
    plan: { obj: "2.8",
      line: "Check who owns the device before you act on it. The most damaging wrong answer here is " +
        "technically correct, immediately available, and something nobody consented to." },
    verify: { obj: "2.8",
      line: "Verify on a device somebody uses in the way they actually use it — a control that makes " +
        "the job impossible has been defeated by the following Tuesday." }
  },
  "3.3": {
    identify: { obj: "3.3",
      line: "3.3 is troubleshooting mobile security problems, and every symptom on its list is " +
        "ordinary: slow, hot, adverts, data gone, no connection. Establish what is actually happening " +
        "before deciding which kind of problem it is." },
    theory: { obj: "3.3",
      line: "Where the app came from, whether the device's own protections are intact, what is " +
        "permitted to reach what, and whether anything is routing the traffic. The tell is nearly " +
        "always what the device does while nobody is holding it." },
    test: { obj: "3.3",
      line: "Look at the thing that separates the boring explanation from the other one. Both exist " +
        "for every symptom here, and the technician who always assumes malware is as unhelpful as the " +
        "one who never does." },
    plan: { obj: "3.3",
      line: "Remove the cause, and then answer the need that produced it. Most of these arrived " +
        "because somebody had a real requirement and no supported way to meet it." },
    verify: { obj: "3.3",
      line: "Verify the symptom is gone AND that what was reachable while it was there has been dealt " +
        "with — contacts, credentials, whatever the thing was permitted to see." }
  },

  /* ---- 3.2, 3.4 — mobile problems, and PC security symptoms ---- */
  "3.2": {
    identify: { obj: "3.2",
      line: "3.2 is troubleshooting mobile OS and application problems, and step one is getting the " +
        "symptoms precisely. Sudden or gradual, one app or all of them, since when — those three " +
        "answers do most of the work on this objective." },
    theory: { obj: "3.2",
      line: "Storage, the application's own version, the battery, the radios, a setting. A theory here " +
        "names the smallest thing that would explain ALL of the symptoms rather than the first thing " +
        "that explains one." },
    test: { obj: "3.2",
      line: "Check the cheap thing first. Free storage takes ten seconds and explains a phone that is " +
        "slow, cannot update, crashes applications and has poor battery life." },
    plan: { obj: "3.2",
      line: "The factory reset is available on every ticket on this objective and it is the wrong " +
        "answer on all of them. It costs an evening, it costs whatever the backup does not hold, and " +
        "it means nobody ever finds out what it was." },
    verify: { obj: "3.2",
      line: "Verify the symptom the caller reported, not the one you found. And on anything involving " +
        "heat or swelling, verify safely — that ticket stops being about battery life the moment you " +
        "look at the device." }
  },
  "3.4": {
    identify: { obj: "3.4",
      line: "3.4 is PC security symptoms, and every symptom on its list has an innocent twin. Establish " +
        "exactly what was observed before deciding which of the two you are looking at." },
    theory: { obj: "3.4",
      line: "Malicious or mundane — and the honest theory says which, and what evidence would settle " +
        "it. Files that still open are not encrypted; that one question separates an incident from a " +
        "nuisance." },
    test: { obj: "3.4",
      line: "Go straight to the evidence that discriminates. On the ticket where something is still " +
        "writing to the share, the time this takes is measured in files." },
    plan: { obj: "3.4",
      line: "The actions are wildly different sizes, so say which explanation you are acting on. And " +
        "on a machine cleaned recently, remember the removal is only half of it — the proxy, the hosts " +
        "file, the certificate and the scheduled task all survive it." },
    verify: { obj: "3.4",
      line: "Verify that the symptom is gone and that nothing is scheduled to bring it back. A machine " +
        "that reinfects on an interval was never cleaned; it was interrupted." }
  },

  /* ---- 4.1, 4.2 — the record, and the process around a change ---- */
  "4.1": {
    identify: { obj: "4.1",
      line: "4.1 is documentation and the systems it lives in, and the ticket in front of you is " +
        "usually a cost somebody else has already paid. Establish what the previous person actually " +
        "knew, and what survived them." },
    theory: { obj: "4.1",
      line: "Ticket, asset register, knowledge base, diagram, licence record, handover. A theory names " +
        "which of those was supposed to carry this and did not." },
    test: { obj: "4.1",
      line: "Look in the place it should be. Four of the five you can open will be in good order, " +
        "which is what makes this domain quietly difficult to work." },
    plan: { obj: "4.1",
      line: "The remedy is a change to what a record is required to contain, not an instruction to be " +
        "more diligent. People fill in what they are asked for." },
    verify: { obj: "4.1",
      line: "Verify by asking whether somebody who was not here could act on what you have written. " +
        "That is the only test of documentation that means anything." }
  },
  "4.2": {
    identify: { obj: "4.2",
      line: "4.2 is change management, and step one is establishing whether a change happened at all — " +
        "which on a badly managed estate is genuinely hard, because the ones that are not recorded are " +
        "the ones that caused this." },
    theory: { obj: "4.2",
      line: "Which part of the process was missing or out of place. Everybody agrees with change " +
        "control in the abstract and wants an exception for the one in front of them." },
    test: { obj: "4.2",
      line: "Check the record, the approval, the scope and the way back. The rollback plan is the one " +
        "that is present in name and absent in substance." },
    plan: { obj: "4.2",
      line: "Now build the process, in order — and the order carries the meaning. Risk analysis after " +
        "the scope, because you cannot assess what nobody has defined; rollback and acceptance before " +
        "approval, because that is what the approval is approving." },
    verify: { obj: "4.2",
      line: "Verify that the change did what it was for AND that the record would let somebody else " +
        "undo it. Those are two different questions and only the second one is about tomorrow." }
  },

  /* ---- 4.3 — backup and recovery ---- */
  "4.3": {
    identify: { obj: "4.3",
      line: "4.3 is backup and recovery, and the word that matters is the second one. Establish what " +
        "has actually been lost and when it went, because both answers get worse the longer nobody " +
        "asks." },
    theory: { obj: "4.3",
      line: "A theory here is about the RESTORE rather than the backup. What would happen if we " +
        "recovered this right now — and every organisation on this track has a job that runs " +
        "perfectly and has never been asked that." },
    test: { obj: "4.3",
      line: "Look at the thing that decides the restore: the selection, the chain, the retention, the " +
        "location, or whether anybody has ever done one. The job log is the page that tells you least." },
    plan: { obj: "4.3",
      line: "Say what can and cannot be recovered before you start doing anything, because several of " +
        "the correct answers here arrive months too late to recover this particular thing and are " +
        "still the right fix." },
    verify: { obj: "4.3",
      line: "Verify by restoring, to a real place, and by timing it. A backup verified by reading its " +
        "own log has been verified by the thing that was already telling you it was fine." }
  },

  /* ---- 4.4, 4.5 — safety, and the room ---- */
  "4.4": {
    identify: { obj: "4.4",
      line: "4.4 is safety procedures, and identifying the problem here means looking at the job and " +
        "the area before touching anything. Thirty seconds, and it is the first step of the procedure " +
        "you are about to build." },
    theory: { obj: "4.4",
      line: "What could go wrong, and to whom. On this objective the answer is a person rather than a " +
        "machine, which is the whole reason it is in the exam." },
    test: { obj: "4.4",
      line: "Check the thing that is about to hurt somebody. Everything else you could look at is a " +
        "reasonable check on a job that is going perfectly well." },
    plan: { obj: "4.4",
      line: "Now build it, in order — and the order is not tidiness. Isolation and discharge come " +
        "before the strap, because a strap deliberately connects you to ground." },
    verify: { obj: "4.4",
      line: "Verify that it is safe as well as working: nothing warm, nothing exposed, nothing " +
        "trapped, and everything that came out gone by the route it should have." }
  },
  "4.5": {
    identify: { obj: "4.5",
      line: "4.5 is the environment, and these arrive as equipment tickets. Establish whether identical " +
        "equipment elsewhere is fine, because that one question turns a hardware complaint into this " +
        "objective." },
    theory: { obj: "4.5",
      line: "Heat, humidity, dust, ventilation, power quality, or something on the floor somebody will " +
        "catch. A theory here names the room rather than the machine." },
    test: { obj: "4.5",
      line: "Measure it. “It's a bit warm in there” is an impression, and a failure rate three times " +
        "the rest of the building is a number nobody has ever put beside it." },
    plan: { obj: "4.5",
      line: "Watch for the treatment that looks like a cure — cleaning more often, a better power " +
        "supply, fresh tape on the cable. All three work for a while and leave the room exactly as it " +
        "was." },
    verify: { obj: "4.5",
      line: "Verify with a measurement over time rather than by walking in and deciding it feels " +
        "better. The whole failure of this objective is that nobody was measuring." }
  },

  /* ---- 4.6, 4.7 — policy and licensing, and how you behave ---- */
  "4.6": {
    identify: { obj: "4.6",
      line: "4.6 is prohibited content, privacy, licensing and policy. Identifying the problem here " +
        "means recognising that this is not a technical ticket — and on one of these, recognising it " +
        "within about sixty seconds." },
    theory: { obj: "4.6",
      line: "Which rule this touches: what may be looked at, what a licence permits, where regulated " +
        "data may sit, how long a record may be kept. A theory names the rule." },
    test: { obj: "4.6",
      line: "Read what the terms or the regulation actually say. On this objective the gap is almost " +
        "always between what somebody assumed and what is written down." },
    plan: { obj: "4.6",
      line: "Where the ticket is prohibited content, the plan is the procedure, in order — and the " +
        "first two steps are stopping and NOT looking further, which is the part everybody gets wrong." },
    verify: { obj: "4.6",
      line: "Verify that the record is complete and that the decision went to whoever owns it. On this " +
        "objective escalating correctly is the outcome, not a failure to solve it yourself." }
  },
  "4.7": {
    identify: { obj: "4.7",
      line: "4.7 is communication and professionalism, and the first skill on its list is actually " +
        "listening — so the identification here is what the customer is really objecting to, which is " +
        "frequently not what they are describing." },
    theory: { obj: "4.7",
      line: "Jargon, a timeline nobody set, silence, an argument, or something that was somebody " +
        "else's business. A theory here names the behaviour, and the objective names them all " +
        "explicitly." },
    test: { obj: "4.7",
      line: "Look at what was actually said and actually done — the words used, the call that was not " +
        "made, the folder that was opened. Intent does not appear in any of them." },
    plan: { obj: "4.7",
      line: "Watch for the remedy that is a defence. Explaining why the delay was unavoidable answers " +
        "a complaint the customer has not made, and every correction in an argument is heard as one." },
    verify: { obj: "4.7",
      line: "Verify by asking the customer what they are going to do next, or what they now expect. A " +
        "nod is not comprehension and it is the commonest false signal in this whole domain." }
  },

  /* ---- 4.8, 4.9, 4.10 — tools that multiply what you give them ---- */
  "4.8": {
    identify: { obj: "4.8",
      line: "4.8 is the basics of scripting, and the part with the marks in it is unintended " +
        "consequences. So the first question is not what the script does — it is how many things it " +
        "did it to." },
    theory: { obj: "4.8",
      line: "The script, the target, the file type, the error handling, or a credential inside it. A " +
        "theory names which, and on this objective the script itself is often the half that worked." },
    test: { obj: "4.8",
      line: "Check the thing that decides the scale. A correct script pointed at a collection somebody " +
        "widened months ago is the commonest disaster on this objective." },
    plan: { obj: "4.8",
      line: "Fix what was done, then fix what allowed it: one machine, then some, then all — and a " +
        "failed step that stops the script rather than being ignored." },
    verify: { obj: "4.8",
      line: "Verify by execution rather than by delivery, and on a sample rather than on the count. A " +
        "tool that reports the file arrived has told you nothing about what ran." }
  },
  "4.9": {
    identify: { obj: "4.9",
      line: "4.9 is remote access technologies, and most of these tickets are an access that was " +
        "opened for a genuine reason and never closed. Establish who can currently reach in, which is " +
        "usually more people than anybody expects." },
    theory: { obj: "4.9",
      line: "Which method, how it is exposed, who holds it, and whether the person at the far end " +
        "agreed to it. Those are four separate questions and the last one is not technical." },
    test: { obj: "4.9",
      line: "Look at what is actually reachable and who has actually connected. A tool's defaults are " +
        "worth checking, because that is where several of these came from." },
    plan: { obj: "4.9",
      line: "Choose the right access and bound it. Moving a published service to a different port is " +
        "the answer that feels like progress and changes nothing that matters." },
    verify: { obj: "4.9",
      line: "Verify from outside, and verify that what should be closed is closed. Removing an agent " +
        "from every machine is a claim until somebody checks every machine." }
  },
  "4.10": {
    identify: { obj: "4.10",
      line: "4.10 is the basics of artificial intelligence, and its practical content is what these " +
        "systems are for, what they get wrong, and what must not be put into them. Establish which of " +
        "those three this ticket is." },
    theory: { obj: "4.10",
      line: "A theory here is about the technology's own failure mode: it produces fluent, confident, " +
        "plausible text, and that is unrelated to whether what it describes exists." },
    test: { obj: "4.10",
      line: "Check against the primary source — the vendor's own documentation, or the service's own " +
        "terms. Two minutes, and it settles both halves of this objective." },
    plan: { obj: "4.10",
      line: "Verify before you run it, and give people an approved tool rather than a prohibition. A " +
        "ban moves this onto personal devices, where it continues and nobody can see it." },
    verify: { obj: "4.10",
      line: "Where something was submitted that should not have been, verify what has been disclosed " +
        "and act on it — deleting the conversation removes what you can see and nothing else." }
  },

  /* ---- 1.4 — Windows features and tools ---- */
  "1.4": {
    identify: {
      obj: "1.4",
      line: "You are on 1.4 before you have opened a single tool. The objective is using " +
        "Windows' own features and tools, and the first judgement it asks for is which " +
        "machine, which user, and how many people this is happening to — because that " +
        "answer decides which half of the toolbox is even relevant."
    },
    theory: {
      obj: "1.4",
      line: "Still 1.4, and this is the part the objective is really about. Eleven tools, " +
        "one of which answers the question in front of you. Knowing what each one CAN see " +
        "is the skill; running all of them is what people do instead of knowing."
    },
    test: {
      obj: "1.4",
      line: "One tool, run once, to separate two explanations. The objective says use the " +
        "appropriate tool — appropriate meaning the one whose answer changes what you do " +
        "next, not the one you are most comfortable in."
    },
    plan: {
      obj: "1.4",
      line: "The smallest remedy that could work, and stopping there. There is always a " +
        "bigger hammer on this track and it is always available, which is exactly why " +
        "reaching for it is the wrong answer rather than an unavailable one."
    },
    verify: {
      obj: "1.4",
      line: "Confirm the fix against the symptom the CALLER described, not against the " +
        "reading you happened to take. Those are different things and only one of them " +
        "closes the ticket."
    }
  },

  /* ---- 3.1 — troubleshooting Windows ---- */
  "3.1": {
    identify: {
      obj: "3.1",
      line: "3.1 is troubleshooting Windows, and troubleshooting starts before the machine " +
        "does. What changed, who else has it, and when did it start are worth more than " +
        "anything you can read off the screen in the first five minutes."
    },
    theory: {
      obj: "3.1",
      line: "A theory on 3.1 is a sentence you can test, not a suspicion. 'Something is " +
        "wrong with Windows' is not a theory; 'a service that should be running is set to " +
        "disabled' is, because there is a screen that settles it."
    },
    test: {
      obj: "3.1",
      line: "Test the theory you actually formed. The failure mode this objective punishes " +
        "is running a tool that would have looked busy whatever was wrong."
    },
    plan: {
      obj: "3.1",
      line: "3.1's remedies run from a setting to a rebuild, and the objective expects you " +
        "to know the order. A rebuild fixes everything on this track, which is what makes " +
        "it the wrong answer to all of it."
    },
    verify: {
      obj: "3.1",
      line: "And then the half nobody does: make it not happen again, and write down what " +
        "it was. A fault you fixed and did not record is a fault the next technician " +
        "diagnoses from scratch."
    }
  }
};

/* Where a ticket touches an objective it does not live on. Keyed by fault.
   Deliberately sparse: a cross that is not real teaches a student to ignore
   the band, which costs more than it gives. */
const CROSSES = {
  diskfull: [
    { at: "plan", obj: "4.3", forward: true,
      line: "The remedy here is disk hygiene, and the reason the machine filled up is that " +
        "nothing was managing what it kept. That is 4.3, backup and recovery, and it is " +
        "where this stops being a recurring call." }
  ],
  updateloop: [
    { at: "plan", obj: "4.2", forward: true,
      line: "An update that fails and retries every boot is a change that was never " +
        "managed. 4.2 is where the rollback plan should have existed before the update " +
        "was allowed near a production machine." }
  ],
  profilecorrupt: [
    { at: "plan", obj: "4.3", forward: true,
      line: "Rebuilding a profile is only survivable if the user's data was somewhere else. " +
        "That is 4.3, and whether it was is decided long before this ticket." }
  ],
  driverbad: [
    { at: "plan", obj: "4.2", forward: true,
      line: "Rolling a driver back is a change like any other. 4.2 asks that it is recorded " +
        "and reversible, which is the only reason the roll-back is available to you now." }
  ],
  startupapp: [
    { at: "verify", obj: "4.1", forward: true,
      line: "What was set to run at logon, and by whom, belongs in the ticket. 4.1 exists " +
        "so the next person does not rediscover it." }
  ],
  sysfiles: [
    { at: "plan", obj: "4.3", forward: true,
      line: "Repairing system files and restoring a machine are different sizes of the same " +
        "answer, and 4.3 is where knowing which one you need comes from." }
  ]
};

export function threadFor(fault, step, primary) {
  var spine = SPINE[primary];
  if (!spine || !spine[step]) return null;
  var base = spine[step];
  var crosses = (CROSSES[fault.key] || []).filter(function (c) { return c.at === step; });
  return {
    primary: base.obj,
    primaryTitle: OBJECTIVES[base.obj],
    line: base.line,
    crosses: crosses.map(function (c) {
      return { obj: c.obj, title: OBJECTIVES[c.obj], line: c.line, forward: c.forward };
    })
  };
}

/* Every objective this ticket touches, primary first. */
export function objectivesOn(fault, primary) {
  var out = [primary];
  (CROSSES[fault.key] || []).forEach(function (c) {
    if (out.indexOf(c.obj) === -1) out.push(c.obj);
  });
  return [primary].concat(out.slice(1).sort());
}

/* A fault may name several objectives; the primary is the one the track's
   spine is written for. */
export function primaryFor(fault, trackDefault) {
  var claimed = String((fault && fault.objective) || "").split("/").map(function (s) {
    return s.trim();
  }).filter(Boolean);
  for (var i = 0; i < claimed.length; i++) if (SPINE[claimed[i]]) return claimed[i];
  return trackDefault;
}

/* Load-time check: a spine or a cross pointing at an objective the exam does
   not have would narrate a number that means nothing. */
Object.keys(SPINE).forEach(function (num) {
  if (!OBJECTIVES[num]) {
    throw new Error('thread: SPINE has "' + num + '", which is not a Core 2 objective.');
  }
});
Object.keys(CROSSES).forEach(function (k) {
  CROSSES[k].forEach(function (c) {
    if (!OBJECTIVES[c.obj]) {
      throw new Error('thread: fault "' + k + '" crosses to "' + c.obj +
        '", which is not a Core 2 objective.');
    }
  });
});

export { CROSSES, SPINE };
