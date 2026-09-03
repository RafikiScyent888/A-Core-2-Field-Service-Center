/* =====================================================================
   Field Service Center — Core 2: choosing and deploying an operating system

   Objectives 1.1, 1.2 and 1.3, which arrive together in real life and are
   split apart only in the book. Nobody rings up with "compare and contrast
   Windows editions". They ring up because twelve machines were bought,
   they came with the edition the shop sells, and now the things the office
   needs them to do cannot be done.

   THE SHAPE OF A TICKET HERE. Every one is a REQUIREMENT that the delivered
   thing cannot meet, and the graded judgement is which of four answers it
   is:

     the EDITION is wrong        the hardware is fine, the licence is not
     the INSTALL METHOD is wrong the edition is fine, the path taken is not
     the OS ITSELF is wrong      Windows was never the right answer here
     nothing is wrong            it already does this and nobody looked

   That fourth one is on the list because it is real, and because a
   technician who cannot say "you already have that" will reimage a working
   estate to deliver a feature it shipped with.

   WHAT THIS TRACK DELIBERATELY REFUSES. An in-place upgrade is not always
   available and a clean install is not always necessary, and the difference
   between them is the single most expensive decision in this domain: one
   keeps the user's data and applications, the other keeps a support call
   per machine for a fortnight. Both are offered on every ticket.
   ===================================================================== */

/* =====================================================================
   The editions, and the line each one sits behind

   Every fact here is a line a student is asked to apply rather than
   recall in isolation: the question is never "does Home do BitLocker", it
   is "the finance director keeps client records on a laptop that goes on
   trains, and it is running Home".
   ===================================================================== */
export const EDITIONS = [
  { key: "home", label: "Windows Home",
    domain: false, gpo: false, bitlocker: false, rdpHost: false, hyperv: false,
    ramMax: "128 GB",
    note: "Consumer edition. No domain join, no Group Policy, no BitLocker, and it cannot HOST a Remote Desktop session — it can connect out to one." },
  { key: "pro", label: "Windows Pro",
    domain: true, gpo: true, bitlocker: true, rdpHost: true, hyperv: true,
    ramMax: "2 TB",
    note: "The business baseline. Domain join, Group Policy, BitLocker, Remote Desktop host, Hyper-V." },
  { key: "prows", label: "Windows Pro for Workstations",
    domain: true, gpo: true, bitlocker: true, rdpHost: true, hyperv: true,
    ramMax: "6 TB",
    note: "Pro, plus the file system and memory ceilings that matter to a very small number of machines. Buying it for an ordinary desk is money spent on a number nobody will reach." },
  { key: "ent", label: "Windows Enterprise",
    domain: true, gpo: true, bitlocker: true, rdpHost: true, hyperv: true,
    ramMax: "6 TB",
    note: "Volume-licensed, and the only way to the management features an estate of any size actually runs on. Not something you buy one of." }
];

export function editionByKey(k) {
  return EDITIONS.filter(function (e) { return e.key === k; })[0] || null;
}

/* =====================================================================
   The install paths

   The distinction the exam turns on and the one people get wrong under
   pressure, because "upgrade" is used loosely in the office to mean all
   four of these.
   ===================================================================== */
export const PATHS = [
  { key: "inplace", label: "In-place upgrade",
    keeps: "applications, settings and user data",
    note: "The same machine, a newer Windows, everything kept. Only available between compatible editions and in one direction — you cannot in-place from a higher edition to a lower one." },
  { key: "clean", label: "Clean installation",
    keeps: "nothing on the drive",
    note: "The drive is wiped. Everything the user needs has to already be somewhere else, and it is the only honest answer when the existing install is what is wrong." },
  { key: "repair", label: "Repair installation",
    keeps: "applications, settings and user data",
    note: "Windows reinstalled over itself from the same media. It replaces the operating system and leaves what is on top of it, which makes it the smallest answer to a broken install." },
  { key: "reset", label: "Reset this PC, keeping files",
    keeps: "user data only",
    note: "Windows rebuilt, user files kept, applications gone. Cheaper than a clean install and it still costs every application on the machine — which is the part people do not hear." },
  { key: "image", label: "Image deployment",
    keeps: "nothing on the target",
    note: "A prepared image pushed to many machines at once. The right answer the moment the count stops being small, and the wrong answer for one machine in a hurry." },
  { key: "none", label: "No installation — it already does this",
    keeps: "everything, because nothing is done",
    note: "The delivered thing already meets the requirement and somebody looked in the wrong place. Doing nothing is an answer and it has to be available, or the track teaches that every call ends in an install." }
];

export function pathByKey(k) {
  return PATHS.filter(function (p) { return p.key === k; })[0] || null;
}

/* What kind of thing is actually wrong. The step-four judgement. */
export const VERDICTS = [
  { key: "edition", label: "The edition is wrong for what they need" },
  { key: "path",    label: "The edition is right; the installation path taken was wrong" },
  { key: "os",      label: "Windows is the wrong operating system for this job" },
  { key: "nothing", label: "Nothing is wrong — it already does this" }
];

/* =====================================================================
   The calls
   ===================================================================== */
export const OSDEPLOY_FAULTS = [
  {
    key: "homedomain", part: "machines that cannot join the domain", objective: "1.3",
    hint: "Twelve machines from one supplier all fail at the same thing, on a controller that is refusing nobody. Ask what a machine sold for a home has deliberately left out, and whether anything you could configure would put it back.",
    verdict: "edition", edition: "pro", path: "inplace", tool: "winver",
    root: "Twelve laptops were bought from a retail supplier and shipped with Home. Home has no domain join, so none of them can be managed, have policy applied, or be encrypted.",
    observable: "twelve new machines that work perfectly as personal computers and cannot be put on the domain at all",
    symptoms: ["They just won't join the domain", "They were cheaper than through the usual supplier",
      "They work fine otherwise"],
    fixes: "Buy the Pro upgrade for each and run it in place — the edition upgrade keeps applications, settings and data, and takes minutes per machine. Then join them, apply policy, and turn BitLocker on.",
    wrongReflex: "the domain controller",
    wrongWhy: "Every other machine in the building joins that domain today. Twelve failures that all arrived in the same box are not a fault in the thing that is serving everybody else.",
    evidence: "winver reporting Home on all twelve, on a domain that every Pro machine on the floor is joined to",
    blame: "A domain controller that is refusing them",
    prevent: "Get the edition into the purchasing standard, so machines are not bought retail and found to be unmanageable after they have arrived"
  },
  {
    key: "bitlockerhome", part: "a laptop that cannot be encrypted", objective: "1.3",
    hint: "The disk protection here is not switched off, it is absent \u2014 and those are different sentences with different answers. Ask what this machine was licensed to do before you ask how it was configured, and notice that bolting something on is paying twice for what the right edition already includes.",
    verdict: "edition", edition: "pro", path: "inplace", tool: "winver",
    root: "The finance director's laptop runs Home. It carries client records, it travels, and Home has no BitLocker — so the disk is readable by anybody who takes the machine.",
    observable: "a laptop full of client data with no way to turn drive encryption on, on a policy that requires it",
    symptoms: ["There's no BitLocker in the settings", "It's the same as my old one",
      "I take it on the train twice a week"],
    fixes: "Upgrade the edition in place to Pro, then enable BitLocker and escrow the recovery key where the organisation can actually find it. An encrypted disk whose key is on a sticky note is not encrypted.",
    wrongReflex: "third-party encryption software",
    wrongWhy: "Bolting on another product to work around a licence gives the estate a second thing to manage, a second recovery process and a second way to lose data. The capability is one edition upgrade away.",
    evidence: "No BitLocker in Settings at all on a machine winver reports as Home",
    blame: "Encryption software that failed to install",
    prevent: "Make encryption a condition of issuing a laptop, rather than something checked after it has already travelled with client records on it"
  },
  {
    key: "rdphost", part: "a machine nobody can remote into", objective: "1.3",
    hint: "It connects out and will not accept a connection in, and that is not what a blocked port looks like \u2014 a firewall does not know which direction is which feature. Ask which END of a remote session this edition is licensed to be.",
    verdict: "edition", edition: "pro", path: "inplace", tool: "winver",
    root: "The user works from home two days a week and needs to reach their desk machine. It runs Home, which can connect OUT to a Remote Desktop session and cannot host one.",
    observable: "a machine that can remote into everybody else's desktop and refuses every attempt to remote into it",
    symptoms: ["I can get onto the server fine", "Nobody can get onto mine",
      "There's no Remote Desktop setting to turn on"],
    fixes: "Upgrade the edition in place to Pro so the machine can host a session, then reach it the way the organisation reaches everything else rather than by opening a port to it.",
    wrongReflex: "the firewall",
    wrongWhy: "A firewall rule cannot permit a service that is not there. Home does not include the Remote Desktop host at all, so nothing is listening for the rule to allow.",
    evidence: "Remote Desktop absent from System properties entirely, rather than present and disabled",
    blame: "A firewall that is blocking the connection",
    prevent: "Specify the edition against what the ROLE needs — somebody who works from home needs a machine that can host a session — rather than against the desk it sits on"
  },
  {
    key: "downgrade", part: "an upgrade that will not run", objective: "1.2",
    hint: "The media is fine and the installer is stopping at the moment it compares two editions. Ask which direction an in-place move is allowed to run, and what has to happen instead when the answer is not that way.",
    verdict: "path", edition: "pro", path: "clean", tool: "setuplog",
    root: "Somebody is trying to move a machine from Enterprise to Pro in place. In-place upgrades run in one direction between compatible editions, and this is not one of them.",
    observable: "an edition change that refuses at the compatibility check every time, on a machine that is otherwise healthy",
    symptoms: ["It gets to a certain point and stops", "It was on the licence we're not renewing",
      "Nothing's wrong with the machine"],
    fixes: "Back the user's data and application list up, then do a clean install of the correct edition and restore. There is no in-place route down from Enterprise, and the time to find that out is before the licence lapses.",
    wrongReflex: "the media",
    wrongWhy: "Fresh media downloaded three times over will fail at exactly the same check, because the check is about the direction of the change rather than the file it is reading.",
    evidence: "A setup log stopping at the edition compatibility check, with no hardware or driver entry against it",
    blame: "Installation media that is corrupted",
    prevent: "Record the licensed edition on the asset register, so the in-place route is checked before somebody plans a migration that cannot run"
  },
  {
    key: "resetapps", part: "a rebuild that took the applications", objective: "1.2",
    hint: "Nothing failed here. The tool did exactly what the words next to it promised, so read what that option KEPT and, more to the point, what it did not \u2014 then ask what would have made the difference survivable.",
    verdict: "path", edition: "pro", path: "repair", tool: "reslog",
    root: "A machine with a corrupted install was put through Reset this PC keeping files. The user's documents survived and every application on it did not, including the one the department runs on.",
    observable: "a machine that boots cleanly with the user's files intact and not one piece of software left on it",
    symptoms: ["All my documents are there", "Everything I actually use has gone",
      "They said it would keep my files"],
    fixes: "The smaller answer was a repair installation, which reinstalls Windows over itself and keeps applications as well as data. Rebuild what was lost, and record the distinction so the next person does not reach past it.",
    wrongReflex: "the backup",
    wrongWhy: "The backup is fine and restoring it will bring the documents back that are already there. What was lost was not data, and no data backup has ever restored an application's registration.",
    evidence: "A reset log showing the keep-files path completing successfully, with an empty installed-programs list afterwards",
    blame: "A backup that did not restore properly",
    prevent: "Put the five paths and what each one keeps where the team can see them, because the office uses one word for all five and that is what cost this user their applications"
  },
  {
    key: "onebyone", part: "forty machines being built by hand", objective: "1.2",
    hint: "Not one of these forty machines is broken. Ask what forty separate hour-long visits produce that one repeatable process would not, and whether the answer to a slow, inconsistent rollout is more hands or a different method entirely.",
    verdict: "path", edition: "ent", path: "image", tool: "buildlog",
    root: "Forty replacement machines are being installed one at a time from a USB stick. Each takes most of an hour, each ends up slightly different, and the differences are what next year's support calls are made of.",
    observable: "a rollout running three weeks behind, with no two finished machines configured quite the same way",
    symptoms: ["We're getting through about six a day", "They're mostly the same",
      "It's just how we've always done it"],
    fixes: "Build one machine properly, capture it, and deploy the image to the rest. The point is not the hours saved on the rollout — it is that forty identical machines are supportable and forty similar ones are not.",
    wrongReflex: "more technicians",
    wrongWhy: "Putting three people on a manual build makes it finish sooner and makes the estate MORE varied, because now the differences are between three sets of habits rather than one.",
    evidence: "Forty separate manual installs against a standard image that does not exist",
    blame: "A rollout that is simply short of hands",
    prevent: "Capture and maintain a standard image and build from it. The saving is not the hours — it is that forty identical machines are supportable and forty similar ones are not"
  },
  {
    key: "wrongos", part: "a workstation running the wrong platform", objective: "1.1",
    hint: "Two people, one application, and it has not run once \u2014 so there is no fault here to diagnose. Ask what the software was written to run on, and what any workaround would cost against simply matching the platform to the work.",
    verdict: "os", edition: "pro", path: "clean", tool: "appreq",
    root: "The design team's application is macOS only. Two of them were issued Windows workstations because that is what the standard build is, and neither has been able to do their job since.",
    observable: "two machines that run perfectly and cannot run the one application the people using them were hired to use",
    symptoms: ["It just isn't available for Windows", "The others in the team are fine",
      "IT said this is what everyone gets"],
    fixes: "These two need the platform their software runs on. A standard build exists so that most people get the right machine without asking, not so that everybody gets the same machine whatever they do.",
    wrongReflex: "a virtual machine",
    wrongWhy: "Licensing aside, running a graphics application through a virtualisation layer on hardware chosen for something else buys a slow version of the right answer, and the slowness lands on the two people the software was bought for.",
    evidence: "An application whose system requirements name one platform, on two machines running another",
    blame: "An application that needs a virtual machine to run",
    prevent: "Ask what has to RUN on the machine as part of issuing it, so the standard build stays a sensible default rather than a rule that outranks the work"
  },
  {
    key: "embedded", part: "a controller nobody should be patching", objective: "1.1",
    hint: "This machine is behaving exactly as intended and the update queue is the thing that is wrong. Ask who supports this build and what their terms say about feature updates, before you ask why the update will not install.",
    verdict: "os", edition: "pro", path: "none", tool: "appreq",
    root: "The machine driving the plotter runs an embedded, vendor-supported build that is deliberately frozen. Somebody has queued it for the standard feature update, which the vendor's support terms explicitly exclude.",
    observable: "a machine flagged as out of date by the patching system, on a device the vendor supports only at the version it shipped",
    symptoms: ["Patching says it's non-compliant", "It's been fine for four years",
      "The plotter people said not to touch it"],
    fixes: "Take it out of the general patching ring and record why, with the vendor's terms attached. An exception that is written down is a decision; an exception that is not is a machine somebody eventually updates.",
    wrongReflex: "update it like everything else",
    wrongWhy: "Compliance with an internal patching schedule is not worth voiding the support contract on a device the business cannot replace this quarter. The right answer is an exception and a paper trail, not a silent one.",
    evidence: "A vendor support statement naming a fixed build, against a patching policy written for general-purpose desktops",
    blame: "A machine that is dangerously out of date",
    prevent: "Tag vendor-frozen machines in the patching system itself, with the support terms attached, so the exception outlives the person who made it"
  },
  {
    key: "alreadypro", part: "an upgrade nobody needs", objective: "1.3",
    hint: "Read the edition line on the machine, then read the quote, and notice they describe two different machines. One of the two is imaginary, and what is actually missing costs nothing to switch on.",
    verdict: "nothing", edition: "pro", path: "none", tool: "winver",
    root: "A quote has been requested to upgrade thirty machines to Pro so they can be encrypted. They are already running Pro. BitLocker is off because nobody has turned it on.",
    observable: "thirty machines that already hold every licence the requirement needs, and none of the configuration",
    symptoms: ["We need to upgrade them all to Pro", "The encryption isn't on",
      "Finance wants a number for the licences"],
    fixes: "Nothing to buy. Turn BitLocker on by policy, escrow the keys, and hand back the quote. The requirement was real and the diagnosis was not.",
    wrongReflex: "order the licences",
    wrongWhy: "Spending thirty licences to acquire a capability the customer already owns is the most expensive kind of wrong answer, because it works — the machines end up encrypted and nobody ever finds out the money was wasted.",
    evidence: "winver reporting Pro across all thirty, with BitLocker simply not enabled",
    blame: "Machines that are missing the licence they need",
    prevent: "Check what the machines already have before a quote is raised. The requirement here was real and the diagnosis was not, and a purchase would have buried that"
  },
  {
    key: "ramceiling", part: "memory the operating system cannot see", objective: "1.3",
    hint: "Windows is reporting honestly \u2014 it is telling you what it is ALLOWED to address, not what is in the sockets. The modules are seated and healthy, so ask what puts a ceiling on memory that has nothing to do with memory.",
    verdict: "edition", edition: "prows", path: "inplace", tool: "sysinfo",
    root: "A render workstation was fitted with far more memory than its edition will address. Windows reports what it is licensed to use, not what is in the sockets, and the difference is sitting there doing nothing.",
    observable: "fitted memory and usable memory that do not match, on a machine with no hardware fault at all",
    symptoms: ["We put a lot more memory in it", "It doesn't seem any faster",
      "The memory test passes"],
    fixes: "This is one of the very few machines where Pro for Workstations earns its price. Upgrade the edition in place, then confirm the full amount is addressable before signing the job off.",
    wrongReflex: "the memory itself",
    wrongWhy: "Every module passes an extended test and reseating them changes nothing, because nothing is faulty. A licence ceiling and a failed module look identical from the desktop and are told apart in one screen.",
    evidence: "Installed memory well above the edition's documented maximum, with the shortfall matching the ceiling exactly",
    blame: "Memory modules that are faulty",
    prevent: "Record the edition's addressable ceiling on the build spec, so memory is not fitted to a machine that is not licensed to see it"
  },

  /* =====================================================================
     LEVELLING PASS. 1.1 had two tickets behind it and 1.2 had three, which
     made two of the exam's own objectives thinner here than any other in the
     build. The eight below bring 1.1 to six, 1.2 to six and 1.3 to six.

     1.1 is deliberately the widest of them, because it is the objective
     people revise least — "explain OS types and their purpose" reads like a
     definitions question and is actually about matching a platform to a job.
     ===================================================================== */

  /* ---------------- 1.1 — what an operating system is FOR ------------- */
  {
    key: "serveronclient", part: "a desktop edition asked to be a server", objective: "1.1",
    hint: "It refuses at about the same number of people every time, and that regularity is the clue, because hardware does not fail on a count. Ask what a client edition is LICENSED to do rather than what it is capable of doing.",
    verdict: "os", edition: "pro", path: "clean", tool: "appreq",
    root: "The department put its shared folder on a spare desktop machine. Around the fortieth person to connect, people started being refused — the client editions of Windows cap concurrent connections, deliberately, and that cap is a licensing boundary rather than a performance one.",
    observable: "a share that works perfectly for the first twenty or so people and refuses the rest, on a machine with idle processor and memory",
    symptoms: ["It works in the morning and not by ten", "The machine's barely doing anything",
      "It's fine for whoever gets on first"],
    fixes: "Move the role onto something licensed to serve it — a server operating system, or the file service the organisation already runs. A desktop edition is designed for one person at a keyboard and its limits say so.",
    wrongReflex: "more memory in the desktop",
    wrongWhy: "Processor and memory are sitting idle when the refusals start, so nothing about capacity is the constraint. The limit is written into the edition, and no amount of hardware moves it.",
    evidence: "Connections refused at the edition's documented concurrent limit while every resource on the machine is idle",
    blame: "A machine that is not powerful enough for the department",
    prevent: "Match the platform to the ROLE at the point somebody proposes it — a spare desktop is where shared folders start and it is a decision nobody records making"
  },
  {
    key: "kiosklockdown", part: "a general-purpose desktop doing one job", objective: "1.1",
    hint: "Before anybody buys anything, ask what the edition already on that machine includes for exactly this job. Purpose-built hardware is an answer to a question nobody has established yet.",
    verdict: "nothing", edition: "pro", path: "none", tool: "winver",
    root: "The machine in reception shows the visitor sign-in page and nothing else, and visitors keep finding their way out of it into the rest of Windows. A quote has been requested for a purpose-built kiosk appliance. The edition already on the machine has assigned-access kiosk mode built in.",
    observable: "a public-facing machine that visitors can escape from into the full desktop, and a quote to replace it",
    symptoms: ["People keep getting out of the sign-in app", "We were told we need a kiosk system",
      "There's a quote for six of them"],
    fixes: "Configure the kiosk mode the edition already has — one account, one application, no way out — and hand the quote back. Then check the machine physically as well, because a keyboard on the desk is the other half of this.",
    wrongReflex: "buy purpose-built kiosk hardware",
    wrongWhy: "It would work, and it is the answer that arrives when nobody has looked at what the existing platform can already do. The capability is present, licensed and free, and the requirement was real.",
    evidence: "An edition whose assigned-access kiosk mode is available and unconfigured, on a machine that has been quoted for replacement",
    blame: "A reception machine that needs replacing with proper kiosk hardware",
    prevent: "Ask what the platform already does before pricing a replacement for it — “explain OS types and their purpose” is exactly this question and it is worth several thousand pounds here"
  },
  {
    key: "mobileosdesktop", part: "a tablet expected to run desktop software", objective: "1.1",
    hint: "The application is not running slowly on these tablets. It is not running, and that distinction is the whole answer \u2014 ask what kind of operating system was bought and what kind of program was bought.",
    verdict: "os", edition: "pro", path: "clean", tool: "appreq",
    root: "Tablets were bought for the site engineers because they are light and have all-day battery. The survey application is a desktop program, and a mobile operating system does not run desktop programs — not slowly, not at all. The two are different kinds of thing.",
    observable: "tablets that do everything except the one application they were bought for",
    symptoms: ["The app isn't in the store", "Can't we just install it anyway?",
      "They're perfect otherwise"],
    fixes: "Either give the engineers a device running the platform the software needs, or reach the software another way — a hosted session from the tablet is often the right answer and keeps the hardware. What does not exist is installing it locally.",
    wrongReflex: "look for the installer online",
    wrongWhy: "There is nothing to find. A desktop program has no mobile version because a mobile operating system does not run that kind of program at all, and hunting for an installer is where somebody ends up sideloading something that is not the vendor's.",
    evidence: "An application published for the desktop platform only, on devices running a mobile operating system",
    blame: "An application that has not been made available for tablets",
    prevent: "Check what has to RUN on a device before it is bought, because “light, all-day battery” is a description of hardware and the software question is a different one"
  },
  {
    key: "rtosplant", part: "a general-purpose machine on a job that will not wait", objective: "1.1",
    hint: "The machine is not too slow. It is fast and occasionally unpunctual, and on a production line those are different failures with different fixes. Ask what a general-purpose operating system promises about WHEN something happens, and what class of system exists because something has to promise it.",
    verdict: "os", edition: "pro", path: "clean", tool: "sysinfo",
    root: "The controller on the packing line was replaced with an ordinary desktop running ordinary Windows. It does the work correctly and occasionally pauses for a second to do something of its own, and on a line that is timing a sealing head, an occasional second is a batch on the floor.",
    observable: "a control machine that is correct almost always and intermittently late, on a job where late is the same as wrong",
    symptoms: ["It works, mostly", "Every so often the seal's out",
      "There's nothing in the logs"],
    fixes: "Put the timing-critical work back on a platform built to guarantee it — the vendor's own controller or a real-time system. A general-purpose operating system is designed to be fair to everything running on it, which is the opposite of what this job needs.",
    wrongReflex: "a faster machine",
    wrongWhy: "Speed is not the property that is missing. A faster general-purpose system is late less often, which on a production line means the fault becomes harder to reproduce rather than fixed.",
    evidence: "Intermittent timing failures with no error logged, on a general-purpose platform doing work with a hard deadline",
    blame: "A control machine that is not fast enough",
    prevent: "Treat “must happen within a fixed time, every time” as a platform requirement rather than a performance one — it is the clearest example of what this objective is asking about"
  },

  /* ---------------- 1.2 — installations and upgrades ------------------ */
  {
    key: "repairnotreset", part: "a rebuild about to be done the expensive way", objective: "1.2",
    hint: "Two installation paths would both leave you a working machine. Read what each one KEEPS, then count what the customer loses under each \u2014 including the licence key nobody can find.",
    verdict: "path", edition: "pro", path: "repair", tool: "reslog",
    root: "The install is damaged and the machine is unreliable. A clean installation is booked in for tomorrow, which means restoring data and reinstalling eleven applications, one of which nobody has the licence key for. A repair installation puts Windows back over itself and keeps the applications and the data.",
    observable: "a damaged installation booked for a clean rebuild, with eleven applications on it and one licence key nobody can find",
    symptoms: ["It's easier just to flatten it", "We'll be a day getting it back",
      "Nobody knows where that key is"],
    fixes: "Run the repair installation from current media — Windows is replaced, applications, settings and data stay. Keep the clean install as the answer if the repair does not take.",
    wrongReflex: "clean installation",
    wrongWhy: "It always works, which is exactly what makes it the default when somebody is tired. It costs a day of restoring and it is being chosen here over a path that would have taken an hour and kept the licence problem from existing.",
    evidence: "A damaged installation that still boots and runs, against a plan to reinstall from scratch",
    blame: "An installation that is too far gone to save",
    prevent: "Put the five paths and what each one keeps in front of whoever books the work, because the office calls all of them “the rebuild” and the expensive one is the one that always works"
  },
  {
    key: "unattendmissing", part: "an image deployment nobody can leave alone", objective: "1.2",
    hint: "The image is fine: it deploys, and then it stops in the same place, waiting for a person. Ask what is supposed to answer those prompts on a rollout nobody is standing in front of, and whether recapturing an image that works would change anything at all.",
    verdict: "path", edition: "pro", path: "image", tool: "buildlog",
    root: "The image deploys correctly and stops on every machine at the regional settings, waiting for somebody to press a key. Forty machines therefore need forty visits, and the deployment that was meant to run overnight takes two days of somebody standing in front of it.",
    observable: "an image deployment that completes correctly on every machine and requires a person present at each one",
    symptoms: ["The image is fine", "You just have to click through the start",
      "It's taken two days"],
    fixes: "Supply the answer file so the deployment runs unattended, then re-test on one machine before releasing it to the rest. Image deployment's whole value is that nobody has to be there.",
    wrongReflex: "recapture the image",
    wrongWhy: "The image is correct and recapturing it produces the same image, which will stop at the same prompt. What is missing is not in the image at all — it is the file that answers the questions the installer asks.",
    evidence: "A deployment halting at the same setup prompt on every machine, with no answer file supplied",
    blame: "An image that was captured incorrectly",
    prevent: "Test a deployment end to end on one machine with nobody touching it, because “it works if you click through it” is not a deployment"
  },
  {
    key: "upgradeblocked", part: "an upgrade stopped by something it named", objective: "1.2",
    hint: "It rolls back at the same point every time, which means something is being FOUND rather than something being flaky. The log names it in one line near the end \u2014 read the last screen of it before you download anything.",
    verdict: "path", edition: "pro", path: "inplace", tool: "setuplog",
    root: "The in-place upgrade rolls back every time, at the same point. The setup log names the thing that stopped it — an old filter driver from a security product that was removed years ago and left its driver behind — in one line, near the end.",
    observable: "an in-place upgrade that rolls back at the same point on every attempt, with the setup log naming the cause",
    symptoms: ["It gets most of the way and undoes itself", "We've tried it four times",
      "We've tried different media"],
    fixes: "Remove the leftover driver, then run the upgrade again. It is the same path, it will work this time, and the log has been saying so since the first attempt.",
    wrongReflex: "download fresh installation media",
    wrongWhy: "The media is fine and has been all four times. Fresh media is free to try and feels like progress, and it answers a question the log had already answered.",
    evidence: "The setup compatibility log naming a specific driver as the blocking component, identical on every attempt",
    blame: "Installation media that keeps arriving corrupted",
    prevent: "Read the setup log at the first failure rather than the fourth — it names the blocker, and every attempt after the first is a repetition of a question that was already answered"
  },

  /* ---------------- 1.3 — one more edition question ------------------- */
  {
    key: "hypervhome", part: "a machine that cannot run a virtual machine", objective: "1.3",
    hint: "The feature is not disabled, it is absent, and no firmware toggle can enable software that was never installed. Ask which edition the built-in hypervisor ships with before you go looking for a switch.",
    verdict: "edition", edition: "pro", path: "inplace", tool: "winver",
    root: "The developer needs a local virtual machine to test against. Their laptop runs Home, and the hypervisor that ships with Windows is a Pro feature, so it is not switched off — it is not there.",
    observable: "a machine where the virtualisation feature is absent from the features list entirely, rather than present and disabled",
    symptoms: ["It's not in the list of features", "It's on my old machine",
      "I've turned virtualisation on in the BIOS"],
    fixes: "Upgrade the edition in place to Pro and enable the feature. Then confirm the firmware virtualisation setting as well, because both halves are needed and only one of them is a licence.",
    wrongReflex: "enable it in the firmware and try again",
    wrongWhy: "The firmware setting is necessary and not sufficient, and it has already been done. A feature that is absent from the list is a licensing absence, and no firmware switch adds it.",
    evidence: "The virtualisation feature missing from the Windows features list altogether, on a machine winver reports as Home",
    blame: "A firmware setting that has not been turned on",
    prevent: "Specify the edition against what the person's work needs rather than against the standard build, because a developer's requirements are known before the laptop is ordered"
  }
];

/* =====================================================================
   The tools

   Every one of these is free and takes under a minute, which is the point:
   this whole domain is decided before anything is installed, by somebody
   willing to look at what is actually there.
   ===================================================================== */
const TOOLS = [
  { key: "winver", label: "Read the edition and build the machine is actually running", mins: 1,
    sees: "Which edition, which version, which build. The single fastest way to settle an argument about what a machine can do.",
    blind: "It says what is licensed, never what is configured. A machine can be Pro and have every Pro feature switched off." },
  { key: "sysinfo", label: "Read installed against usable memory, and the system summary", mins: 2,
    sees: "What is fitted, what is addressable, the firmware mode, and the edition's own ceiling.",
    blind: "It reports the gap and never the reason for it, which could be a licence, the firmware, or a module that is not seated." },
  { key: "appreq", label: "Read the application's own system requirements", mins: 3,
    sees: "Which platforms and which versions the software is actually supported on. Free, and it settles the platform question before anybody buys hardware.",
    blind: "It says nothing about the machine in front of you." },
  { key: "setuplog", label: "Read the setup compatibility log from the failed upgrade", mins: 6,
    sees: "Exactly which check stopped the install: edition direction, disk space, firmware, drivers, or an application blocking it.",
    blind: "It only exists after somebody has already tried and failed." },
  { key: "reslog", label: "Read the reset or recovery log and the installed-programs list", mins: 5,
    sees: "Which rebuild path was actually taken, whether it completed, and what it left behind.",
    blind: "It cannot tell you what was on the machine BEFORE, which is why the application list is taken at build time or not at all." },
  { key: "buildlog", label: "Count how the estate is actually being built", mins: 8,
    sees: "How many machines, built how, over how long, and how far apart the finished ones have drifted.",
    blind: "Nothing technical. It is arithmetic and a walk around, and it is the only thing that answers a question about method." },
  /* ---- honest work that answers nothing here ---- */
  { key: "reimage", label: "Reimage the machine from the standard build", mins: 60,
    sees: "Whether the fault survives a rebuild.",
    blind: "It is an hour spent to learn one bit, on a domain where every question is settled by reading a screen. It also destroys the evidence." },
  { key: "memtest", label: "Run an extended memory test", mins: 45,
    sees: "Whether the fitted memory is faulty.",
    blind: "Nothing about what the operating system is licensed to address, which is the question on the only ticket here that mentions memory." },
  { key: "drivers", label: "Update every driver from the vendor", mins: 30,
    sees: "Whether a driver is out of date.",
    blind: "No driver has ever added domain join, BitLocker or a Remote Desktop host to an edition that does not include them." }
];

export { TOOLS };

export function osdeployTools(G, shuffle) {
  var right = TOOLS.filter(function (t) { return t.key === G.fault.tool; });
  var wrong = shuffle(TOOLS.filter(function (t) { return t.key !== G.fault.tool; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (t) {
    var iso = t.key === G.fault.tool;
    return {
      key: t.key, label: t.label, mins: t.mins, isolating: iso,
      result: iso ? hitFor(G) : t.blind
    };
  });
}

function hitFor(G) {
  var d = G.osdeploy, f = G.fault.key;
  var ed = editionByKey(d.edition);
  if (f === "homedomain" || f === "bitlockerhome" || f === "rdphost")
    return "All of them report " + ed.label + ", build " + d.build + ". " + ed.note;
  if (f === "alreadypro")
    return "Every one of the " + d.count + " reports " + ed.label + ", build " + d.build +
      ". The licence for what they want is already paid for; the setting is not turned on.";
  if (f === "ramceiling")
    return d.ramFitted + " fitted, " + d.ramUsable + " usable. The edition's documented ceiling is " +
      ed.ramMax + ", and the shortfall matches it exactly rather than looking like a bad module.";
  if (f === "downgrade")
    return "The log stops at the edition compatibility check. No driver entry, no disk-space entry, no blocking application " +
      "— the check that failed is the one about which direction the change goes in.";
  if (f === "resetapps")
    return "The keep-files reset completed without error, and the installed-programs list afterwards is empty. " +
      "It did exactly what it says on the label, and the label does not say applications.";
  if (f === "onebyone")
    return d.count + " machines, built one at a time, " + d.perDay + " a day, and the finished ones already differ " +
      "from each other in ways nobody recorded.";
  if (f === "wrongos" || f === "embedded")
    return d.reqLine;

  /* ---- the levelling pass ---- */
  if (f === "serveronclient")
    return "The application's requirements page names a server operating system for the file role. " +
      "Refusals begin at " + d.conns + " concurrent connections — the client edition's documented " +
      "limit — with " + d.people + " people needing the share and every resource on the machine idle.";
  if (f === "kiosklockdown")
    return "It reports " + ed.label + ", build " + d.build + ". Assigned-access kiosk mode is included " +
      "in this edition, is not configured, and the quote on the desk is for " + d.kiosks +
      " purpose-built terminals.";
  if (f === "mobileosdesktop")
    return "The application's requirements page names the desktop platform and nothing else. There is " +
      "no build for a mobile operating system — not an older one, not a limited one, none.";
  if (f === "rtosplant")
    return "The system summary is an ordinary general-purpose desktop. Timing on the line shows the " +
      "control loop late by up to " + d.lateMs + " milliseconds a few times a shift, with nothing " +
      "logged, and " + d.batches + " batches lost this month.";
  if (f === "repairnotreset")
    return "The reset and recovery log shows nothing has been run yet. The installed-programs list " +
      "holds " + d.apps + " applications, one of them licensed to a key nobody can produce, and the " +
      "machine still boots.";
  if (f === "unattendmissing")
    return d.count + " machines, deployed from one image, every one of them stopping at the same setup " +
      "prompt and waiting. No answer file is supplied with the deployment.";
  if (f === "upgradeblocked")
    return "The setup compatibility log ends the same way on all " + d.tries + " attempts, naming " +
      d.driverName + " as the blocking component. No disk-space entry, no edition entry.";
  if (f === "hypervhome")
    return "It reports " + ed.label + ", build " + d.build + ". The virtualisation feature is absent " +
      "from the Windows features list entirely rather than present and switched off, and the firmware " +
      "setting has already been enabled.";

  /* A fault with no readout would hand the student an empty panel from the
     one tool that is supposed to settle the ticket — the same shape as the
     empty answers that shipped in step five. Refuse instead. */
  throw new Error('osdeploy: fault "' + f + '" has no readout in hitFor. The isolating tool would ' +
    "render an empty panel, which looks exactly like a tool that found nothing.");
}

/* =====================================================================
   The site
   ===================================================================== */
export function buildOsdeploy(r, fault) {
  var ed = editionByKey(fault.edition) || EDITIONS[1];
  var count = fault.key === "onebyone" ? r.int(34, 48)
    : fault.key === "alreadypro" ? r.int(24, 36)
    : fault.key === "homedomain" ? r.int(8, 16) : 1;
  var d = {
    edition: fault.edition,
    editionLabel: ed.label,
    build: r.pick(["22H2 (19045)", "23H2 (22631)", "24H2 (26100)"]),
    count: count,
    perDay: r.int(4, 8),
    supplier: r.pick(["a retail warehouse", "an online marketplace seller",
      "the office supplies account", "a clearance lot"]),
    ramFitted: r.pick(["256 GB", "384 GB", "512 GB"]),
    ramUsable: ed.ramMax
  };
  d.conns = r.int(18, 24);
  d.people = r.int(38, 62);
  d.kiosks = r.int(4, 8);
  d.lateMs = r.int(600, 1400);
  d.batches = r.int(2, 6);
  d.apps = r.int(9, 14);
  d.tries = r.int(3, 5);
  d.driverName = r.pick(["a filter driver from a security product removed in 2021",
    "a storage filter from a backup agent uninstalled years ago",
    "an encryption filter left by a product that was replaced"]);
  d.reqLine = fault.key === "wrongos"
    ? "The application's own requirements page names macOS and nothing else. There is no Windows build, " +
      "supported or otherwise, and the two machines it was bought for run Windows."
    : "The vendor's support statement names the shipped build and excludes feature updates by name. " +
      "The patching system does not know that and has queued it anyway.";
  return d;
}

/* =====================================================================
   The panels
   ===================================================================== */
export function osdeployRows(G) {
  var d = G.osdeploy;
  var ed = editionByKey(d.edition);
  return [
    { k: "Machines in scope", v: String(d.count), bad: false },
    { k: "Edition reported", v: d.editionLabel, bad: false },
    { k: "Build", v: d.build, bad: false },
    { k: "Domain join", v: ed.domain ? "Available" : "Not in this edition", bad: !ed.domain },
    { k: "Group Policy", v: ed.gpo ? "Available" : "Not in this edition", bad: !ed.gpo },
    { k: "BitLocker", v: ed.bitlocker ? "Available" : "Not in this edition", bad: !ed.bitlocker },
    { k: "Remote Desktop host", v: ed.rdpHost ? "Available" : "Client only in this edition", bad: !ed.rdpHost },
    { k: "Memory ceiling", v: ed.ramMax, bad: false }
  ];
}

export function requirementRows(G) {
  var f = G.fault;
  return [
    { k: "What was asked for", v: f.part, bad: false },
    { k: "What the caller says", v: (f.symptoms || [])[0] || "", bad: false },
    { k: "What is actually delivered", v: G.osdeploy.editionLabel, bad: false }
  ];
}

export function correctVerdict(fault) { return fault.verdict; }
export function correctPath(fault) { return fault.path; }

export function verdictWhy(fault, chosen) {
  if (chosen === fault.verdict) return fault.fixes;
  return {
    edition: "Nothing here is fixed by a different licence. The machines already hold the edition the " +
      "requirement needs, or the requirement is not about an edition at all.",
    path: "The way it was installed is not what is wrong. The same install done a different way would " +
      "have delivered the same shortfall.",
    os: "Windows is the right platform for this work. Changing it would be an enormous answer to a " +
      "question that has a small one.",
    nothing: "Something here does need doing. Deciding a requirement is already met when it is not is how " +
      "a caller ends up doing without for another quarter."
  }[chosen] + " Go back to what was ASKED FOR and check it against what is actually on the machine.";
}

export function pathWhy(fault, chosen) {
  if (chosen === fault.path) return pathByKey(fault.path).note;
  var p = pathByKey(chosen);
  if (!p) return "";
  var specific = {
    clean: "A clean install wipes the drive, and on this ticket everything the user needs is still on it. " +
      "That is a day of restoring to reach a place a smaller path reaches in minutes.",
    reset: "Reset keeps user files and removes every application. On this ticket the applications are " +
      "exactly what cannot be lost.",
    inplace: "There is no in-place route available here, or the edition is already correct and an in-place " +
      "upgrade would change nothing.",
    image: "Imaging is the answer to MANY machines. Deploying an image at one is a day of preparation to " +
      "save an hour.",
    repair: "A repair install rewrites Windows over itself. Nothing on this ticket is a broken Windows.",
    none: "Doing nothing leaves the requirement unmet. It is the right answer on exactly one ticket here " +
      "and this is not it."
  };
  return specific[chosen] + " (" + p.label + " keeps " + p.keeps + ".)";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const OSDEPLOY_FACTS = [
  ["What Home actually cannot do",
    "Domain join, Group Policy, BitLocker, and hosting a Remote Desktop session. It can CONNECT to a remote " +
      "desktop, which is why users report that remote access 'works' right up until somebody needs to reach them."],
  ["In-place upgrades run one way",
    "Between compatible editions, upward. There is no supported in-place path from Enterprise down to Pro, and " +
      "finding that out on the day a licence lapses is how a planned change becomes a clean install."],
  ["Reset keeps files, not applications",
    "'Keep my files' means user data. Every installed application goes, and the phrase is heard by users as " +
      "'keep my machine as it is'. A repair installation is the one that keeps both."],
  ["The edition ceiling is a licence, not a fault",
    "Windows reports the memory it is licensed to address, not the memory in the sockets. Fitted and usable " +
      "differing by exactly the ceiling is a licence; differing by an odd amount is a module."],
  ["One machine is a build, forty is a deployment",
    "The reason to image is not the hours. It is that forty identical machines can be supported by one runbook " +
      "and forty similar ones cannot."],
  ["An exception in writing is a decision",
    "A frozen, vendor-supported build taken out of the patching ring with the support terms attached is good " +
      "practice. The same machine skipped quietly is a machine somebody updates next year."]
];
