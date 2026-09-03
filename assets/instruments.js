/* =====================================================================
   Field Service Center — Core 2: the shared instruments

   Three panels that are not about any one domain: what the caller claimed,
   when it first happened, and what changed on the machine in the last three
   weeks. Every track wants them and none of them owns them.

   Core 1's instruments.js is 84KB of SMART attributes, POST codes, thermal
   logs and switch tables. None of that belongs here. These three came
   across because a change record is as useful in front of a malware ticket
   as it is in front of a failing drive.
   ===================================================================== */
import { mulberry32, dayName, CHANGE_FILLER, noArticle } from "./ticket.js";

/* A seeded generator with the three shapes every panel wants. Same helper as
   the ticket generator's, deliberately duplicated rather than exported
   across: these panels are seeded off the TICKET, and a shared instance
   would let one panel's draws move another's. */
function R(seed) {
  var rng = mulberry32(seed);
  return {
    int: (a, b) => a + Math.floor(rng() * (b - a + 1)),
    pick: (a) => a[Math.floor(rng() * a.length)],
    shuffle: (a) => { var x = a.slice(); for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  };
}

export function callerClaims(G) {
  var r = R(G.seedBase + 83);
  var d = G.report.distortion.key;
  var claims = [];

  if (d === "diagnosis") {
    claims.push({
      /* The caller's own diagnosis, verbatim from the fault. It used to be
         assembled out of `wrongReflex`, which reads correctly only where the
         reflex happens to name a part — "The run it again has failed and
         needs replacing" is what that produced on the rest. */
      text: "The caller's own diagnosis: " + G.fault.blame.charAt(0).toLowerCase() +
        G.fault.blame.slice(1),
      verdict: "contradicted", source: "Bench tests and the instruments",
      why: G.fault.wrongWhy
    });
  } else if (d === "omission") {
    claims.push({
      text: "Nothing changed before this started",
      verdict: "contradicted", source: "Change record",
      why: "The change record shows: " + G.change.text + ". Callers do not think of that as a change, which is exactly why the methodology asks."
    });
  } else if (d === "timing") {
    claims.push({
      text: "It has been doing this for months",
      verdict: "contradicted", source: "Event log",
      why: "The first entry of this kind is " + dayName(G.trueDay) + " this week. People compress time when something is irritating."
    });
  } else {
    claims.push({
      text: "The machine will not come on at all",
      verdict: "contradicted", source: "POST and boot behaviour",
      why: "It is a secondhand account. The machine does power on. What it actually shows is: " + G.fault.observable + "."
    });
  }

  claims.push({
    text: "What it is actually doing: " + G.fault.observable,
    verdict: "confirmed", source: "Event log and bench tests",
    why: "This is the observation worth keeping. It survived the retelling and the instruments back it up."
  });

  claims.push({
    text: r.pick([
      "This machine is " + G.asset.age + " years old",
      "This machine has been worked on before",
      "This machine is on the asset register as " + G.assetRecord.tag
    ]),
    verdict: "confirmed", source: "Asset record",
    why: "True, checkable, and beside the point. A caller who is wrong about the fault is not wrong about everything, and dismissing them wholesale is its own mistake."
  });

  claims.push({
    text: r.pick([
      "Nobody else in the office is having the same trouble",
      "It only happens when the accounting package is open",
      "It is noticeably louder than it was a year ago",
      "It never does it when somebody is watching"
    ]),
    verdict: "unknown", source: "—",
    why: "Nothing on this page settles it. You would have to ask, or watch it. Marking it confirmed or contradicted is guessing, and guessing is what got the caller here."
  });

  return r.shuffle(claims);
}

export function firstOccurrence(G) {
  return { day: G.trueDay, label: dayName(G.trueDay) + " this week" };
}

export function changeRows(G) {
  var r = R(G.seedBase + 71);
  var filler = CHANGE_FILLER;
  var rows = [{ day: G.trueDay - r.int(1, 3), text: G.change.text, _t: G.changeIsCause ? "cause" : "benign" }];
  r.shuffle(filler).slice(0, 4).forEach(function (t) {
    rows.push({ day: r.int(-11, 3), text: t, _t: "benign" });
  });
  rows.sort(function (a, b) { return a.day - b.day; });
  return rows;
}
