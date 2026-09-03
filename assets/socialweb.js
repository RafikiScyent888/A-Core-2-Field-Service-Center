/* =====================================================================
   Field Service Center — Core 2: social engineering, and the browser

   Objectives 2.5, "compare and contrast common social engineering attacks,
   threats, and vulnerabilities", and 2.11, "configure relevant security
   settings in a browser".

   THEY ARE THE SAME TICKET FROM TWO ENDS. Social engineering is how somebody
   gets a person to do the thing; the browser is where most of the doing
   happens. A student who can define phishing and cannot say what to change
   in a browser afterwards has half an objective.

   THE RULE THIS TRACK ENFORCES, ON EVERY ONE OF THESE TWELVE: THE PERSON IS
   NOT THE FAULT. Every one of these users did something ordinary — answered
   a phone, held a door, clicked a link from a search, installed something
   their colleague recommended. Blaming them is the reflex, it is emotionally
   satisfying at the end of a bad morning, and it produces nothing except a
   user who does not report the next one. Every wrong remedy offered here is
   a version of that reflex, and every correct one is a change to a system.

   TWO DISTINCTIONS THE EXAM ACTUALLY TESTS.

     WHICH ATTACK THIS IS. Phishing, vishing, smishing and whaling are not
     interchangeable words for "a scam" — they differ by channel and by
     target, and the difference decides the remedy. Whaling targets the
     person who can authorise the payment, which is why the control is a
     verification procedure rather than an email filter.

     AND WHAT A BROWSER SETTING ACTUALLY BUYS. A pop-up blocker does not
     make a fraudulent page safe; it stops one delivery mechanism. Saved
     passwords are fine and syncing them to a personal account is not. A
     certificate warning is the one moment the browser has something real to
     say, and it is the one users have been trained to click through.
   ===================================================================== */

/* =====================================================================
   What you can look at
   ===================================================================== */
export const CHECKS = [
  { key: "headers", where: "The message itself, with its headers and its reply-to",
    sees: "Where it actually came from, what it was displaying instead, and where a reply would go.",
    blind: "Whether anybody acted on it. That has to be asked, and asked in a way people answer honestly." },
  { key: "callrecord", where: "What the caller asked for, and how they created the urgency",
    sees: "The shape of the approach — who they claimed to be, what they wanted, and what the hurry was.",
    blind: "Who they were. The number will not survive contact, and chasing it is the wrong afternoon." },
  { key: "apscan", where: "The wireless around the user, and which access point they were actually on",
    sees: "Every network advertising itself nearby, including two with the same name and different hardware.",
    blind: "What was captured. It says which one they joined, not what happened after." },
  { key: "visitorlog", where: "Who signed in, who escorted them, and where they went",
    sees: "The record of the visit, if there was one, against the areas that were reached.",
    blind: "Anybody who did not sign in, which on this objective is the entire point." },
  { key: "filecopy", where: "What was copied, when, and to where",
    sees: "Bulk access and export by one account, with timestamps, which is a very distinctive shape.",
    blind: "Intent. The same pattern is a leaver taking the client list and a diligent employee doing a handover." },
  { key: "confwaste", where: "What is in the waste, and where the waste is kept",
    sees: "What has been thrown away unshredded, and whether anybody outside can reach it.",
    blind: "What has already gone. The bin is emptied weekly and the ticket is usually older." },
  { key: "download", where: "Where the installer came from, and whether its hash matches the vendor's",
    sees: "The actual source of the file against the vendor's published one, and whether they are the same file.",
    blind: "What it does. A hash tells you whether it is the file the vendor published, not whether that file is good." },
  { key: "extensions", where: "What is installed in the browser, and what each one is permitted to do",
    sees: "Every extension with its permissions, including the one allowed to read and change everything.",
    blind: "Whether it is being used for that. Permission is capability, and this page reports capability." },
  { key: "certchain", where: "The certificate the browser was offered, and who signed it",
    sees: "Whether the certificate is valid, current and issued by an authority the machine should trust.",
    blind: "Whether the user looked. That is the actual question on this objective." },
  { key: "browsersync", where: "Which account the browser is signed into, and what it is synchronising",
    sees: "Whether work data — passwords, history, bookmarks — is being copied to an account the organisation does not control.",
    blind: "Where it goes after that, which is somebody else's system entirely." },
  { key: "popup", where: "The pop-up itself, and what it actually asked the user to do",
    sees: "Whether it was a page or a program, what it claimed, and whether it asked for a phone call.",
    blind: "Whether the user rang the number, which they will only say if you have made it safe to say." },
  { key: "sitecontent", where: "What the page is loading, and from whom",
    sees: "Third-party content on an otherwise legitimate site, including advertising served from elsewhere.",
    blind: "What the site's owner intended. They are usually a victim of this rather than a party to it." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "whaling", label: "It targeted the one person who can authorise the payment, and it used their manager's name" },
  { key: "vishing", label: "It was a phone call, and what it wanted was the code the user was about to receive" },
  { key: "eviltwin", label: "There were two networks with that name, and the user joined the wrong one" },
  { key: "impersonation", label: "Somebody walked in as a role rather than as a person, and nobody asked" },
  { key: "insider", label: "The access was legitimate and the volume was not — this is somebody on their way out" },
  { key: "dumpster", label: "It was thrown away readable, in a place people outside the building can reach" },
  { key: "untrusted", label: "The installer did not come from the vendor, and its hash does not match theirs" },
  { key: "overpermitted", label: "An extension is permitted to read and change everything on every site" },
  { key: "realwarning", label: "The certificate warning was genuine, and it has been dismissed so often nobody reads them" },
  { key: "syncedout", label: "Work passwords are being synchronised to a personal account nobody here controls" },
  { key: "scarepopup", label: "It was a web page pretending to be the machine, and it wanted a phone call" },
  { key: "malvert", label: "The site is legitimate and the advert on it is not" },
  { key: "nothingwrong", label: "Nothing improper happened here" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const SOCIALWEB_FAULTS = [
  /* ---------------- 2.5 — social engineering ---------------- */
  {
    key: "whaling", part: "an approach aimed at the person who can pay", objective: "2.5",
    hint: "Look at three things about this message and not one: the name shown, the address underneath, and where a reply would actually go. Then ask WHO it targeted and why they were chosen \u2014 that choice is what separates this from ordinary bulk fraud.",
    check: "headers", reading: "whaling",
    root: "A message reached the finance clerk appearing to come from the managing director, asking for an urgent transfer to a new supplier and asking them to keep it quiet until the deal is announced. The display name is right, the address underneath is not, and the reply-to is somewhere else again.",
    observable: "a payment request that arrived by email, invoked seniority, and asked for confidentiality and speed together",
    symptoms: ["It's from the MD", "He says it's urgent and confidential",
      "He's never asked like this before"],
    fixes: "Stop the payment and verify out of band — ring the director on the number you already had, not one from the message. Then put a verification step into the payment process for anything new or urgent, so it does not depend on one clerk being suspicious.",
    wrongReflex: "check the sender's name",
    wrongWhy: "The display name is the part the attacker controls completely and the part everybody reads. It is right because they made it right, and confirming it feels like verification.",
    evidence: "A display name matching the director against a sending domain that does not, and a reply-to that matches neither",
    prevent: "Build the verification into the payment process — a second person, on a known number, for anything new or urgent — so refusing does not require the clerk to personally doubt the managing director",
    blame: "A finance clerk who nearly fell for an obvious scam"
  },
  {
    key: "vishing", part: "a phone call after the code", objective: "2.5",
    hint: "The code arrived because somebody was signing in at that moment with a password they already had. Ask which CHANNEL this came down and what the caller was really collecting \u2014 and note that phishing training about email does not cover a telephone.",
    check: "callrecord", reading: "vishing",
    root: "Somebody rang claiming to be from IT, said they were fixing an account problem, and asked the user to read out the code that was about to arrive on their phone. The code arrived because the caller was signing in at that moment with a password they already had.",
    observable: "a phone call asking a user to read back a verification code, timed to a sign-in attempt on their account",
    symptoms: ["He said he was from IT", "He knew my name and my extension",
      "He said the code was to verify me"],
    fixes: "Secure the account, and then tell the whole floor the specific sentence: nobody from IT will ever ask for that code. Make it a rule with a name, because a rule about codes is far easier to hold onto than a general warning about being careful.",
    wrongReflex: "retrain the user on phishing",
    wrongWhy: "This was not email and general awareness training does not cover it. What is needed is one concrete rule about one specific request, which is a different and much more effective thing.",
    evidence: "A sign-in attempt on the account timed to the minute of the call, with the second factor satisfied by a code the user read out",
    prevent: "Adopt a number-matching or push-approval factor rather than a code that can be read aloud — the attack works because the factor is something a person can be talked into handing over",
    blame: "A user who gave their credentials away over the phone"
  },
  {
    key: "eviltwin", part: "two networks with the same name", objective: "2.5",
    hint: "Look again at the wireless around the user rather than at the user. Something was offering the caf\u00e9's name from a table in the room, and telling people to avoid public wireless is advice they will ignore by Thursday \u2014 ask what would have protected the traffic even on somebody else's equipment.",
    check: "apscan", reading: "eviltwin",
    root: "The user worked from a coffee shop and joined the network with the café's name. There were two of them. The one they joined was a device on somebody's table, passing traffic through and reading what was not encrypted.",
    observable: "a user's session compromised while working from a public place, with two access points advertising the same name",
    symptoms: ["I used the café's wi-fi like always", "It connected automatically",
      "It's the same name I always use"],
    fixes: "Give people who work away from the office a VPN that comes up automatically on untrusted networks, so the question of which network they joined stops mattering. Then deal with the account.",
    wrongReflex: "tell people not to use public wireless",
    wrongWhy: "They will use it anyway, because the work has to happen and the café is where they are. A rule that will be broken every week is not a control, and it removes the reporting when it goes wrong.",
    evidence: "Two access points advertising the same network name from different hardware, with the user's device associated to the one that is not the café's",
    prevent: "Deploy an always-on VPN for anybody who works away from the office, so an untrusted network is an inconvenience rather than an exposure",
    blame: "A user who should not have been using public wireless"
  },
  {
    key: "impersonation", part: "somebody who arrived as a role", objective: "2.5",
    hint: "Nobody stopped him because everybody assumed somebody else had. Ask what should have existed at the door and in the comms room, as a PROCESS, rather than what individual staff should have felt brave enough to do.",
    check: "visitorlog", reading: "impersonation",
    root: "A man in a high-visibility jacket with a clipboard said he was there to check the air conditioning, was shown to the comms room, and was left alone in it for twenty minutes. He signed nothing, nobody rang the facilities company, and everybody who saw him assumed somebody else had checked.",
    observable: "a visitor who reached a restricted room with no record of arrival and nobody able to say who authorised it",
    symptoms: ["He had a hi-vis and a clipboard", "I assumed reception had signed him in",
      "He knew where he was going"],
    fixes: "Establish what he could have reached and act on that. Then fix the process: contractors are expected, verified against the company that sent them, signed in and escorted — and staff need to know that asking is expected rather than rude.",
    wrongReflex: "tell staff to challenge strangers",
    wrongWhy: "It puts the burden on individuals to be socially awkward with somebody who looks official, which is exactly the instinct the attack is built on. It has to be somebody's job rather than everybody's courage.",
    evidence: "Access to a restricted room with no visitor record and no authorising contact at the company he claimed to be from",
    prevent: "Verify expected contractors against the company that sent them before they arrive, and make escorting a named person's job — a challenge that depends on somebody being brave is a control that works on confident days only",
    blame: "Staff who let a stranger walk in"
  },
  {
    key: "insider", part: "legitimate access at an illegitimate volume", objective: "2.5",
    hint: "Every single action was permitted, so no rule was broken and no control failed. Ask what the pattern is \u2014 the volume, the hours, the destination and the week \u2014 and what you should do before anybody speaks to her.",
    check: "filecopy", reading: "insider",
    root: "An account with entirely proper access to the client folder read and copied all of it to removable media over two evenings, in the week its owner resigned. Every individual action was permitted. The pattern is the finding.",
    observable: "one account copying an entire client folder over two evenings, in a week that also contained a resignation",
    symptoms: ["She's allowed to open those", "Nothing's been deleted",
      "She leaves on Friday"],
    fixes: "Preserve the evidence, take it to HR and the business rather than acting alone, and follow whatever the organisation's process is. Technically: leaver access needs to narrow at notice rather than on the last afternoon.",
    wrongReflex: "confront her about it",
    wrongWhy: "It is somebody else's conversation and having it yourself destroys the process. It also risks being wrong: the same pattern is produced by somebody diligently preparing a handover.",
    evidence: "Bulk read and export by one account over two evenings, against a resignation the same week",
    prevent: "Narrow access at notice rather than on the last day, and alert on bulk export by any single account — this pattern is visible and almost nobody watches for it",
    blame: "An employee who has stolen the client list"
  },
  {
    key: "dumpster", part: "confidential paper anybody can reach", objective: "2.5",
    hint: "The shredder jammed months ago and nobody replaced it, so the behaviour follows the equipment. Ask what has to be TRUE about disposal for careful people to stay careful, and what the yard gate has to do with it.",
    check: "confwaste", reading: "dumpster",
    root: "Printed patient lists, with names and addresses, are going into ordinary recycling in a bin in the yard behind the building. The gate is open during the day. The shredder in the office jammed months ago and nobody replaced it.",
    observable: "identifiable records in ordinary recycling, in a bin reachable from outside the premises",
    symptoms: ["It all goes for recycling", "The shredder broke ages ago",
      "It's out the back, nobody goes there"],
    fixes: "Get a working shredder or a confidential waste contract, put the bin somewhere the public cannot reach, and deal with what has already gone. Then ask why those lists are printed at all, because the cheapest fix is usually upstream.",
    wrongReflex: "tell people to be careful what they throw away",
    wrongWhy: "The shredder has been broken for months, so being careful means carrying paper around with nowhere to put it. People will do the available thing, and right now the available thing is the bin.",
    evidence: "Identifiable records in general recycling with no working shredder on the premises and the yard accessible",
    prevent: "Make the correct route the easy route — a working shredder or lockable confidential waste bins, inside — because every instruction to be careful competes with whatever bin is nearest",
    blame: "Staff who are throwing confidential paper away carelessly"
  },

  /* ---------------- 2.11 — the browser ---------------- */
  {
    key: "untrusted", part: "an installer that is not the vendor's", objective: "2.11",
    hint: "The utility does install and does work, which is what makes this convincing. Ask where the installer came from, and what you can compare against what the vendor publishes to settle it without guessing.",
    check: "download", reading: "untrusted",
    root: "The user needed a common free utility, searched for it, and clicked the first result — a paid advertisement pointing at a lookalike site. The installer works and installs the utility, plus other things, and its hash does not match the one the vendor publishes.",
    observable: "software that works correctly, installed alongside things nobody asked for, from a site that is not the vendor's",
    symptoms: ["It was the first result", "It looks exactly like their website",
      "The program works fine"],
    fixes: "Remove all of it and reinstall from the vendor, checking the published hash. Then make the two or three utilities people keep going looking for available internally, because that search is going to keep happening.",
    wrongReflex: "tell them to be more careful searching",
    wrongWhy: "The advertisement was above the real result and the page was a copy of the vendor's. Being careful is not a reliable defence against a convincing copy in the position everybody clicks.",
    evidence: "A download source that is not the vendor's domain, with a file hash that does not match the vendor's published value",
    prevent: "Publish the handful of utilities people actually need somewhere internal, so the search that leads to a lookalike never has to happen",
    blame: "A user who downloaded software from the wrong place"
  },
  {
    key: "overpermitted", part: "an extension allowed to read everything", objective: "2.11",
    hint: "It may well be doing nothing today. Ask what it is in a POSITION to do \u2014 read the permission it holds literally \u2014 and what happens the day a popular extension changes hands.",
    check: "extensions", reading: "overpermitted",
    root: "A colour-picker extension a colleague recommended is installed, and it holds permission to read and change all data on all websites. It may be doing nothing; it is in a position to read every page anybody in the department opens, including the banking one.",
    observable: "an extension with unrestricted permissions across every site, installed on the recommendation of a colleague",
    symptoms: ["Everyone in the team uses it", "It's just for picking colours",
      "It's got good reviews"],
    fixes: "Remove it, and manage extensions by policy — an allow-list of what may be installed. Then explain what the permission actually means, because nobody who installed it read it as “this can read your banking page”.",
    wrongReflex: "leave it, it is a popular extension",
    wrongWhy: "Popularity is exactly what makes an extension worth buying and repurposing, which happens regularly. The risk is what it is permitted to do, and that does not change with the number of installs.",
    evidence: "An extension holding read-and-change permission on all sites, with a stated function that needs nothing of the kind",
    prevent: "Manage extensions by policy with an allow-list, because the permission model is invisible to the person clicking Add and always will be",
    blame: "Nothing — it is a popular extension everybody uses"
  },
  {
    key: "realwarning", part: "a warning everybody has learned to dismiss", objective: "2.11",
    hint: "The habit was built by a real internal system that has produced a false warning every day for years. Ask what created the habit before you ask about the click, because telling people to read warnings will not survive the next daily one.",
    check: "certchain", reading: "realwarning",
    root: "The internal application has used a self-signed certificate for years, so everybody clicks through its warning daily. This week the warning appeared on a different site, and it was real, and it was clicked through in the same second by pure habit.",
    observable: "a genuine certificate warning dismissed instantly, on an estate where a warning appears every day on an internal system",
    symptoms: ["It always does that", "You just click through it",
      "It's been like that for years"],
    fixes: "Fix the internal certificate first — that is what taught everybody to ignore warnings — and then the warning means something again. A control users see and dismiss daily is training in dismissal.",
    wrongReflex: "tell users to read the warnings",
    wrongWhy: "They see one every day that they must dismiss to do their job. You are asking them to distinguish, in a fraction of a second, between the one they are required to ignore and the one that matters.",
    evidence: "A daily certificate warning on an internal system, against a genuine warning dismissed in under a second",
    prevent: "Never leave a warning in a daily workflow. Every one that has to be clicked through to get work done is training, and it is training against you",
    blame: "A user who ignored a security warning"
  },
  {
    key: "syncedout", part: "work passwords syncing to a personal account", objective: "2.11",
    hint: "Nothing has been stolen and nothing has been breached. Ask which ACCOUNT the browser is signed into, and where everything it saves therefore ends up \u2014 the home machine and the phone are part of the answer.",
    check: "browsersync", reading: "syncedout",
    root: "The browser on the work machine is signed into the user's personal account and synchronising everything — saved passwords, history, bookmarks. Every work credential saved in it is now on a personal account and on the user's home machine and phone, outside anything the organisation controls.",
    observable: "a work browser signed into a personal account with password synchronisation on",
    symptoms: ["It just asked if I wanted to sign in", "It's handy having my bookmarks",
      "I've always used my own account"],
    fixes: "Sign it out, clear the synchronised data from the work machine, and rotate anything that was saved. Then set browser sign-in by policy to the work account only. Saved passwords are fine; the destination is the fault.",
    wrongReflex: "ban saved passwords",
    wrongWhy: "It sends people back to reusing one password everywhere or writing them down, which is worse. Saved passwords in a managed browser are a good control; the problem is that these are being copied out to an account nobody here administers.",
    evidence: "The browser signed into a personal account with password synchronisation enabled, on a managed work machine",
    prevent: "Restrict browser sign-in to the organisation's own accounts by policy, so the useful behaviour stays and the destination is one the organisation controls",
    blame: "Saved passwords in the browser, which should never be used"
  },
  {
    key: "scarepopup", part: "a web page pretending to be the machine", objective: "2.11",
    hint: "No scan happened and nothing was infected: it was a web page. The scan you are about to run is answering the page's claim rather than what actually occurred \u2014 ask what the user did next, and what that means about the machine now.",
    check: "popup", reading: "scarepopup",
    root: "A full-screen page appeared claiming the machine was infected and giving a number to call. It was a web page — no scan happened and nothing was infected — and it was convincing enough that the user rang the number and was talked into granting remote access.",
    observable: "a full-screen infection warning that turned out to be a web page, and a remote access session the user granted afterwards",
    symptoms: ["It said it had found viruses", "It wouldn't let me close it",
      "The man on the phone was very helpful"],
    fixes: "Treat the machine as compromised — somebody had a remote session on it — and work the removal procedure. Then teach the specific tell: a real warning never gives you a phone number.",
    wrongReflex: "run a virus scan and call it done",
    wrongWhy: "The pop-up was never the infection. Somebody had hands on that machine for twenty minutes, and a scan does not cover what a person with remote access chose to leave behind.",
    evidence: "A browser page rather than a program raising the warning, and a remote support session established afterwards",
    prevent: "Teach the one reliable tell — a genuine warning from your own machine never gives you a phone number — and turn on the browser's own pop-up blocking so fewer arrive",
    blame: "A virus that the antivirus should have found"
  },
  {
    key: "malvert", part: "a legitimate site serving somebody else's advert", objective: "2.11",
    hint: "The site is legitimate and has not been compromised, so blocking it punishes the department for somebody else's advertising. Ask who serves the adverts and where the delivery therefore has to be stopped.",
    check: "sitecontent", reading: "malvert",
    root: "The trade news site everybody in the department reads is legitimate and is not compromised. The advertising on it is served by a third party, and one of those adverts is delivering a malicious download to whoever clicks it.",
    observable: "several machines affected from an ordinary industry website that is itself entirely legitimate",
    symptoms: ["We all read that site", "It's a proper trade publication",
      "We've read it for years"],
    fixes: "Tell the site — they are a victim here and will want to know — and in the meantime deploy content blocking and keep the browser and its plug-ins current. The blocking is a security control on this objective, not a preference about advertising.",
    wrongReflex: "block the website",
    wrongWhy: "The site is fine, the department needs it, and blocking it will be reversed within a fortnight by somebody who needs to read it. The malicious content is coming from an advertising network the site does not control either.",
    evidence: "Malicious content served from a third-party advertising domain on a site whose own content is clean",
    prevent: "Deploy content and script blocking as a managed browser setting — on this objective it is a security control, and it is the one that covers sites you have no reason to distrust",
    blame: "A trade website that has been hacked"
  }
];

/* =====================================================================
   The site, and the readings
   ===================================================================== */
export function buildSocialweb(r, fault) {
  var w = {
    org: r.pick(["a surveyors' practice", "a GP surgery", "a small manufacturer", "an estate agent"]),
    md: r.pick(["A. Whitfield", "M. Cranmer", "D. Ashworth"]),
    clerk: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"]),
    amount: r.int(4, 38) * 1000,
    domain: r.pick(["whitfield-associates", "cranmer-ltd", "ashworth-group"]),
    lookalike: r.pick(["whitfeild-associates", "cranmer-Itd", "ashworth-groups"]),
    minutes: r.int(1, 4),
    cafe: r.pick(["The Bean Counter", "Riverside Coffee", "Station Espresso"]),
    aps: 2,
    room: r.pick(["the comms room", "the server cupboard", "the patch room"]),
    alone: r.int(15, 35),
    files: r.int(900, 4200),
    evenings: 2,
    util: r.pick(["a PDF converter", "a zip tool", "a video player"]),
    vendor: r.pick(["the vendor's own site", "the project's own site"]),
    ext: r.pick(["ColourPicker Pro", "TabTidy", "QuickNotes"]),
    years: r.int(3, 7),
    site: r.pick(["the trade news site", "the industry weekly", "the sector bulletin"]),
    machines: r.int(3, 9),
    who: r.pick(["J. Okafor", "S. Beaumont", "R. Iqbal", "T. Nowak"])
  };
  return w;
}

export function output(G) {
  var w = G.socialweb;
  var out = {
    whaling:
      "The message, with its headers\n" +
      "  Display name  . . . . : " + w.md + " (Managing Director)\n" +
      "  Actually from . . . . : " + w.md.toLowerCase().replace(/[^a-z]/g, "") + "@" + w.lookalike + ".com\n" +
      "  Reply-to  . . . . . . : a free webmail address, different again\n" +
      "  Asks for  . . . . . . : £" + w.amount.toLocaleString() + " to a new supplier, today, and confidentiality\n" +
      "  Sent to . . . . . . . : " + w.clerk + " only — the one person who can authorise it",
    vishing:
      "What the caller asked for\n" +
      "  Claimed to be . . . . : IT, fixing a problem with the account\n" +
      "  Knew  . . . . . . . . : the user's name, extension and manager\n" +
      "  Asked for . . . . . . : the verification code arriving on the user's phone\n" +
      "  Sign-in attempt on that account : the same minute, from elsewhere",
    eviltwin:
      "Wireless around the user at the time\n" +
      "  “" + w.cafe + "” . . : two access points, same name\n" +
      "  One  . . . . . . . . . : the café's own hardware\n" +
      "  The other  . . . . . . : a portable device, stronger signal at that table\n" +
      "  The user's laptop joined : the second one",
    impersonation:
      "Visitor record — the day in question\n" +
      "  Signed in . . . . . . : nobody matching the description\n" +
      "  Escorted by . . . . . : nobody\n" +
      "  Reached . . . . . . . : " + w.room + ", alone, about " + w.alone + " minutes\n" +
      "  Facilities company  . : had nobody scheduled and sent nobody",
    insider:
      "Access and export — one account\n" +
      "  Files read  . . . . . : " + w.files + ", the whole client folder\n" +
      "  Copied to . . . . . . : removable media\n" +
      "  When  . . . . . . . . : across " + w.evenings + " evenings, after 18:30\n" +
      "  Permitted . . . . . . : yes — every single action was within the account's rights\n" +
      "  Resignation received  : the same week",
    dumpster:
      "Confidential waste\n" +
      "  Shredder  . . . . . . : jammed, out of use for months\n" +
      "  Printed patient lists : in the general recycling\n" +
      "  Bin location  . . . . : the yard behind the building\n" +
      "  Gate  . . . . . . . . : open during the day",
    untrusted:
      "Where the installer came from\n" +
      "  Downloaded from . . . : a paid advertisement above the real search result\n" +
      "  Site  . . . . . . . . : a visual copy of " + w.vendor + "\n" +
      "  Vendor's published hash : does not match this file\n" +
      "  Installed . . . . . . : " + w.util + ", and three other things",
    overpermitted:
      "Browser extensions\n" +
      "  " + w.ext + "  . . . : installed on " + w.machines + " machines in the department\n" +
      "  Permissions . . . . . : read and change all your data on all websites\n" +
      "  Stated function . . . : picking colours from a page\n" +
      "  Installed because . . : a colleague recommended it",
    realwarning:
      "The certificate the browser was offered\n" +
      "  Internal application  : self-signed, expired, warned on daily for " + w.years + " years\n" +
      "  This week's warning . : a different site, certificate issued by nobody trusted\n" +
      "  Dismissed in  . . . . : under a second\n" +
      "  (staff here see a warning they must dismiss every working day)",
    syncedout:
      "Browser sign-in and synchronisation\n" +
      "  Signed in as  . . . . : a personal account\n" +
      "  Synchronising . . . . : passwords, history, bookmarks, open tabs\n" +
      "  Devices receiving it  : a home machine and a personal phone\n" +
      "  Work credentials saved in it : " + w.machines * 4,
    scarepopup:
      "The pop-up\n" +
      "  What it was . . . . . : a full-screen web page, not a program\n" +
      "  Claimed . . . . . . . : the machine is infected, " + w.files + " threats found\n" +
      "  Asked for . . . . . . : a telephone call to a support number\n" +
      "  What followed . . . . : a remote access session, granted by the user, " + w.alone + " minutes",
    malvert:
      "What the page loads, and from whom\n" +
      "  " + w.site + " . . : its own content, clean\n" +
      "  Advertising  . . . . . : served by a third-party network\n" +
      "  One advert . . . . . . : delivering a download to anyone who clicks it\n" +
      "  Machines affected  . . : " + w.machines + ", all readers of the same site"
  }[G.fault.key];
  return out || "";
}

export function socialwebTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('socialweb: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var w = G.socialweb;
  return [
    { k: "Customer", v: w.org, bad: false },
    { k: "The person involved", v: "did something entirely ordinary", bad: false },
    { k: "Training", v: "the annual module, completed, months ago", bad: false },
    { k: "What made it work", v: "a system that allowed it, not a person who failed", bad: true },
    { k: "The reflex to resist", v: "blaming whoever answered the phone or held the door", bad: true }
  ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "Something did, and it is the ticket. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Look again at the channel and the target — those are what separate these from each other.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const SOCIALWEB_FACTS = [
  ["The person is not the fault",
    "Every user on this track did something ordinary: answered a phone, held a door, clicked the first search " +
      "result. Blaming them is satisfying, changes nothing, and buys you a user who does not report the next one."],
  ["Channel and target are what separate these attacks",
    "Phishing is email, vishing is voice, smishing is text, and whaling is aimed at somebody senior enough to " +
      "authorise the thing. The remedy follows the difference: whaling is answered by a verification procedure in " +
      "the payment process, not by an email filter."],
  ["A display name is the part the attacker controls",
    "It is right because they made it right, and it is the part everybody reads. The address underneath and the " +
      "reply-to are where the answer is."],
  ["A daily warning is training in dismissal",
    "Staff who must click through a certificate warning every morning to do their job cannot be asked to spot the " +
      "one that matters. Fix the internal certificate first; the warning starts meaning something again."],
  ["Saved passwords are fine — the destination is the fault",
    "A managed browser saving credentials is a good control. The same browser signed into a personal account is " +
      "copying every work credential onto somebody's home machine and phone."],
  ["A genuine warning never gives you a phone number",
    "It is the one reliable tell, it takes ten seconds to teach, and it is worth more than an hour of general " +
      "awareness training."],
  ["A legitimate site can serve a malicious advert",
    "The site is usually a victim too, and blocking it will be reversed within a fortnight by somebody who needs " +
      "to read it. Content and script blocking is a security control on this objective, not a preference."]
];
