/* Prints one line per fault on a track: key, objective, root cause, the
   reflex it punishes. Used when writing the per-fault hints, so the hint is
   written against what the fault actually is rather than against its name. */
import { TRACKS } from "../assets/ticket.js";

const want = process.argv.slice(2);
const keys = want.length ? want : Object.keys(TRACKS);

keys.forEach((k) => {
  const t = TRACKS[k];
  if (!t) { console.log("no track " + k); return; }
  console.log("=== " + k + " (" + t.faults.length + ")");
  t.faults.forEach((f) => {
    console.log("- " + f.key + " [" + f.objective + "] " + (f.hint ? "HAS-HINT" : ""));
    console.log("  root: " + f.root);
    console.log("  reflex: " + f.wrongReflex);
  });
});
