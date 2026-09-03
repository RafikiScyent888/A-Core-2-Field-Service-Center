/* =====================================================================
   Field Service Center — Core 2: securing mobile devices, and when they go wrong

   Objectives 2.8, "apply common methods for securing mobile devices", and
   3.3, "troubleshoot common mobile OS and application security issues".

   PAIRED BECAUSE ONE IS THE OTHER ONE LATER. Everything on 2.8 is a decision
   made before anything happens — enrolment, the lock, updates, what a failed
   attempt costs. Everything on 3.3 is what a technician meets when those
   decisions were not made, or were made for the corporate handsets and not
   for the phone the director actually uses.

   THE THING THAT MAKES MOBILE DIFFERENT, AND THE EXAM KNOWS IT. The device
   is usually not yours. It goes home, it goes on holiday, it has the
   owner's children's photographs on it, and the person holding it has rights
   about what you may do to it. A remote wipe is a technically trivial
   operation and a legally and personally significant one, and "we can wipe
   it" is only true if somebody agreed to that in advance, in writing, before
   the phone was lost. That agreement is the actual content of 2.8 — the
   technical controls are the easy half.

   AND 3.3's OWN SHAPE: THE SYMPTOMS ARE ALL ORDINARY. Sluggish, hot,
   battery gone, too many adverts, data allowance used up, no internet.
   Every one of those has a boring explanation and a malicious one, and the
   objective is the discipline of asking which — because on a phone the
   boring explanation is right most of the time, and the technician who
   assumes malware every time is as useless as the one who never does.
   ===================================================================== */

/* =====================================================================
   What you can look at
   ===================================================================== */
export const CHECKS = [
  { key: "mdm", where: "The management system — whether this device is enrolled, and what can be done to it",
    sees: "Enrolment, ownership, and which remote actions are actually available on this handset.",
    blind: "Whether anybody agreed to those actions. Capability and permission are different things and this page only holds one." },
  { key: "locktype", where: "The screen lock in use, and what a run of failed attempts costs",
    sees: "Which lock, whether biometrics are enabled, and whether repeated failures do anything at all.",
    blind: "Whether the lock is used. A device that is unlocked on the desk all day has a lock and does not use it." },
  { key: "osversion", where: "The operating system version, against what the vendor still supports",
    sees: "How far behind the device is and whether it can be brought forward at all.",
    blind: "Whether it matters here. An unsupported version is a standing risk rather than today's fault." },
  { key: "appsource", where: "Where each application came from",
    sees: "The store, the vendor's own site, or a file somebody was sent — per application.",
    blind: "What the application does. Source is a strong signal and it is not a verdict." },
  { key: "devmode", where: "Developer mode, root or jailbreak state, and what attestation says",
    sees: "Whether the device's own protections have been removed, and whether it is still trustworthy to the management system.",
    blind: "Why it was done. It is often a user solving a real problem, which changes the conversation but not the finding." },
  { key: "datause", where: "Data used per application, foreground against background",
    sees: "Which application is using the allowance, and whether it is doing it while nobody is holding the phone.",
    blind: "What is being sent. The volume and the timing are the finding here." },
  { key: "perms", where: "What each application is permitted to reach",
    sees: "Contacts, photographs, location, microphone — granted per app, with when it was granted.",
    blind: "Whether it is using them. Permission is capability." },
  { key: "profiles", where: "Configuration and VPN profiles installed on the device",
    sees: "Anything that can route the device's traffic or change its settings wholesale, and who installed it.",
    blind: "Where the traffic goes after it leaves. The profile names a destination; what happens there is elsewhere." },
  { key: "browsermob", where: "The mobile browser — what it is showing and what it has been allowed to do",
    sees: "Notification permissions, redirects and whatever is generating the adverts and the warnings.",
    blind: "Anything outside the browser, which on a phone is most of it." },
  { key: "backupmob", where: "What the device backs up, and to where",
    sees: "Whether the work data on it exists anywhere else, and whether that somewhere is controlled.",
    blind: "Whether the backup can be restored, which nobody finds out until the day it matters." },
  { key: "iotinv", where: "The devices on the network that are not phones or computers",
    sees: "Cameras, printers, sensors and controllers — what they are, and what credentials they hold.",
    blind: "What they were sold as. Almost none of them were sold as computers and all of them are." },
  { key: "policydoc", where: "What the user actually agreed to, in writing, about their own device",
    sees: "Whether there is an agreement, what it permits, and whether this person signed it.",
    blind: "Nothing technical at all. It is the page that decides whether the technical options are usable." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "notenrolled", label: "The device holds company data and is not enrolled, so there is nothing to wipe it with" },
  { key: "noagreement", label: "The technical ability exists and nobody ever agreed it could be used on this device" },
  { key: "weaklock", label: "The lock in use is not one, and the data behind it is the kind that matters" },
  { key: "unsupported", label: "The version is past the vendor's support, so nothing that has been found since is fixed" },
  { key: "iotdefault", label: "A device nobody thinks of as a computer is on the network with its factory credentials" },
  { key: "nowipeonfail", label: "Nothing happens after any number of failed attempts, so guessing is free" },
  { key: "sideloaded", label: "The application did not come from the store, and developer mode was turned on to install it" },
  { key: "rooted", label: "The device's own protections have been removed, and the management system knows it" },
  { key: "backgrounddata", label: "One application is using the allowance while nobody is holding the phone" },
  { key: "adsandwarnings", label: "The adverts and the security warnings are coming from something that was installed, not from the phone" },
  { key: "leaking", label: "An application holds permissions it has no use for, and is using them" },
  { key: "rogueprofile", label: "A profile is routing everything the device does through somebody else" },
  { key: "nothingwrong", label: "There is an ordinary explanation and this is it" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const MOBILESEC_FAULTS = [
  /* ---------------- 2.8 — securing the device ---------------- */
  {
    key: "notenrolled", part: "a lost phone with nothing to wipe it with", objective: "2.8",
    hint: "Before deciding what to do to the phone, ask whether you can do anything to it at all. Look at the management system and see whether this device is in it \u2014 the answer decides which half of this ticket you are on.",
    check: "mdm", reading: "notenrolled",
    root: "A director's phone was left in a taxi. It carries company mail, the shared drive app and cached documents. It was never enrolled in the management system, because it is their own phone and nobody asked, so there is no remote wipe, no lock and no locate.",
    observable: "a lost phone holding company data that the organisation has no ability to reach at all",
    symptoms: ["Can't you just wipe it?", "It's got everything on it",
      "It's my own phone, but I use it for work"],
    fixes: "Do what can still be done from the service side — revoke the sessions, force a password change, remove the account's access — and be honest that the device itself is beyond reach. Then get personal devices that hold company data enrolled, with an agreement, before the next one.",
    wrongReflex: "wipe it remotely",
    wrongWhy: "There is nothing to wipe it with. The capability people assume exists is a property of enrolment, and this device was never enrolled — which is a decision that was made months ago by nobody in particular.",
    evidence: "Company mail and documents on a device with no enrolment record and no available remote action",
    prevent: "Enrol any device that touches company data, with a written agreement covering what may be done to it — the technical part takes ten minutes and the agreement is the part that has to exist first",
    blame: "A management system that should be able to wipe the phone"
  },
  {
    key: "noagreement", part: "a wipe nobody ever agreed to", objective: "2.8",
    hint: "You CAN wipe it. That is not the question. Ask what the organisation was permitted to do to a device it does not own, and where that permission would have been recorded \u2014 then look for the record.",
    check: "policydoc", reading: "noagreement",
    root: "The phone is enrolled and can be wiped completely. It is the user's own device, it holds their family photographs, and there is no signed agreement covering what the organisation may do to it. The technical action is available and the authority for it is not.",
    observable: "an enrolled personal device the organisation can wipe entirely, with no agreement covering whether it may",
    symptoms: ["We can wipe it, it's enrolled", "It's got his kids' photos on it",
      "Nobody's ever signed anything"],
    fixes: "Use a selective wipe that removes the work data and leaves the personal — which is what the management system is for and what should have been configured. Then get an agreement in place, because the next device may not support the distinction.",
    wrongReflex: "wipe the whole device",
    wrongWhy: "It solves the organisation's problem completely and destroys somebody's personal property without their consent. It is the one action on this objective that can turn a support ticket into a legal matter.",
    evidence: "Full-device wipe available on a personally owned handset with no signed agreement permitting it",
    prevent: "Configure work-profile separation so the only wipe available is the selective one, and get the agreement signed at enrolment — capability without permission is the trap on this objective",
    blame: "A device that can and should simply be wiped"
  },
  {
    key: "weaklock", part: "a lock that is not one", objective: "2.8",
    hint: "The reason for the swipe is real: gloves. Any answer that ignores that will be undone within a fortnight, so ask what would protect patient records AND still work with gloves on, rather than which rule to impose.",
    check: "locktype", reading: "weaklock",
    root: "The handsets the community nurses carry hold patient records and are secured with a swipe. Not a PIN, not a biometric — a swipe, because it was quicker with gloves on, and that reason is entirely real.",
    observable: "devices holding identifiable records, secured with a gesture that stops nobody",
    symptoms: ["You can't type a PIN with gloves on", "They're in and out of the van all day",
      "It's never been a problem"],
    fixes: "Solve the actual constraint rather than overruling it: a biometric that works with the gloves they wear, or a longer timeout with a strong lock, or different gloves. A control that makes the job impossible gets defeated within a week.",
    wrongReflex: "mandate a six-digit PIN",
    wrongWhy: "It will be complied with for about a fortnight and then worked around — a shorter timeout disabled, or the phone left unlocked in the van. The glove problem does not go away because a policy was written.",
    evidence: "Swipe-only unlock on devices holding identifiable records, with a working reason behind the choice",
    prevent: "Choose the lock against the job people actually do, because the alternative is a policy that is complied with on paper and defeated in the van",
    blame: "Nurses who will not follow the security policy"
  },
  {
    key: "unsupported", part: "handsets past the end of their support", objective: "2.8",
    hint: "They only scan barcodes, and they are also small networked computers sitting alongside everything else, receiving no fixes for anything found in two years. Ask what could reduce what they can reach, given that they cannot be brought forward.",
    check: "osversion", reading: "unsupported",
    root: "The warehouse handsets run an operating system version the vendor stopped supporting two years ago. Nothing found since then is fixed on them, they cannot be brought forward, and they are on the same network as everything else.",
    observable: "a fleet of devices running an unsupported operating system with no upgrade path",
    symptoms: ["They still work fine", "They only scan barcodes",
      "There's no update button"],
    fixes: "Plan the replacement with a date, and in the meantime put them on their own segment reaching only the one system they need. An unsupported device you cannot replace today is a device you isolate today.",
    wrongReflex: "leave them, they only scan barcodes",
    wrongWhy: "What they do is not the risk; what they can reach is. An unpatchable device on the main network is a foothold, and the fact that its job is dull makes it likelier that nobody is watching it.",
    evidence: "An operating system version outside vendor support with no available update, on devices sharing the main network",
    prevent: "Track end-of-support dates against the device inventory so a replacement is budgeted before the date rather than after an incident",
    blame: "Handsets that are old but still work perfectly well"
  },
  {
    key: "iotdefault", part: "something on the network nobody counts as a computer", objective: "2.8",
    hint: "Ask what each of these things actually IS underneath its name \u2014 a camera, a thermostat and a door controller are all small computers with network connections and factory credentials. Then ask why none of them is on any inventory.",
    check: "iotinv", reading: "iotdefault",
    root: "Four cameras, a thermostat and a door controller sit on the office network, all on their factory credentials, all several firmware versions behind. Every one of them is a small computer with a network connection, and none of them is on any inventory.",
    observable: "network-connected devices with factory credentials and no owner, on the same network as everything else",
    symptoms: ["They're just cameras", "The installer set them up",
      "They're not really computers"],
    fixes: "Inventory them, change the credentials, update the firmware, and put them on their own segment reaching only what they must. Then decide who owns them, because “the installer” is not an ongoing arrangement.",
    wrongReflex: "nothing — they are not computers",
    wrongWhy: "Every one of them runs an operating system, holds credentials and accepts connections. Being sold as a camera is a description of the enclosure, and this is the category of device most often found to be the way in.",
    evidence: "Network devices on factory credentials with no entry on any asset inventory",
    prevent: "Put everything with a network connection on the inventory and on its own segment, whatever it was sold as — this is the objective's own point about IoT and it is consistently ignored",
    blame: "Cameras and sensors, which are not really computers"
  },
  {
    key: "nowipeonfail", part: "unlimited free guesses at the lock", objective: "2.8",
    hint: "Ten thousand combinations and nothing costs anything to try, so the length of the number is only half the sum. Ask what should happen after a run of wrong attempts, and what the device is currently doing about it.",
    check: "locktype", reading: "nowipeonfail",
    root: "The devices have a four-digit PIN and nothing happens after any number of wrong attempts — no delay, no lockout, no wipe. Ten thousand combinations, no cost per guess, on devices that regularly leave the building.",
    observable: "devices with a short PIN and no consequence at all for repeated failed attempts",
    symptoms: ["They've all got PINs", "People forget them constantly",
      "We didn't want them wiping by accident"],
    fixes: "Enable escalating delays and a wipe after a sensible number of attempts, and back the devices up so a wipe is recoverable. The fear behind the current setting is real — answer it with backups rather than by removing the limit.",
    wrongReflex: "a longer PIN",
    wrongWhy: "It multiplies the guesses required and the guesses are still free and unlimited. What makes a short PIN survivable is that each attempt costs something; length without a limit is arithmetic against a machine that does not get bored.",
    evidence: "No failed-attempt limit, delay or wipe configured, on devices that leave the premises daily",
    prevent: "Set the failed-attempt policy and the backup together — the reason nobody sets the limit is the fear of losing data, and a working backup removes it",
    blame: "PINs that are too short and need to be longer"
  },

  /* ---------------- 3.3 — when it has already gone wrong ------------- */
  {
    key: "sideloaded", part: "an application that did not come from the store", objective: "3.3",
    hint: "The app does exactly what it claimed, which is why nobody suspects it. Ask what did NOT happen to it before it ran \u2014 no store review, no signature check \u2014 and what had to be switched on to allow that.",
    check: "appsource", reading: "sideloaded",
    root: "The user needed an app the store did not have in their region, found an installation file on a forum, and turned on developer mode to install it. The app does what it claimed. It also does several other things, and nothing checked it before it ran.",
    observable: "an application installed from a file rather than a store, on a device with developer mode enabled",
    symptoms: ["It wasn't available here", "Someone on a forum had the file",
      "It does work, that's the thing"],
    fixes: "Remove it, turn developer mode off, and check what it was permitted to reach while it was there. Then find a supported way to do whatever the user needed, because the need was genuine and it will come back.",
    wrongReflex: "tell them not to install things",
    wrongWhy: "They had a real requirement and no supported way to meet it, and they solved it. Without an answer to the requirement, the instruction lasts until the next time they need to do their job.",
    evidence: "An application with no store origin, installed after developer mode was enabled",
    prevent: "Find out what people are sideloading and why, then provide it — every one of these is a requirement that had no supported answer",
    blame: "A user who installs things they should not"
  },
  {
    key: "rooted", part: "a device whose own protections have been removed", objective: "3.3",
    hint: "The reason was reasonable: removing manufacturer software nobody wants. Ask what else was removed along with it, specifically the thing that keeps one application from reading another's data, and what that means for the work profile.",
    check: "devmode", reading: "rooted",
    root: "The handset is rooted. The user did it to remove the manufacturer's pre-installed software, which is a real annoyance, and in doing so removed the separation that keeps one application from reading another's data — including the work profile.",
    observable: "a device failing the management system's integrity check, with the work profile on it",
    symptoms: ["It was full of rubbish apps I couldn't remove", "It's my phone",
      "It works better now"],
    fixes: "Take the work data off it — that is what a failed integrity check means — and offer a supported device. The user's complaint about pre-installed software is legitimate and is a procurement conversation, not a reason to keep the work profile there.",
    wrongReflex: "leave it, they know what they are doing",
    wrongWhy: "Their competence is not the issue. The guarantees the work profile depends on are gone, so the separation between the personal side and the company side is no longer being enforced by anything.",
    evidence: "A failed integrity attestation against a device carrying a work profile",
    prevent: "Enforce the integrity check as a condition of holding the work profile, so this is refused automatically rather than argued about individually",
    blame: "A phone whose owner has customised it a bit"
  },
  {
    key: "backgrounddata", part: "an application spending the allowance in the dark", objective: "3.3",
    hint: "The user has barely touched the phone and the allowance is gone, so it is not being used \u2014 it is being consumed. Ask which application, and whether the usage was in the foreground or while the phone sat on a bedside table.",
    check: "datause", reading: "backgrounddata",
    root: "The data allowance is gone by the middle of the month and the user swears they have barely used the phone. One application accounts for most of it, almost entirely in the background, on a device that spends the night on a bedside table.",
    observable: "an allowance exhausted mid-month by one application using data almost entirely in the background",
    symptoms: ["I've hardly used it", "It says I've used all my data",
      "It's mostly in my pocket"],
    fixes: "Identify the application, establish what it is sending and why, and remove it if there is no honest answer. Then check whether it is on anybody else's phone, because it usually arrived the same way on several.",
    wrongReflex: "increase the data allowance",
    wrongWhy: "It is the ticket that gets raised and it pays a monthly bill to keep the symptom quiet. Something is sending data from the phone while it sits on a bedside table, and that is the question.",
    evidence: "One application accounting for most of the allowance, with the great majority of it used in the background",
    prevent: "Alert on the data profile rather than only on the bill — a phone that transmits overnight looks nothing like a phone somebody is using",
    blame: "A data allowance that is simply too small"
  },
  {
    key: "adsandwarnings", part: "adverts and warnings that came with something", objective: "3.3",
    hint: "Nothing on this phone is scanning anything, so the warnings are not findings \u2014 they are content. Ask what arrived a fortnight ago and what permission it holds that lets it put a message in front of the user at all.",
    check: "browsermob", reading: "adsandwarnings",
    root: "The phone shows adverts on the home screen and warnings claiming it is infected, with a button to fix it. Nothing on the phone is scanning anything. It arrived with a free VPN application installed a fortnight ago, and it holds notification permission.",
    observable: "adverts and infection warnings appearing outside any browser, on a device with no security product installed",
    symptoms: ["It says I've got a virus", "It keeps popping up even when I'm not online",
      "I got a free VPN because of the café wi-fi"],
    fixes: "Remove the application and revoke the notification permission, and check what else it was allowed to reach. Then answer the real need — they installed a VPN because they were told to be careful on public wireless, which was good advice they had no supported way to follow.",
    wrongReflex: "install a security app to clean it up",
    wrongWhy: "It adds a second application with broad permissions to a phone whose problem is an application with broad permissions, and the app store's security category is full of things that are the same trade in a different jacket.",
    evidence: "Notification permission held by a recently installed free application, with the warnings appearing outside any browser",
    prevent: "Provide the VPN people are told they need, so the search for a free one never happens — this fault is a good instruction with no supported way to follow it",
    blame: "A virus that has got onto the phone"
  },
  {
    key: "leaking", part: "permissions an application has no use for", objective: "3.3",
    hint: "Ask what a torch needs in order to be a torch, and then read the list it was granted. Revoking permissions leaves the thing that asked for them, and it has already been uploading for months.",
    check: "perms", reading: "leaking",
    root: "A free torch application holds contacts, photographs, location and microphone. It was granted them at install because the prompts came one after another and saying yes was how you got to the light. It has been uploading the contact list ever since.",
    observable: "a trivial application holding every sensitive permission on the device, and using them",
    symptoms: ["It's just a torch", "It asked and I pressed yes",
      "Everyone's got one"],
    fixes: "Remove it, revoke the permissions, and warn the people in that contact list that their details are out. Then talk about the specific habit — the prompts arrive in a row and the way past them is yes.",
    wrongReflex: "revoke the permissions and keep the app",
    wrongWhy: "The application was written to collect this; the permissions are its purpose rather than a mistake in it. Removing them leaves a program on the phone whose entire reason for existing is to ask for them again.",
    evidence: "Contacts, photographs, location and microphone granted to an application whose function needs none of them",
    prevent: "Show people the permission list on the store page before they install rather than in a row of prompts afterwards — it is the same information at the only moment it can be acted on",
    blame: "A torch app that is harmless enough"
  },
  {
    key: "rogueprofile", part: "a profile routing everything somewhere else", objective: "3.3",
    hint: "Patchy internet, slowness, and certificate warnings on sites that are fine \u2014 those three together describe traffic going somewhere it should not. Ask what was installed alongside the free VPN, and what it does to every connection.",
    check: "profiles", reading: "rogueprofile",
    root: "The phone has patchy internet, is slow, and shows certificate warnings on sites that should be fine. A configuration profile installed with a free VPN is routing all of its traffic through somebody else's server and presenting its own certificates on the way.",
    observable: "limited connectivity and certificate warnings on a device whose traffic is being routed through an unknown third party",
    symptoms: ["Half the websites won't load", "It says the connection isn't private",
      "It's been like it since I got the VPN"],
    fixes: "Remove the profile and the application, and treat anything used on that phone since as exposed — accounts signed into, credentials typed. Then provide a real VPN if one is needed.",
    wrongReflex: "reset the network settings",
    wrongWhy: "It clears wireless and mobile settings and leaves the profile in place, because a configuration profile is not a network setting. The symptoms come back at the next connection and now nobody suspects the profile.",
    evidence: "A configuration profile installed alongside a free VPN, routing all traffic and presenting its own certificate authority",
    prevent: "Restrict who can install configuration profiles on managed devices, because a profile is the most powerful thing a user can be talked into adding to a phone",
    blame: "A mobile connection that has become unreliable"
  }
];

/* =====================================================================
   The device, and the readings
   ===================================================================== */
export function buildMobilesec(r, fault) {
  var m = {
    org: r.pick(["a community nursing team", "a surveying practice", "a small wholesaler",
      "a two-branch estate agent"]),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    handsets: r.int(6, 34),
    osVer: r.pick(["Android 11", "Android 12", "iOS 15"]),
    osYears: r.int(2, 4),
    pinLen: 4,
    attempts: r.int(140, 900),
    iot: r.int(4, 11),
    gbUsed: r.int(9, 40),
    gbAllow: 0,
    bgPct: r.int(88, 98),
    app: r.pick(["a free VPN", "a free torch", "a free file manager"]),
    days: r.int(9, 30),
    contacts: r.int(180, 900),
    photos: r.int(400, 4000),
    where: r.pick(["in a taxi", "on a train", "at a customer's site"])
  };
  m.gbAllow = m.gbUsed;
  return m;
}

export function output(G) {
  var m = G.mobilesec;
  var out = {
    notenrolled:
      "Management system — the lost handset\n" +
      "  Enrolled  . . . . . . : NO\n" +
      "  Ownership . . . . . . : personal, used for work\n" +
      "  Remote actions available : none\n" +
      "  What is on it . . . . : company mail, the shared drive app, cached documents",
    noagreement:
      "What was agreed, in writing\n" +
      "  Device  . . . . . . . : personally owned, enrolled\n" +
      "  Wipe available  . . . : full device only — no work profile configured\n" +
      "  Signed agreement  . . : none on file for this user\n" +
      "  Also on the device  . : the owner's family photographs",
    weaklock:
      "Screen lock — " + m.handsets + " handsets\n" +
      "  Lock type . . . . . . : swipe\n" +
      "  Biometrics  . . . . . : available, not enabled\n" +
      "  Reason recorded . . . : “cannot type a PIN wearing gloves”\n" +
      "  Data held . . . . . . : identifiable patient records",
    unsupported:
      "Operating system — the warehouse fleet\n" +
      "  Running . . . . . . . : " + m.osVer + "\n" +
      "  Vendor support ended  : about " + m.osYears + " years ago\n" +
      "  Update available  . . : none — the hardware cannot go further\n" +
      "  Network . . . . . . . : the main office network, unsegmented",
    iotdefault:
      "Devices on the network that are not phones or computers\n" +
      "  Cameras . . . . . . . : " + m.iot + ", factory credentials\n" +
      "  Thermostat  . . . . . : factory credentials\n" +
      "  Door controller . . . : factory credentials\n" +
      "  On the asset inventory : none of them",
    nowipeonfail:
      "Screen lock and failed attempts\n" +
      "  PIN length  . . . . . : " + m.pinLen + " digits\n" +
      "  Delay after failures  : none\n" +
      "  Lockout . . . . . . . : none\n" +
      "  Wipe after failures . : disabled, deliberately\n" +
      "  Failed attempts on one handset last month : " + m.attempts,
    sideloaded:
      "Where the applications came from\n" +
      "  Store . . . . . . . . : all but one\n" +
      "  That one  . . . . . . : an installation file from a forum\n" +
      "  Developer mode  . . . : enabled, to allow it\n" +
      "  Checked by anything before it ran : nothing",
    rooted:
      "Device integrity\n" +
      "  Root / jailbreak  . . : present\n" +
      "  Attestation . . . . . : FAILED\n" +
      "  Work profile  . . . . : still on the device\n" +
      "  Separation between personal and work apps : no longer enforced",
    backgrounddata:
      "Data used this month — " + m.who + "\n" +
      "  Allowance . . . . . . : " + m.gbAllow + " GB, exhausted on the 14th\n" +
      "  Top application . . . : " + m.app + ", " + m.gbUsed + " GB\n" +
      "  Of which background . : " + m.bgPct + "%\n" +
      "  Heaviest hours  . . . : 01:00 to 05:00",
    adsandwarnings:
      "The mobile browser, and what is permitted\n" +
      "  Adverts on the home screen : yes — outside any browser\n" +
      "  “Infection” warnings  . . . : yes, with a Fix Now button\n" +
      "  Security product installed  : none\n" +
      "  Notification permission held by : " + m.app + ", installed " + m.days + " days ago",
    leaking:
      "Application permissions\n" +
      "  Application . . . . . : " + m.app + "\n" +
      "  Contacts  . . . . . . : granted — " + m.contacts + " entries read\n" +
      "  Photographs . . . . . : granted — " + m.photos + " items\n" +
      "  Location, microphone  : granted\n" +
      "  Function requiring any of it : none",
    rogueprofile:
      "Configuration profiles\n" +
      "  Installed . . . . . . : one, alongside " + m.app + ", " + m.days + " days ago\n" +
      "  Does  . . . . . . . . : routes all traffic through a third-party server\n" +
      "  Also installs . . . . : its own certificate authority\n" +
      "  Symptoms since  . . . : slow, patchy connectivity, certificate warnings"
  }[G.fault.key];
  return out || "";
}

export function mobilesecTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('mobilesec: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var m = G.mobilesec;
  var securing = String(G.fault.objective) === "2.8";
  return securing
    ? [
      { k: "Customer", v: m.org, bad: false },
      { k: "Devices", v: m.handsets + " handsets, mixed ownership", bad: false },
      { k: "Whose phone is it", v: "often the user's, which changes what you may do to it", bad: true },
      { k: "Agreed in writing", v: "the question this objective actually turns on", bad: true },
      { k: "The technical part", v: "the easy half, and the half everybody starts with", bad: false }
    ]
    : [
      { k: "Device", v: "one handset, belonging to " + m.who, bad: false },
      { k: "Symptoms", v: "ordinary ones — slow, hot, adverts, data gone", bad: false },
      { k: "Boring explanation", v: "exists for every symptom here, and is usually right", bad: false },
      { k: "On this ticket", v: "it is not the boring one", bad: true },
      { k: "The discipline", v: "asking which, rather than assuming either", bad: false }
    ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "There is an ordinary explanation for these symptoms and on this ticket it is not the " +
      "right one. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Look again — on a phone, what is using the device while nobody is holding it is usually the tell.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const MOBILESEC_FACTS = [
  ["The device is usually not yours",
    "It goes home, it has somebody's children on it, and the person holding it has rights about what you may do " +
      "to it. That is what makes 2.8 different from every other hardening objective."],
  ["“We can wipe it” is only true if somebody agreed to it",
    "A full wipe of a personal handset without a signed agreement solves your problem by destroying somebody's " +
      "property. Configure work-profile separation so the only wipe available is the selective one."],
  ["A remote wipe is a property of enrolment",
    "A device that was never enrolled cannot be wiped, located or locked, whatever anybody assumes. What can still " +
      "be done is on the service side: revoke the sessions and the access."],
  ["A limit is what makes a short PIN survivable",
    "Ten thousand combinations is nothing to a machine that never gets bored. Length without a failed-attempt " +
      "policy is arithmetic; the delay and the wipe are the control."],
  ["Everything with a network connection is a computer",
    "Cameras, thermostats, door controllers and printers all run an operating system and hold credentials. Being " +
      "sold as a camera is a description of the enclosure."],
  ["On a phone, the boring explanation is usually right",
    "Slow, hot, battery gone, too much data — all of these have an ordinary cause most of the time. The objective " +
      "is the discipline of asking which, and the tell is nearly always what the device does while nobody is " +
      "holding it."],
  ["A configuration profile is the most powerful thing a user can be talked into installing",
    "It can route every connection the device makes and install its own certificate authority. Resetting the " +
      "network settings does not remove one, which is why the symptoms come back and nobody suspects it twice."]
];
