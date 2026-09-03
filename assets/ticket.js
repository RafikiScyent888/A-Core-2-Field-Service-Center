import { WINOS_FAULTS, buildWinos, scopeOf, SCOPE_OPTIONS,
  correctRemedy } from "./winos.js";
import { OSDEPLOY_FAULTS, buildOsdeploy } from "./osdeploy.js";
import { CMDLINE_FAULTS, buildCmdline } from "./cmdline.js";
import { WINSETTINGS_FAULTS, buildWinsettings } from "./winsettings.js";
import { UNIXDESK_FAULTS, buildUnixdesk } from "./unixdesk.js";
import { APPCLOUD_FAULTS, buildAppcloud } from "./appcloud.js";
import { PHYSSEC_FAULTS, buildPhyssec } from "./physsec.js";
import { WINSEC_FAULTS, buildWinsec } from "./winsec.js";
import { MALWARE_FAULTS, buildMalware } from "./malware.js";
import { WIRELESS_FAULTS, buildWireless } from "./wireless.js";
import { SOCIALWEB_FAULTS, buildSocialweb } from "./socialweb.js";
import { MOBILESEC_FAULTS, buildMobilesec } from "./mobilesec.js";
import { MOBILEAPP_FAULTS, buildMobileapp } from "./mobileapp.js";
import { PCSEC_FAULTS, buildPcsec } from "./pcsec.js";
import { DOCCHANGE_FAULTS, buildDocchange } from "./docchange.js";
import { BACKUP_FAULTS, buildBackup } from "./backup.js";
import { SAFETYENV_FAULTS, buildSafetyenv } from "./safetyenv.js";
import { POLICYCOMMS_FAULTS, buildPolicycomms } from "./policycomms.js";
import { SCRIPTAI_FAULTS, buildScriptai } from "./scriptai.js";
import { MIXED_FAULTS, buildMixed } from "./mixed.js";

/* =====================================================================
   Field Service Center — Core 2 ticket generator

   One seeded object per ticket is the single source of truth. Every step
   of the methodology renders a different view onto it, and every graded
   answer is COMPUTED from the object rather than written beside the rows.
   Same contract as the CySA and Security+ builds, for the same reason:
   hand-matched answers drift the moment anything regenerates.

   What is different here is the caller. A+ is a customer-facing job, and
   the person who raises the ticket is not a reliable narrator — they
   report a conclusion instead of a symptom, or leave out the change that
   caused it, or misremember when it started. Separating what the user
   OBSERVED from what they CONCLUDED is step one of the methodology and
   the single most useful habit this page can build.
   ===================================================================== */


export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function R(rng) {
  return {
    int: (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1)),
    pick: (a) => a[Math.floor(rng() * a.length)],
    shuffle: (a) => { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; },
    some: (a, n) => { var x = a.slice(), o = []; for (var i = 0; i < n && x.length; i++) o.push(x.splice(Math.floor(rng() * x.length), 1)[0]); return o; },
    chance: (p) => rng() < p
  };
}

/* ---------------- the methodology (objective 5.1) ---------------- */
export const STEPS = [
  { key: "identify", n: 1, name: "Identify the problem",
    hint: "Question the user, identify symptoms, determine if anything changed, and back up before making changes." },
  { key: "theory", n: 2, name: "Establish a theory of probable cause",
    hint: "Question the obvious first. Research symptoms internally and externally." },
  { key: "test", n: 3, name: "Test the theory to determine the cause",
    hint: "Once confirmed, decide the next steps. If it is not confirmed, form a new theory or escalate." },
  { key: "plan", n: 4, name: "Establish a plan of action and implement the solution",
    hint: "Refer to vendor documentation and consider the impact on the customer before you act." },
  { key: "verify", n: 5, name: "Verify full system functionality and implement preventive measures",
    hint: "Not 'it booted'. Everything the machine did before must still work." },
  { key: "document", n: 6, name: "Document findings, actions and outcomes",
    hint: "The next tech is you, six months from now, with no memory of this." }
];

/* ---------------- business context ---------------- */
/* Tier decides what you are allowed to spend, and urgency decides whether
   spending it is justified. Both are needed: a corporate budget does not
   make an expensive part correct, and a tight budget does not make a
   production outage wait. */
export const TIERS = {
  startup: {
    label: "Startup", staff: "11 staff", budget: 260,
    note: "Founder signs off every purchase personally. No spare stock, no service contract.",
    shipDefault: "standard", overnightOk: false
  },
  smallbiz: {
    label: "Small business", staff: "60 staff", budget: 700,
    note: "One-person IT department. A small shelf of spares, next-business-day contract on servers only.",
    shipDefault: "standard", overnightOk: true
  },
  corporate: {
    label: "Corporate", staff: "2,400 staff", budget: 2600,
    note: "Asset register, standard build, 4-hour contract on production hardware. Purchasing wants a part number.",
    shipDefault: "next-day", overnightOk: true
  }
};

export const URGENCY = {
  down: { key: "down", label: "Production down", weight: 3,
    note: "The work has stopped. Every hour is money." },
  degraded: { key: "degraded", label: "Degraded but working", weight: 2,
    note: "They can work around it. It is costing time, not stopping it." },
  annoyance: { key: "annoyance", label: "Annoyance", weight: 1,
    note: "It is irritating. Nobody is blocked." }
};

const ORGS = [
  { name: "Calder Dental", site: "single office", tier: "startup" },
  { name: "Rowan Design Studio", site: "open-plan loft", tier: "startup" },
  { name: "Pinehurst Veterinary", site: "clinic and back office", tier: "smallbiz" },
  { name: "Marek Machining", site: "shop floor and front office", tier: "smallbiz" },
  { name: "Delacroix Logistics", site: "warehouse and dispatch", tier: "smallbiz" },
  { name: "Ashgrove Regional Hospital", site: "four floors, two wings", tier: "corporate" },
  { name: "Vantage Financial", site: "twelve floors downtown", tier: "corporate" },
  { name: "Northport University", site: "campus, nine buildings", tier: "corporate" }
];

const FIRST = ["Dana", "Marcus", "Priya", "Aiden", "Rosa", "Tomas", "Nadia", "Chen", "Kofi",
  "Lena", "Ravi", "Maya", "Erik", "Sofia", "Jamal", "Iris", "Otto", "Talia", "Bea", "Curtis"];
const LAST = ["Whitfield", "Obi", "Nakamura", "Reyes", "Kaur", "Lindqvist", "Amari", "Bauer",
  "Castellanos", "Duarte", "Fontaine", "Greer", "Halloran", "Ivanov", "Mbeki", "Sorensen"];
const ROLES = [
  { title: "Accounts clerk", dept: "Finance", savvy: "low" },
  { title: "Receptionist", dept: "Front office", savvy: "low" },
  { title: "Warehouse supervisor", dept: "Operations", savvy: "low" },
  { title: "Graphic designer", dept: "Creative", savvy: "medium" },
  { title: "Practice nurse", dept: "Clinical", savvy: "low" },
  { title: "CAD technician", dept: "Engineering", savvy: "medium" },
  { title: "Office manager", dept: "Administration", savvy: "medium" },
  { title: "Junior developer", dept: "Software", savvy: "high" },
  { title: "Lab assistant", dept: "Research", savvy: "medium" },
  { title: "Shift lead", dept: "Dispatch", savvy: "low" }
];

/* ---------------- how the caller gets it wrong ----------------
   Four realistic distortions. Each one keeps a true observation buried
   inside a false frame, so there is always something salvageable in what
   the caller said — which is the point. You do not dismiss the user, you
   separate the parts. */
export const DISTORTIONS = {
  diagnosis: {
    key: "diagnosis", label: "Reported a diagnosis, not a symptom",
    lesson: "The caller handed you a conclusion. Conclusions are not evidence — take the observation underneath it and drop the rest."
  },
  omission: {
    key: "omission", label: "Left out the change",
    lesson: "'Nothing changed' almost always means 'nothing I think of as a change'. The methodology asks what changed for exactly this reason."
  },
  timing: {
    key: "timing", label: "Misremembered when it started",
    lesson: "People compress time when something is annoying. The logs know when it started; the caller knows how it feels."
  },
  secondhand: {
    key: "secondhand", label: "Reporting someone else's problem",
    lesson: "The person on the phone did not see it. Every detail is one retelling away from the machine — go to the person who was sitting there."
  }
};

/* ---------------- red herrings ----------------
   Findings that look alarming and are ordinary. A tech who chases these is
   doing the thing this page is built to stop. Each carries the reason it
   is normal, because "ignore it" without a reason teaches nothing. */
const RED_HERRINGS = [
  { text: "Event Viewer is full of warnings from the last three months",
    why: "Every Windows machine is. Warnings are not errors, and a clean event log is rarer than a full one." },
  { text: "A DISTRIBUTEDCOM 10016 error appears every single boot",
    why: "A permissions quirk Microsoft has documented and declined to fix for years. Cosmetic." },
  { text: "The case fan is louder than the user remembers",
    why: "Fans get louder as bearings age and dust builds. Loud is not the same as failed — check the RPM before you believe the ear." },
  { text: "One drive shows a non-zero power-on hours count in the thousands",
    why: "That is just age. A four-year-old drive has about 35,000 hours on it and that is entirely normal." },
  { text: "The machine is two years past its refresh date on the asset register",
    why: "Old is not broken. Age tells you what to budget for, not what failed today." },
  { text: "Windows Update installed a cumulative update last Tuesday",
    why: "It does that every month. It is only a lead if the symptom starts at the install, and here it does not." },
  { text: "A previous tech left a note saying 'flaky, watch it'",
    why: "No symptom, no date, no evidence. A note is a rumour until something confirms it." },
  { text: "The user has 40 browser tabs open and the machine has 8GB of RAM",
    why: "It will feel slow, and that is a conversation to have. It does not cause blue screens or hard power-offs." }
];

/* ---------------- change history ----------------
   The thing the caller forgot. For the omission distortion this is the
   lead; for everything else it is context. */
/* Extra recent activity that is never the cause. Widened so the change record
   does not read the same twice. */
export const CHANGE_FILLER = [
  "Monthly cumulative update applied by policy",
  "Printer driver updated fleet-wide",
  "New starter account created in this department",
  "Antivirus definitions updated automatically",
  "Office suite upgraded to the current channel",
  "Password policy extended to 14 characters",
  "A second network printer added to the floor",
  "Backup agent updated on all workstations",
  "The building's guest wireless was reconfigured",
  "A department-wide mailbox quota increase was applied"
];

const CHANGES = [
  /* ---- the command line ---- */
  { text: "The DHCP scope was resized during the office move", relevant: ["noaddress"] },
  { text: "An application server was migrated at the weekend", relevant: ["dnsstale"] },
  { text: "The cleaners have been switching machines off at the wall", relevant: ["sfcrepaired"] },
  { text: "A repair was attempted from instructions found online", relevant: ["dismfirst", "notadminrun"] },
  { text: "This machine is the oldest one left on the floor", relevant: ["diskbad"] },
  { text: "Security groups were reorganised at the policy review", relevant: ["policyfiltered"] },
  { text: "A second application was installed on the same server", relevant: ["portinuse"] },
  { text: "The whole floor reported slowness on the same morning", relevant: ["pingfine"] },
  { text: "A link to the branch office was re-provisioned by their supplier", relevant: ["hopwall"] },
  { text: "A drive mapping was added to a policy on Tuesday afternoon", relevant: ["refreshedanyway"] },
  { text: "One machine has been out of the office for most of the year", relevant: ["buildmismatch"] },
  /* ---- choosing and deploying an operating system ---- */
  { text: "A batch of machines was bought outside the usual supplier to save money", relevant: ["homedomain"] },
  { text: "The finance director was issued a laptop from general stock", relevant: ["bitlockerhome"] },
  { text: "Two days a week from home became permanent for part of the team", relevant: ["rdphost"] },
  { text: "The enterprise agreement is not being renewed this year", relevant: ["downgrade"] },
  { text: "A machine with a corrupted install was rebuilt last week", relevant: ["resetapps"] },
  { text: "A forty-machine replacement programme started this month", relevant: ["onebyone"] },
  { text: "Two designers joined and were issued the standard build", relevant: ["wrongos"] },
  { text: "The patching system was extended to cover every device on the network", relevant: ["embedded"] },
  { text: "An encryption requirement was written into the security policy", relevant: ["alreadypro"] },
  { text: "A render workstation had its memory expanded", relevant: ["ramceiling"] },
  /* ---- Windows settings, and the client's own network ----
     Each of these is the change a caller does not think of as a change,
     which is the whole reason step one asks. */
  { text: "The department moved to the second floor over a weekend", relevant: ["staticleft"] },
  { text: "One of the two internal name servers was decommissioned last month", relevant: ["handdns"] },
  { text: "Desk machines were swapped for the laptop model to standardise the fleet", relevant: ["nicpowersave"] },
  { text: "The wireless was re-keyed and everybody reconnected to it by hand", relevant: ["publicnet"] },
  { text: "Half the team worked from hotels during the conference", relevant: ["meteredlink"] },
  { text: "The web filtering project finished and its server was retired", relevant: ["oldproxy"] },
  { text: "This machine was off for three weeks while the user was on leave", relevant: ["clockdrift"] },
  { text: "The browser was updated across the fleet", relevant: ["defaultapp"] },
  { text: "The team worked through a reporting deadline in the spring", relevant: ["updatepause"] },
  { text: "The department's files were moved onto the new share", relevant: ["searchindex"] },
  { text: "The overnight export was moved an hour later", relevant: ["sleepjob"] },
  { text: "A security agent was rolled out to every workstation", relevant: ["fwinbound"] },

  /* ---- macOS and the Linux desktop ---- */
  { text: "The studio was rearranged and the desks were re-cabled", relevant: ["tmnobackup"] },
  { text: "A Mac was set up by its own user rather than by IT", relevant: ["fvlocked"] },
  { text: "Account passwords were changed across the organisation", relevant: ["keychainstale"] },
  { text: "A new plotter arrived with the supplier's own software", relevant: ["gatekeeper"] },
  { text: "The project files were migrated onto a new shared volume", relevant: ["spotlightvol"] },
  { text: "A creative application was updated to a major new version", relevant: ["beachball"] },
  { text: "A service configuration was changed and the machine rebooted", relevant: ["unitfailed", "fullroot"] },
  { text: "A new starter joined the department this week", relevant: ["notsudo"] },
  { text: "A year of files was copied in from a removable disk", relevant: ["permdenied"] },
  { text: "The old second drive was taken out of the machine", relevant: ["badfstab"] },
  { text: "Extra software repositories were added to get one application", relevant: ["pkgheld"] },

  /* ---- installing applications, and the cloud suite ---- */
  { text: "New design software was bought and the machines were specified to the minimum", relevant: ["underrec"] },
  { text: "A batch of machines is still on the image built five years ago", relevant: ["wrongarch"] },
  { text: "The software order went through purchasing without IT reading the quote", relevant: ["nodongle"] },
  { text: "The standard build's disk was reduced to save money on the last order", relevant: ["tempspace"] },
  { text: "A fleet-wide rollout was scheduled for first thing Monday", relevant: ["linksat"] },
  { text: "An upgrade window was chosen without asking the department", relevant: ["wrongwindow"] },
  { text: "Three people joined the same week", relevant: ["noseat"] },
  { text: "A machine was set up by its user before IT saw it", relevant: ["personalacct"] },
  { text: "The team started working from client sites two days a week", relevant: ["onlineonly", "nooffline"] },
  { text: "A second factor was made mandatory across the organisation", relevant: ["legacyauth"] },
  { text: "A contractor was sent a document to review", relevant: ["itemnotdrive"] },

  /* ---- security measures, and disposal ---- */
  { text: "A new intake started and everybody was shown round the building", relevant: ["tailgate"] },
  { text: "Credential issue has been running six weeks behind since the spring", relevant: ["badgeshared"] },
  { text: "The old departmental system was finally retired last year", relevant: ["everyoneadmin"] },
  { text: "Multi-factor authentication was rolled out across the organisation", relevant: ["weakfactor"] },
  { text: "A new department was created and its machines joined the domain", relevant: ["outofscope"] },
  { text: "The camera system was replaced and the settings carried over", relevant: ["noretention"] },
  { text: "A batch of machines reached the end of its refresh cycle", relevant: ["formatonly", "wrongmethod", "nochain"] },
  { text: "The disposal contractor moved to collecting by volume rather than by date", relevant: ["waiting"] },
  { text: "Somebody left and their machine was passed to another department", relevant: ["handedon"] },
  { text: "The printer lease came to an end and the units were collected", relevant: ["forgottendisk"] },

  /* ---- Windows security settings, and hardening ---- */
  { text: "A departmental share was rebuilt on the new file server", relevant: ["mostrestrictive"] },
  { text: "A permission change was applied across the departmental folders", relevant: ["inheritbroken"] },
  { text: "The old line-of-business application was finally replaced", relevant: ["uacoff"] },
  { text: "A visitor needed to print something in a hurry last year", relevant: ["guestenabled"] },
  { text: "A user's profile was rebuilt after a fault", relevant: ["nokeyrecovery"] },
  { text: "Home working was extended without changing what people were given", relevant: ["unencryptedmedia"] },
  { text: "Something scanned the network overnight at the weekend", relevant: ["nolockout", "sharedadminpw"] },
  { text: "The reception desk was moved closer to the public entrance", relevant: ["sessionopen"] },
  { text: "A USB stick was found in the car park", relevant: ["autorunon"] },
  { text: "A laptop was left in a meeting room over lunch", relevant: ["bootorder"] },
  { text: "The password policy was tightened after the last audit", relevant: ["predictable"] },

  /* ---- malware, and getting rid of it ---- */
  { text: "A wave of delivery notification emails reached the whole floor", relevant: ["ransomnote", "removalstandard", "removaleducate"] },
  { text: "This machine has been scanned several times in the last fortnight", relevant: ["rootkitclean", "removalboot"] },
  { text: "A free utility was installed to convert a document", relevant: ["browserjunk", "miner"] },
  { text: "Somebody in the department had their account used to send mail", relevant: ["stolencreds", "removalcreds"] },
  { text: "Two more machines started doing the same thing within the hour", relevant: ["wormspread"] },
  { text: "The machine was cleaned last week and released back to the user", relevant: ["removalrestore"] },
  { text: "The customer took on more work than their one machine can miss", relevant: ["removalsoho"] },

  /* ---- wireless security, and the SOHO router ---- */
  { text: "Several people left the company over the summer", relevant: ["sharedkey"] },
  { text: "The wireless was migrated to a newer standard a few years ago", relevant: ["weakcipher"] },
  { text: "A warehouse device was kept on when everything else was replaced", relevant: ["oldclient"] },
  { text: "Enterprise wireless was rolled out in a hurry before an audit", relevant: ["nocertcheck"] },
  { text: "A guest network was added for visitors and customers", relevant: ["guestbridged", "guestopen"] },
  { text: "Somebody read an article about securing a home network", relevant: ["hiddennotsecure"] },
  { text: "The internet provider replaced the router and set it up on the day", relevant: ["factorypw", "outofdate"] },
  { text: "An IT supplier asked for a way to help without visiting", relevant: ["wanadmin"] },
  { text: "A games console was connected to the office network", relevant: ["upnpopen"] },
  { text: "One person began working from home two days a week", relevant: ["forwarded"] },

  /* ---- social engineering, and the browser ---- */
  { text: "An acquisition was announced and everybody was told to expect changes", relevant: ["whaling"] },
  { text: "The service desk number was published on the company website", relevant: ["vishing"] },
  { text: "Two people started working from cafés on Fridays", relevant: ["eviltwin"] },
  { text: "Building work started and contractors have been in and out", relevant: ["impersonation"] },
  { text: "A member of the team handed in their notice", relevant: ["insider"] },
  { text: "The office shredder jammed and was pushed under a desk", relevant: ["dumpster"] },
  { text: "Somebody needed to convert a file and could not find the usual tool", relevant: ["untrusted"] },
  { text: "A browser extension was recommended around the department", relevant: ["overpermitted"] },
  { text: "The internal system's certificate expired years ago and nobody renewed it", relevant: ["realwarning"] },
  { text: "New machines were set up and the browser offered to sign in", relevant: ["syncedout"] },
  { text: "Adverts started appearing on the trade site everybody reads", relevant: ["malvert", "scarepopup"] },

  /* ---- mobile devices ---- */
  { text: "Staff began using their own phones for work mail", relevant: ["notenrolled", "noagreement"] },
  { text: "The team was issued handsets for use out on visits", relevant: ["weaklock", "nowipeonfail"] },
  { text: "The warehouse scanners were kept when everything else was replaced", relevant: ["unsupported"] },
  { text: "Cameras and a new door entry system were fitted by a contractor", relevant: ["iotdefault"] },
  { text: "Somebody needed an app that is not available here", relevant: ["sideloaded"] },
  { text: "A user removed the manufacturer's pre-installed software from their phone", relevant: ["rooted"] },
  { text: "Everybody was told to be careful on public wireless", relevant: ["adsandwarnings", "rogueprofile"] },
  { text: "A free app was installed and every prompt was accepted", relevant: ["leaking", "backgrounddata"] },

  /* ---- mobile OS and application problems ---- */
  { text: "The handsets updated themselves overnight", relevant: ["appcrashafterupdate", "osupdatespace"] },
  { text: "Somebody has been trying to install an update all week", relevant: ["osupdatebatt"] },
  { text: "The user has been deleting photographs to make space", relevant: ["cachegrown"] },
  { text: "This handset is coming up for replacement", relevant: ["battworn"] },
  { text: "An app updated itself a few days ago", relevant: ["bgdrain"] },
  { text: "The phone has been getting warm in a pocket", relevant: ["swollen"] },
  { text: "A new car was collected at the weekend", relevant: ["btbusy"] },
  { text: "The wireless was consolidated onto one network name", relevant: ["band"] },
  { text: "A new case and a magnetic mount were bought", relevant: ["nfcblocked"] },
  { text: "The user was scrolling through the control panel", relevant: ["rotlock"] },
  { text: "A device was set up with an account from a previous posting", relevant: ["accountwrong"] },

  /* ---- PC security problems ---- */
  { text: "A prompt asking to show notifications was accepted months ago", relevant: ["sitenotifs"] },
  { text: "A free utility was installed one afternoon", relevant: ["bundledpup", "avlying"] },
  { text: "Somebody opened an attachment first thing this morning", relevant: ["encrypting"] },
  { text: "Two people edited the same documents from different sites", relevant: ["syncconflict"] },
  { text: "This machine was cleaned of an infection last week", relevant: ["proxyresidue", "hostsblocked", "svcstopped", "reinstalls"] },
  { text: "Search results started going somewhere unfamiliar", relevant: ["dnschanged"] },
  { text: "Software was installed a month ago and nobody recorded what", relevant: ["roguecert"] },
  { text: "Something scanned the estate at two in the morning", relevant: ["newadmin"] },

  /* ---- documentation, and change management ---- */
  { text: "This machine has been through the workshop more than once", relevant: ["thinticket"] },
  { text: "A memory upgrade was ordered from the asset register", relevant: ["staleasset"] },
  { text: "A fault was solved and written up during a project last year", relevant: ["unfindablekb"] },
  { text: "The network was expanded twice without redrawing anything", relevant: ["olddiagram"] },
  { text: "An audit letter arrived from a software vendor", relevant: ["overdeployed"] },
  { text: "A long diagnosis ran past the end of the day shift", relevant: ["nohandover"] },
  { text: "Somebody adjusted a rule on Wednesday to help one user", relevant: ["nochange"] },
  { text: "An upgrade was planned and approved for the small hours", relevant: ["norollback"] },
  { text: "The change board meets fortnightly and something could not wait", relevant: ["wrongapprover"] },
  { text: "A technician was already inside the machines doing something else", relevant: ["scopecrept"] },
  { text: "The department's annual audit was taking place that week", relevant: ["noacceptance"] },
  { text: "Something very like this happened last year", relevant: ["norepeatcheck"] },

  /* ---- backup and recovery ---- */
  { text: "The backup has run every night without an error for years", relevant: ["nevertested", "mediafailed"] },
  { text: "A pipe burst on the floor above the server room", relevant: ["allonsite"] },
  { text: "One night's job failed quietly a few weeks ago", relevant: ["brokenchain"] },
  { text: "Backups were moved off site to a cloud destination", relevant: ["toolong"] },
  { text: "The same four cartridges have been in use since the system was installed", relevant: ["notrotated"] },
  { text: "One workstation was hit by ransomware on Monday", relevant: ["destwritable"] },
  { text: "A server was commissioned a couple of years ago", relevant: ["notinset"] },
  { text: "A folder was deleted in the spring and wanted in the summer", relevant: ["tooshort"] },
  { text: "The person who set the backups up left earlier this year", relevant: ["oneperson"] },
  { text: "The department keeps everything in the synchronised folder", relevant: ["syncnotbackup"] },
  { text: "The database is in use in the evenings as well", relevant: ["inconsistent"] },

  /* ---- safety, and the environment ---- */
  { text: "Several boards fitted this quarter have failed early", relevant: ["strapnotearthed"] },
  { text: "A machine was brought to the bench and switched off", relevant: ["notdischarged"] },
  { text: "The building's fire equipment was serviced and signed off", relevant: ["wrongextinguisher"] },
  { text: "A rack unit needs moving to the floor above", relevant: ["liftalone"] },
  { text: "A cartridge split while it was being changed", relevant: ["nosds"] },
  { text: "Protective equipment was bought after the last inspection", relevant: ["ppeindrawer"] },
  { text: "The comms cupboard door is kept shut for security", relevant: ["toohot"] },
  { text: "The machines on the production floor sit at ankle height", relevant: ["dustintake"] },
  { text: "A compressor was installed on the same circuit last year", relevant: ["dirtypower"] },
  { text: "A batch of laptops reached the end of their life", relevant: ["wrongdisposal"] },
  { text: "A desk was moved and a cable was run to reach it", relevant: ["tripping"] },
  { text: "A new technician joined in the summer", relevant: ["nevertrained"] },
  { text: "A machine has been playing up and gets looked at most days", relevant: ["liveworking"] },
  { text: "A disposal collection was cancelled and not rebooked", relevant: ["blockedexit", "cellstorage"] },
  { text: "A rack was moved into the corner of an office over a weekend", relevant: ["overloaded"] },
  { text: "The heating in that room was turned up in the winter and left", relevant: ["humidity"] },

  /* ---- policy, licensing, and conduct ---- */
  { text: "A routine repair was booked in on a user's own machine", relevant: ["prohibited", "snooping"] },
  { text: "A device was taken in and put somewhere safe over the weekend", relevant: ["custodybroken"] },
  { text: "The smoking area was moved to the back of the building", relevant: ["propped"] },
  { text: "Somebody was tired of walking to facilities for a key", relevant: ["keysinlock"] },
  { text: "A user needed a file recovered from a machine that had already gone", relevant: ["drawerstash"] },
  { text: "Finance found a buyer for the old machines", relevant: ["resold"] },
  { text: "A server was decommissioned and signed off as destroyed", relevant: ["backupmedia"] },
  { text: "Software was bought at the best price anybody could find", relevant: ["personalonly"] },
  { text: "The finance year rolled over and some subscriptions were not renewed", relevant: ["expired"] },
  { text: "The sales team started taking payments over the phone", relevant: ["regulated"] },
  { text: "Nobody here has ever deleted a record", relevant: ["retentionwrong"] },
  { text: "A fault was explained to the customer at the end of the visit", relevant: ["jargon"] },
  { text: "An emergency at another site overran into the morning", relevant: ["nocall"] },
  { text: "The state of a customer's cabling was worth a photograph", relevant: ["posted"] },
  { text: "An outage last week is still being talked about", relevant: ["arguing"] },
  { text: "A part was ordered with a lead time of a few days", relevant: ["noexpectation"] },

  /* ---- scripting, remote access, and AI ---- */
  { text: "A device collection was widened months ago for a different project", relevant: ["wrongtarget"] },
  { text: "A script was written on Friday for Monday morning", relevant: ["notestrun", "noerrorhandling"] },
  { text: "The estate has both Windows and Linux machines in it", relevant: ["wrongtype"] },
  { text: "Several people have been building their own automation", relevant: ["creds"] },
  { text: "Two people began working from home permanently", relevant: ["exposedrdp"] },
  { text: "The IT contract moved to a new supplier last year", relevant: ["stillhasaccess"] },
  { text: "A new remote support tool was installed with its defaults", relevant: ["noconsent", "unattended"] },
  { text: "The team started using an AI assistant to speed things up", relevant: ["confidentwrong", "dataleak", "trainedon"] },

  /* ---- the OS deployment levelling pass ---- */
  { text: "The department put its shared folder on a spare desktop", relevant: ["serveronclient"] },
  { text: "A quote arrived for purpose-built reception terminals", relevant: ["kiosklockdown"] },
  { text: "Tablets were bought for the site engineers", relevant: ["mobileosdesktop"] },
  { text: "The controller on the packing line was replaced", relevant: ["rtosplant"] },
  { text: "A machine was booked in to be flattened and rebuilt", relevant: ["repairnotreset"] },
  { text: "A rollout was scheduled to run unattended overnight", relevant: ["unattendmissing"] },
  { text: "A security product was removed from the estate some years ago", relevant: ["upgradeblocked"] },
  { text: "A developer asked for a machine that can run a virtual machine", relevant: ["hypervhome"] },

  /* ---- the Windows/OS levelling pass ---- */
  { text: "A maintenance job was created one morning at somebody's desk", relevant: ["scheduledjob"] },
  { text: "An add-in updated itself over the weekend", relevant: ["addincrash"] },

  /* ---- the scripting/remote/AI levelling pass ---- */
  { text: "A hardening baseline was applied to the estate at the security review", relevant: ["execblocked"] },
  { text: "The support tool was chosen on price and installed the same afternoon", relevant: ["nosessionrecord"] },
  { text: "A server was stood up in a hurry to get somebody working", relevant: ["keysnotused"] },
  { text: "An urgent fix was found and applied before anybody had read it", relevant: ["cannotexplain"] },
  { text: "A shortlisting tool was brought in to save the manager time", relevant: ["bias"] },
  { text: "Artwork and sample text were dropped into a customer deliverable", relevant: ["iprisk"] },

  /* ---- the mixed track ----
     Deliberately flat and unhelpful about the domain. Everywhere else the
     recent-change line narrows the search; here it is one more thing that
     could belong to any of the four, which is the point of the track. */
  { text: "Two people were editing the same folder while one of them was away", relevant: ["syncnotransom"] },
  { text: "The wireless was consolidated onto one band to tidy it up", relevant: ["bandnotfault"] },
  { text: "A machine came back from a repair and was put straight back on the desk", relevant: ["clocknotpassword"] },
  { text: "Nobody has looked at what is on that drive for two years", relevant: ["diskfullnotinfection"] },
  { text: "A machine was bought from a retail shop when stock ran out", relevant: ["editionnotfault"] },
  { text: "Somebody fixed something at the end of a Friday and went home", relevant: ["changenotbug"] },
  { text: "The finance year rolled over while the office was shut", relevant: ["licencenotcrash"] },
  { text: "Two people with almost the same name are on the payroll", relevant: ["leavernotfault"] },
  { text: "A machine was set up at somebody's house before it came in", relevant: ["dnsnotnetwork"] },
  { text: "A bag was left on a train on the way to a client site", relevant: ["unencryptednotloss"] },
  { text: "The equipment was moved into the cupboard when the office was reorganised", relevant: ["heatnotsoftware"] },
  { text: "A batch of devices was kept on rather than replaced, to save money", relevant: ["eolnotfault"] },

  { text: "It has been left on the van charger overnight, every night, for two years", relevant: ["swollen"] },
  { text: "A document sync client was rolled out to this department", relevant: ["startupapp"] },
  { text: "Driver updates went out with last month's patch cycle", relevant: ["driverbad", "devicecode10"] },
  { text: "This user has been keeping a lot of video on the machine", relevant: ["diskfull"] },
  { text: "A new cumulative update was released a fortnight ago", relevant: ["updateloop"] },
  { text: "This account was migrated from the old domain last year", relevant: ["profilecorrupt"] },
  { text: "Somebody worked through a tuning guide on this machine", relevant: ["servicedisabled", "pagefile"] },
  { text: "The machine was set up by a contractor rather than from the image", relevant: ["pagefile", "servicedisabled"] },
  { text: "A colleague installed some software they found online", relevant: ["thirdparty"] },
  { text: "There have been several power cuts in this part of the building", relevant: ["sysfiles"] },
];

/* ---------------- parts catalogue ----------------
   The build tile. Every part is real enough to reason about: it either
   physically fits and electrically works, or it does not. Price is a
   second, separate gate. */
const CATALOGUE = {
  ram: [
    { id: "M-1", name: "8GB DDR4-2666 UDIMM", price: 34, spec: { type: "DDR4", speed: 2666, cap: 8 } },
    { id: "M-2", name: "8GB DDR4-3200 UDIMM", price: 41, spec: { type: "DDR4", speed: 3200, cap: 8 } },
    { id: "M-3", name: "16GB DDR4-3200 UDIMM", price: 66, spec: { type: "DDR4", speed: 3200, cap: 16 } },
    { id: "M-4", name: "8GB DDR5-4800 UDIMM", price: 58, spec: { type: "DDR5", speed: 4800, cap: 8 } },
    { id: "M-5", name: "8GB DDR4-2666 SODIMM", price: 36, spec: { type: "DDR4", speed: 2666, cap: 8, form: "SODIMM" } },
    { id: "M-6", name: "32GB DDR4-3200 UDIMM kit", price: 148, spec: { type: "DDR4", speed: 3200, cap: 32 } }
  ],
  psu: [
    { id: "P-1", name: "450W 80+ Bronze ATX", price: 52, spec: { watts: 450, pcie: 1, form: "ATX" } },
    { id: "P-2", name: "650W 80+ Bronze ATX", price: 79, spec: { watts: 650, pcie: 2, form: "ATX" } },
    { id: "P-3", name: "850W 80+ Gold ATX", price: 139, spec: { watts: 850, pcie: 4, form: "ATX" } },
    { id: "P-4", name: "1200W 80+ Platinum ATX", price: 289, spec: { watts: 1200, pcie: 6, form: "ATX" } },
    { id: "P-5", name: "500W 80+ Bronze SFX", price: 88, spec: { watts: 500, pcie: 1, form: "SFX" } },
    { id: "P-6", name: "600W 80+ Gold SFX", price: 124, spec: { watts: 600, pcie: 2, form: "SFX" } },
    { id: "P-7", name: "750W 80+ Platinum SFX", price: 178, spec: { watts: 750, pcie: 3, form: "SFX" } }
  ],
  drive: [
    { id: "D-1", name: "500GB SATA SSD", price: 39, spec: { iface: "SATA", cap: 500 } },
    { id: "D-2", name: "1TB SATA SSD", price: 62, spec: { iface: "SATA", cap: 1000 } },
    { id: "D-3", name: "2TB SATA SSD", price: 118, spec: { iface: "SATA", cap: 2000 } },
    { id: "D-4", name: "1TB NVMe M.2 SSD", price: 71, spec: { iface: "NVMe", cap: 1000 } },
    { id: "D-5", name: "1TB 7200rpm SATA HDD", price: 44, spec: { iface: "SATA", cap: 1000, rpm: 7200 } },
    { id: "D-6", name: "4TB SATA SSD", price: 249, spec: { iface: "SATA", cap: 4000 } }
  ],
  fan: [
    { id: "F-1", name: "Replacement CPU cooler, LGA1200/AM4, 95W TDP", price: 24, spec: { socket: "both", tdp: 95, height: 150 } },
    { id: "F-2", name: "Low-profile CPU cooler, LGA1200/AM4, 65W TDP", price: 19, spec: { socket: "both", tdp: 65, height: 58 } },
    { id: "F-3", name: "Tower CPU cooler, LGA1200/AM4, 150W TDP", price: 44, spec: { socket: "both", tdp: 150, height: 165 } },
    { id: "F-4", name: "240mm AIO liquid cooler, 250W TDP", price: 118, spec: { socket: "both", tdp: 250, height: 52, aio: true } },
    { id: "F-5", name: "Replacement CPU cooler, LGA1700 only, 95W TDP", price: 26, spec: { socket: "LGA1700", tdp: 95, height: 150 } },
    { id: "F-6", name: "Low-profile CPU cooler, LGA1200/AM4, 95W TDP", price: 31, spec: { socket: "both", tdp: 95, height: 59 } },
    { id: "F-7", name: "Low-profile CPU cooler, LGA1200/AM4, 125W TDP", price: 47, spec: { socket: "both", tdp: 125, height: 55 } }
  ],
  gpu: [
    { id: "G-1", name: "Entry GPU, 75W, no aux power, half-height", price: 119, spec: { watts: 75, aux: 0, length: 168 } },
    { id: "G-2", name: "Mid GPU, 170W, 1× 8-pin", price: 289, spec: { watts: 170, aux: 1, length: 242 } },
    { id: "G-3", name: "High GPU, 285W, 2× 8-pin", price: 549, spec: { watts: 285, aux: 2, length: 304 } },
    { id: "G-4", name: "Workstation GPU, 130W, 1× 8-pin", price: 449, spec: { watts: 130, aux: 1, length: 267 } },
    { id: "G-5", name: "Flagship GPU, 450W, 3× 8-pin", price: 1099, spec: { watts: 450, aux: 3, length: 336 } },
    { id: "G-6", name: "Short-length GPU, 130W, 1× 8-pin", price: 319, spec: { watts: 130, aux: 1, length: 172 } },
    { id: "G-7", name: "Short-length GPU, 170W, 1× 8-pin", price: 379, spec: { watts: 170, aux: 1, length: 178 } }
  ],
  /* The small-parts bin. Four faults order out of here and each one needs a
     different thing from it, which is why the wrong answers are all real
     parts a technician might grab. */
  cable: [
    { id: "C-1", name: "SATA data cable, straight, 45cm", price: 4, spec: { kind: "sata-data" } },
    { id: "C-2", name: "SATA data cable, right-angle, 30cm", price: 5, spec: { kind: "sata-data" } },
    { id: "C-3", name: "SATA power splitter", price: 6, spec: { kind: "sata-power" } },
    { id: "C-4", name: "M.2 mounting screw kit", price: 3, spec: { kind: "m2-screw" } },
    { id: "C-5", name: "M.2 heatsink with thermal pads", price: 11, spec: { kind: "m2-heatsink" } },
    { id: "C-6", name: "Front panel power switch and lead", price: 7, spec: { kind: "fp-switch" } },
    { id: "C-7", name: "Case fan, 120mm, 3-pin", price: 9, spec: { kind: "case-fan" } }
  ],
  /* Boards. A board is the one order on this track where three separate
     things all have to line up at once — the socket the processor sits in,
     the memory already in the machine, and the shape that bolts into the
     case they have got. Get any one wrong and the parcel is useless, which
     is exactly the lesson: you cannot order a motherboard from a symptom,
     only from a specification you went and read. */
  mobo: [
    { id: "MB-1", name: "LGA1200 ATX board, DDR4, 4 DIMM slots", price: 109,
      spec: { socket: "LGA1200", ram: "DDR4", form: "ATX" } },
    { id: "MB-2", name: "LGA1200 microATX board, DDR4, 2 DIMM slots", price: 84,
      spec: { socket: "LGA1200", ram: "DDR4", form: "microATX" } },
    { id: "MB-3", name: "AM4 ATX board, DDR4, 4 DIMM slots", price: 115,
      spec: { socket: "AM4", ram: "DDR4", form: "ATX" } },
    { id: "MB-4", name: "AM4 microATX board, DDR4, 2 DIMM slots", price: 88,
      spec: { socket: "AM4", ram: "DDR4", form: "microATX" } },
    { id: "MB-5", name: "LGA1700 ATX board, DDR5, 4 DIMM slots", price: 189,
      spec: { socket: "LGA1700", ram: "DDR5", form: "ATX" } },
    { id: "MB-6", name: "LGA1700 microATX board, DDR4, 4 DIMM slots", price: 132,
      spec: { socket: "LGA1700", ram: "DDR4", form: "microATX" } },
    { id: "MB-7", name: "AM4 mini-ITX board, DDR4, 2 DIMM slots", price: 121,
      spec: { socket: "AM4", ram: "DDR4", form: "mini-ITX" } },
    { id: "MB-8", name: "LGA1200 ATX workstation board, DDR4, dual NIC, 10 SATA", price: 279,
      spec: { socket: "LGA1200", ram: "DDR4", form: "ATX", pro: true } }
  ],
  cmos: [
    { id: "B-1", name: "CR2032 coin cell", price: 3, spec: { kind: "CR2032" } },
    { id: "B-2", name: "CR2016 coin cell", price: 3, spec: { kind: "CR2016" } },
    { id: "B-3", name: "CR2032 coin cell, 5-pack", price: 9, spec: { kind: "CR2032", pack: 5 } }
  ]
};
export { CATALOGUE };

/* Shipping is the second half of the budget lesson: the right part sent
   the wrong way is still the wrong answer. */
export const SHIPPING = [
  { key: "standard", label: "Standard (3–5 days)", price: 0 },
  { key: "next-day", label: "Next business day", price: 22 },
  { key: "overnight", label: "Overnight, before 9am", price: 65 }
];

function pad(n) { return n < 10 ? "0" + n : "" + n; }
export function hhmm(sec) { return pad(Math.floor(sec / 3600) % 24) + ":" + pad(Math.floor(sec / 60) % 60); }
export function dayName(i) {
  return ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][((i % 5) + 5) % 5];
}

/* Deal distinct fault + org pairings so no two tickets in a session open
   the same way. */
export const TRACKS = {
  winos: { key: "winos", where: "the tool you opened \u2014 its output read literally \u2014 and the scope panel, which says whether this is the machine, the profile, or the whole floor",
    label: "Windows & OS troubleshooting", faults: WINOS_FAULTS,
    blurb: "The only track with nothing to put your hands on. An operating system is not a thing in a room, so what replaces the bench is the tools — and the skill is knowing which one answers the question. Scope it, pick the tool, then reach for the SMALLEST remedy that works. Reimaging is refused as disproportionate on every ticket here." },
  osdeploy: { key: "osdeploy", where: "what this machine actually IS \u2014 its edition, its architecture, how it was installed \u2014 against what the work needs it to be",
    label: "Choosing and deploying an OS", faults: OSDEPLOY_FAULTS,
    blurb: "Ten calls where what was delivered cannot do what was asked for. Decide which of four things it is — the edition, the way it was installed, the platform itself, or nothing at all — then pick the install path. One ticket's right answer is handing the quote back." },
  winsettings: { key: "winsettings", where: "the one settings page that answers it, and the eleven others, all of which will show you something perfectly true",
    label: "Windows settings, and the client's network",
    faults: WINSETTINGS_FAULTS,
    blurb: "Twelve calls where nothing is broken. Every one of these machines is working perfectly and configured wrongly, and the whole track is the difference between those two sentences. Open the page that answers it — one of twelve, and the other eleven all show you something true — then read what the setting MEANS rather than whether it looks unusual. Six sit on configuring Windows and six on the client's own networking." },
  unixdesk: { key: "unixdesk", where: "the platform's own tools \u2014 System Settings, Console and Disk Utility on the Mac; df, systemctl, journalctl and the file's own permissions on Linux",
    label: "macOS and Linux desktops", faults: UNIXDESK_FAULTS,
    blurb: "Twelve calls on the two platforms a Windows technician guesses at. Nobody fails these objectives by not having heard of Time Machine — they fail by reaching for whatever fills the same slot in Windows and being confidently wrong about what it does. Every wrong answer offered here is a real Windows habit, applied where it does damage rather than nothing. Six on macOS, six on the Linux desktop." },
  appcloud: { key: "appcloud", where: "the vendor's stated requirements against the machine's own figures, the installer's log read from the end backwards, and the tenant's licence and account panels",
    label: "Installing applications, and the cloud suite",
    faults: APPCLOUD_FAULTS,
    blurb: "Twelve calls where requirements turns out to be plural. Six installations that met the number on the vendor's front page and failed one of the other three requirements the objective names — the operating system, how the software was distributed, or the business it landed in. Then six on the cloud suite, which almost never returns an error: it returns a quieter, smaller, entirely plausible version of the product, and every one of those gets reported as broken software." },
  physsec: { key: "physsec", where: "the door log, what the cameras cover and for how long, who is in which group, the asset register, and the erasure record",
    label: "Security measures, and disposing of kit", faults: PHYSSEC_FAULTS,
    blurb: "Twelve calls where the control exists and does not work. There is a camera — pointed at the door nobody uses, recording over itself every seventy-two hours. There is multi-factor — delivered by text to a number a stranger had transferred in four minutes. The drives were wiped — formatted, which removes the index and leaves the data. Six on what a measure actually prevents, six on what happens to kit when it leaves the building." },
  winsec: { key: "winsec", where: "the two sets of permissions side by side, the account and policy panels, and what the standard build ships with already switched on",
    label: "Windows security settings, and hardening", faults: WINSEC_FAULTS,
    blurb: "Twelve calls where the setting is already there. BitLocker is on and the data left on a USB stick. The password policy is enforced and every password is the season and the year. There is a lockout policy, on the domain accounts, and the spray went at the local ones. Six on the settings themselves — permissions, UAC, accounts, encryption — and six on the posture the standard build ships with, which is where the size of the next incident is decided." },
  malware: { key: "malware", where: "what is running and what it is talking to, a scan taken from OUTSIDE the running system, the backups, and the restore points",
    label: "Malware, and getting rid of it", faults: MALWARE_FAULTS,
    blurb: "Twelve calls, split the way the exam splits them. Six on what it IS — because ransomware announces itself, a keylogger never will, and a rootkit's whole design is that the machine reports itself clean. Then six on the removal, where the answer is not chosen but BUILT: the seven steps in order, with quarantine second and System Restore disabled before you clean, because a restore point holds malware as faithfully as it holds anything else." },
  wireless: { key: "wireless", where: "the network's security mode and cipher, what is associated and what each of those can actually speak, and the router's own administration page, log and port map",
    label: "Wireless security, and the SOHO router", faults: WIRELESS_FAULTS,
    blurb: "Twelve calls behind one box, because in a small business that is the whole network — router, firewall, wireless and switch, configured once, quickly, years ago. Two ideas the track repeats until they stick: hiding the network name is not encryption, and the oldest client on site decides the security of everything else unless you put it somewhere on its own." },
  socialweb: { key: "socialweb", where: "the message with its headers, what the caller asked for and how they created the urgency, and in the browser what is installed, what it is permitted to do, and what the page is loading",
    label: "Social engineering, and the browser", faults: SOCIALWEB_FAULTS,
    blurb: "Twelve calls where somebody did something entirely ordinary — answered a phone, held a door, clicked the first search result — and every wrong remedy on offer is a version of blaming them for it. Six on the attacks themselves, where channel and target are what separate them and what decide the fix. Six in the browser, where most of the doing happens." },
  mobilesec: { key: "mobilesec", where: "whether the device is enrolled and what may therefore be done to it, what the user agreed to in writing, and what each application is permitted to reach",
    label: "Mobile devices — securing them, and when they go wrong",
    faults: MOBILESEC_FAULTS,
    blurb: "Twelve calls on a device that is usually not yours. It goes home, it has somebody's children on it, and “we can wipe it” is only true if somebody agreed to that in writing before the phone was lost — which is the actual content of this objective, the technical part being the easy half. Then six where it has already gone wrong, and every symptom on the list has a boring explanation that is usually right." },
  mobileapp: { key: "mobileapp", where: "the handset's own figures \u2014 free storage, battery health, consumption per application \u2014 and then the case, the radios, and the account behind it",
    label: "Mobile OS and application problems", faults: MOBILEAPP_FAULTS,
    blurb: "Twelve calls where the boring answer is usually the right one, and that is the whole difficulty. A factory reset is offered on every one of these, it would work on most of them, and it is wrong on all of them — because it costs the customer their evening, their photographs if the backup was not what they thought, and any chance of knowing what it was." },
  pcsec: { key: "pcsec", where: "what has been granted permission, what was installed and when, and the four places an infection leaves something behind: the proxy, the hosts file, the DNS servers and the trusted root store",
    label: "PC security problems", faults: PCSEC_FAULTS,
    blurb: "Twelve calls where the symptom has an innocent twin. Renamed files are ransomware or a sync conflict. Pop-ups are malware or a permission somebody granted. Update failures are an infection or a setting. What is graded is telling them apart on evidence — because treating every one as serious stops a department for nothing, and treating every one as ordinary loses a day of the business." },
  docchange: { key: "docchange", where: "the record itself \u2014 the ticket, the asset register, the article, the diagram \u2014 and for a change, what was raised, approved, done, and told to whom",
    label: "Documentation, and change management", faults: DOCCHANGE_FAULTS,
    blurb: "Twelve calls in the domain students skip, which is the domain that decides whether anything in the other three survives contact with a second technician. Every diagnosis is worth what the record of it is worth, and every fix is worth what the ability to undo it is worth. Six on the record, six on the change process — and the change tickets are BUILT in order, because a risk analysis after the change is a post-mortem." },
  backup: { key: "backup", where: "the job log, what is actually IN the backup set, where the copies physically are, how long they are kept, and whether a restore has ever once been performed",
    label: "Backup and recovery", faults: BACKUP_FAULTS,
    blurb: "Twelve calls that all come down to one sentence: nobody wants a backup, they want a RESTORE, and the backup is only the half you can watch happening. Every organisation here has been doing that half faithfully for years and is finding out today that it cannot do the other one. The question this track keeps asking is not “is it backed up” — it is “what happens if we restore it right now, and how long does it take”." },
  safetyenv: { key: "safetyenv", where: "what protective equipment is present and actually connected, the safety data sheet for what is really on the bench, and the room's own temperature, air and power",
    label: "Safety, and the room the equipment is in", faults: SAFETYENV_FAULTS,
    blurb: "The two objectives students revise last, and the two where being wrong costs something that cannot be put back. Six safety calls, BUILT in order — because a safety procedure with the right steps in the wrong sequence describes an accident — and six on the room, where identical equipment fails three times as often in one place and it has read as unreliable hardware for years." },
  policycomms: { key: "policycomms", where: "what the policy and the licence actually say, the custody record, and what the customer was told and when",
    label: "Policy, licensing, and how you behave", faults: POLICYCOMMS_FAULTS,
    blurb: "The one pair of objectives where the technical answer is never the answer. Six on policy — what to do when you find something you should not have found, what a licence actually permits, where regulated data may sit — and six on conduct, which is not manners but a set of named, teachable behaviours with predictable failure modes. The prohibited-content ticket is built in order, because what you do in the first sixty seconds decides whether there is a case." },
  scriptai: { key: "scriptai", where: "the script read before it runs and what it was pointed at, the session and access records, and what the assistant produced held against the vendor's own documentation",
    label: "Scripting, remote access, and AI", faults: SCRIPTAI_FAULTS,
    blurb: "Three objectives with one thing in common: tools that multiply whatever you give them. A script is one decision applied everywhere, instantly — which is why the objective asks about unintended consequences by name. Most remote access faults are an access somebody opened for a good reason and nobody ever closed. And a model that produces a fluent, confident, completely wrong command is not malfunctioning; that is the failure mode of the technology." },
  mixed: { key: "mixed", where: "whichever ONE cheap check would rule a whole domain out — the clock, the free space, the edition, the change record — read against what the caller actually claimed",
    label: "Mixed calls — you are not told which domain", faults: MIXED_FAULTS,
    blurb: "The only track here that does not tell you where to look. Every other exercise announces its objective before you have read a word of the call, which is right for learning one objective and wrong for everything else. Twelve calls, one from each corner of the exam, and EVERY ONE of them presents as one domain and lives in another — files renamed and unopenable that are a sync client, an application crashing that is an unrecorded change, a machine that will not sign in because a leaver process ran correctly against the wrong person. Two things are graded here that are graded nowhere else: what it presented as, and where it actually lives. Half the bench is instruments from domains this call has nothing to do with, and every one of them returns something true — ruling a domain out counts for as much as ruling one in." },
  cmdline: { key: "cmdline", where: "the output of the command you ran, from the TOP rather than the bottom",
    label: "The command line", faults: CMDLINE_FAULTS,
    blurb: "Ten calls settled at a prompt. Pick the right command out of eleven real ones, then read what its output ACTUALLY says — because a repair that worked, a scan that never ran and a policy that was filtered out all look like success at the bottom of the screen." }
};

/* `keep` narrows which faults may be dealt. It exists for the two tracks
   that carry two objectives — a mobile ticket is 1.3 or 5.4 depending on the
   fault, a cloud ticket 4.1 or 4.2 — so that a student who picked an
   objective in the navigation is given tickets on THAT objective rather than
   on whatever the seed happened to turn up. Omitted, nothing is filtered and
   the deal is byte-for-byte what it always was. */
/* A per-track offset, so two tracks dealt from the same session seed do not
   deal in step with each other.

   This WAS a table — `{ winos: 181, osdeploy: 197, cmdline: 211 }[track]` —
   in two places, and a table keyed by track is the failure this build keeps
   repeating: add a track, forget the table, and the lookup returns undefined,
   the arithmetic returns NaN, and every ticket on the new track is the same
   ticket. Nothing throws. Derived from the track's own name instead, so a
   track added next year needs no edit here and cannot be forgotten. */
function trackOffset(track, salt) {
  if (!track) throw new Error("dealFaults: no track named.");
  var h = salt;
  for (var i = 0; i < track.length; i++) h = (h * 33 + track.charCodeAt(i)) >>> 0;
  return h % 100003;
}

export function dealFaults(seed, track, keep) {
  var r = R(mulberry32(seed * 2654435761 + trackOffset(track, 5381)));
  var pool = [];
  TRACKS[track].faults.filter(function (f) { return !keep || keep(f); }).forEach(function (f) {
    ORGS.forEach(function (o) { pool.push({ fault: f, org: o }); });
  });
  // one ticket per fault key, so all seven fault types are reachable and
  // the five dealt are always distinct
  var byFault = {};
  r.shuffle(pool).forEach(function (p) { if (!byFault[p.fault.key]) byFault[p.fault.key] = p; });
  return r.shuffle(Object.keys(byFault).map(function (k) { return byFault[k]; }));
}
export function dealHardware(seed) { return dealFaults(seed, "hardware"); }

export function buildTicket(seed, slot, track, keep) {
  track = track || "winos";
  var G_assetRecord;
  var rng = mulberry32(seed * 7919 + slot * 104729 + trackOffset(track, 7573));
  var r = R(rng);
  /* Modulo the deal's own length rather than a hard five. Unfiltered every
     track deals ten or more, so slots one to five index the same five
     tickets they always did; filtered to one objective a track can offer
     fewer, and a hard five would have indexed off the end of the list. */
  var deal = dealFaults(seed, track, keep);
  var hand = deal[(slot - 1) % deal.length];
  var fault = hand.fault;
  var org = hand.org;
  var tier = TIERS[org.tier];

  var caller = (function () {
    var f = r.pick(FIRST), l = r.pick(LAST), role = r.pick(ROLES);
    return { name: f + " " + l, title: role.title, dept: role.dept, savvy: role.savvy };
  })();

  /* Spec the machine coherently. A small-form-factor box does not ship with a
     650W supply and a 125W processor — building it that way produced tickets
     with no correct answer, because no real part fits an unreal machine. */
  var caseType = r.pick(["mid tower", "small form factor"]);
  var sff = caseType === "small form factor";
  var asset = {
    tag: "WS-" + r.pick(["FIN", "OPS", "ENG", "ADM", "CLI"]) + "-" + r.int(1000, 9999),
    age: r.int(2, 6),
    cpuTdp: sff ? r.pick([65, 95]) : r.pick([65, 95, 125]),
    socket: r.pick(["LGA1200", "AM4"]),
    ramType: "DDR4",
    ramSpeed: r.pick([2666, 3200]),
    ramCap: r.pick([8, 16]),
    psuWatts: sff ? r.pick([400, 450, 500]) : r.pick([450, 500, 650]),
    caseType: caseType,
    driveCap: r.pick([500, 1000]),
    driveIface: r.pick(["SATA", "NVMe"])
  };
  asset.caseMaxGpu = asset.caseType === "small form factor" ? 200 : 320;
  asset.caseMaxCooler = asset.caseType === "small form factor" ? 60 : 170;
  /* The measured peak is what the meter says the machine actually pulls, not
     what the old unit was labelled. This is the number the replacement has to
     clear, and it is deliberately close to the fitted supply's rating —
     which is why the supply is dying. */
  asset.peakDraw = Math.round(asset.psuWatts * (0.92 + rng() * 0.14));
  /* The failed card's own draw. A service call replaces like with like; it is
     not an opportunity to fit a flagship on the customer's invoice. */
  asset.gpuWatts = sff ? r.pick([75, 130]) : r.pick([75, 130, 170]);

  /* ---- urgency, and the tier it lands on ---- */
  /* How badly a fault hurts is a property of the site, not the part. A dead
     supply on the only machine that drives the label printer stops the line;
     the same fault on a spare at the next desk is an annoyance. The fault
     sets the typical severity, the site moves it, and the reason is shown so
     the student can see why the shipping call differs between two identical
     faults. */
  var STOPS = ["psu", "video", "cable", "apipa", "vlan", "gateway", "mdm", "digitizer",
    "vmram", "virtext", "licence", "printer", "phonemail", "wastepad", "fuser", "lapbatt", "lapssd", "backlight", "panel",
    "lapboard", "gpuart", "partialbl", "pumpfail", "noconnect", "open", "short",
    "pgdelay", "revpolarity", "circuitload", "brownout", "psufan", "frontpanel", "m2loose",
    "wrongsubnet", "portsec", "nicoff", "swollen", "profile", "mfa", "timedrift", "slowcloud", "mobiledns", "laptopvpn",
    "member2", "raid0", "nobackup", "foreign", "chipreset", "airlock",
    "queuestuck", "sharedoffline", "dhcpprinter", "portblocked", "traymedia",
    "neutralshare", "genset", "wrongslot", "cachedirty", "backplane", "vpnprinter",
    /* A machine that will not start at all, and an outlet that tests correct
       while having no ground behind it. Both stop the job dead. */
    "voltselector", "bootlegground",
    "diskfull", "thirdparty", "sysfiles", "dimmspeed", "gpuseat", "loop", "lapbios", "lapdisplaycable", "poeport", "labelswap", "fibrescratch", "dockdisplay"];
  var HALFWAY = ["drive", "thermal", "duplicate", "patch", "dns", "battery", "port", "storage",
    "vdi", "quota", "sync", "wifi", "vdicable", "syncdisk",
    "pickup", "encoder", "capping", "head", "belt",
    "lapram", "lapkbd", "driver", "projector",
    "lapthermal", "lapdc", "laptrack", "duplexjam", "exitjam", "regskew",
    "gearnoise", "platen", "feedenc", "ijfeed", "deadcolumn", "lampdim",
    "crossed", "longrun", "punchmiss", "split", "untwist", "revpair", "wrongcat",
    "railsag", "openground", "upsbattery", "upsoverload", "esdstatic", "stripchain",
    "gpufan", "nvmethermal", "duplex", "proxy", "speaker", "wificall", "backupfail", "snapshot", "backupwin", "region", "printerspool", "vdiprofile",
    "member1", "rebuildstall", "spareidle", "smallreplace", "bbu",
    "sepwear", "cleanblade", "tonerlow", "trayguide", "wrongmedia",
    "headstrike", "waterink", "carriagerail",
    "lapfan", "lapspeaker", "lapwebcam", "refresh", "burnin", "hdcp", "colourprofile",
    "emi", "bendradius",
    "wrongdriver", "spooler", "securedprint", "scanemail", "scanfolder", "discovery",
    "finishing", "ipconflict", "scansize",
    "surgedead", "psuwrongform", "upsselftest", "expandwrong", "rebuildslow",
    "psufanseized", "upsbypass", "upswaveform",
    "plugstrain", "solidplug", "staplecrush", "plenumjacket",
    "printquota", "sleepdrop", "ownport",
    "lappipeloose", "lapspeakerloom", "lapbatthealth", "lapadaptive", "lappowerplan",
    /* A port shut down, a cable that has failed, and a wireless network that
       will not carry a print job: all three stop the work dead. */
    "portdisabled", "usbfailed", "apisolation",
    "raidslow", "printpower", "scanstore", "backupdisk",
    "startupapp", "driverbad", "updateloop", "profilecorrupt", "servicedisabled",
    "pagefile", "devicecode10", "ramslot", "cpupaste", "fanheader", "dnsold", "hosts", "wifiband", "mtu"];
  var band = STOPS.indexOf(fault.key) !== -1
    ? r.pick(["down", "down", "down", "degraded"])
    : HALFWAY.indexOf(fault.key) !== -1
      ? r.pick(["degraded", "degraded", "down", "annoyance"])
      : r.pick(["annoyance", "annoyance", "degraded", "degraded", "down"]);
  var urgency = URGENCY[band];
  var URGENCY_WHY = {
    down: ["It is the only machine that drives the label printer.",
      "The whole of dispatch works off this one terminal.",
      "It runs the booking system and there is no second copy.",
      "Reception cannot check anyone in without it."],
    degraded: ["There is a spare at the next desk, but it is slower and shared.",
      "They can work off a laptop for now, badly.",
      "One person is blocked and the rest have found a way round it.",
      "The work is getting done, just at half the pace."],
    annoyance: ["It is a spare machine nobody depends on today.",
      "The user has a second machine and mostly uses that one.",
      "It only matters at month end, and that is three weeks away.",
      "Everyone has stopped mentioning it and started living with it."]
  };
  var urgencyWhy = r.pick(URGENCY_WHY[band]);

  /* ---- the caller's account, distorted ---- */
  var dKey = r.pick(Object.keys(DISTORTIONS));
  var distortion = DISTORTIONS[dKey];
  var trueObservation = fault.observable;
  var trueDay = r.int(0, 4);
  /* On the "nothing changed" ticket the change record has to actually hold
     the change, or the caller's omission is not an omission and the student
     has nothing to find. On the other three distortions the recent change is
     allowed to be unrelated — most changes are. */
  var causal = CHANGES.filter(function (c) { return c.relevant.indexOf(fault.key) !== -1; });
  /* EVERY FAULT NEEDS AT LEAST ONE CHANGE THAT CAUSED IT. On the "omission"
     distortion the caller leaves the change out, so the change record has to
     hold it — and a fault added without a line here used to hand `undefined`
     to the next statement and take the page down two screens later, with an
     error naming a property rather than the fault that was missing a line.
     If this ever fires again the message says which fault to write one for. */
  if (!causal.length) {
    throw new Error('no recent-change line names the fault "' + fault.key +
      '" — add one to CHANGES with it in `relevant`');
  }
  var change = dKey === "omission"
    ? r.pick(causal)
    : r.pick(causal.concat(CHANGES.filter(function (c) { return c.relevant.indexOf(fault.key) === -1; }).slice(0, 2)));
  var changeIsCause = change.relevant.indexOf(fault.key) !== -1;

  /* A caller names the thing they have already blamed. Some faults write that
     phrase with an article on it and some without, and the template supplies
     one \u2014 which produced "The the wireless password has gone." on every
     ticket whose distortion was a diagnosis. Strip whatever is there and let
     the sentence provide it. */
  var reflex = noArticle(String(fault.wrongReflex || "")
    .replace("gpu", "graphics card").replace("cpu", "processor"));

  var report;
  if (dKey === "diagnosis") {
    report = {
      quote: "The " + reflex + " has gone. It needs replacing. I've seen this before.",
      claimed: "the " + reflex + " has failed",
      buried: trueObservation,
      truth: fault.root
    };
  } else if (dKey === "omission") {
    report = {
      quote: "It just started doing it. Nothing's changed, nothing's different, we haven't touched anything.",
      claimed: "nothing changed before the fault appeared",
      buried: trueObservation,
      truth: change.text + " — which the caller does not think of as a change."
    };
  } else if (dKey === "timing") {
    report = {
      quote: "It's been doing this for months and we've just put up with it. It's got unbearable now.",
      claimed: "the fault has been present for months",
      buried: trueObservation,
      truth: "The logs show the first occurrence on " + dayName(trueDay) + " this week."
    };
  } else {
    report = {
      quote: "I'm calling for " + r.pick(FIRST) + " in " + caller.dept + ". They said it's broken and won't come on. I haven't seen it myself.",
      claimed: "a secondhand account of what the machine is doing",
      buried: trueObservation,
      truth: "The person who actually sat at the machine reports: " + trueObservation + "."
    };
  }
  report.distortion = distortion;

  /* ---- red herrings ---- */
  var herrings = r.some(RED_HERRINGS, 4);

  /* ---- the part that fixes it (hardware track only) ----
     The network track's step four grades a configuration against a
     reachability engine rather than a part against a catalogue, so none of
     the ordering machinery below applies to it. */
  var need = track === "hardware" ? correctPart(fault, asset) : { fits: [], why: {} };

  /* What the asset register knows. Step one needs something to check the
     caller's incidental claims against, or "confirmed" is a coin toss. */
  G_assetRecord = {
    tag: asset.tag,
    age: asset.age + " years old, " + (asset.age >= 4 ? "past" : "inside") + " the refresh window",
    lastService: r.pick(["never serviced", "cleaned and re-pasted 14 months ago",
      "memory upgraded 2 years ago", "moved between sites last summer"]),
    prior: r.pick([
      "Ticket 4821 last year — failed keyboard, replaced under warranty",
      "Ticket 5307 last year — user could not print, driver reinstalled",
      "Ticket 3990 two years ago — monitor swapped after a dead pixel column",
      "No previous tickets against this asset"
    ])
  };

  var G = {
    slot: slot, domain: track, track: track,
    /* Every instrument seeds off this. It moves with the session seed, so a
       shuffle changes the readings and not only the fault. */
    seedBase: (seed * 7919 + slot * 104729) >>> 0,
    org: org, tier: tier, tierKey: org.tier,
    caller: caller, asset: asset, fault: fault,
    urgency: urgency, urgencyWhy: urgencyWhy, report: report,
    change: change, changeIsCause: changeIsCause,
    trueDay: trueDay, herrings: herrings,
    t0: r.int(8, 15) * 3600 + r.int(0, 59) * 60,
    need: need,
    assetRecord: G_assetRecord,
    catalogue: track === "hardware" ? CATALOGUE[fault.partSpec] : [],
    shipping: requiredShipping(urgency, tier)
  };

  /* ---- the Windows and OS track's own payload ---- */
  if (track === "winos") {
    G.winos = buildWinos(r, fault);
    /* Step four on this track opens by asking who is affected — one user,
       this machine, or every machine of the build — and grades the answer
       against this. It was never set, so the comparison was always against
       undefined and all three buttons came back "Not that scope" on all
       twelve tickets. The same shape as the twenty tickets with no correct
       answer in step five, and invisible for the same reason: the control
       carries no choice list, so the answerable check could not see it.
       It throws rather than defaulting, because a default here is a wrong
       answer that looks like a right one. */
    G.osScope = scopeOf(fault);
    if (!SCOPE_OPTIONS.some(function (o) { return o.key === G.osScope; })) {
      throw new Error('buildTicket: winos fault "' + fault.key + '" has scope "' +
        String(G.osScope) + '", which is not one of ' +
        SCOPE_OPTIONS.map(function (o) { return o.key; }).join(", ") +
        ". Step four would grade every answer wrong.");
    }
    /* And the second half of step four, the remedy ladder, which was
       missing in exactly the same way. correctRemedy throws on a fault with
       no remedy, so this cannot come back undefined. */
    G.remedy = correctRemedy(fault);
  }
  if (track === "osdeploy") {
    G.osdeploy = buildOsdeploy(r, fault);
  }
  if (track === "cmdline") {
    G.cmdline = buildCmdline(r, fault);
  }
  if (track === "winsettings") {
    G.winsettings = buildWinsettings(r, fault);
  }
  if (track === "unixdesk") {
    G.unixdesk = buildUnixdesk(r, fault);
  }
  if (track === "appcloud") {
    G.appcloud = buildAppcloud(r, fault);
  }
  if (track === "physsec") {
    G.physsec = buildPhyssec(r, fault);
  }
  if (track === "winsec") {
    G.winsec = buildWinsec(r, fault);
  }
  if (track === "malware") {
    G.malware = buildMalware(r, fault);
  }
  if (track === "wireless") {
    G.wireless = buildWireless(r, fault);
  }
  if (track === "socialweb") {
    G.socialweb = buildSocialweb(r, fault);
  }
  if (track === "mobilesec") {
    G.mobilesec = buildMobilesec(r, fault);
  }
  if (track === "mobileapp") {
    G.mobileapp = buildMobileapp(r, fault);
  }
  if (track === "pcsec") {
    G.pcsec = buildPcsec(r, fault);
  }
  if (track === "docchange") {
    G.docchange = buildDocchange(r, fault);
  }
  if (track === "backup") {
    G.backup = buildBackup(r, fault);
  }
  if (track === "safetyenv") {
    G.safetyenv = buildSafetyenv(r, fault);
  }
  if (track === "policycomms") {
    G.policycomms = buildPolicycomms(r, fault);
  }
  if (track === "scriptai") {
    G.scriptai = buildScriptai(r, fault);
  }
  if (track === "mixed") {
    G.mixed = buildMixed(r, fault);
  }

  /* The tier sets the standing spending authority; the individual job gets a
     figure signed off against it, which is how purchasing actually works. A
     corporate site does not hand a tech $2,600 for a coin cell. Urgency lifts
     it, because a production outage loosens a purse that an annoyance does
     not. */
  G.budget = Math.round(tier.budget * (0.30 + rng() * 0.55) * (1 + (urgency.weight - 1) * 0.18) / 5) * 5;

  /* Sometimes the correct part costs more than the customer has approved.
     That is not a broken ticket, it is the most common hard conversation in
     the job. The answer is neither to overspend nor to fit something that
     does not do the work — it is to go back with the number. */
  /* No track in Core 2 domain 1 orders a part, so there is no part to be
     unable to afford. Kept as an explicit "not applicable" rather than
     deleted, because the approval conversation returns the moment a Core 2
     track does buy something. */
  var affordable = [{ _na: true }];
  var cheapestFit = null;
  G.approval = {
    needed: affordable.length === 0,
    cheapestFit: cheapestFit,
    over: cheapestFit ? cheapestFit.price - G.budget : 0,
    why: affordable.length === 0
      ? "Every part that actually works costs more than " + org.name + " has approved. The cheapest correct option is "
        + cheapestFit.name + " at $" + cheapestFit.price + ", which is $" + (cheapestFit.price - G.budget)
        + " over the ceiling. Fitting something cheaper that does not do the job, or spending their money without asking, are both worse than a five-minute phone call."
      : "The correct part is within what this customer has approved, so no approval call is needed. Order it."
  };
  return G;
}

/* Which catalogue entries actually work in this machine. Returns the set of
   acceptable ids plus the reason each rejected part is wrong, so the build
   tile can explain itself rather than just scoring. */
/* Part names and reflex phrases in this build are written to read naturally
   in a sentence, so some of them carry their own article \u2014 "a battery bonded
   to the chassis", "an address that moved", "the fan". Every template that
   supplies an article has to strip whatever is already there, or the page
   prints "replaced the a battery bonded to the chassis". Exported because
   four separate files had the same bug independently. */
export function noArticle(s) { return String(s || "").replace(/^(the|a|an)\s+/i, ""); }

export function correctPart(fault, asset) {
  var list = CATALOGUE[fault.partSpec];
  var out = { fits: [], why: {} };
  list.forEach(function (p) {
    var s = p.spec, ok = true, why = "";
    if (fault.partSpec === "ram") {
      if (s.form === "SODIMM") { ok = false; why = "SODIMM is the laptop form factor. This is a desktop and the slots are UDIMM."; }
      else if (s.type !== asset.ramType) { ok = false; why = s.type + " will not physically seat in a " + asset.ramType + " slot — the notch is in a different place."; }
      else if (s.cap !== asset.ramCap) { ok = false; why = "The surviving stick is " + asset.ramCap + "GB. Mismatched capacities work, but you lose dual-channel and the customer paid for a matched pair."; }
      else if (s.speed < asset.ramSpeed) { ok = false; why = "Slower than the surviving stick — the pair would run down at " + s.speed + "."; }
    } else if (fault.partSpec === "psu") {
      var peak = asset.peakDraw;
      if (s.form !== "ATX" && asset.caseType !== "small form factor") { ok = false; why = "SFX is the small-form-factor size. It will not mount in a mid tower without a bracket."; }
      else if (asset.caseType === "small form factor" && s.form !== "SFX") { ok = false; why = "An ATX supply will not fit a small-form-factor case."; }
      else if (s.watts < peak * 1.2) { ok = false; why = s.watts + "W against a measured peak of " + peak + "W leaves no headroom. Supplies are rated at their limit, not their comfortable output — that is the fault you were called out for, bought again."; }
      else if (s.watts > peak * 2.2) { ok = false; why = s.watts + "W is more than double anything this machine can draw. It works, and the customer is paying for headroom nobody will ever use."; }
    } else if (fault.partSpec === "drive") {
      if (s.iface !== asset.driveIface) { ok = false; why = s.iface + " does not fit this machine's " + asset.driveIface + " boot device."; }
      else if (s.cap < asset.driveCap) { ok = false; why = "Smaller than the drive being replaced — the image will not fit."; }
      else if (s.cap > asset.driveCap * 2.5) { ok = false; why = "Several times the capacity in use. Fine technically, hard to justify on the invoice."; }
    } else if (fault.partSpec === "fan") {
      if (s.socket !== "both" && s.socket !== asset.socket) { ok = false; why = "Wrong socket — this machine is " + asset.socket + "."; }
      else if (s.tdp < asset.cpuTdp) { ok = false; why = "Rated for " + s.tdp + "W against a " + asset.cpuTdp + "W processor. You would be back next month."; }
      else if (s.height > asset.caseMaxCooler) { ok = false; why = s.height + "mm will not close the side panel on a " + asset.caseType + " (" + asset.caseMaxCooler + "mm clearance)."; }
      else if (s.tdp > asset.cpuTdp * 2.2) { ok = false; why = "Enormously over-specified for a " + asset.cpuTdp + "W processor."; }
    } else if (fault.partSpec === "gpu") {
      var headroom = asset.psuWatts - 150;
      if (s.watts > headroom) { ok = false; why = s.watts + "W against a " + asset.psuWatts + "W supply already feeding the rest of the machine. You would be replacing the supply too, and nobody approved that."; }
      else if (s.length > asset.caseMaxGpu) { ok = false; why = s.length + "mm will not physically fit a " + asset.caseType + " (" + asset.caseMaxGpu + "mm)."; }
      else if (s.watts < asset.gpuWatts * 0.7) { ok = false; why = "Slower than the " + asset.gpuWatts + "W card it replaces. The user's work would get worse, and they will call you again."; }
      else if (s.watts > asset.gpuWatts * 1.6) { ok = false; why = "Substantially faster than the " + asset.gpuWatts + "W card it replaces. A repair restores what they had — an upgrade is a quote, not a service call."; }
    } else if (fault.partSpec === "cable") {
      /* Four different faults order out of this bin, so what counts as the
         right part is a property of the fault rather than of the group. */
      var want = fault.needKind || "sata-data";
      if (s.kind !== want) {
        ok = false;
        why = {
          "sata-data": "The fault is on the data run. This is not a data cable.",
          "m2-screw": "The drive is healthy and seated in the right socket — what it has not got is the screw that holds it down. This is not that screw.",
          "m2-heatsink": "The drive is healthy and it is overheating. Nothing here takes heat out of it.",
          "fp-switch": "The fault is the button on the front of the case. Nothing here is that button.",
          "case-fan": "The fault is which header a case fan is on. Nothing here is a case fan."
        }[want];
      }
    } else if (fault.partSpec === "mobo") {
      /* Socket and memory are hard walls — the wrong one physically cannot
         be made to work. Form factor splits into two different failures: an
         ATX board will not go into a small case at all, while a smaller
         board will bolt into a big one and quietly cost the customer the
         slots they had. Both are wrong; only one of them is obvious. */
      var wantForm = asset.caseType === "small form factor" ? "microATX" : "ATX";
      if (s.socket !== asset.socket) {
        ok = false;
        why = "The processor in this machine is " + asset.socket + ". An " + s.socket +
          " board takes a different processor, and the one you have is not it — you would be " +
          "quoting for a processor as well, which nobody approved.";
      } else if (s.ram !== asset.ramType) {
        ok = false;
        why = "This machine's memory is " + asset.ramType + " and this board takes " + s.ram +
          ". The notch is in a different place, so the sticks in your hand will not seat.";
      } else if (s.form === "ATX" && wantForm !== "ATX") {
        ok = false;
        why = "A full ATX board will not go into a " + asset.caseType +
          ". The standoffs are not there and the rear cut-out is the wrong size.";
      } else if (s.form !== wantForm) {
        ok = false;
        why = "It will bolt in, and it is a smaller board than the one coming out — " +
          "fewer memory slots and fewer expansion slots than the customer had this morning. " +
          "A repair puts them back where they were.";
      } else if (s.pro) {
        ok = false;
        why = "A workstation board with two network ports and ten drive channels, going into a " +
          "machine that uses one of each. It fits and it works, and you are billing for it.";
      }
    } else if (fault.partSpec === "cmos") {
      if (s.kind !== "CR2032") { ok = false; why = "Wrong cell size. The board takes a CR2032."; }
    }
    if (ok) out.fits.push(p.id); else out.why[p.id] = why;
  });
  return out;
}

/* Urgency decides the shipping the customer is entitled to; tier decides
   whether they can have it. Both have to line up. */
export function requiredShipping(urgency, tier) {
  if (urgency.key === "down" && tier.overnightOk) return { key: "overnight", why: "Production is down and this customer's tier supports it. The shipping cost is smaller than another day of lost work." };
  if (urgency.key === "down") return { key: "standard", why: "Production is down, but this customer has no budget for expedited shipping. Say so plainly and offer a loaner or a workaround instead of spending money they have not got." };
  if (urgency.key === "degraded") return { key: tier.shipDefault, why: "They can work around it. Expedited shipping on a machine that still runs is money spent to feel busy." };
  return { key: "standard", why: "Nobody is blocked. Standard shipping, and it goes on the next scheduled visit." };
}

export { RED_HERRINGS, ORGS };
