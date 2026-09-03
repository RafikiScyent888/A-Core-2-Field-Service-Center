/* =====================================================================
   Field Service Center — Core 2: the physical security and disposal bench

   THE SECOND PLACE IN CORE 2 WHERE THE EVIDENCE IS AN OBJECT.

   4.4 and 4.5 were the obvious pair — an earth lead, an extinguisher, a hot
   cupboard. 2.1 and 2.9 are the pair that got missed, and by the same test
   they belong here just as much:

     2.1  A vestibule is two doors and the gap between them. A badge reader
          is a box on a wall with a log behind it. A camera that has already
          overwritten last week is a recorder with a disk in it. You can walk
          up to every one of those.

     2.9  This is the sharper case. "Compare and contrast common data
          destruction and disposal methods" is an objective about what
          physically happens to a piece of media — and the single fact it
          most wants a student to hold is that a degausser does nothing at
          all to solid-state storage. That is a fact about two objects sitting
          on a bench next to each other, and describing it in a paragraph is
          the least memorable way to teach it.

   TWO OF THE TWELVE ARE HONESTLY NOT OBJECTS. A department where everybody
   is an administrator is a permissions state, and a second factor delivered
   by text message is a choice about a protocol. Both answer "nothing here",
   and that is the same design decision the safety bench makes for the
   untrained-technician ticket: the option has to be live somewhere or it
   becomes a giveaway by elimination the first time a student notices it is
   never right.

   The contract is identical to safetymodel.js on purpose — same export
   names, same part shape, same rules — so app.js dispatches between them by
   track rather than carrying two ways of drawing a room.
   ===================================================================== */

const C = {
  door: "#7c868e",
  reader: "#4f5860",
  camera: "#5c666e",
  cage: "#6a736b",
  phone: "#39424a",
  drive: "#7d858c",
  degauss: "#5d6670",
  shredder: "#54606a",
  paperwork: "#c9c3b4",
  trolley: "#5f6a5c",
  mfp: "#8a9199",
  desk: "#8d7f6b"
};

const VISIBLE = "#c98a2a";

/* A rack-mounted or desk-standing box with a vent strip. Shared by the
   recorder and the disposal bin so both read as equipment. */
function boxWithVents(w, h, d) {
  return [
    { shape: "rbox", size: [w, h, d], pos: [0, 0, 0], r: 0.05 },
    { shape: "plate", size: [w * 0.06, h * 0.45, 0.06], pos: [-w * 0.28, 0, d / 2 + 0.02],
      repeat: { count: 7, step: [w * 0.09, 0, 0] }, mat: "black" }
  ];
}

/* A 2.5-inch drive: the body, the label face and the connector edge. */
function driveBody() {
  return [
    { shape: "rbox", size: [1.5, 0.24, 2.1], pos: [0, 0, 0], r: 0.03 },
    { shape: "plate", size: [1.2, 0.04, 1.6], pos: [0, 0.14, 0], mat: "pale" },
    { shape: "plate", size: [0.9, 0.12, 0.1], pos: [0, -0.02, -1.06], mat: "gold" }
  ];
}

/* =====================================================================
   2.1 — THE WAY IN
   ===================================================================== */
function entranceParts(G, fault) {
  var p = G.physsec, f = fault.key;
  var bad = function (k) { return f === k; };

  return [
    {
      key: "vestibule",
      label: "The two doors at the entrance, and what happens between them",
      finish: "metal",
      color: (bad("tailgate") || bad("propped")) ? VISIBLE : C.door,
      pos: [-5.4, 2.0, 0],
      build: [
        /* Outer door, inner door, and the gap that is supposed to hold one
           person at a time. */
        { shape: "rbox", size: [0.16, 4.0, 2.6], pos: [-1.4, 0, 0], r: 0.03 },
        { shape: "rbox", size: [0.16, 4.0, 2.6], pos: [1.4, 0, 0], r: 0.03 },
        { shape: "plate", size: [3.0, 0.2, 0.2], pos: [0, 2.1, 1.3] },
        { shape: "plate", size: [3.0, 0.2, 0.2], pos: [0, 2.1, -1.3] },
        { shape: "cyl", size: [0.14, 1.1, 0.14], pos: [-1.25, 0, 0.8],
          rot: [Math.PI / 2, 0, 0], mat: "steel" },
        { shape: "cyl", size: [0.14, 1.1, 0.14], pos: [1.25, 0, 0.8],
          rot: [Math.PI / 2, 0, 0], mat: "steel" },
        /* The floor of the gap, so it reads as a space rather than two
           doors that happen to be near each other. */
        { shape: "plate", size: [2.6, 0.12, 2.4], pos: [0, -1.95, 0], shade: 0.78 }
      ],
      spec: p.people + " people arriving around " + p.hour,
      note: bad("propped")
        ? "The access system reports this secure and it is telling the truth about the lock — the maglock is energised. Now look at the door itself: it is standing open, held by a fire extinguisher being used as a doorstop, and it is like this most afternoons because the smoking area is outside it and walking round to the front takes four minutes. A lock that is energised and a door that is shut are two different facts, and only one of them is being reported."
        : bad("tailgate")
        ? "Both doors work, both readers work, and the interlock that is supposed to hold the " +
          "inner door until the outer one has shut has been switched off because it made the " +
          "morning queue too slow. So at " + p.hour + " it is one badge and then whoever is " +
          "behind them. Nothing here has failed — the control was turned off by somebody solving " +
          "a different problem, and it has been off ever since."
        : "Interlocked: the inner door will not release until the outer one is shut, which is the " +
          "entire point of building two doors instead of one. It is slower at " + p.hour +
          " and it is doing its job."
    },
    {
      key: "reader",
      label: "The badge reader, and what its log says about who came in",
      finish: "plastic",
      color: bad("badgeshared") ? VISIBLE : C.reader,
      pos: [-2.6, 2.2, 1.4],
      build: [
        { shape: "rbox", size: [1.0, 1.5, 0.35], pos: [0, 0, 0], r: 0.06 },
        { shape: "plate", size: [0.7, 0.5, 0.06], pos: [0, 0.35, 0.2], mat: "black" },
        { shape: "cyl", size: [0.18, 0.08, 0.18], pos: [0, -0.4, 0.2],
          rot: [Math.PI / 2, 0, 0], mat: "pale" }
      ],
      spec: p.badges + " badges issued for " + p.people + " people",
      note: bad("badgeshared")
        ? "The reader is working perfectly and the log is complete, and that is what makes this " +
          "readable: " + p.badges + " badges are covering " + p.people + " people, so the log " +
          "says one name where three arrived. The access record is not wrong, it is describing " +
          "something other than what happened, and every investigation that ever uses it will " +
          "start from the wrong person."
        : "One badge per person, reader working, log complete and matching the headcount. That " +
          "match is the whole value of the record."
    },
    {
      key: "camera",
      label: "The camera covering this door, and the recorder behind it",
      finish: "plastic",
      color: bad("noretention") ? VISIBLE : C.camera,
      pos: [0.4, 3.4, -1.6],
      build: [
        { shape: "cyl", size: [0.7, 0.8, 0.7], pos: [0, 0, 0], rot: [Math.PI / 2.4, 0, 0], seg: 20 },
        { shape: "cyl", size: [0.34, 0.3, 0.34], pos: [0, -0.28, 0.42],
          rot: [Math.PI / 2.4, 0, 0], mat: "black" },
        { shape: "plate", size: [0.3, 0.9, 0.3], pos: [0, 0.7, -0.2] },
        { shape: "plate", size: [1.2, 0.2, 0.9], pos: [0, 1.2, -0.3] }
      ].concat(
        /* The recorder on the shelf under it. */
        boxWithVents(2.4, 0.9, 1.8).map(function (q) {
          return Object.assign({}, q, {
            pos: [(q.pos ? q.pos[0] : 0) + 0.3, (q.pos ? q.pos[1] : 0) - 2.6,
              (q.pos ? q.pos[2] : 0) - 0.4]
          });
        })
      ),
      spec: bad("noretention") ? "retention " + p.days + " hours" : "retention 30 days",
      note: bad("noretention")
        ? "The camera is aimed correctly, the picture is good, and the recorder is running. It " +
          "keeps " + p.days + " hours. The thing being investigated was noticed " + p.noticed +
          " days after it happened, so the footage of it was overwritten before anybody knew to " +
          "ask. Everything in this system works and it cannot answer the question it was bought " +
          "to answer."
        : "Aimed correctly, recording, and keeping thirty days — long enough that something " +
          "noticed weeks later is still on it, which is when these are actually asked for."
    },
    {
      key: "cage",
      label: "The container out on the yard, and what is in it",
      finish: "metal",
      color: (bad("outofscope") || bad("keysinlock")) ? VISIBLE : C.cage,
      pos: [4.6, 1.6, -2.2],
      build: [
        { shape: "rbox", size: [4.4, 3.0, 2.6], pos: [0, 0, 0], r: 0.04 },
        /* Corrugation, so it reads as a shipping container. */
        { shape: "plate", size: [0.1, 2.8, 0.12], pos: [-2.0, 0, 1.32],
          repeat: { count: 10, step: [0.44, 0, 0] }, shade: 0.82 },
        { shape: "cyl", size: [0.16, 2.6, 0.16], pos: [1.1, 0, 1.36], mat: "steel" },
        { shape: "cyl", size: [0.16, 2.6, 0.16], pos: [1.5, 0, 1.36], mat: "steel" },
        /* A padlock that is doing its job on a container that policy does
           not reach, which is the point. */
        { shape: "torus", size: [0.4, 0.1], pos: [1.3, 0.2, 1.5], rot: [0, 0, 0],
          seg: 14, seg2: 6, mat: "steel" }
      ],
      spec: p.machines + " machines, " + p.monthsWaiting + " months",
      note: bad("keysinlock")
        ? "Correctly specified, correctly fitted, and standing unlocked. Its key is on a hook screwed to the wall beside it, because taking it back to facilities each time was a nuisance, and it has not been locked in eighteen months. The cabinet is not the control — being unable to open it without that being known is the control, and the key on the hook is what removed it."
        : bad("outofscope")
        ? "It is locked, it is on the company's own yard, and " + p.machines + " machines have " +
          "been in there " + p.monthsWaiting + " months. The padlock is the only control on " +
          "them: they are not in the asset register any more, no policy names this container, " +
          "and nobody could tell you what is on their drives. Physical security that nothing " +
          "governs is a lock, not a control."
        : "In the asset register, covered by the disposal policy, with a collection date and a " +
          "record of what is in it. The lock is the last control on it rather than the only one."
    },
    {
      key: "phone",
      label: "The phone the second factor arrives on",
      finish: "plastic",
      color: bad("weakfactor") ? VISIBLE : C.phone,
      pos: [2.2, 1.0, 2.2],
      build: [
        { shape: "rbox", size: [1.1, 0.14, 2.2], pos: [0, 0, 0], r: 0.12 },
        { shape: "plate", size: [0.95, 0.04, 1.95], pos: [0, 0.09, 0], mat: "pale" },
        { shape: "cyl", size: [0.16, 0.05, 0.16], pos: [0, 0.1, -0.95], mat: "black" }
      ],
      spec: "Second factor by text message",
      note: bad("weakfactor")
        ? "There IS a second factor and it is switched on, which is why nobody has looked at it " +
          "again. It arrives by text. A text message is delivered to a number rather than to a " +
          "device, and a number can be moved to somebody else's phone by a conversation with a " +
          "network. The factor is not absent; it is the weakest one on the list, protecting the " +
          "accounts that matter most here."
        : "Second factor by an authenticator app tied to this device, so it cannot be moved to " +
          "somebody else's phone by a phone call to a network."
    },
    {
      key: "adminstate",
      label: "The permissions on the department's machines",
      finish: "matte",
      color: C.paperwork,
      pos: [6.6, 1.2, 1.8],
      build: [
        { shape: "rbox", size: [2.2, 1.6, 0.16], pos: [0, 0, 0], r: 0.03 },
        { shape: "plate", size: [1.8, 0.09, 0.06], pos: [0, 0.5, 0.1],
          repeat: { count: 6, step: [0, -0.22, 0] }, shade: 0.72 }
      ],
      spec: p.accounts + " accounts in " + p.dept,
      note: bad("everyoneadmin")
        ? "There is nothing here to walk up to. Every machine in " + p.dept + " is present, " +
          "correct and physically secure, and " + p.accounts + " accounts on them are local " +
          "administrators because it was easier than handling each request. That is a state in a " +
          "configuration rather than a thing in a room — which is what makes it the answer on " +
          "this ticket and not something you can point at."
        : "Standard user accounts, with elevation requested and granted per job. There is no " +
          "object here either way; this is a list of who can do what."
    }
  ];
}

/* =====================================================================
   2.9 — THE DISPOSAL BENCH
   ===================================================================== */
function disposalParts(G, fault) {
  var p = G.physsec, f = fault.key;
  var bad = function (k) { return f === k; };

  return [
    {
      key: "drives",
      label: "The drives that came out, and what was done to them",
      finish: "metal",
      color: bad("formatonly") ? VISIBLE : C.drive,
      /* Forward and out to the left. It sat behind the machine waiting to
         be handed on, and a part you cannot see is a part the picture is
         not showing you — the list still had it, but the second view is
         supposed to be a second view. */
      pos: [-6.4, 1.0, 2.4],
      build: driveBody().concat(
        driveBody().map(function (q) {
          return Object.assign({}, q, {
            pos: [(q.pos ? q.pos[0] : 0) + 1.9, (q.pos ? q.pos[1] : 0), (q.pos ? q.pos[2] : 0)]
          });
        }),
        driveBody().map(function (q) {
          return Object.assign({}, q, {
            pos: [(q.pos ? q.pos[0] : 0) + 0.9, (q.pos ? q.pos[1] : 0) + 0.3,
              (q.pos ? q.pos[2] : 0) - 2.4]
          });
        })
      ),
      spec: p.drives + " drives out of " + p.machines + " machines",
      note: bad("formatonly")
        ? "All " + p.drives + " were formatted, the machines booted to an installer afterwards, " +
          "and everybody watched the progress bar reach the end. A quick format writes a new " +
          "index and leaves the data where it was — which is why recovery software sold to " +
          "consumers gets most of it back. These are labelled as wiped and they are not wiped."
        : "Erased to the standard the policy names, verified by sampling, and each serial " +
          "recorded against the erasure. Labelled as wiped because they are."
    },
    {
      key: "degausser",
      label: "The degausser, and the media it was used on",
      finish: "metal",
      color: bad("wrongmethod") ? VISIBLE : C.degauss,
      pos: [-1.2, 1.3, -0.4],
      build: boxWithVents(3.2, 2.2, 2.4).concat([
        /* The chamber the media goes into. */
        { shape: "rbox", size: [1.6, 0.5, 1.4], pos: [0, 0.5, 1.3], r: 0.06, mat: "black" },
        { shape: "cyl", size: [0.5, 0.2, 0.5], pos: [1.1, -0.5, 1.25],
          rot: [Math.PI / 2, 0, 0], mat: "steel" },
        /* An SSD sitting on top of it, which is the whole ticket. */
        { shape: "rbox", size: [1.4, 0.22, 2.0], pos: [0, 1.25, -0.3], r: 0.03, mat: "pale" }
      ]),
      spec: bad("wrongmethod") ? "used on solid-state media" : "used on magnetic media only",
      note: bad("wrongmethod")
        ? "The degausser works, it is in date, it was used correctly, and there is a certificate " +
          "for the run. It erases by collapsing a magnetic field, and the media it was used on " +
          "here stores charge in cells rather than magnetism. It did nothing whatsoever to them. " +
          "Every step of the process was followed against the wrong kind of drive, and the " +
          "paperwork says the job is done."
        : "Used on the magnetic drives it destroys, with the solid-state media routed to a " +
          "shredder instead. Two kinds of media, two methods, because one method does nothing " +
          "to the other kind."
    },
    {
      key: "shredder",
      label: "The shredder, and what came out of it",
      finish: "metal",
      color: bad("forgottendisk") ? VISIBLE : C.shredder,
      pos: [2.6, 1.4, -0.6],
      build: boxWithVents(2.8, 2.6, 2.2).concat([
        { shape: "rbox", size: [2.0, 0.3, 0.5], pos: [0, 1.35, 0], r: 0.05, mat: "black" },
        { shape: "plate", size: [2.2, 0.14, 1.6], pos: [0, -1.4, 0.6], shade: 0.8 },
        /* The multifunction printer standing beside it, waiting to go. */
        { shape: "rbox", size: [2.6, 2.2, 2.2], pos: [3.3, -0.2, 0], r: 0.06 },
        { shape: "plate", size: [2.2, 0.12, 1.6], pos: [3.3, 0.9, 0.2], mat: "pale" },
        { shape: "plate", size: [1.4, 0.5, 0.1], pos: [3.3, 0.6, 1.12], mat: "black" }
      ]),
      spec: bad("forgottendisk") ? "the copier, " + p.printerYears + " years on this floor"
        : "media shredder, output verified",
      note: bad("forgottendisk")
        ? "The drives were destroyed properly and the certificate is correct. Standing next to " +
          "the shredder waiting for collection is the copier, which has been on this floor " +
          p.printerYears + " years and has a disk inside it holding an image of everything " +
          "scanned, copied and faxed on it. Nobody calls it a computer, so nobody put it on the " +
          "list, and it is going out of the door with " + p.printerYears + " years of documents " +
          "on it."
        : "Media shredded to the particle size the policy names, output checked, and the copier " +
          "beside it is on the same list with its disk scheduled for the same treatment."
    },
    {
      key: "paperwork",
      label: "The certificate of destruction, and what it lists",
      finish: "matte",
      color: (bad("nochain") || bad("backupmedia")) ? VISIBLE : C.paperwork,
      pos: [6.2, 1.0, 2.2],
      build: [
        { shape: "rbox", size: [2.0, 0.1, 2.7], pos: [0, 0, 0], r: 0.02 },
        { shape: "plate", size: [1.6, 0.04, 0.1], pos: [0, 0.06, -0.9],
          repeat: { count: 8, step: [0, 0, 0.24] }, shade: 0.7 },
        { shape: "plate", size: [0.6, 0.05, 0.4], pos: [0.5, 0.07, 1.05], shade: 0.55 }
      ],
      spec: bad("nochain") ? "from " + p.contractor + ", no serials" : "serial by serial",
      note: bad("backupmedia")
        ? "This certificate is correct: serial by serial, matching the server drives that were destroyed. Read what it does NOT list. The backup tapes for that same server are in a cupboard holding several years of the same data, and they were never on the disposal list because the list was built from the asset register and tapes were bought as consumables. The paperwork is right about everything it mentions."
        : bad("nochain")
        ? "A certificate of destruction from " + p.contractor + ", signed, dated and filed. Read " +
          "what is actually on it: a count and a weight. It says that " + p.weightKg + " kg of " +
          "equipment was destroyed and it does not say WHICH equipment, so there is no line on " +
          "it that can be matched to any drive that left this building. The certificate is real " +
          "and it proves nothing about any particular machine."
        : "Serial by serial, each line matching a drive in the asset register, signed and dated. " +
          "That match is the only thing that turns a certificate into evidence."
    },
    {
      key: "waiting",
      label: "The drives that have not gone yet, and where they are",
      finish: "plastic",
      color: (bad("waiting") || bad("drawerstash")) ? VISIBLE : C.trolley,
      pos: [-3.2, 0.8, 4.4],
      build: [
        { shape: "plate", size: [2.8, 0.16, 1.8], pos: [0, 0, 0], r: 0.03 },
        { shape: "cyl", size: [0.16, 1.6, 0.16], pos: [-1.2, 0.85, -0.7] },
        { shape: "cyl", size: [0.16, 1.6, 0.16], pos: [1.2, 0.85, -0.7] },
        { shape: "cyl", size: [0.45, 0.2, 0.45], pos: [-1.2, -0.6, 0.7],
          rot: [Math.PI / 2, 0, 0], mat: "steel" },
        { shape: "cyl", size: [0.45, 0.2, 0.45], pos: [1.2, -0.6, 0.7],
          rot: [Math.PI / 2, 0, 0], mat: "steel" },
        /* An open tray of drives on it. */
        { shape: "rbox", size: [2.2, 0.5, 1.4], pos: [0, 0.35, 0], r: 0.04, mat: "dark" }
      ].concat(
        driveBody().map(function (q) {
          return Object.assign({}, q, {
            pos: [(q.pos ? q.pos[0] : 0) - 0.6, (q.pos ? q.pos[1] : 0) + 0.7,
              (q.pos ? q.pos[2] : 0) * 0.5]
          });
        }),
        driveBody().map(function (q) {
          return Object.assign({}, q, {
            pos: [(q.pos ? q.pos[0] : 0) + 0.6, (q.pos ? q.pos[1] : 0) + 0.7,
              (q.pos ? q.pos[2] : 0) * 0.5]
          });
        })
      ),
      spec: bad("waiting") ? "in the corridor, " + p.monthsWaiting + " months"
        : "in the locked store, booked for collection",
      note: bad("drawerstash")
        ? "The trolley is fine — logged, in the store, collection booked. What is not here is the roughly thirty drives in a technician\u2019s desk drawer, kept back over two years in case somebody needed a file off one. None logged, none erased. The intention was helpful and that is what makes it durable: they were solving a real need that had no process behind it."
        : bad("waiting")
        ? "A trolley of drives with live data on them, standing in a corridor anybody walks " +
          "down, waiting " + p.monthsWaiting + " months for a collection. They are on the " +
          "disposal list and the paperwork is in order and the collection is booked. None of " +
          "that is a control on them between now and then, and the period between coming out of " +
          "a machine and being destroyed is the period nobody writes a procedure for."
        : "In the locked store with the rest of the pending disposals, logged, with a collection " +
          "date. The gap between removal and destruction is the part that has a procedure."
    },
    {
      key: "handover",
      label: "The machine being passed on to somebody else",
      finish: "plastic",
      color: (bad("handedon") || bad("resold")) ? VISIBLE : C.mfp,
      pos: [1.2, 1.1, 4.0],
      build: [
        { shape: "rbox", size: [3.0, 0.35, 2.2], pos: [0, 0, 0], r: 0.06 },
        { shape: "rbox", size: [3.0, 2.0, 0.2], pos: [0, 1.0, -1.0], r: 0.04 },
        { shape: "plate", size: [2.6, 1.6, 0.06], pos: [0, 1.0, -0.86], mat: "pale" },
        { shape: "plate", size: [2.4, 0.06, 1.4], pos: [0, 0.2, 0.2], mat: "dark" }
      ],
      spec: bad("handedon") ? "reassigned to " + p.who : "rebuilt before reassignment",
      note: bad("resold")
        ? "This one is not being reassigned, it is being sold to a refurbisher — which is legitimate and better than landfill, and is why nobody questioned it. It went with user data still on it and its operating system and application licences still activated against it. Finance arranged the sale and told IT afterwards, so there was no point at which anybody whose job is the data was asked."
        : bad("handedon")
        ? "It is not being destroyed, it is being reassigned to " + p.who + " — which everybody " +
          "has treated as a reason none of the disposal rules apply. The previous user's profile, " +
          "files, saved credentials and mail cache are all still on it. Data leaving one person " +
          "for another inside the same organisation is still data leaving, and this is the route " +
          "nobody counts."
        : "Wiped and rebuilt from the standard image before it was handed over, with the erasure " +
          "recorded exactly as it would be for a machine going out of the door."
    }
  ];
}

/* =====================================================================
   THE MODEL
   ===================================================================== */
export function layoutFor(fault) {
  var obj = String(fault.objective || "").trim();
  if (obj === "2.1") return "entrance";
  if (obj === "2.9") return "disposal";
  throw new Error('physsecmodel: fault "' + fault.key + '" is on objective "' + obj +
    '", and this bench only draws 2.1 and 2.9.');
}

export function benchFor(G) {
  var which = layoutFor(G.fault);
  var parts = which === "entrance" ? entranceParts(G, G.fault) : disposalParts(G, G.fault);
  return {
    key: which,
    seed: G.physsec ? G.physsec.people : 1,
    title: which === "entrance"
      ? "The way in, and the controls that are supposed to be on it"
      : "The disposal bench, and what has actually happened to the media",
    caption: which === "entrance"
      ? "Six things to look at. Almost everything here is present and working — a control that " +
        "is switched off, pointed at the wrong thing, or covering a period that has already " +
        "passed is still a working control, and that is what makes these hard."
      : "Six things to look at. Every one of these processes was completed and signed for. The " +
        "question is which of them did what it was supposed to do to the media it was used on.",
    camera: which === "entrance"
      ? { yaw: 0.60, pitch: 0.40, dist: 21, target: [0, 1.4, 0], min: 8, max: 42 }
      : { yaw: 0.55, pitch: 0.44, dist: 20, target: [0, 1.0, 0.6], min: 8, max: 40 },
    board: { shape: "plate", size: [22, 0.3, 14], pos: [0, -0.2, 0], color: "#5b6169" },
    decor: which === "entrance"
      ? [
          { shape: "plate", size: [20, 7, 0.3], pos: [0, 3.0, -4.2], color: "#69707a" },
          { shape: "plate", size: [6.0, 0.35, 3.0], pos: [5.4, 0.6, 2.0], color: C.desk }
        ]
      : [
          { shape: "plate", size: [20, 7, 0.3], pos: [0, 3.0, -4.2], color: "#69707a" },
          { shape: "plate", size: [13.0, 0.35, 4.4], pos: [-1.0, 0.6, 0.2], color: C.desk },
          { shape: "cyl", size: [0.3, 1.4, 0.3], pos: [-6.4, -0.4, 1.8], color: "#4a4f55" },
          { shape: "cyl", size: [0.3, 1.4, 0.3], pos: [4.2, -0.4, 1.8], color: "#4a4f55" }
        ],
    parts: parts
  };
}

/* Fault to the thing that carries it. Two answer "none" and both are honest:
   a department of administrators and a factor delivered by text are states
   rather than objects. Having the option correct twice on this track is the
   point — an option that is never right is a giveaway by elimination. */
const TARGET = {
  tailgate: "vestibule",
  badgeshared: "reader",
  noretention: "camera",
  outofscope: "cage",
  weakfactor: "phone",
  everyoneadmin: "none",
  formatonly: "drives",
  wrongmethod: "degausser",
  forgottendisk: "shredder",
  nochain: "paperwork",
  waiting: "waiting",
  handedon: "handover",
  /* The five added later. Two land on the entrance and three on the bench,
     and each names a thing already in the room rather than adding one — a
     room that grows a part per ticket stops being a room. */
  propped: "vestibule",
  keysinlock: "cage",
  drawerstash: "waiting",
  resold: "handover",
  backupmedia: "paperwork"
};

export function locateTarget(fault) {
  var t = TARGET[fault.key];
  if (!t) {
    throw new Error('physsecmodel: fault "' + fault.key + '" has no entry in TARGET, so the ' +
      "locate question on it has no correct answer.");
  }
  return t;
}

export function locateChoices(model) {
  var nowhere = model.key === "entrance"
    ? "Nothing here is at fault — what is wrong is not a thing at this entrance"
    : "Nothing here is at fault — what is wrong is not a thing on this bench";
  return model.parts.map(function (x) {
    return { key: x.key, label: x.label };
  }).concat([{ key: "none", label: nowhere }]);
}

export function locateWhy(fault, chosen, model) {
  var want = locateTarget(fault);
  if (chosen === want) {
    if (want === "none") {
      return "Yes. Every object here is present and doing its job, and what is wrong is a state " +
        "in a configuration. " + fault.root;
    }
    return "Yes. " + fault.root;
  }
  if (want === "none") {
    return "Read that one again — there is nothing wrong with it. Everything physical here is " +
      "present and working, which is what makes this ticket hard: what is wrong is not an object.";
  }
  if (chosen === "none") {
    return "There IS something here to point at. Go back through the notes and find the one " +
      "describing a thing that is present and working and still not doing what somebody " +
      "believes it is doing.";
  }
  var x = (model.parts || []).filter(function (q) { return q.key === chosen; })[0];
  return "Read what that one says: " + (x ? x.note : "") + " Working and doing the job it is " +
    "believed to be doing are two different tests, and only one thing here fails the second.";
}

export function locateHint(fault) {
  return locateTarget(fault) === "none"
    ? "Try to fault each object in turn and you will not manage it — every one of them is " +
      "present, working and correctly installed. Ask what is left when that is true, and who " +
      "can do what."
    : "Stop reading these for whether they WORK. Almost all of them do. Read them for what they " +
      "are pointed at, what period they cover, what kind of media they were used on, or what " +
      "they actually list — and find the one that is working and answering a different question " +
      "from the one everybody thinks it is answering.";
}
