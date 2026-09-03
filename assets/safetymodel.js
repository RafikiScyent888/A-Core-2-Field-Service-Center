/* =====================================================================
   Field Service Center — Core 2: the domain 4 bench

   THE ONE PART OF THIS EXAM THAT IS A THING IN A ROOM.

   Core 2 is mostly software, and for eighteen of its twenty tracks there is
   nothing to draw: a DNS resolver is not an object, a change record is not a
   shape, and a picture of either would be decoration. That reasoning is why
   this build shipped with no graphics at all, and it was right for those
   eighteen.

   It is wrong for 4.4 and 4.5. An earth lead either reaches the bench or it
   does not. An extinguisher is the right class for the fire that is likely
   or it is the wrong one. A cupboard with the door shut is a temperature.
   Those are things a technician LOOKS AT, and asking a student to picture
   them from a paragraph is asking them to supply the one thing the
   objective is actually about.

   ---------------------------------------------------------------------
   THE LIST IS THE INTERFACE. THE CANVAS IS A SECOND VIEW OF IT.

   Some of the students using this have damaged eyesight. A WebGL canvas is
   an opaque rectangle to a screen reader, it does not reflow when the page
   is zoomed, and the contrast of a lit surface is a property of the lighting
   rather than of a token anybody can guarantee at 7:1. So every part here
   exists first as an ordinary labelled focusable button with its own written
   `spec` and `note`, and the drawing is a second view of the same state.
   Turn WebGL off, zoom to 400%, or drive the whole step from the keyboard
   and nothing is lost except the picture.

   That is not a graceful degradation story bolted on afterwards. It is why
   `note` is written to be sufficient on its own — read the notes for all six
   parts and you can settle the ticket without ever seeing the canvas.

   ---------------------------------------------------------------------
   TWO LAYOUTS, BECAUSE THE TRACK IS TWO OBJECTIVES.

   4.4 is a bench: the thing you are working on and the equipment that is
   supposed to keep you safe while you work on it. 4.5 is a room: what the
   space does to the equipment in it. Same engine, same part contract,
   different furniture — and which one a ticket gets comes off the fault's
   objective rather than off a list here, so a fault added next year lands in
   the right room without anybody remembering to update a table.

   COLOUR IS THE REMINDER AND NEVER THE MESSAGE. The faulty part is tinted,
   and it is also the only part whose `note` describes something wrong. A
   student who cannot separate the hue at all reads the notes and gets there;
   a student who can gets there faster. Neither is required to.
   ===================================================================== */

/* The ordinary colours of the things in these two rooms. Kept together so a
   part is never given a colour inline and quietly drifts from its twin in
   the other layout. */
/* ONE COLOUR PER PART, AND NOTHING ELSE IN HERE.

   The first version of this table also held colours for pieces INSIDE parts
   — the capacitors, the extinguisher's class band, the trolley, the binder.
   Every one of them was inert. A part is merged into a single mesh carrying
   a single material, so the engine has no per-piece colour at all: tone
   inside a part comes from `shade`, and a piece that needs to be a different
   MATERIAL says so with `mat` and is drawn as its own mesh. Eight entries
   here were being read by nothing, which is exactly the kind of table that
   looks like it is working. */
const C = {
  strap: "#2f6f8a",
  mat: "#4a5560",
  psu: "#6e767d",
  extinguisher: "#9c2f2a",
  rack: "#4d565e",
  bottle: "#c4a05a",
  cabinet: "#59636b",
  cupboard: "#7d8790",
  filter: "#6b6055",
  socket: "#d8d3c8",
  bin: "#4f5f4a",
  cable: "#33383d",
  notice: "#c9c3b4"
};

/* What a part turns when it is the fault. One colour, used once per ticket,
   and never used for anything else — so it cannot be read as selection or as
   the revealed answer. */
const VISIBLE = "#c98a2a";

/* =====================================================================
   Primitive shorthand.

   These build the recognisable outline of a thing out of the engine's boxes
   and cylinders. They exist as functions rather than as literal arrays
   because both layouts want a rack and both want a wall socket, and two
   copies of forty primitives is two things to keep in step.
   ===================================================================== */

/* A 19-inch rack unit: front panel, vents, ears, and a handle each side. */
function rackUnit(w, h) {
  return [
    { shape: "rbox", size: [w, h, 3.2], pos: [0, 0, 0], r: 0.05 },
    /* The vent slots across the front, which is what makes it read as
       equipment rather than as a brick. */
    { shape: "plate", size: [w * 0.055, h * 0.5, 0.06], pos: [-w * 0.3, 0, 1.63],
      repeat: { count: 9, step: [w * 0.072, 0, 0] }, mat: "black" },
    { shape: "plate", size: [0.12, h, 0.5], pos: [-w / 2 - 0.06, 0, 1.2] },
    { shape: "plate", size: [0.12, h, 0.5], pos: [w / 2 + 0.06, 0, 1.2] },
    { shape: "cyl", size: [0.1, 0.9, 0.1], pos: [-w * 0.42, 0, 1.75],
      rot: [0, 0, Math.PI / 2] },
    { shape: "cyl", size: [0.1, 0.9, 0.1], pos: [w * 0.42, 0, 1.75],
      rot: [0, 0, Math.PI / 2] }
  ];
}

/* A twin wall socket on a backbox. */
function wallSocket() {
  return [
    { shape: "rbox", size: [1.5, 0.9, 0.12], pos: [0, 0, 0], r: 0.05 },
    { shape: "plate", size: [0.16, 0.16, 0.08], pos: [-0.38, 0.14, 0.09] },
    { shape: "plate", size: [0.16, 0.16, 0.08], pos: [0.38, 0.14, 0.09] },
    { shape: "plate", size: [0.1, 0.22, 0.08], pos: [-0.38, -0.16, 0.09] },
    { shape: "plate", size: [0.1, 0.22, 0.08], pos: [0.38, -0.16, 0.09] }
  ];
}

/* A coiled lead, drawn as a stack of rings so it reads as sprung cable
   rather than as a rod. Used for the wrist strap and for the mat lead. */
function coilLead(turns, radius, rise) {
  return [
    { shape: "torus", size: [radius, 0.07], pos: [0, 0, 0], rot: [Math.PI / 2, 0, 0],
      seg: 16, seg2: 6, repeat: { count: turns, step: [0, rise, 0] } }
  ];
}

/* =====================================================================
   4.4 — THE BENCH
   ===================================================================== */
function benchParts(G, fault) {
  var s = G.safetyenv, f = fault.key;
  var bad = function (k) { return f === k; };

  return [
    {
      key: "strap",
      label: "The anti-static strap, its lead, and where the clip is attached",
      finish: "rubber",
      color: bad("strapnotearthed") ? VISIBLE : C.strap,
      pos: [-6.2, 1.1, 1.4],
      build: [
        /* The band itself, open at the front so it reads as worn rather
           than as a solid ring. */
        { shape: "torus", size: [1.5, 0.22], pos: [0, 0, 0], rot: [Math.PI / 2, 0, 0],
          seg: 22, seg2: 8, arc: Math.PI * 1.55 },
        /* The stud the lead snaps onto. */
        { shape: "cyl", size: [0.3, 0.16, 0.3], pos: [0, 0, 0.78], rot: [Math.PI / 2, 0, 0],
          mat: "steel" }
      ].concat(
        /* The coiled lead running away toward the clip. */
        coilLead(7, 0.55, 0.16).map(function (p) {
          return Object.assign({}, p, { pos: [0.9, -0.5, 0.9] });
        }),
        [
          /* The crocodile clip on the end. On the fault ticket it is closed
             on a painted panel; either way it is drawn where it actually is,
             because "the clip is on something" and "the clip is on EARTH"
             are the two states this whole objective turns on. */
          { shape: "rbox", size: [0.5, 0.26, 0.22], pos: [1.7, 0.6, 0.9], r: 0.04,
            mat: "steel" },
          { shape: "plate", size: [0.36, 0.07, 0.2], pos: [1.95, 0.72, 0.9],
            rot: [0, 0, 0.22], mat: "steel" }
        ]
      ),
      spec: "Wrist strap, coiled lead, crocodile clip",
      note: bad("strapnotearthed")
        ? "The strap is on the wrist and the lead is snapped to the stud, so everything about it " +
          "looks right from across the room. Follow the lead to the far end: the clip is closed on " +
          "a PAINTED chassis panel. Paint is an insulator. There is a continuity test for exactly " +
          "this and it reads open — the strap has been worn faithfully for months and has been " +
          "connected to nothing the whole time, which is why " + s.boards + " boards have failed " +
          "early this quarter."
        : "Worn, lead snapped to the stud, clip closed on bare unpainted metal that goes to the " +
          "building earth. Continuity tested and reading through. Nothing wrong with it."
    },
    {
      key: "mat",
      label: "The dissipative mat on the bench surface, and its own earth lead",
      finish: "rubber",
      color: C.mat,
      pos: [-3.2, 0.32, 0.6],
      build: [
        { shape: "plate", size: [5.4, 0.09, 3.6], pos: [0, 0, 0] },
        /* The press-stud in the corner where the lead should go. */
        { shape: "cyl", size: [0.34, 0.12, 0.34], pos: [-2.4, 0.09, -1.5], mat: "steel" }
      ].concat(
        coilLead(5, 0.42, 0.14).map(function (p) {
          return Object.assign({}, p, { pos: [-2.9, 0.4, -1.5] });
        })
      ),
      spec: "Dissipative mat, roughly 60 by 40",
      /* Never tinted, on any ticket. Its lead goes to the same earth point
         the strap's clip should be on, and it reads through — which is what
         makes the strap's failure legible rather than ambiguous. Two faulty
         things and one gradeable answer is a question with no right answer,
         and the bench check refuses one. */
      note: bad("strapnotearthed")
        ? "Flat on the bench, lead bonded, tested and reading through to the building earth. " +
          "Worth dwelling on: the earth point is right there and it works. Whatever is wrong " +
          "here, it is not that this bench has nowhere to earth to."
        : "Flat on the bench, lead bonded to the same earth point the strap goes to. Both paths " +
          "tested together, which is the only way the test means anything."
    },
    {
      key: "psu",
      label: "The power supply on the bench, lid off",
      finish: "metal",
      color: bad("notdischarged") ? VISIBLE : C.psu,
      pos: [1.1, 1.0, 0.4],
      build: [
        { shape: "rbox", size: [3.4, 1.7, 3.0], pos: [0, 0, 0], r: 0.06 },
        /* The fan grille on the end. */
        { shape: "torus", size: [1.5, 0.1], pos: [1.72, 0, 0], rot: [0, 0, Math.PI / 2],
          seg: 24, seg2: 6, mat: "steel" },
        /* The fan spokes behind the grille. `ring` needs a radius — at zero
           it stamps six copies in the same place, which costs six primitives
           and draws one. */
        { shape: "plate", size: [0.06, 1.3, 0.06], pos: [1.74, 0, 0],
          ring: { count: 6, radius: 0.35, axis: "x" }, mat: "steel" },
        /* THE CAPACITORS. The point of the whole part: they are big, they
           are obvious, and they hold their charge long after the plug is
           out. Drawn standing proud of the board so they are the first
           thing the eye lands on inside the case. */
        { shape: "cyl", size: [0.62, 1.2, 0.62], pos: [-0.9, 0.5, 0.5], mat: "dark", shade: 0.72 },
        { shape: "cyl", size: [0.62, 1.2, 0.62], pos: [-0.1, 0.5, 0.5], mat: "dark", shade: 0.72 },
        { shape: "cyl", size: [0.44, 0.9, 0.44], pos: [0.55, 0.35, 0.7], mat: "dark", shade: 0.72 },
        /* The mains inlet and its lead, unplugged and coiled on the bench. */
        { shape: "rbox", size: [0.7, 0.6, 0.25], pos: [-1.75, -0.3, 0.9], r: 0.03,
          mat: "steel" }
      ],
      spec: "ATX supply, " + s.psus + " on the bench this week",
      note: bad("notdischarged")
        ? "Switched off, unplugged, and the lead is coiled on the bench about a minute ago — which " +
          "is every step most people think of as making it safe. Look at the three capacitors " +
          "standing up inside it. A supply stores charge in those well beyond disconnection, and " +
          "the local routine here has no discharge step in it at all. Unplugged is not discharged."
        : "Switched off, unplugged, and left to stand with the discharge step done and recorded " +
          "before the lid came off. The capacitors are the reason that step exists."
    },
    {
      key: "extinguisher",
      label: "The fire point on the wall, and the class marked on it",
      finish: "plastic",
      color: bad("wrongextinguisher") ? VISIBLE : C.extinguisher,
      pos: [5.6, 2.1, -2.4],
      build: [
        { shape: "cyl", size: [1.15, 2.6, 1.15], pos: [0, 0, 0], seg: 22 },
        { shape: "cone", size: [1.15, 0.5, 0.7], pos: [0, 1.55, 0], seg: 22 },
        /* The head, the lever and the hose. */
        { shape: "cyl", size: [0.42, 0.4, 0.42], pos: [0, 2.0, 0], mat: "steel" },
        { shape: "plate", size: [0.9, 0.12, 0.22], pos: [0.3, 2.22, 0], rot: [0, 0, -0.12],
          mat: "steel" },
        { shape: "torus", size: [1.0, 0.13], pos: [0.5, 1.2, 0.35], rot: [0.5, 0.4, 0],
          seg: 16, seg2: 6, arc: Math.PI * 1.2, mat: "black" },
        /* The class label band — a separate, paler ring, because the class
           is the entire question on this ticket and it has to be a thing
           you can point at rather than an assumption about the body colour. */
        { shape: "cyl", size: [1.18, 0.62, 1.18], pos: [0, 0.35, 0], seg: 22,
          mat: "pale" },
        /* The bracket holding it to the wall. */
        { shape: "plate", size: [1.4, 0.16, 0.5], pos: [0, -0.5, -0.7], mat: "steel" }
      ],
      spec: "One extinguisher, wall bracket, class marked on the band",
      note: bad("wrongextinguisher")
        ? "One extinguisher in the room and the band on it reads WATER. Read what is in here with " +
          "it: mains equipment, power supplies under test, and " + s.cells + " lithium cells on the " +
          "shelf. Water on an electrical fire is a conductive path back to whoever is holding the " +
          "extinguisher, and on lithium it is worse than nothing. The equipment is present and " +
          "serviced and in date, and it is the wrong equipment."
        : "Serviced, in date, on its bracket by the door, and the band reads CO2 — which is what " +
          "the mains equipment and the cells in this room actually call for."
    },
    {
      key: "load",
      label: "The rack unit to be moved, and the route it has to go",
      finish: "metal",
      color: bad("liftalone") ? VISIBLE : C.rack,
      pos: [-1.4, 0.95, -3.3],
      build: rackUnit(4.6, 1.5).concat([
        /* The trolley standing beside it, unused on the fault ticket. */
        { shape: "plate", size: [3.0, 0.16, 2.0], pos: [3.9, -0.6, 0.2], shade: 0.8 },
        { shape: "cyl", size: [0.16, 1.3, 0.16], pos: [2.7, 0.15, -0.7], shade: 0.8 },
        { shape: "cyl", size: [0.16, 1.3, 0.16], pos: [5.1, 0.15, -0.7], shade: 0.8 },
        { shape: "cyl", size: [0.5, 0.22, 0.5], pos: [2.7, -0.8, 0.9], rot: [Math.PI / 2, 0, 0],
          mat: "steel" },
        { shape: "cyl", size: [0.5, 0.22, 0.5], pos: [5.1, -0.8, 0.9], rot: [Math.PI / 2, 0, 0],
          mat: "steel" }
      ]),
      spec: s.weight + " kg, going up " + s.stairs,
      note: bad("liftalone")
        ? "It weighs " + s.weight + " kg and it is going up " + s.stairs + ". The trolley is " +
          "standing next to it and has not been moved. Nobody has walked the route, so nobody has " +
          "found out yet whether the trolley can even get past the fire door. The weight is only " +
          "half of this: the other half is the distance, the stairs, and the door, and none of " +
          "those has been looked at."
        : "Weighed, route walked, trolley checked against the fire door, and a second pair of " +
          "hands booked for the stairs. The lift is the easy part once that is done."
    },
    {
      key: "chemical",
      label: "What is actually on the bench, and the sheet that says how to handle it",
      finish: "plastic",
      color: bad("nosds") ? VISIBLE : C.bottle,
      pos: [4.0, 0.95, 1.6],
      build: [
        /* The split cartridge and the bottle beside it. */
        { shape: "rbox", size: [1.8, 0.9, 1.1], pos: [0, 0, 0], r: 0.06 },
        { shape: "plate", size: [1.2, 0.1, 0.8], pos: [0, 0.5, 0], mat: "black" },
        { shape: "cyl", size: [0.75, 1.3, 0.75], pos: [1.7, 0.2, -0.2], seg: 18 },
        { shape: "cyl", size: [0.4, 0.35, 0.4], pos: [1.7, 1.0, -0.2], mat: "steel" },
        /* The binder on the shelf above, which is where the sheet lives. */
        { shape: "rbox", size: [0.45, 1.6, 1.3], pos: [-1.9, 0.6, -0.4], r: 0.03,
          shade: 0.7 },
        { shape: "plate", size: [0.06, 1.2, 1.0], pos: [-1.65, 0.6, -0.4], mat: "pale" }
      ],
      spec: "A split cartridge, a bottle of cleaner, and the sheet binder",
      note: bad("nosds")
        ? "A cartridge has split and somebody has reached for the bottle of cleaner standing " +
          "beside it. Neither has been looked up. The binder on the shelf holds the safety data " +
          "sheet for both, and the sheet is where handling, ventilation, protective equipment and " +
          "spill procedure are written down — for THIS substance rather than for chemicals in " +
          "general. Nobody has opened it, so nobody knows which of those four this needs."
        : "The sheet was pulled out of the binder and read before anything was touched, and the " +
          "handling it specifies is what is being done. That is the entire procedure."
    },
    {
      key: "ppe",
      label: "The protective equipment, and how far it is from the work",
      finish: "plastic",
      color: bad("ppeindrawer") ? VISIBLE : C.cabinet,
      pos: [7.4, 1.6, 1.8],
      build: [
        { shape: "rbox", size: [1.9, 3.2, 1.2], pos: [0, 0, 0], r: 0.05 },
        { shape: "plate", size: [0.08, 2.9, 1.0], pos: [0.98, 0, 0], mat: "dark" },
        { shape: "cyl", size: [0.14, 0.6, 0.14], pos: [0.9, 0, 0.45], rot: [Math.PI / 2, 0, 0],
          mat: "steel" },
        /* Goggles and gloves visible through the front. */
        { shape: "torus", size: [0.55, 0.16], pos: [-0.3, 0.8, 0.62], rot: [Math.PI / 2, 0, 0],
          seg: 16, seg2: 6, mat: "pale" },
        { shape: "torus", size: [0.55, 0.16], pos: [0.35, 0.8, 0.62], rot: [Math.PI / 2, 0, 0],
          seg: 16, seg2: 6, mat: "pale" },
        { shape: "rbox", size: [1.2, 0.7, 0.35], pos: [0, -0.4, 0.55], r: 0.1, shade: 0.78 }
      ],
      spec: "Cabinet by the far door",
      note: bad("ppeindrawer")
        ? "Goggles and gloves, both correct, both in date, in a cabinet on the far side of the " +
          "room from the bench. Protective equipment that is a walk away is protective equipment " +
          "nobody puts on for a two-minute job, and two-minute jobs are most of them. It was " +
          "bought after the last inspection and it has been in there ever since. The failure is " +
          "not that it is missing — it is that it is nowhere near the work."
        : "Goggles and gloves at the bench, within reach of the person doing the job, which is " +
          "the only distance at which they get worn."
    },
    {
      key: "isolation",
      label: "The socket the machine is plugged into, and whether it is switched on",
      finish: "plastic",
      color: bad("liveworking") ? VISIBLE : C.socket,
      pos: [-4.6, 2.5, -3.7],
      build: wallSocket().concat([
        /* The lead running from it down to the machine, so "still connected"
           is a thing you can follow with your eye rather than a claim. */
        { shape: "cyl", size: [0.18, 2.6, 0.18], pos: [-0.38, -1.6, 0.2],
          rot: [0.25, 0, 0.1], mat: "black" },
        { shape: "torus", size: [0.8, 0.18], pos: [-0.5, -2.9, 0.6], rot: [Math.PI / 2, 0.2, 0],
          seg: 16, seg2: 6, arc: Math.PI * 0.8, mat: "black" },
        /* The switch, which is the whole question. */
        { shape: "plate", size: [0.22, 0.3, 0.1], pos: [0, -0.3, 0.1], mat: "dark" }
      ]),
      spec: "Twin socket, machine on the left outlet",
      note: bad("liveworking")
        ? "The lead runs from here down to the machine on the bench with its cover off. The plug " +
          "is in and the socket switch is ON. The machine's own button is off, which is a state " +
          "the machine chose and can change — it is a request, not an isolator, and anybody " +
          "walking past with a keyboard can undo it. Nothing has been proved dead."
        : "The machine on the bench is unplugged from here and the lead is coiled on the bench " +
          "beside it. Isolated at the socket and proved dead before the cover came off."
    },
    {
      key: "exit",
      label: "The way out of this room, and what is between here and it",
      finish: "matte",
      color: bad("blockedexit") ? VISIBLE : C.cabinet,
      pos: [-8.3, 2.0, -2.0],
      build: [
        /* The door itself, in the wall. */
        { shape: "rbox", size: [0.18, 4.2, 2.4], pos: [0, 0, 0], r: 0.04 },
        { shape: "cyl", size: [0.7, 0.22, 0.7], pos: [0.14, 0, 0.9], rot: [0, 0, Math.PI / 2],
          mat: "steel" },
        /* The push bar across it. */
        { shape: "cyl", size: [0.16, 2.0, 0.16], pos: [0.2, -0.2, 0], rot: [Math.PI / 2, 0, 0],
          mat: "steel" },
        /* And the stack of machines in front of it. */
        { shape: "rbox", size: [1.6, 0.7, 2.0], pos: [1.3, -1.5, 0.3], r: 0.04, shade: 0.82 },
        { shape: "rbox", size: [1.6, 0.7, 2.0], pos: [1.3, -0.75, 0.3], r: 0.04, shade: 0.9 },
        { shape: "rbox", size: [1.6, 0.7, 2.0], pos: [1.35, 0.0, 0.25], r: 0.04, shade: 0.76 },
        { shape: "rbox", size: [1.5, 0.7, 1.9], pos: [1.25, 0.75, 0.35], r: 0.04, shade: 0.86 }
      ],
      spec: "Fire exit, with equipment stacked against it",
      note: bad("blockedexit")
        ? "Machines waiting to go for disposal are stacked against the fire door, because it is " +
          "the only wall nobody uses. It still opens about a third of the way, which is the " +
          "sentence everybody has settled on and the reason nothing has happened for months. " +
          "Picture leaving through it in the dark with an alarm going and people behind you. " +
          "Nothing here is broken and nothing here has failed."
        : "Clear, unobstructed, opening fully onto the escape route, with the push bar free. " +
          "There is nothing stacked against it because waiting equipment has a place of its own."
    }
  ];
}

/* =====================================================================
   4.5 — THE ROOM
   ===================================================================== */
function roomParts(G, fault) {
  var s = G.safetyenv, f = fault.key;
  var bad = function (k) { return f === k; };

  return [
    {
      key: "cupboard",
      label: "The comms cupboard, its door, and the air in it",
      finish: "plastic",
      color: (bad("toohot") || bad("humidity")) ? VISIBLE : C.cupboard,
      pos: [-5.8, 2.2, -1.0],
      build: [
        /* The cupboard shell, open at the front so the rack inside reads. */
        { shape: "plate", size: [0.16, 4.4, 3.4], pos: [-1.9, 0, 0] },
        { shape: "plate", size: [0.16, 4.4, 3.4], pos: [1.9, 0, 0] },
        { shape: "plate", size: [3.8, 0.16, 3.4], pos: [0, 2.2, 0] },
        { shape: "plate", size: [3.8, 0.16, 3.4], pos: [0, -2.2, 0] },
        { shape: "plate", size: [3.8, 4.4, 0.16], pos: [0, 0, -1.7] },
        /* The door, standing shut across the front. */
        { shape: "rbox", size: [3.6, 4.3, 0.14], pos: [0, 0, 1.72], r: 0.04 },
        { shape: "cyl", size: [0.16, 0.8, 0.16], pos: [1.4, 0, 1.85], rot: [Math.PI / 2, 0, 0],
          mat: "steel" },
        /* The kit stacked inside it. */
        { shape: "rbox", size: [3.0, 0.6, 2.4], pos: [0, 1.3, -0.2], r: 0.04, shade: 0.85 },
        { shape: "rbox", size: [3.0, 0.6, 2.4], pos: [0, 0.55, -0.2], r: 0.04, shade: 0.85 },
        { shape: "rbox", size: [3.0, 0.9, 2.4], pos: [0, -0.5, -0.2], r: 0.04, shade: 0.85 }
      ],
      spec: bad("toohot") ? s.tempC + "°C inside, specified to " + s.specC + "°C"
        : bad("humidity") ? s.rhPct + "% relative humidity, specified " + s.rhSpec + "%"
        : "Inside the specified range, door louvred",
      note: bad("toohot")
        ? "The door is solid, it is kept shut for security, and there is no vent in it and nothing " +
          "moving air through the space. It is " + s.tempC + "°C in there against equipment " +
          "specified to " + s.specC + "°C. Identical kit elsewhere in this building fails at " +
          "about a " + s.ratio + "th of the rate. Nothing in the cupboard is faulty — the cupboard " +
          "is what is wrong with it, and it has read as unreliable hardware for years."
        : bad("humidity")
        ? "The temperature in here is fine, and that is the trap — it is the half of the " +
          "specification a person can feel. The other half has been sitting at " + s.rhPct +
          "% for " + s.dryWeeks + " weeks against a specified " + s.rhSpec + "%. Air that dry " +
          "stops charge draining away, so everybody who walks in is carrying one and every board " +
          "handled in here takes some of it. The failures look random because nobody is logging " +
          "the variable that explains them."
        : "Louvred door, air moving through, temperature and humidity both inside the range the " +
          "equipment is specified for. It fails at the same rate as everything else in the " +
          "building."
    },
    {
      key: "intake",
      label: "The machine's air intake, and what it is breathing",
      finish: "plastic",
      color: bad("dustintake") ? VISIBLE : C.filter,
      pos: [-1.4, 0.7, 1.6],
      build: [
        /* A tower standing on the floor, intake at the bottom. */
        { shape: "rbox", size: [1.8, 3.6, 3.0], pos: [0, 0.9, 0], r: 0.05, shade: 0.85 },
        /* The intake grille down at ankle height — the whole point. */
        { shape: "plate", size: [0.09, 0.14, 2.2], pos: [-0.9, -0.5, 0],
          repeat: { count: 7, step: [0, 0.19, 0] }, mat: "black" },
        { shape: "plate", size: [1.5, 1.5, 0.12], pos: [-0.95, -0.2, 0], rot: [0, Math.PI / 2, 0] },
        /* The floor it is standing on. */
        { shape: "plate", size: [3.2, 0.1, 3.2], pos: [0, -1.0, 0], shade: 0.7 }
      ],
      spec: "Tower on the floor, intake at ankle height",
      note: bad("dustintake")
        ? "It is standing on the floor of a working area and its intake is at ankle height, which " +
          "is exactly where the dust is. The filter is packed solid and the machine is pulling " +
          "what the room has in it through a heatsink. This reads as a thermal fault, then as a " +
          "failing fan, then as a machine that needs replacing — and the machine is fine. Where " +
          "it is standing is the fault."
        : "Off the floor on a stand, filter clear, intake breathing air rather than the floor. " +
          "Running at the temperature it should."
    },
    {
      key: "power",
      label: "The supply feeding this room, and what else is on it",
      finish: "plastic",
      color: (bad("dirtypower") || bad("overloaded")) ? VISIBLE : C.socket,
      pos: [2.6, 2.4, -2.6],
      build: wallSocket().concat([
        /* The distribution board above it. */
        { shape: "rbox", size: [2.6, 1.6, 0.5], pos: [0, 1.7, -0.2], r: 0.05, mat: "pale" },
        { shape: "plate", size: [0.24, 0.5, 0.16], pos: [-0.85, 1.75, 0.1],
          repeat: { count: 6, step: [0.34, 0, 0] }, mat: "dark" },
        /* The plant sharing the circuit, off to one side. */
        { shape: "rbox", size: [1.6, 1.8, 1.4], pos: [2.9, -1.2, 0], r: 0.08, shade: 0.72 },
        { shape: "cyl", size: [1.0, 0.5, 1.0], pos: [2.9, 0.0, 0], rot: [Math.PI / 2, 0, 0],
          mat: "steel" }
      ]),
      spec: bad("dirtypower") ? s.plant + " on the same circuit"
        : bad("overloaded") ? s.drawnA + " A drawn through a " + s.ratedA + " A socket"
        : "Clean feed, conditioned, correctly loaded",
      note: bad("dirtypower")
        ? "The equipment is on the same circuit as " + s.plant + ", which was installed a year " +
          "ago. Every time it starts, the supply sags, and when it stops there is a surge behind " +
          "it. That is what has been killing supplies here — the symptom arrives as random " +
          "reboots and dead PSUs, and nothing about either points at the wall."
        : bad("overloaded")
        ? "Follow what is plugged into what. The rack runs off a four-way, which runs off another " +
          "four-way, which is in one desk socket rated at " + s.ratedA + " A — and the measured " +
          "draw is " + s.drawnA + " A. It tripped twice, and the trip was replaced with a " +
          s.fuseA + " A one rather than the load being reduced. It will not trip again, which is " +
          "the problem: the cable is now the weakest thing in the chain."
        : "On its own conditioned feed with nothing inductive sharing it, correctly loaded and " +
          "correctly protected. The supply is steady and the reboots people remember stopped " +
          "when that was separated."
    },
    {
      key: "bins",
      label: "Where things go when they are finished with",
      finish: "plastic",
      color: (bad("wrongdisposal") || bad("cellstorage")) ? VISIBLE : C.bin,
      pos: [6.4, 0.9, 1.4],
      build: [
        { shape: "rbox", size: [1.5, 1.9, 1.3], pos: [-1.7, 0, 0], r: 0.08 },
        { shape: "rbox", size: [1.5, 1.9, 1.3], pos: [0, 0, 0], r: 0.08 },
        { shape: "rbox", size: [1.5, 1.9, 1.3], pos: [1.7, 0, 0], r: 0.08 },
        /* Lids, and a label plate on the front of each. */
        { shape: "plate", size: [1.6, 0.12, 1.4], pos: [-1.7, 1.0, 0], mat: "dark" },
        { shape: "plate", size: [1.6, 0.12, 1.4], pos: [0, 1.0, 0], mat: "dark" },
        { shape: "plate", size: [1.6, 0.12, 1.4], pos: [1.7, 1.0, 0], mat: "dark" },
        { shape: "plate", size: [1.0, 0.5, 0.06], pos: [-1.7, 0.3, 0.68], mat: "pale" },
        { shape: "plate", size: [1.0, 0.5, 0.06], pos: [0, 0.3, 0.68], mat: "pale" },
        { shape: "plate", size: [1.0, 0.5, 0.06], pos: [1.7, 0.3, 0.68], mat: "pale" }
      ],
      spec: bad("cellstorage")
        ? "Three bins, and a cardboard box of " + s.cellCount + " cells beside the heater"
        : "Three bins: general, electrical, batteries",
      note: bad("wrongdisposal")
        ? "Three bins, correctly labelled, and the batteries out of the last " + s.psus + " " +
          "machines have gone into the general one. The bins being right is not the control — " +
          "somebody knowing which is which at the moment they are holding the thing is the " +
          "control, and that is what has not happened. This is a regulated waste stream and there " +
          "is a record that is supposed to exist for it."
        : bad("cellstorage")
        ? "The bins are right and the cells are not in them. " + s.cellCount + " lithium cells " +
          "pulled out of laptops are in a cardboard box on top of the cupboard beside the " +
          "heater, terminals uncovered and touching, " + s.swollen + " of them visibly swollen, " +
          "waiting " + s.sinceCollection + " weeks for a collection. Nothing here has failed " +
          "yet. This is the arrangement in which they fail."
        : "Three bins, correctly labelled, and the last batch went into the right ones with the " +
          "disposal recorded. Cells came out into a lidded fireproof tin with a collection " +
          "booked. The record is the part that proves it."
    },
    {
      key: "floorcable",
      label: "The cable run across the floor",
      finish: "rubber",
      color: bad("tripping") ? VISIBLE : C.cable,
      pos: [1.2, 0.15, 3.0],
      build: [
        /* A long run lying across the walkway, sagging in the middle. */
        { shape: "cyl", size: [0.22, 3.4, 0.22], pos: [-1.7, 0, 0], rot: [0, 0, Math.PI / 2] },
        { shape: "cyl", size: [0.22, 3.4, 0.22], pos: [1.7, 0.0, 0.35],
          rot: [0, 0.2, Math.PI / 2] },
        { shape: "torus", size: [0.9, 0.22], pos: [0, 0, 0.15], rot: [Math.PI / 2, 0, 0],
          seg: 16, seg2: 6, arc: Math.PI * 0.6 },
        /* The desk it was run to reach. */
        { shape: "plate", size: [3.0, 0.16, 1.8], pos: [4.4, 1.2, 0.5], shade: 0.88 },
        { shape: "cyl", size: [0.16, 2.4, 0.16], pos: [3.2, 0.0, 0.5], shade: 0.88 },
        { shape: "cyl", size: [0.16, 2.4, 0.16], pos: [5.6, 0.0, 0.5], shade: 0.88 }
      ],
      spec: "Extension run to a moved desk, across the walkway",
      note: bad("tripping")
        ? "A desk was moved and a cable was run across the floor to reach it. It crosses the way " +
          "people walk, it is not covered, not taped and not routed round. There is no fault in " +
          "any equipment here at all — this is the hazard that puts somebody on the floor, and it " +
          "is the one a technician is most likely to walk past because it is not a computer " +
          "problem."
        : "Run round the edge of the room under a cover strip, clear of the walkway. Nothing to " +
          "catch."
    },
    {
      key: "procedure",
      label: "The written procedure by the door, and who has been shown it",
      finish: "matte",
      color: bad("nevertrained") ? VISIBLE : C.notice,
      pos: [5.0, 3.0, -2.9],
      build: [
        { shape: "rbox", size: [2.6, 3.2, 0.12], pos: [0, 0, 0], r: 0.03 },
        { shape: "plate", size: [2.2, 0.1, 0.06], pos: [0, 1.1, 0.08],
          repeat: { count: 9, step: [0, -0.28, 0] }, shade: 0.74 },
        { shape: "plate", size: [0.5, 0.5, 0.06], pos: [-0.9, 1.35, 0.08], shade: 0.6 }
      ],
      spec: "Correct, current, on the wall since " + s.started,
      note: bad("nevertrained")
        ? "The procedure on the wall is correct and it is current. " + s.prev + " wrote it and " +
          "worked to it. The technician who started in " + s.started + " has never been walked " +
          "through it and has been doing the job the way they were shown at their last place. " +
          "Nothing here is broken and nothing here is missing — a procedure nobody has been shown " +
          "is a document, not a control, and there is no physical part on this bench that is at " +
          "fault."
        : "On the wall, current, and every person doing the job has been walked through it and " +
          "signed that they were. That signature is what turns it from a document into a control."
    }
  ];
}

/* =====================================================================
   THE MODEL
   ===================================================================== */

/* Which layout a fault gets. Read off the objective rather than off a list
   of fault keys, so a fault added to 4.4 next year arrives in the bench
   scene without anybody remembering a table here. */
export function layoutFor(fault) {
  var obj = String(fault.objective || "").trim();
  if (obj === "4.4") return "bench";
  if (obj === "4.5") return "room";
  throw new Error('safetymodel: fault "' + fault.key + '" is on objective "' + obj +
    '", and this bench only draws 4.4 and 4.5. Either give it one of those or ' +
    "leave it off the tracks that render a model.");
}

/* Named `benchFor` so both bench modules present the same contract to
   bench.js. The old name is kept as an alias because nothing is gained by
   breaking a caller to rename a function. */
export function benchFor(G) { return safetyModel(G); }

export function safetyModel(G) {
  var fault = G.fault;
  var which = layoutFor(fault);
  var parts = which === "bench" ? benchParts(G, fault) : roomParts(G, fault);

  return {
    key: which,
    seed: G.safetyenv ? G.safetyenv.tempC : 1,
    title: which === "bench"
      ? "The bench, and the equipment that is meant to keep you safe at it"
      : "The room, and what it is doing to the equipment in it",
    caption: which === "bench"
      ? "Six things to look at. Five of them are fine, and being fine is not the same as being " +
        "connected to anything — read what each one is actually attached to rather than whether " +
        "it is present."
      : "Six things to look at. Nothing in this room has failed; something in it is failing the " +
        "equipment, and the difference is what this objective is about.",
    camera: which === "bench"
      ? { yaw: 0.58, pitch: 0.42, dist: 20, target: [0, 1.2, 0], min: 8, max: 40 }
      : { yaw: 0.52, pitch: 0.40, dist: 21, target: [0.5, 1.4, 0], min: 8, max: 42 },
    /* The floor. Not pickable — you are not diagnosing the floor. */
    board: { shape: "plate", size: [22, 0.3, 13], pos: [0, -0.2, 0], color: "#5b6169" },
    decor: which === "bench"
      ? [
          /* The bench top the work is happening on. */
          { shape: "plate", size: [11.5, 0.35, 4.6], pos: [-1.2, 0.1, 0.6], shade: 0.88 },
          { shape: "cyl", size: [0.3, 1.4, 0.3], pos: [-6.4, -0.6, 2.5], color: "#4a4f55" },
          { shape: "cyl", size: [0.3, 1.4, 0.3], pos: [3.9, -0.6, 2.5], color: "#4a4f55" },
          /* The wall behind it. */
          { shape: "plate", size: [20, 7, 0.3], pos: [0, 3.0, -4.0], color: "#69707a" }
        ]
      : [
          { shape: "plate", size: [20, 7, 0.3], pos: [0, 3.0, -4.0], color: "#69707a" },
          { shape: "plate", size: [0.3, 7, 8], pos: [-9.5, 3.0, 0], color: "#5f666f" }
        ],
    parts: parts
  };
}

/* =====================================================================
   THE GRADED QUESTION

   "Which of these is actually at fault?" — asked after the student has read
   the bench, and answered by naming one part rather than by describing one.
   The answer is derived from the fault key, so the model and the marking
   cannot disagree.
   ===================================================================== */

/* Fault key to the part that carries it. A fault with no entry throws rather
   than falling through to a default, because a default here marks a real
   answer wrong on a real ticket and nothing on the page would say so — the
   defect family this build has been bitten by more than any other. */
const TARGET = {
  strapnotearthed: "strap",
  notdischarged: "psu",
  wrongextinguisher: "extinguisher",
  liftalone: "load",
  nosds: "chemical",
  ppeindrawer: "ppe",
  toohot: "cupboard",
  dustintake: "intake",
  dirtypower: "power",
  wrongdisposal: "bins",
  tripping: "floorcable",
  /* THE ONE THAT IS HONESTLY "NOTHING HERE". A procedure nobody has been
     shown is not a part, and offering "no physical part" as an option that
     is never correct would make it a giveaway by elimination the first time
     a student noticed. It is correct exactly once, and this is the ticket. */
  nevertrained: "none",
  liveworking: "isolation",
  blockedexit: "exit",
  overloaded: "power",
  humidity: "cupboard",
  cellstorage: "bins"
};

export function locateTarget(fault) {
  var t = TARGET[fault.key];
  if (!t) {
    throw new Error('safetymodel: fault "' + fault.key + '" has no entry in TARGET, so the ' +
      "locate question on it has no correct answer. Add one — every fault this track deals " +
      "renders this control.");
  }
  return t;
}

/* The options, built from the model rather than written out, so a part added
   to a layout appears here without a second edit. */
export function locateChoices(model) {
  /* The "nothing here" option is worded for the room it is offered in. It
     said "on this bench" on both layouts, which on the environment tickets
     described a bench the student was not looking at — and this is the
     option that is correct exactly once, so it is the last one that should
     read as though it were written for a different page. */
  var nowhere = model.key === "bench"
    ? "Nothing here is at fault — what is wrong is not a thing on this bench"
    : "Nothing here is at fault — what is wrong is not a thing in this room";
  return model.parts.map(function (p) {
    return { key: p.key, label: p.label };
  }).concat([{ key: "none", label: nowhere }]);
}

export function locateWhy(fault, chosen, model) {
  var want = locateTarget(fault);
  if (chosen === want) {
    if (want === "none") {
      return "Yes, and this is the only ticket on this track where that is the answer. " +
        fault.root;
    }
    return "Yes. " + fault.root;
  }
  if (want === "none") {
    return "Read that part's note again — there is nothing wrong with it. Everything physical " +
      "in this room is correct, current and in place, which is what makes this one hard: the " +
      "control that is missing is not an object.";
  }
  if (chosen === "none") {
    return "There IS something here, and it is a thing you could walk up to and point at. Go back " +
      "through the six notes and find the one describing something that is present and not doing " +
      "its job — connected to the wrong thing, rated for the wrong thing, or standing in the " +
      "wrong place.";
  }
  var p = (model.parts || []).filter(function (x) { return x.key === chosen; })[0];
  return "Read what that one actually says: " + (p ? p.note : "") + " Being present and being " +
    "correct are not the same test, and only one thing in this room fails the second one.";
}

/* The last rung of the ladder for this control. Names where to look and
   never which part it is. */
export function locateHint(fault) {
  return locateTarget(fault) === "none"
    ? "Work through all six and try to fault one. You will not manage it — every physical thing " +
      "in this room is correct, in date and in place. Ask what is left when the objects are all " +
      "fine, and who was supposed to know something."
    : "Stop reading the parts for whether they are THERE and start reading them for what they " +
      "are attached to, what they are rated for, or where they are standing. Five of these are " +
      "doing their job. One is present and doing nothing.";
}
