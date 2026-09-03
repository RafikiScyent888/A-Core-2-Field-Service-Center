/* =====================================================================
   WHAT THIS BUILD CONTAINS, DERIVED FROM THE BUILD.

   Every check in verify.mjs has to say how much it covered, and that number
   is worthless without something to compare it against. This is that
   something: the inventory, computed from the syllabus and the registries
   rather than written down.

   The reason it exists is a specific and repeated failure on Core 1. A
   walker would report "500 exercises opened, 0 problems" and look like a
   pass, when the build contained 543 and the walker had quietly stopped
   following one kind of link. Nothing in that output was false and nothing
   in it was useful, because 500 corresponded to nothing. A count with no
   expectation beside it cannot fail, and a check that cannot fail is
   decoration.

   THE FILE THAT WAS SITTING HERE WAS CORE 1's, importing a drill module this
   build did not contain, which meant `node verify/verify.mjs` had never once
   run against Core 2. Every fault found in this build by hand rather than by
   a check was found in that gap. It now counts what Core 2 actually has:
   ticket tracks, drill subjects, and the objectives behind both.
   ===================================================================== */
import { EXERCISES, OBJECTIVES, DOMAINS } from "../assets/syllabus.js";
import { ticketSlots, drillSlots } from "../assets/slots.js";
import { TRACKS } from "../assets/ticket.js";
import { SUBJECTS, MIXED_SUBJECT, subjectByKey, askableFields,
  questionsFor } from "../assets/drills.js";
import { screenKeys } from "../assets/screens.js";
import { locateTarget, BENCH_TRACKS } from "../assets/bench.js";

/* One unit is one exercise set with its own progress key: a ticket track,
   counted once per objective where the track is split across two, because
   that is how a student reaches it from the picker. */
export function units() {
  const out = new Map();
  for (const ex of EXERCISES) {
    /* A drill is one subject however many objectives it serves, because the
       same questions answer both and the student meets each of them once.
       A ticket track split across two objectives is two units, because the
       picker deals a different set of faults for each. */
    if (ex.page === "drill") {
      out.set("drill|" + ex.subject,
        { kind: "drill", key: ex.subject, id: ex.id, obj: null,
          slots: drillSlots(ex.subject) });
      continue;
    }
    const objs = ex.split ? (ex.objs || []) : [null];
    for (const o of objs) {
      out.set("ticket|" + ex.track + "|" + (o || ""),
        { kind: "ticket", key: ex.track, id: ex.id, obj: o,
          slots: ticketSlots(1, ex.track, o || null) });
    }
  }
  return out;
}

export function inventory() {
  const u = units();
  let exercises = 0, ticketExercises = 0, drillExercises = 0;
  u.forEach((v) => {
    exercises += v.slots;
    if (v.kind === "ticket") ticketExercises += v.slots; else drillExercises += v.slots;
  });
  const objectives = Object.keys(OBJECTIVES);

  /* Everything the registries claim, cross-checked against each other. An
     exercise pointing at a track that does not exist, or a track with no way
     in, is a build fault rather than a walker fault, and it is found here
     rather than by a browser failing to render something. */
  const faults = [];
  for (const ex of EXERCISES) {
    if (ex.page === "drill") {
      if (!subjectByKey(ex.subject)) {
        faults.push('syllabus exercise "' + ex.id + '" names drill subject "' + ex.subject +
          '", which drills.js does not have, so the picker offers a page with no questions.');
      }
      continue;
    }
    if (!TRACKS[ex.track]) {
      faults.push('syllabus exercise "' + ex.id + '" names track "' + ex.track +
        '", which is not in TRACKS, so the picker offers a page that cannot build a ticket.');
    }
    (ex.objs || []).forEach((o) => {
      if (!OBJECTIVES[o]) {
        faults.push('exercise "' + ex.id + '" claims objective "' + o +
          '", which the syllabus does not list.');
      }
    });
  }
  for (const key of Object.keys(TRACKS)) {
    if (!EXERCISES.some((e) => e.track === key)) {
      faults.push('track "' + key + '" has no exercise in the syllabus, so nothing on the ' +
        "picker can reach it — the tickets exist and no student can open them.");
    }
    if (!TRACKS[key].faults || !TRACKS[key].faults.length) {
      faults.push('track "' + key + '" has an empty fault list.');
    }
    if (!TRACKS[key].blurb) {
      faults.push('track "' + key + '" has no blurb, so the page opens with no account of ' +
        "what the student is about to be asked to do.");
    }
    /* The first rung of the hint ladder. It used to live in a table in
       hints.js keyed by track, which held thirteen Core 1 track names and
       none of these nineteen, so every hint on every ticket opened with
       "go back and read the panels above" — true of any page ever built. */
    if (!TRACKS[key].where || !String(TRACKS[key].where).trim()) {
      faults.push('track "' + key + '" has no `where`, so the first hint on every question of ' +
        "this track cannot name the instruments a student is being sent back to.");
    }
    /* Every fault has to carry the fields the six steps read off it. A
       missing one does not throw — it renders as an empty option or the word
       "undefined", which is how twenty tickets came to have no correct answer
       in step five without anything reporting it. */
    (TRACKS[key].faults || []).forEach((f) => {
      ["key", "part", "objective", "root", "observable", "fixes",
        "wrongReflex", "wrongWhy", "evidence", "prevent", "blame", "hint"].forEach((field) => {
        if (!f[field] || !String(f[field]).trim()) {
          faults.push('track "' + key + '", fault "' + (f.key || "?") + '" has no `' + field +
            "` — the step that reads it renders an empty answer and never opens the next one.");
        }
      });
      /* A hint short enough to be generic is the failure this field exists
         to end. Every one of these is written against its own scenario, so
         a placeholder is longer than this bar without trying. */
      if (f.hint && String(f.hint).trim().length < 80) {
        faults.push('track "' + key + '", fault "' + f.key + '" has a hint of only ' +
          String(f.hint).trim().length + " characters. The last rung of the ladder is the one that " +
          "has to get a stuck student there, and a sentence that short is a general nudge wearing " +
          "a per-fault field.");
      }
      /* The hint must not simply say the answer. The part is what step
         three asks a student to name, so a hint containing it verbatim
         hands over the thing the ladder exists to make them derive. */
      if (f.hint && f.part && String(f.hint).toLowerCase().indexOf(String(f.part).toLowerCase()) !== -1) {
        faults.push('track "' + key + '", fault "' + f.key + '" has a hint containing its own ' +
          "`part` verbatim, which is the answer to step three. A hint guides to the answer and " +
          "never states it.");
      }
      if (f.objective && !OBJECTIVES[String(f.objective).split("/")[0].trim()]) {
        faults.push('track "' + key + '", fault "' + f.key + '" claims objective "' +
          f.objective + '", which is not in Core 2.');
      }
    });
  }

  /* A DRAWN SCREEN FILED UNDER A KEY NO FAULT USES IS A SCREEN NOBODY SEES.

     screens.js can check its own shape and cannot check this: it would have
     to import four tracks to know which fault keys exist, and a content file
     importing the registry is how import cycles start. So the cross-check
     lives here, where every fault in the build is already in hand. Both
     directions matter — an orphaned screen is work nobody will ever look at,
     and a fault on a track that draws screens with no screen of its own is a
     student who gets a picture on five tickets and a blank on the sixth. */
  const drawn = screenKeys();
  const allFaultKeys = [];
  Object.keys(TRACKS).forEach((k) => {
    (TRACKS[k].faults || []).forEach((f) => allFaultKeys.push(f.key));
  });
  drawn.forEach((k) => {
    if (allFaultKeys.indexOf(k) === -1) {
      faults.push('screens.js draws a screen for "' + k + '", which is not a fault in this ' +
        "build, so it is filed where nothing will ever read it.");
    }
  });
  /* WHICH OBJECTIVES DRAW A SCREEN, NOT WHICH TRACKS.

     The first version of this rule was per track and it was wrong the moment
     a mixed track appeared: socialweb carries 2.11, which is six browser
     dialogs, and 2.5, which is six phone calls and a person at a reception
     desk. There is nothing to draw for a vishing call, and a rule demanding
     one would have forced six invented screens onto tickets that are better
     without them. The objective is the honest unit — it is what decides
     whether the evidence has an appearance at all. */
  const SCREEN_OBJECTIVES = ["1.4", "1.6", "1.7", "2.2", "2.7", "2.11", "3.1"];
  const onScreenObjective = (f) => String(f.objective || "").split("/")
    .map((x) => x.trim()).some((x) => SCREEN_OBJECTIVES.indexOf(x) !== -1);
  Object.keys(TRACKS).forEach((tk) => {
    (TRACKS[tk].faults || []).forEach((f) => {
      if (onScreenObjective(f) && drawn.indexOf(f.key) === -1) {
        faults.push('fault "' + f.key + '" on track "' + tk + '" is on an objective whose ' +
          "evidence is a page a technician has to recognise, and it has no screen — so that " +
          "ticket shows a readout where its neighbours show the dialog.");
      }
    });
  });

  /* And the same rule for the bench: every fault on a track that renders one
     has to name something in the room, or its locate control has no correct
     answer and the step it gates cannot be finished. safetymodel throws on a
     missing entry, so this is here to make it a registry failure with a
     fault's name on it rather than a stack trace at render time. */
  BENCH_TRACKS.forEach((tk) => {
    (TRACKS[tk] ? TRACKS[tk].faults : []).forEach((f) => {
      try { locateTarget(f); } catch (e) {
        faults.push('track "' + tk + '" renders a bench and its fault "' + f.key +
          '" has no target on it: ' + e.message);
      }
    });
  });

  /* Every drill subject the generator holds has to be reachable from the
     picker, or it is content nobody can open — the same fault as a ticket
     track with no exercise, which this file already refuses. */
  for (const s of SUBJECTS.concat([MIXED_SUBJECT])) {
    if (!EXERCISES.some((e) => e.page === "drill" && e.subject === s.key)) {
      faults.push('drill subject "' + s.key + '" has no exercise in the syllabus, so nothing ' +
        "on the picker or the route page can reach it.");
    }
    if (!s.blurb) {
      faults.push('drill subject "' + s.key + '" has no blurb.');
    }
    if (!s.hint) {
      faults.push('drill subject "' + s.key + '" has no `hint`, so the first rung of its ' +
        "ladder is missing and a stuck student gets one fewer.");
    }
    /* A subject that DRAWS its questions rather than holding items of its own
       gets different rules, not fewer. "Has an askable attribute" cannot be
       asked of an empty table, so what is checked instead is the thing that
       can actually go wrong: that it draws something, that every subject is
       represented, and that every question it draws still resolves to a
       subject that exists. Exempting it outright would have let the mixed
       sitting quietly deal nothing. */
    if (s.mixed) {
      const drawn = questionsFor(s);
      if (!drawn.length) {
        faults.push('drill subject "' + s.key + '" draws no questions at all, so its page ' +
          "opens empty while the route map promises a sitting.");
      }
      const from = new Set(drawn.map((q) => q.subject));
      SUBJECTS.forEach((src) => {
        if (!from.has(src.key)) {
          faults.push('the mixed sitting draws nothing from "' + src.key + '", so a student ' +
            "working it would never meet that subject and would have no way of knowing.");
        }
      });
      drawn.forEach((q) => {
        if (!subjectByKey(q.subject)) {
          faults.push('the mixed sitting draws a question from "' + q.subject +
            '", which is not a subject any more.');
        }
      });
    } else if (!askableFields(s).length) {
      faults.push('drill subject "' + s.key + '" has no attribute with three or more distinct ' +
        "answers across its items, so it can only ever ask a student to name things.");
    }
    (s.objs || []).forEach((o) => {
      if (!OBJECTIVES[o]) {
        faults.push('drill subject "' + s.key + '" claims objective "' + o +
          '", which is not in Core 2.');
      }
    });
  }

  /* HOW MANY OF THE DRILL QUESTIONS ARE THE SAME QUESTIONS TWICE.

     The mixed sitting draws from the other thirty-six rather than adding
     new tables, so counting its seventy-two alongside theirs would report a
     build seventy-two questions larger than it is. Both numbers are
     returned and every line that prints a total prints the distinct one
     first — a count that quietly includes its own repeats is the kind of
     confident-sounding wrong number the syllabus file has already been
     caught carrying once. */
  const drawnDrill = questionsFor(MIXED_SUBJECT).length;

  return {
    exercises: exercises,
    ticketExercises: ticketExercises,
    drillExercises: drillExercises,
    distinctDrill: drillExercises - drawnDrill,
    drawnDrill: drawnDrill,
    subjects: SUBJECTS.length,
    units: u.size,
    tracks: Object.keys(TRACKS).length,
    objectives: objectives.length,
    domains: DOMAINS.length,
    faults: faults,
    list: u
  };
}
