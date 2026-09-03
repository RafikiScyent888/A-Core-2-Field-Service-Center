/* =====================================================================
   Field Service Center — Core 2: which bench, and one way in to it

   Two tracks put an object in front of the student, and there will not be a
   third unless it earns it the same way. Each has its own module because the
   rooms have nothing in common — an earth lead and a degausser are not
   variations on one another — and both export the same four functions, so
   this file is the only place that has to know there is more than one.

   IT DISPATCHES ON THE FAULT, NOT ON THE TRACK. app.js knows the track and
   hints.js does not: it is handed a question id, a sentence about where to
   look, and a fault. Keying on the fault's objective means both callers ask
   the same question and get the same answer, and a fault that moves between
   tracks keeps its bench.

   The alternative was a `track` argument threaded down through the hint
   ladder to reach one branch, which is how a signature ends up carrying a
   parameter that eleven of its twelve callers pass null for.
   ===================================================================== */

import * as safety from "./safetymodel.js";
import * as physsec from "./physsecmodel.js";

/* Objective to module. Stated once. A fault whose objective is not in here
   has no bench, which is true of thirty of the thirty-six. */
const BY_OBJECTIVE = {
  "4.4": safety,
  "4.5": safety,
  "2.1": physsec,
  "2.9": physsec
};

/* The tracks that render a bench, for the callers that work in tracks. Kept
   beside the objective map rather than in app.js so the two cannot disagree
   about which tickets have an object on them. */
export const BENCH_TRACKS = ["safetyenv", "physsec"];

/* The module for a fault, or null where there is nothing to draw. */
export function benchModule(fault) {
  if (!fault) return null;
  var objs = String(fault.objective || "").split("/").map(function (s) { return s.trim(); });
  for (var i = 0; i < objs.length; i++) {
    if (BY_OBJECTIVE[objs[i]]) return BY_OBJECTIVE[objs[i]];
  }
  return null;
}

/* The same four functions the two modules export, dispatched. Each throws
   rather than returning a default when asked about a fault with no bench:
   a default here would draw an empty room or mark a real answer wrong, and
   nothing on the page would say so. */
function need(fault, what) {
  var m = benchModule(fault);
  if (!m) {
    throw new Error('bench: ' + what + ' was asked for fault "' + (fault && fault.key) +
      '" on objective "' + (fault && fault.objective) + '", which has no bench. Either it ' +
      "should not be rendering one, or its objective belongs in BY_OBJECTIVE.");
  }
  return m;
}

export function benchFor(G) { return need(G.fault, "a model").benchFor(G); }
export function locateTarget(fault) { return need(fault, "the answer").locateTarget(fault); }
export function locateChoices(model, fault) {
  return need(fault, "the options").locateChoices(model);
}
export function locateWhy(fault, chosen, model) {
  return need(fault, "an explanation").locateWhy(fault, chosen, model);
}
export function locateHint(fault) { return need(fault, "a hint").locateHint(fault); }
