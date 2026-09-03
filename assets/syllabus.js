/* =====================================================================
   Field Service Center — Core 2: the syllabus, and what is built against it

   One place that knows the shape of CompTIA A+ Core 2 (220-1202) and which
   exercise in this build teaches which part of it. Every page reads it, so
   the navigation cannot drift away from the content, and neither can this
   file's own account of what is finished.

   THE HONEST BIT. Every one of the book's thirty-six sub-objectives is
   listed here whether or not anything has been built for it, and the ones
   with nothing behind them say so in the picker rather than quietly not
   appearing. A student is entitled to see the whole map, including the
   parts of it that are still empty.

   ---------------------------------------------------------------------
   WHERE THESE NUMBERS COME FROM

   The objectives document, supplied by the owner. They are quoted, not
   inferred.

   This file's first version was WRONG and the mistake is worth recording,
   because it is the kind that would have poisoned everything downstream.
   The numbering was read off the owner's own Core 2 question bank, which
   tags every question with a `sub` — and that bank runs only to 1.6, 2.8,
   3.4 and 4.8. Twenty-six slots for thirty-six objectives. Reading a
   condensed internal tagging as though it were the exam's own map produced
   a syllabus that was missing ten objectives outright, including all of
   macOS, Linux, cloud productivity tools, browser security and AI.

   A CONSEQUENCE WORTH ACTING ON ELSEWHERE: because that bank squeezes
   thirty-six objectives into twenty-six tags, its per-objective attribution
   is misaligned. That is a `core-2-quizzes` problem rather than this
   build's, and it is written down here so it does not get lost.

   NOT RECORDED: the per-domain exam weightings. The previous exam's are
   known and this one's are not, and a weighting invented from the last
   version is exactly the kind of confident-sounding wrong number this file
   has already been caught carrying once.
   ===================================================================== */

/* The book's four domains. */
export const DOMAINS = [
  { key: "1", label: "1.0  Operating Systems" },
  { key: "2", label: "2.0  Security" },
  { key: "3", label: "3.0  Software Troubleshooting" },
  { key: "4", label: "4.0  Operational Procedures" }
];

/* The book's thirty-six sub-objectives, in its own numbering and order. */
export const OBJECTIVES = {
  "1.1":  "Explain common operating system (OS) types and their purpose",
  "1.2":  "Given a scenario, perform OS installations and upgrades in a diverse environment",
  "1.3":  "Compare and contrast basic features of Microsoft Windows editions",
  "1.4":  "Given a scenario, use Microsoft Windows operating system features and tools",
  "1.5":  "Given a scenario, use the appropriate Microsoft command-line tools",
  "1.6":  "Given a scenario, configure Microsoft Windows settings",
  "1.7":  "Given a scenario, configure Microsoft Windows networking features on a client/desktop",
  "1.8":  "Explain common features and tools of the macOS/desktop operating system",
  "1.9":  "Identify common features and tools of the Linux client/desktop operating system",
  "1.10": "Given a scenario, install applications according to requirements",
  "1.11": "Given a scenario, install and configure cloud-based productivity tools",

  "2.1":  "Summarize various security measures and their purposes",
  "2.2":  "Given a scenario, configure and apply basic Microsoft Windows OS security settings",
  "2.3":  "Compare and contrast wireless security protocols and authentication methods",
  "2.4":  "Summarize types of malware and tools/methods for detection, removal, and prevention",
  "2.5":  "Compare and contrast common social engineering attacks, threats, and vulnerabilities",
  "2.6":  "Given a scenario, implement procedures for basic small office/home office (SOHO) malware removal",
  "2.7":  "Given a scenario, apply workstation security options and hardening techniques",
  "2.8":  "Given a scenario, apply common methods for securing mobile devices",
  "2.9":  "Compare and contrast common data destruction and disposal methods",
  "2.10": "Given a scenario, apply security settings on SOHO wireless and wired networks",
  "2.11": "Given a scenario, configure relevant security settings in a browser",

  "3.1":  "Given a scenario, troubleshoot common Windows OS issues",
  "3.2":  "Given a scenario, troubleshoot common mobile OS and application issues",
  "3.3":  "Given a scenario, troubleshoot common mobile OS and application security issues",
  "3.4":  "Given a scenario, troubleshoot common personal computer (PC) security issues",

  "4.1":  "Given a scenario, implement best practices associated with documentation and support systems information management",
  "4.2":  "Given a scenario, apply change management procedures",
  "4.3":  "Given a scenario, implement workstation backup and recovery methods",
  "4.4":  "Given a scenario, use common safety procedures",
  "4.5":  "Summarize environmental impacts and local environment controls",
  "4.6":  "Explain the importance of prohibited content/activity and privacy, licensing, and policy concepts",
  "4.7":  "Given a scenario, use proper communication techniques and professionalism",
  "4.8":  "Explain the basics of scripting",
  "4.9":  "Given a scenario, use remote access technologies",
  "4.10": "Explain basic concepts related to artificial intelligence (AI)"
};

/* Everything that has actually been built, and what it teaches. Empty for
   now on purpose: the shell exists before the content does, and the picker
   is supposed to say so rather than look finished. */
export const EXERCISES = [
  { id: "osdeploy", page: "index", track: "osdeploy", objs: ["1.1", "1.2", "1.3"], split: true,
    label: "Choosing and deploying an OS — six-step tickets" },
  { id: "winos", page: "index", track: "winos", objs: ["1.4", "3.1"], split: true,
    label: "Windows and OS troubleshooting — six-step tickets" },
  { id: "cmdline", page: "index", track: "cmdline", objs: ["1.5"],
    label: "The command line — six-step tickets" },
  { id: "winsettings", page: "index", track: "winsettings", objs: ["1.6", "1.7"], split: true,
    label: "Windows settings and the client's network — six-step tickets" },
  { id: "unixdesk", page: "index", track: "unixdesk", objs: ["1.8", "1.9"], split: true,
    label: "macOS and Linux desktops — six-step tickets" },
  { id: "appcloud", page: "index", track: "appcloud", objs: ["1.10", "1.11"], split: true,
    label: "Installing applications and cloud tools — six-step tickets" },
  { id: "physsec", page: "index", track: "physsec", objs: ["2.1", "2.9"], split: true,
    label: "Security measures and disposal — six-step tickets" },
  { id: "winsec", page: "index", track: "winsec", objs: ["2.2", "2.7"], split: true,
    label: "Windows security settings and hardening — six-step tickets" },
  { id: "malware", page: "index", track: "malware", objs: ["2.4", "2.6"], split: true,
    label: "Malware and its removal — six-step tickets" },
  { id: "wireless", page: "index", track: "wireless", objs: ["2.3", "2.10"], split: true,
    label: "Wireless security and the SOHO router — six-step tickets" },
  { id: "socialweb", page: "index", track: "socialweb", objs: ["2.5", "2.11"], split: true,
    label: "Social engineering and the browser — six-step tickets" },
  { id: "mobilesec", page: "index", track: "mobilesec", objs: ["2.8", "3.3"], split: true,
    label: "Securing mobile devices, and their security faults — six-step tickets" },
  { id: "mobileapp", page: "index", track: "mobileapp", objs: ["3.2"],
    label: "Mobile OS and application problems — six-step tickets" },
  { id: "pcsec", page: "index", track: "pcsec", objs: ["3.4"],
    label: "PC security problems — six-step tickets" },
  { id: "docchange", page: "index", track: "docchange", objs: ["4.1", "4.2"], split: true,
    label: "Documentation and change management — six-step tickets" },
  { id: "backup", page: "index", track: "backup", objs: ["4.3"],
    label: "Backup and recovery — six-step tickets" },
  { id: "safetyenv", page: "index", track: "safetyenv", objs: ["4.4", "4.5"], split: true,
    label: "Safety procedures and the environment — six-step tickets" },
  { id: "policycomms", page: "index", track: "policycomms", objs: ["4.6", "4.7"], split: true,
    label: "Policy, licensing and professional conduct — six-step tickets" },
  { id: "scriptai", page: "index", track: "scriptai", objs: ["4.8", "4.9", "4.10"], split: true,
    label: "Scripting, remote access and AI — six-step tickets" },

  /* THE ONE EXERCISE WITH NO OBJECTIVE, AND IT IS EMPTY ON PURPOSE.

     `objs: []` would normally mean somebody forgot to tag it, so `unnumbered`
     says out loud that this one is meant to be here — the route page reads it
     and gives this a section of its own with an explanation instead of an
     apology. Tagging it with the twelve objectives its faults actually sit on
     would put a "you are in 3.4" row on the map beside a track whose entire
     design is that it does not tell you which domain you are in. */
  { id: "mixed", page: "index", track: "mixed", objs: [], unnumbered: true,
    label: "Mixed calls — you are not told which domain" },

  /* ---- drills ----
     A ticket teaches a student to work a call and assumes the recall. These
     are the recall: one question at a time, generated from a table of items
     rather than drawn from a bank, with every wrong option a real sibling
     from the same subject. They sit on the same objectives the tickets do,
     so the route page shows both against one number. */
  { id: "d-wintools", page: "drill", subject: "wintools", objs: ["1.4"],
    label: "Windows tools — which one answers it" },
  { id: "d-wincmd", page: "drill", subject: "wincmd", objs: ["1.5"],
    label: "The command line — which command, and what its output means" },
  { id: "d-macostools", page: "drill", subject: "macostools", objs: ["1.8"],
    label: "macOS — the tools, and their Windows habits" },
  { id: "d-linuxtools", page: "drill", subject: "linuxtools", objs: ["1.9"],
    label: "Linux — the commands the objective names" },
  { id: "d-perms", page: "drill", subject: "perms", objs: ["2.2"],
    label: "Permissions, sharing and encryption" },
  { id: "d-wifisec", page: "drill", subject: "wifisec", objs: ["2.3"],
    label: "Wireless security — protocols, ciphers and the things that are neither" },
  { id: "d-malwaretypes", page: "drill", subject: "malwaretypes", objs: ["2.4"],
    label: "Malware — telling one from another" },
  { id: "d-socialeng", page: "drill", subject: "socialeng", objs: ["2.5"],
    label: "Social engineering — channel, target, and what stops it" },
  { id: "d-mobileos", page: "drill", subject: "mobileos", objs: ["3.2"],
    label: "Mobile OS and application problems" },
  { id: "d-mobilefaults", page: "drill", subject: "mobilefaults", objs: ["3.3"],
    label: "Mobile security faults" },
  { id: "d-documentation", page: "drill", subject: "documentation", objs: ["4.1"],
    label: "Documentation and the ticketing system" },
  { id: "d-changemgmt", page: "drill", subject: "changemgmt", objs: ["4.2"],
    label: "Change management" },
  { id: "d-backupdrill", page: "drill", subject: "backupdrill", objs: ["4.3"],
    label: "Backup and recovery" },
  { id: "d-safety", page: "drill", subject: "safety", objs: ["4.4"],
    label: "Safety procedures" },
  { id: "d-environment", page: "drill", subject: "environment", objs: ["4.5"],
    label: "The environment, power, and disposal" },
  { id: "d-policylic", page: "drill", subject: "policylic", objs: ["4.6"],
    label: "Policy, licensing and regulated data" },

  /* ---- the twenty objectives that had a ticket track and no drill ----
     One subject per objective here, rather than the pairing the first
     eleven use, because each of these is its own table: "compare and
     contrast basic features of Microsoft Windows editions" and "perform OS
     installations and upgrades" share a domain and nothing else. */
  { id: "d-ostypes", page: "drill", subject: "ostypes", objs: ["1.1"],
    label: "Operating system types, and what each is for" },
  { id: "d-osinstall", page: "drill", subject: "osinstall", objs: ["1.2"],
    label: "Installations and upgrades — what each path keeps" },
  { id: "d-wineditions", page: "drill", subject: "wineditions", objs: ["1.3"],
    label: "Windows editions — which one has it" },
  { id: "d-winpages", page: "drill", subject: "winpages", objs: ["1.6"],
    label: "Windows settings — which page holds it" },
  { id: "d-winnet", page: "drill", subject: "winnet", objs: ["1.7"],
    label: "The client's own networking" },
  { id: "d-appinstall", page: "drill", subject: "appinstall", objs: ["1.10"],
    label: "Installing applications — the requirements people skip" },
  { id: "d-cloudtools", page: "drill", subject: "cloudtools", objs: ["1.11"],
    label: "Cloud productivity tools" },
  { id: "d-secmeasures", page: "drill", subject: "secmeasures", objs: ["2.1"],
    label: "Security measures — what each one actually prevents" },
  { id: "d-malremoval", page: "drill", subject: "malremoval", objs: ["2.6"],
    label: "Malware removal — the order, and what belongs nowhere in it" },
  { id: "d-hardening", page: "drill", subject: "hardening", objs: ["2.7"],
    label: "Workstation hardening — what the standard build ships with" },
  { id: "d-mobilesecure", page: "drill", subject: "mobilesecure", objs: ["2.8"],
    label: "Securing mobile devices — and whether you are allowed to" },
  { id: "d-disposal", page: "drill", subject: "disposal", objs: ["2.9"],
    label: "Destruction and disposal — what actually removes the data" },
  { id: "d-sohorouter", page: "drill", subject: "sohorouter", objs: ["2.10"],
    label: "The SOHO router — one box, and the network behind it" },
  { id: "d-browsersec", page: "drill", subject: "browsersec", objs: ["2.11"],
    label: "The browser — where most of the doing happens" },
  { id: "d-winproblems", page: "drill", subject: "winproblems", objs: ["3.1"],
    label: "Windows problems — what the symptom is telling you" },
  { id: "d-pcproblems", page: "drill", subject: "pcproblems", objs: ["3.4"],
    label: "PC security problems — and their innocent twins" },
  { id: "d-conduct", page: "drill", subject: "conduct", objs: ["4.7"],
    label: "Professional conduct — the named behaviours" },
  { id: "d-scripting", page: "drill", subject: "scripting", objs: ["4.8"],
    label: "Scripting — the file types, the uses, and the consequences" },
  { id: "d-remoteaccess", page: "drill", subject: "remoteaccess", objs: ["4.9"],
    label: "Remote access — what each one is, and what it exposes" },
  { id: "d-aiuse", page: "drill", subject: "aiuse", objs: ["4.10"],
    label: "AI — what it is useful for, and how it fails" },

  /* The drill half of the same idea as the mixed ticket track, and
     unnumbered for the same reason: being told the subject is half the work
     on a recall question, so this one does not tell you. See the note on the
     "mixed" ticket entry above for what `unnumbered` does. */
  { id: "mixeddrill", page: "drill", subject: "mixed", objs: [], unnumbered: true,
    label: "Mixed drill — you are not told the subject" }
];

/* Objectives with nothing behind them yet, and what is missing. Filled as
   the build goes, so the picker can name the gap rather than hide it. */
export const GAPS = {};

/* The objective a given fault sits on. `primaryFor` narrows it when a fault
   claims more than one; the track's own default is the fallback. Slots and
   the picker both filter on this, so a student who chose an objective in the
   navigation is dealt tickets on THAT objective. */
export function faultObjective(track, fault, primaryFor) {
  var claimed = String((fault && fault.objective) || "").split("/").map(function (x) {
    return x.trim();
  }).filter(Boolean);
  if (typeof primaryFor === "function") {
    var p = primaryFor(fault, claimed[0]);
    if (p && OBJECTIVES[p]) return p;
  }
  return claimed.find(function (n) { return OBJECTIVES[n]; }) || null;
}

export function objectiveTitle(num) {
  return OBJECTIVES[num] || null;
}

function order(a, b) {
  var A = a.split("."), B = b.split(".");
  return (+A[0] - +B[0]) || (+A[1] - +B[1]);
}

/* Every objective, with whether anything is built against it. The picker
   walks this, so an empty objective appears — disabled, and named. */
export function allObjectives() {
  return Object.keys(OBJECTIVES).sort(order).map(function (num) {
    var built = EXERCISES.filter(function (e) {
      return (e.objs || []).indexOf(num) !== -1;
    });
    return {
      num: num,
      title: OBJECTIVES[num],
      domain: num.split(".")[0],
      built: built,
      empty: !built.length,
      gap: GAPS[num] || null
    };
  });
}

/* The picker's own view of an objective: it wants a flat list of entries,
   one per exercise, plus a bare entry for an objective with nothing on it so
   the gap is visible rather than absent. */
export function entriesFor(domain) {
  var out = [];
  allObjectives().filter(function (o) { return o.domain === String(domain); })
    .forEach(function (o) {
      if (o.empty) { out.push({ obj: o.num, ex: null, gap: o.gap || "Nothing built yet" }); return; }
      o.built.forEach(function (ex) { out.push({ obj: o.num, ex: ex, gap: null }); });
    });
  return out;
}

export function entryLabel(en) {
  var title = OBJECTIVES[en.obj] || en.obj;
  var short = title.replace(/^Given a scenario, /, "").replace(/^(Explain|Summarize|Compare and contrast|Identify) /, "");
  short = short.charAt(0).toUpperCase() + short.slice(1);
  if (!en.ex) return en.obj + "  " + short + "  \u2014 nothing built yet";
  return en.obj + "  " + (en.ex.label || short);
}

export function entryValue(en) { return en.ex ? en.ex.id : ""; }

export function allEntries() {
  return DOMAINS.reduce(function (a, d) { return a.concat(entriesFor(d.key)); }, []);
}

export function exerciseById(id) {
  return EXERCISES.filter(function (e) { return e.id === id; })[0] || null;
}

function _unusedEntriesFor(domain) {
  return allObjectives().filter(function (o) { return o.domain === String(domain); });
}

/* How much of the exam has something behind it. Reported on the front page,
   because a build that covers a third of the objectives should say so. */
export function coverage() {
  var all = allObjectives();
  return { built: all.filter(function (o) { return !o.empty; }).length, total: all.length };
}

/* Load-time checks. Both are the same failure mode: a number that nothing
   matches, quietly teaching nothing and never reported. */
EXERCISES.forEach(function (e) {
  (e.objs || []).forEach(function (num) {
    if (!OBJECTIVES[num]) {
      throw new Error('syllabus: exercise "' + (e.id || "?") + '" claims objective ' +
        num + ', which is not in Core 2 (220-1202). Fix the tag or add the objective.');
    }
  });
});

Object.keys(OBJECTIVES).forEach(function (num) {
  var d = num.split(".")[0];
  if (!DOMAINS.some(function (x) { return x.key === d; })) {
    throw new Error('syllabus: objective ' + num + ' is in domain ' + d +
      ', which is not one of the four. Fix the number or add the domain.');
  }
});
