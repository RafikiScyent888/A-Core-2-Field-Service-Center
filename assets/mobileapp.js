/* =====================================================================
   Field Service Center — Core 2: mobile OS and application problems

   Objective 3.2, "troubleshoot common mobile OS and application issues".

   THIS IS THE OBJECTIVE WHERE THE BORING ANSWER IS USUALLY THE RIGHT ONE,
   AND THAT IS THE WHOLE DIFFICULTY. A phone is slow, hot, will not update,
   will not pair, or has stopped rotating. Every one of those has an
   explanation involving a setting, a full disk or a four-year-old battery,
   and the technician who reaches for a factory reset has fixed it — at the
   cost of the customer's evening, their photographs if the backup was not
   what they thought, and any chance of knowing what it was.

   SO EVERY TICKET HERE GRADES THE SAME DISCIPLINE: find the smallest thing
   that explains ALL of the symptoms, and stop. The factory reset is offered
   on every one of these, it would work on most of them, and it is the wrong
   answer on all of them.

   TWO SPECIFIC TRAPS THE OBJECTIVE'S OWN SYMPTOM LIST SETS.

     STORAGE MASQUERADES AS EVERYTHING. A phone at capacity is slow, cannot
     update its operating system, cannot update its applications, crashes
     apps that cannot write, and has poor battery life because everything
     retries. One cause, five symptoms, and it is the last thing anybody
     checks because it does not feel like a fault.

     AND CONNECTIVITY IS FIVE DIFFERENT RADIOS. Bluetooth, wi-fi, NFC, the
     cellular modem and the short-range file transfer are separate systems
     that fail separately, and "no connection" from a caller means whichever
     one they last tried to use.

   ONE SAFETY LINE, AND IT IS NOT NEGOTIABLE. A swollen battery is not a
   battery-life ticket. It does not get charged, pressed, prised or put in a
   bin, and the machine comes off charge before anything else happens.
   ===================================================================== */

export const CHECKS = [
  { key: "storage", where: "Free storage, and what the pending update actually needs",
    sees: "How full the device is, against the working space an update requires — which is far more than the download.",
    blind: "Nothing much. It is the cheapest check on this objective and the last one anybody runs." },
  { key: "applog", where: "The application — its version, its crash record, and what it wants",
    sees: "Whether it has crashed before, whether it is current, and what minimum OS version it expects.",
    blind: "The rest of the device. An application can be perfectly healthy and unable to run here." },
  { key: "battstats", where: "Battery health, and consumption per application",
    sees: "The cell's actual capacity against its original, and which application is spending it.",
    blind: "The physical state of the cell, which needs eyes on it rather than a number." },
  { key: "physical", where: "The device itself — the case, the screen seating, the back",
    sees: "Swelling, separation and heat, which no diagnostic page will ever report.",
    blind: "Anything about software. It is the check that stops the ticket being a fire." },
  { key: "radios", where: "Which radios are on, what each is connected to, and to how many things",
    sees: "Bluetooth pairings and their limit, the wireless band in use, NFC, and the cellular state — separately.",
    blind: "Which one the caller meant. That has to be asked." },
  { key: "display", where: "Rotation lock, and whether the orientation sensor responds",
    sees: "Whether rotation is switched off, and whether the hardware underneath it is working.",
    blind: "Whether the application supports rotation, which some deliberately do not." },
  { key: "osstate", where: "The operating system version, the pending update, and why it has not installed",
    sees: "What is waiting, and the specific condition it is refusing on.",
    blind: "Whether the update is a good idea, which is a different conversation." },
  { key: "bgrefresh", where: "What applications are permitted to do while nobody is holding the phone",
    sees: "Background refresh and location, per application, which is where battery goes.",
    blind: "Whether they need it. Some genuinely do, and the answer is per application." },
  { key: "cacheuse", where: "How the storage is being used, by application",
    sees: "Which application's cached data has grown to fill the device.",
    blind: "Whether clearing it will stay cleared, which depends on why it grew." },
  { key: "cellular", where: "The cellular connection — signal, network, and the account behind it",
    sees: "Whether the device has service, on which network, and whether the account is in good standing.",
    blind: "Wireless, which is what most callers mean by “no internet”." },
  { key: "caseacc", where: "The case, and anything attached to the device",
    sees: "Thickness, metal content and magnets — the ordinary physical reasons a short-range radio stops working.",
    blind: "Everything electrical. It is a two-second check that resolves a whole category." },
  { key: "accountstate", where: "The account the device is signed into, and its region and standing",
    sees: "Whether the store account can actually install what is being asked for here.",
    blind: "The device's condition. An account problem and a storage problem produce the same message." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "full", label: "The device is at capacity, and that one fact explains all of the symptoms" },
  { key: "appold", label: "The application is behind the operating system it is now running on" },
  { key: "battworn", label: "The cell is simply worn out, and this is an ordinary end of life" },
  { key: "bgdrain", label: "One application is permitted to work in the background and is doing it constantly" },
  { key: "swollen", label: "The cell is swelling, and this stops being a battery-life ticket immediately" },
  { key: "btbusy", label: "The radio is working and already connected to something else" },
  { key: "band", label: "The device cannot see that network because it does not support the band it is on" },
  { key: "nfcblocked", label: "The short-range radio is being blocked by something physically in the way" },
  { key: "rotlock", label: "Rotation is switched off, which is a setting rather than a fault" },
  { key: "updatecondition", label: "The update is refusing on a specific condition, and it says which" },
  { key: "accountwrong", label: "The account cannot install this here, which is not a fault with the device" },
  { key: "cachegrown", label: "One application's cached data has grown until there was no room for anything else" },
  { key: "nothingwrong", label: "The device is behaving normally" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

export const MOBILEAPP_FAULTS = [
  {
    key: "appcrashafterupdate", part: "an application left behind by an OS update", objective: "3.2",
    hint: "One application, from the morning after an overnight update, on a phone where everything else is fine. Ask what version that application is and how it gets onto these devices \u2014 the store updates things and a hand-installed build waits for somebody.",
    check: "applog", reading: "appold",
    root: "The operating system updated overnight and one application has crashed on launch ever since. Its own version is two years old, because the department uses a build that is installed by hand rather than from the store, and it has not been updated to match.",
    observable: "one application crashing immediately on launch, on a device where everything else is fine, since an OS update",
    symptoms: ["It just bounces and closes", "Everything else works",
      "It updated itself overnight"],
    fixes: "Update the application, and where it is installed by hand, find out who owns keeping it current. The operating system moved and the application did not.",
    wrongReflex: "factory reset the phone",
    wrongWhy: "It is offered on every ticket on this objective and it would put back the same old application on the same new operating system, having cost the user their evening.",
    evidence: "One application crashing at launch with a version predating the running operating system, on a device where every store application works",
    prevent: "Get hand-installed applications onto a route that updates them, because an application nobody updates will meet an operating system that has moved",
    blame: "An operating system update that has broken the phone"
  },
  {
    key: "osupdatespace", part: "an update with nowhere to unpack", objective: "3.2",
    hint: "It has failed nine times, in the same way, and two other things are also failing. Ask what all three needed, and note that an update needs several times its download size as working room rather than just its own.",
    check: "storage", reading: "full",
    root: "The operating system update has failed nine times. The device has under a gigabyte free and the update needs several times its download size as working space. The same fact is also why the phone is slow and why two applications will not update.",
    observable: "an OS update failing repeatedly on a device that is also slow and cannot update its applications",
    symptoms: ["It keeps saying update failed", "It's slow as well",
      "There's loads of space, it says 12GB"],
    fixes: "Free real space — offload what is not needed, move the photographs off — and then update. One cause explains all three complaints, which is what makes it worth finding rather than treating each in turn.",
    wrongReflex: "reset the phone and start again",
    wrongWhy: "It would create space, by deleting everything, which is a very expensive way to delete some photographs. And the storage will fill again in six months because nothing about the cause was addressed.",
    evidence: "Free space below what the pending update requires, on a device whose other symptoms are all consistent with being full",
    prevent: "Alert on devices below a free-space threshold, because a full phone presents as five unrelated faults and gets diagnosed five times",
    blame: "An update that keeps failing for no reason"
  },
  {
    key: "osupdatebatt", part: "an update refusing on a condition it has named", objective: "3.2",
    hint: "It stops at the same point every time and the device is telling you why, in a sentence people skim past. Ask what the phone requires to be true throughout an update, and what happens when the user starts it and walks away.",
    check: "osstate", reading: "updatecondition",
    root: "The update will not install and the device is saying why: it needs to be on charge and above a battery threshold. The user starts it, walks away, and the phone drops below the line, so it stops every time at the same point.",
    observable: "an update that begins and stops at the same point on every attempt, on a device with adequate storage",
    symptoms: ["It starts and then just stops", "It's done it four times",
      "There's plenty of space"],
    fixes: "Put it on charge and leave it. Then read the message it has been showing all along — this objective is largely made of conditions the device has already stated.",
    wrongReflex: "download the update again",
    wrongWhy: "The download completed every time; it is the installation that is refusing, on a condition that has nothing to do with the file. Repeating the download is answering a question nobody asked.",
    evidence: "The update refusing on a stated battery-and-charge condition, with storage and network both adequate",
    prevent: "Update fleet devices on charge overnight rather than in the user's hand at lunchtime — the condition is documented and it is entirely avoidable",
    blame: "An update that will not download properly"
  },
  {
    key: "cachegrown", part: "one application that has eaten the device", objective: "3.2",
    hint: "The user's photographs are a small fraction of what is on this phone, so deleting more of them is asking them to give up their memories for somebody else's rubbish. Ask which application holds the storage, and how much of that is its own size.",
    check: "cacheuse", reading: "cachegrown",
    root: "The phone is slow and nearly full. One application accounts for most of the storage — not its own size, but cached data it has never cleared, several years of it. The user's own photographs and documents are a fraction of what is there.",
    observable: "a device at capacity where the user's own files account for a small part of what is stored",
    symptoms: ["I've hardly got anything on it", "I've deleted loads of photos",
      "It's still full"],
    fixes: "Clear that application's cached data, and find out why it grew — usually a setting about offline content that nobody knew was on. Deleting the user's photographs was never going to be enough and they should stop doing it.",
    wrongReflex: "tell them to delete more photos",
    wrongWhy: "They have already deleted things they would rather have kept, and it did not help, because their photographs were never the problem. It is worth saying so before they delete more.",
    evidence: "One application's cached data accounting for the majority of the used storage, against a small footprint of user files",
    prevent: "Show the user where storage is actually going before anybody deletes anything — the by-application view answers this in ten seconds and nobody knows it exists",
    blame: "A phone that is simply too small"
  },
  {
    key: "battworn", part: "a battery at the end of its life", objective: "3.2",
    hint: "Nothing is wrong with this phone. Read the health figure and the age together, ask what a cell does over four years, and then ask what the honest answer to the customer is \u2014 hunting for a culprit application will find nothing, because there is not one.",
    check: "battstats", reading: "battworn",
    root: "The phone is four years old, its cell holds about three-quarters of what it originally did, and it lasts most of a working day rather than two. Nothing is wrong with it. This is what a battery does, and saying so is the ticket.",
    observable: "gradually declining battery life on an older device, with no application consuming anything unusual",
    symptoms: ["The battery's terrible now", "It's been getting worse for months",
      "Something must be draining it"],
    fixes: "Report the health figure, explain what it means, and price a replacement cell against a replacement device. The correct answer here is a boring one and delivering it clearly is the skill.",
    wrongReflex: "hunt for the application that is draining it",
    wrongWhy: "There is not one, and looking for one can absorb an afternoon and end with an innocent application being removed. Gradual decline over months on a four-year-old device is the ordinary explanation and it is right here.",
    evidence: "Battery health well below original capacity with no application showing unusual consumption, and a decline measured in months",
    prevent: "Put battery health on the refresh assessment, so an ageing cell is a planned replacement rather than a support ticket that starts with a hunt",
    blame: "An app that must be draining the battery"
  },
  {
    key: "bgdrain", part: "an application working while nobody is holding the phone", objective: "3.2",
    hint: "It collapsed in a week rather than declining over four years, and the cell reports healthy. That timing rules out wear \u2014 ask what was granted at the same update, and what continuous location does to a device that is meant to be asleep.",
    check: "bgrefresh", reading: "bgdrain",
    root: "Battery life collapsed in a week rather than declining over months, and the cell is healthy. One application was granted background refresh and continuous location at an update, and it has been waking the device every few minutes ever since.",
    observable: "a sudden collapse in battery life over days, on a device whose cell is in good health",
    symptoms: ["It was fine last week", "Now it's dead by lunchtime",
      "I haven't changed anything"],
    fixes: "Restrict that application's background activity and its location permission to what it actually needs. Sudden is the word doing the work here — a cell that is failing does it slowly.",
    wrongReflex: "replace the battery",
    wrongWhy: "The cell is in good health and a new one would be flat by two o'clock instead of by lunchtime. Sudden change with good health points at something the device is doing, not at what it is doing it with.",
    evidence: "A healthy cell against a collapse measured in days, with one application dominating background consumption",
    prevent: "Review what changed when battery life changes suddenly — an application update that quietly acquires background location is a common and invisible event",
    blame: "A battery that has suddenly failed"
  },
  {
    key: "swollen", part: "a cell that is swelling", objective: "3.2",
    hint: "The screen is lifting at one corner. Stop treating this as a battery-life question the moment you read that, and ask what is physically happening inside the case and what charging it further would do.",
    check: "physical", reading: "swollen",
    root: "The phone reboots at random and the screen has begun to lift at one corner. The cell inside is swelling. This stopped being a battery-life ticket the moment anybody looked at it, and it is now a safety job.",
    observable: "a device rebooting at random with its screen visibly lifting away from the frame",
    symptoms: ["It keeps restarting itself", "The screen looks a bit funny",
      "It gets hot in my pocket"],
    fixes: "Off charge, out of the pocket, into something that will not burn, and to a proper disposal route. Do not charge it, do not press the screen back down, do not put it in a bin, and do not post it.",
    wrongReflex: "charge it and see if it settles",
    wrongWhy: "A swelling cell is a damaged cell, and charging it is putting energy into something that is already failing. It is also the thing everybody does, because the phone being flat is the visible problem.",
    evidence: "Physical separation of the screen or back panel on a device with random reboots and heat",
    prevent: "Include a physical look in the standard checks for any battery or reboot complaint, because the only instrument that finds this one is your eyes",
    blame: "A phone that has started restarting itself"
  },
  {
    key: "btbusy", part: "a radio that is already busy", objective: "3.2",
    hint: "Bluetooth is on and working perfectly, which is the clue rather than the reassurance. Ask what it is ALREADY connected to and where that thing is \u2014 the car park is within range.",
    check: "radios", reading: "btbusy",
    root: "The headset will not connect. Bluetooth is on and working perfectly, and it is already connected to the car sitting in the car park, which is within range and which the phone prefers because it connected first.",
    observable: "one Bluetooth device refusing to connect while the radio is demonstrably working with another",
    symptoms: ["The Bluetooth's broken", "It won't find my headset",
      "It worked yesterday"],
    fixes: "Disconnect the other device or move out of its range, then pair. If it recurs daily, manage the priority or forget the pairing that keeps winning.",
    wrongReflex: "reset the network settings",
    wrongWhy: "It clears every wireless and Bluetooth pairing on the device, which means re-pairing the car, the watch and the speaker at home. It also works, which is why it gets done, and it costs the user an evening for a radio that was never faulty.",
    evidence: "An active Bluetooth connection to another device, on a phone that reports the radio as working",
    prevent: "Ask what else is paired and in range before touching any settings — proximity is invisible from the phone and obvious the moment somebody looks out of the window",
    blame: "Bluetooth that has stopped working"
  },
  {
    key: "band", part: "a network on a band the device cannot see", objective: "3.2",
    hint: "Two devices out of the whole office, and both of them older. Ask what those two are capable of speaking, and what the wireless was reconfigured to offer, and whether the network still exists from where they are standing.",
    check: "radios", reading: "band",
    root: "The wireless was reconfigured to a single network name on the faster band only. Two older devices support the slower band and nothing else, so from their point of view the office network has stopped existing.",
    observable: "two specific devices unable to see a network that every other device joins normally",
    symptoms: ["The wi-fi's gone on the scanner", "Everyone else is fine",
      "It's not even in the list"],
    fixes: "Enable the band those devices need, or give them their own network name on it. Not in the list is a different symptom from will not connect, and it points straight at this.",
    wrongReflex: "the access point is faulty",
    wrongWhy: "Every other device on the floor is connected to it. A fault that affects two devices and no others is a property of those two devices, and here it is which radio they have.",
    evidence: "The affected devices supporting only the slower band, against a network configured on the faster one only",
    prevent: "Check the oldest devices on site before consolidating wireless bands, because they are the ones with no way to tell you they cannot see it",
    blame: "An access point that has developed a fault"
  },
  {
    key: "nfcblocked", part: "a short-range radio with something in the way", objective: "3.2",
    hint: "It stopped on the day the case changed, and the new case has a metal plate in it for a car mount. Ask what the range of contactless is measured in, and what now sits inside that distance.",
    check: "caseacc", reading: "nfcblocked",
    root: "Contactless payment stopped working when the user changed to a thicker case with a metal plate in it for a magnetic car mount. The radio has a range of a couple of centimetres and the plate is in the middle of it.",
    observable: "contactless payment failing on a phone whose radio tests as working, since a change of case",
    symptoms: ["It's stopped doing contactless", "It worked with the old case",
      "The shop says it's my phone"],
    fixes: "Take the case off and test. Then choose a case without the plate, or a mount that does not need one. It is a ten-second check and it resolves a whole category of these.",
    wrongReflex: "reset the payment configuration",
    wrongWhy: "It removes the cards and makes the user add them again, which is disruptive, and it changes nothing about a radio being physically blocked. The tell — it started with a new case — was in the first sentence.",
    evidence: "A metal plate in the case over the radio's location, with the function returning when the case is removed",
    prevent: "Ask what changed physically before anything else on a short-range radio complaint — case, mount, screen protector — because the answer is usually in the room",
    blame: "A phone whose contactless payment has stopped working"
  },
  {
    key: "rotlock", part: "rotation that has been switched off", objective: "3.2",
    hint: "The sensor responds and the device is fine, so nothing here is broken. Ask what one control does exactly this, and how easily it is caught by a thumb while scrolling.",
    check: "display", reading: "rotlock",
    root: "The screen will not rotate because rotation lock is on. Somebody caught the control while scrolling. The sensor is fine, the device is fine, and this is a setting.",
    observable: "a screen that will not rotate in any application, on a device whose orientation sensor responds normally",
    symptoms: ["The screen won't turn round any more", "It used to do it",
      "I've restarted it twice"],
    fixes: "Turn rotation lock off, and show the user where the control is, because they will catch it again and it is a two-second fix once you know.",
    wrongReflex: "factory reset the phone",
    wrongWhy: "It would clear the setting, along with everything else on the device, over about three hours. This one is worth including precisely because it is trivial: the reset gets reached for when the technician does not know where to look.",
    evidence: "Rotation lock enabled, with the orientation sensor responding correctly to movement",
    prevent: "Nothing technical — but a two-minute walkthrough of the control panel prevents several of these a year on a fleet of any size",
    blame: "A screen sensor that has stopped working"
  },
  {
    key: "accountwrong", part: "an account that cannot install this here", objective: "3.2",
    hint: "Nothing is wrong with the phone and the message is generic, so the refusal is about entitlement rather than machinery. Ask which account the device is signed into and where that account says it lives.",
    check: "accountstate", reading: "accountwrong",
    root: "The application will not install and the message is generic. The device is signed into an account registered in another country, and what is being asked for is not distributed there. Nothing is wrong with the phone.",
    observable: "one application refusing to install with a generic failure, on a device where everything else installs normally",
    symptoms: ["It just says it can't install", "Everything else installs fine",
      "It's on my colleague's phone"],
    fixes: "Establish which account and which region, and either use a correctly registered account or get the application by a supported route. A generic message and a working device is usually an account problem.",
    wrongReflex: "clear the store cache and try again",
    wrongWhy: "It is the standard remedy for store problems and it is free to try, which is why it is tried five times. It will not change which country the account belongs to.",
    evidence: "The store account registered to a region where the application is not distributed, on a device installing everything else normally",
    prevent: "Set up work devices with correctly registered accounts at build time — a region mismatch surfaces months later as an unexplainable install failure",
    blame: "A phone that will not install applications"
  }
];

export function buildMobileapp(r, fault) {
  var m = {
    device: r.pick(["a company handset", "a personal phone used for work", "a warehouse scanner"]),
    age: r.int(1, 5),
    os: r.pick(["Android 14", "Android 15", "iOS 17", "iOS 18"]),
    free: r.int(1, 12) / 10,
    needGb: r.int(6, 14),
    reportedFree: r.int(9, 18),
    appVer: r.int(2019, 2022),
    health: r.int(71, 82),
    days: r.int(4, 9),
    bgPct: r.int(62, 88),
    attempts: r.int(4, 11),
    battPct: r.int(11, 28),
    threshold: 50,
    cacheGb: r.int(38, 96),
    userGb: r.int(3, 11),
    app: r.pick(["the messaging app", "the maps app", "the streaming app"]),
    lob: r.pick(["StockCount", "SiteVisit", "CaseNotes"]),
    other: r.pick(["the car", "the watch", "the speaker in the kitchen"]),
    region: r.pick(["another country", "a different region"])
  };
  return m;
}

export function output(G) {
  var m = G.mobileapp;
  var out = {
    appcrashafterupdate:
      "The application\n" +
      "  " + m.lob + " version . . : " + m.appVer + " build, installed by hand\n" +
      "  Minimum OS it expects : several versions below what is running\n" +
      "  Crash record  . . . . : every launch since the OS updated\n" +
      "  Store applications  . : all working normally",
    osupdatespace:
      "Storage, against what the update needs\n" +
      "  Free  . . . . . . . . : " + m.free + " GB\n" +
      "  Update needs  . . . . : about " + m.needGb + " GB of working space\n" +
      "  What the phone shows the user : “" + m.reportedFree + " GB of 128 GB used”\n" +
      "  Also failing  . . . . : two application updates, and general responsiveness",
    osupdatebatt:
      "The pending update\n" +
      "  Downloaded  . . . . . : yes, completely, " + m.attempts + " times\n" +
      "  Installation  . . . . : refused\n" +
      "  Reason given  . . . . : battery below " + m.threshold + "% and not connected to power\n" +
      "  Battery at each attempt : about " + m.battPct + "%",
    cachegrown:
      "Storage by application\n" +
      "  " + m.app + " . . . . : " + m.cacheGb + " GB, almost all of it cached data\n" +
      "  Photographs and documents : " + m.userGb + " GB\n" +
      "  Everything else . . . : a few GB\n" +
      "  (the user has been deleting photographs for weeks)",
    battworn:
      "Battery\n" +
      "  Health  . . . . . . . : " + m.health + "% of original capacity\n" +
      "  Device age  . . . . . : " + m.age + " years\n" +
      "  Decline . . . . . . . : gradual, over months\n" +
      "  Consumption by application : nothing unusual anywhere",
    bgdrain:
      "Battery, and what is using it\n" +
      "  Health  . . . . . . . : 96% of original capacity\n" +
      "  Change  . . . . . . . : sudden, about " + m.days + " days ago\n" +
      "  " + m.app + " . . . . : " + m.bgPct + "% of consumption, nearly all background\n" +
      "  Permissions gained at its last update : background refresh, location always",
    swollen:
      "Physical inspection\n" +
      "  Screen  . . . . . . . : lifting at one corner, about 2mm\n" +
      "  Back panel  . . . . . : bowed\n" +
      "  Temperature . . . . . : warm with nothing running\n" +
      "  Reboots . . . . . . . : several a day, at random\n" +
      "  (this is a swelling cell — it is a safety job from here)",
    btbusy:
      "Radios\n" +
      "  Bluetooth . . . . . . : on, working\n" +
      "  Currently connected to : " + m.other + ", in range\n" +
      "  The headset . . . . . : paired, not connected\n" +
      "  Wireless, NFC, cellular : all normal",
    band:
      "Radios, and the network\n" +
      "  These two devices support : the 2.4 GHz band only\n" +
      "  The office network is on  : 5 GHz only, since the reconfiguration\n" +
      "  Visible to these devices  : nothing\n" +
      "  Every other device  . . . : connected normally",
    nfcblocked:
      "The case, and what is attached\n" +
      "  Case  . . . . . . . . : changed " + m.days + " days ago\n" +
      "  Contains  . . . . . . : a metal plate for a magnetic mount\n" +
      "  Plate sits over . . . : the NFC antenna\n" +
      "  With the case off . . : contactless works first time",
    rotlock:
      "Display\n" +
      "  Rotation lock . . . . : ON\n" +
      "  Orientation sensor  . : responds correctly to movement\n" +
      "  Applications tested . : none rotate, all behave identically\n" +
      "  (this is a setting)",
    accountwrong:
      "The store account\n" +
      "  Signed in as  . . . . : an account registered in " + m.region + "\n" +
      "  The application . . . : not distributed to that region\n" +
      "  Message shown . . . . : a generic install failure\n" +
      "  Everything else . . . : installs and updates normally"
  }[G.fault.key];
  return out || "";
}

export function mobileappTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('mobileapp: fault "' + G.fault.key + '" names check "' + G.fault.check +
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
  var m = G.mobileapp;
  return [
    { k: "Device", v: m.device + ", about " + m.age + " years old", bad: false },
    { k: "Operating system", v: m.os + ", current", bad: false },
    { k: "The reflex on offer", v: "a factory reset, which would fix this", bad: true },
    { k: "What it would cost", v: "the customer's evening, and whatever the backup does not hold", bad: true },
    { k: "What is graded", v: "the smallest thing that explains all of the symptoms", bad: false }
  ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "Something is, and it is small. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this shows. " + fault.wrongWhy +
    " Look for the smallest thing that explains ALL of the symptoms, not the first that explains one.";
}

export const MOBILEAPP_FACTS = [
  ["The factory reset is offered on every one of these and is wrong on all of them",
    "It would work on most. It costs the customer an evening, it costs their photographs if the backup was not " +
      "what they thought, and it guarantees nobody ever learns what it was."],
  ["Storage masquerades as everything",
    "A phone at capacity is slow, cannot update its OS, cannot update its applications, crashes apps that cannot " +
      "write, and has poor battery life because everything retries. One cause, five symptoms, checked last."],
  ["Sudden and gradual are different diagnoses",
    "Battery life that collapsed in a week on a healthy cell is something the device is DOING. Battery life that " +
      "declined over months on a four-year-old phone is a battery. The word the caller uses is the finding."],
  ["Connectivity is five separate radios",
    "Bluetooth, wi-fi, NFC, cellular and short-range transfer fail separately and for different reasons. “No " +
      "connection” means whichever one the caller last tried."],
  ["Not in the list is a different symptom from will not connect",
    "A device that cannot SEE a network usually cannot support the band it is on. A device that sees it and " +
      "refuses is a different question entirely."],
  ["Ask what changed physically",
    "A new case, a screen protector, a magnetic mount. Short-range radios have a range of centimetres and the " +
      "answer to a whole category of these is in the room."],
  ["A swollen cell is a safety job, immediately",
    "Off charge, out of the pocket, into something that will not burn, and to a proper disposal route. Not " +
      "charged, not pressed flat, not binned, not posted."]
];
