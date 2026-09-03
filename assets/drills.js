/* =====================================================================
   Drills — the generator

   A ticket teaches a student to work a call. It does not teach them the
   forty names the exam expects them to recognise on sight, and six steps of
   methodology is an expensive way to find out whether somebody knows what
   vishing is. That is what these are for: short, generated, one question at
   a time, on the recall the tickets assume.

   NOTHING HERE IS A QUESTION BANK. Every subject is a table of ITEMS, each
   carrying the same set of attributes, and the questions are derived from
   the table:

     identify   the attributes are shown WITHOUT the name and the student
                names it. The wrong options are its siblings, so they are
                always plausible and always from the same world.
     attribute  the item is named and one of its attributes is asked for.
                The wrong options are the other items' values for that same
                attribute — again real, again from the same world.

   So a subject with seventeen items and four askable attributes generates
   eighty-five distinct questions, the wrong options are never filler, and
   adding an item adds five questions rather than one. A student who
   memorised the order of the options learns nothing, because the order is
   seeded per question and Shuffle reseeds the subject.

   THE RULE THAT KEEPS AN ATTRIBUTE QUESTION HONEST: it is only asked when
   at least three distinct answers exist across the subject. A field that is
   yes on some items and no on the rest makes a coin toss wearing the
   clothes of a question, and the registry check refuses one.
   ===================================================================== */
import { OS_SUBJECTS } from "./drillos.js";
import { SEC_SUBJECTS } from "./drillsec.js";
import { OPS_SUBJECTS } from "./drillops.js";
import { OS2_SUBJECTS } from "./drillos2.js";
import { SEC2_SUBJECTS } from "./drillsec2.js";
import { OPS2_SUBJECTS } from "./drillops2.js";
import { OS3_SUBJECTS } from "./drillos3.js";
import { MOB_SUBJECTS } from "./drillmob.js";
import { OPS3_SUBJECTS } from "./drillops3.js";

/* Nine files rather than one. The first three were written when eleven
   subjects covered sixteen objectives; the next three completed the other
   twenty; the last three split the four subjects that had been shared
   between two or three objectives each, which was leaving nine of them at
   about half the depth of everything else.

   Split by domain and by when they were written rather than merged, because
   a five-thousand-line table is a table nobody reads before adding to it.

   ONE SUBJECT PER SUB-OBJECTIVE, now, with no exceptions. That is not
   tidiness: the route page reports one number per row, and a subject shared
   between three objectives reported one number that meant a third as much
   for each of them. */
export const SUBJECTS = [].concat(
  OS_SUBJECTS, OS2_SUBJECTS, OS3_SUBJECTS,
  SEC_SUBJECTS, SEC2_SUBJECTS,
  MOB_SUBJECTS,
  OPS_SUBJECTS, OPS2_SUBJECTS, OPS3_SUBJECTS);

/* =====================================================================
   THE MIXED DRILL — one question at a time, and nobody tells you the subject

   The thirty-six subjects above each announce themselves. That is right for
   learning a subject and wrong for finding out whether you know it: a
   student who is told "this is a malware question" has already been given
   the half of the work that separates vishing from a rootkit from a
   permissions problem. Here the subject is withheld, the questions arrive
   interleaved, and placing the question is part of answering it.

   IT DRAWS FROM THE OTHER SUBJECTS RATHER THAN ADDING NEW ONES. That is
   deliberate and it is the same shape Core 1's mixed drill has: the point of
   a mixed sitting is meeting work you have already met, out of order and out
   of context. So the count below is a count of QUESTIONS ASKED, not of new
   questions written, and the README says so where it reports the totals.

   Two per subject rather than the whole 2,523, because a mixed sitting a
   student never finishes teaches nothing about whether they have finished.
   One identify and one attribute from each, so both kinds appear and no
   subject dominates the deal.
   ===================================================================== */
export const MIXED_SUBJECT = {
  key: "mixed",
  objs: [],
  mixed: true,
  label: "Mixed drill — you are not told the subject",
  identifyAsk: "Which one is this?",
  items: [],
  asks: [],
  blurb: "Seventy-two questions from all thirty-six subjects, interleaved, with nothing " +
    "saying which is which. Every other drill here tells you the subject before it asks, " +
    "and that hands over half the work: told it is a malware question you are choosing " +
    "between six kinds of malware, and told nothing you are first working out that malware " +
    "is what this is about. The exam does not label its questions and neither does a caller. " +
    "Work this when the numbered subjects are done — it is not where to learn them, it is " +
    "where to find out whether you know them cold.",
  hint: "Read the lines before you read the options. Ask what KIND of thing is being " +
    "described — a tool, a protocol, a procedure, a policy, a symptom — because that " +
    "usually settles which handful of answers is even in play, and the options themselves " +
    "will then tell you which corner of the book you are in."
};

/* How many of each subject's questions the mixed sitting takes. Two: one
   identify, one attribute. */
const MIXED_PER_SUBJECT = 2;

/* Built once, and deterministically — the count is what the picker, the
   progress store and the route page all report, so it must not move with
   the session seed. The salts are fixed literals for exactly that reason. */
let MIXED_SPECS = null;
function mixedSpecs() {
  if (MIXED_SPECS) return MIXED_SPECS;
  var out = [];
  SUBJECTS.forEach(function (s) {
    var all = questionsFor(s);
    var ident = all.filter(function (q) { return q.kind === "identify"; });
    var attr = all.filter(function (q) { return q.kind === "attribute"; });
    /* One of each where the subject has both, and two of whichever it has
       when it does not — so a subject is never represented by fewer than
       its share because of how its table happens to be shaped. */
    var take = [];
    if (ident.length) take.push(seededShuffle("mix-id:" + s.key, ident)[0]);
    if (attr.length) take.push(seededShuffle("mix-at:" + s.key, attr)[0]);
    while (take.length < MIXED_PER_SUBJECT && all.length > take.length) {
      var pool = seededShuffle("mix-fill:" + s.key, all).filter(function (q) {
        return take.indexOf(q) === -1;
      });
      if (!pool.length) break;
      take.push(pool[0]);
    }
    out = out.concat(take);
  });
  /* COUNT THE SUBJECTS, NOT THE QUESTIONS.

     The first version of this guard compared the question count against the
     subject count, which is a different question and a weaker one: thirty
     subjects contributing two each clears "sixty is more than thirty-six"
     while six subjects are missing entirely. Counting the distinct sources
     is the thing actually being promised, and it fails the moment one drops
     out. A mixed drill that silently skips a subject is a revision plan with
     a hole in it, and the student has no way of noticing. */
  var sources = {};
  out.forEach(function (q) { sources[q.subject] = true; });
  var missing = SUBJECTS.filter(function (s) { return !sources[s.key]; })
    .map(function (s) { return s.key; });
  if (missing.length) {
    throw new Error("drills: the mixed sitting draws nothing from " + missing.length +
      " of the " + SUBJECTS.length + " subjects (" + missing.join(", ") + "), so a student " +
      "working it would never meet them and would have no way of knowing.");
  }
  /* Interleaved, so consecutive questions come from different subjects and
     the student cannot settle into one world for a run of five. */
  MIXED_SPECS = seededShuffle("mix-order", out);
  return MIXED_SPECS;
}

/* Which subject a mixed question came from. The page needs it for the hint
   ladder — a stuck student gets the SOURCE subject's opening nudge, not the
   mixed one's, because "work out what kind of thing this is" is advice they
   have already had and failed on three times by then. */
export function homeSubject(q) {
  var s = subjectByKey(q && q.subjectKey);
  if (!s) {
    throw new Error('drills: question "' + (q && q.id) + '" names no subject it came from, so ' +
      "its hint ladder cannot be built. Every built question carries `subjectKey`.");
  }
  return s;
}

export function subjectByKey(key) {
  if (key === MIXED_SUBJECT.key) return MIXED_SUBJECT;
  return SUBJECTS.filter(function (s) { return s.key === key; })[0] || null;
}

/* ---------------------------------------------------------------------
   The seeded shuffle. Same one the tickets use, so a drill is as
   unmemorisable as a ticket and for the same reason.
   --------------------------------------------------------------------- */
function hash(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(seedKey, arr) {
  var r = rng(hash(String(seedKey)));
  var out = arr.slice();
  for (var i = out.length - 1; i > 0; i--) {
    var j = Math.floor(r() * (i + 1));
    var t = out[i]; out[i] = out[j]; out[j] = t;
  }
  return out;
}

/* ---------------------------------------------------------------------
   Which attributes of a subject can be asked about, and why one cannot.
   Exported because the registry check asks the same question and there
   must not be two answers to it.
   --------------------------------------------------------------------- */
export function askableFields(subject) {
  return subject.asks.filter(function (a) {
    return distinctValues(subject, a.field).length >= 3;
  });
}

export function distinctValues(subject, field) {
  var seen = [];
  subject.items.forEach(function (it) {
    var v = it[field];
    if (v === undefined || v === null || !String(v).trim()) return;
    if (seen.indexOf(String(v)) === -1) seen.push(String(v));
  });
  return seen;
}

/* ---------------------------------------------------------------------
   Every question a subject can ask, in a fixed order. The page deals
   them in a seeded order on top of this, so the list itself never has to
   be shuffled — which matters because the count is what the picker, the
   progress store and the route page all report.
   --------------------------------------------------------------------- */
export function questionsFor(subject) {
  /* The mixed sitting holds no items of its own — its questions are the
     other subjects', drawn once and kept. */
  if (subject.mixed) return mixedSpecs();
  var out = [];
  var asks = askableFields(subject);
  subject.items.forEach(function (it) {
    out.push({ kind: "identify", subject: subject.key, item: it.key });
    asks.forEach(function (a) {
      if (it[a.field] === undefined || !String(it[a.field]).trim()) return;
      out.push({ kind: "attribute", subject: subject.key, item: it.key, field: a.field });
    });
  });
  return out;
}

export function drillCount(subjectKey) {
  var s = subjectByKey(subjectKey);
  return s ? questionsFor(s).length : 0;
}

/* The single line that belongs to this item and to no other in the subject.
   Used to explain a correct identification, and to point at it in the last
   rung of the ladder. Null when the item is only separable by combining
   two or more lines. */
export function onlyLine(subject, item) {
  var hit = subject.asks.filter(function (a) {
    var v = item[a.field];
    if (v === undefined || !String(v).trim()) return false;
    return subject.items.filter(function (other) {
      return String(other[a.field]) === String(v);
    }).length === 1;
  })[0];
  if (!hit) return null;
  return { label: hit.rowLabel || hit.label || hit.field, value: String(item[hit.field]) };
}

/* Does this text name the thing, as a word rather than as a fragment? "WPA"
   inside "WPA2" is not naming WPA, and treating it as though it were makes
   the rule unusable on any subject with a numbered family in it. */
export function namesIt(text, name) {
  var n = String(name).trim();
  if (!n) return false;
  var re = new RegExp("(^|[^0-9A-Za-z])" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
    "([^0-9A-Za-z]|$)", "i");
  return re.test(String(text));
}

/* ---------------------------------------------------------------------
   The last rung of the drill ladder, derived from the table.
   --------------------------------------------------------------------- */

/* Which of this item's lines are true of it and of nothing else in the
   subject. Those are the lines that settle an identify question on their
   own, and naming them is the strongest hint that is not the answer. */
export function discriminators(subject, item) {
  var unique = subject.asks.filter(function (a) {
    var v = item[a.field];
    if (v === undefined || !String(v).trim()) return false;
    return subject.items.filter(function (other) {
      return String(other[a.field]) === String(v);
    }).length === 1;
  }).map(function (a) { return (a.rowLabel || a.label || a.field).toLowerCase(); });

  if (!unique.length) {
    return "No single line settles this one, so it has to be done by elimination: take each " +
      "option in turn and find the line above that makes it impossible.";
  }
  if (unique.length === 1) {
    return "One line above is true of this and of nothing else on the list — the one about " +
      unique[0] + ". Read it again and ask which option it could only be.";
  }
  return "Two of these lines are true of this and of nothing else on the list: the one about " +
    unique[0] + ", and the one about " + unique[1] + ". Either settles it on its own.";
}

/* The reminder used as the last rung of an attribute question. Returns
   nothing when it would contain the answer, so the ladder ends a rung
   shorter rather than giving the game away. */
export function purposeRung(item, answer) {
  if (!item.oneLine) return null;
  var a = String(answer).toLowerCase();
  var one = String(item.oneLine).toLowerCase();
  if (a && one.indexOf(a) !== -1) return null;
  /* And the other way round: an answer that contains the one-line is just
     as much of a giveaway. */
  if (a && a.indexOf(one) !== -1) return null;
  return "Go back to what this actually IS: " + item.oneLine + ". Every wrong option here is " +
    "true of something else in this subject — which one follows from that?";
}

/* ---------------------------------------------------------------------
   One question, built. `seed` reseeds the option order and the choice of
   which attributes to show on an identify question, so Shuffle changes
   what a student sees without changing what is true.
   --------------------------------------------------------------------- */
export function buildQuestion(spec, seed) {
  var subject = subjectByKey(spec.subject);
  if (!subject) throw new Error('drills: no subject "' + spec.subject + '".');
  var item = subject.items.filter(function (i) { return i.key === spec.item; })[0];
  if (!item) {
    throw new Error('drills: subject "' + subject.key + '" has no item "' + spec.item + '".');
  }
  var salt = String(seed || 1) + ":" + subject.key + ":" + item.key + ":" + (spec.field || "id");

  if (spec.kind === "identify") {
    /* The attributes, minus the name, in a seeded order — so the same item
       does not always open with the same line. Every askable attribute is
       shown: withholding some would make the question a guess rather than
       a reading. */
    var rows = subject.asks.filter(function (a) {
      return item[a.field] !== undefined && String(item[a.field]).trim();
    }).map(function (a) {
      return { label: a.rowLabel || a.label, value: String(item[a.field]) };
    }).filter(function (r) {
      /* A line that contains the item's own name answers the question by
         being shown. Services opens with "services.msc"; printing that above
         "Which Windows tool is this?" is not a question. The line is dropped
         rather than the item, because the rest of the table still makes a
         real question. */
      return !namesIt(r.value, item.label);
    });
    if (!rows.length) {
      throw new Error('drills: every line on "' + subject.key + "." + item.key +
        '" contains its own name, so an identify question on it would read itself out. ' +
        "Reword the attributes or drop the identify question for this subject.");
    }
    var choices = seededShuffle(salt, subject.items.map(function (i) { return i.label; }));
    return {
      id: subject.key + ":" + item.key + ":identify",
      kind: "identify",
      ask: subject.identifyAsk || "Which one is this?",
      rows: seededShuffle(salt + "-rows", rows),
      choices: choices,
      answer: item.label,
      why: function (chosen) {
        if (chosen === item.label) {
          /* Say WHY it was that one, not just that it was. The version that
             shipped returned the item's name and a full stop on any subject
             whose items carried no `tell`, so getting it right taught
             nothing — which is most of what a drill is for. What settles it
             is the line that belongs to this item and to nothing else, so
             that is what the explanation names. */
          var parts = [item.label];
          if (item.oneLine) parts.push("\u2014 " + item.oneLine + ".");
          else parts.push("\u2014 correct.");
          if (item.tell) parts.push(item.tell + ".");
          var only = onlyLine(subject, item);
          if (only) {
            parts.push("What settles it is the line about " + only.label.toLowerCase() +
              " \u2014 " + only.value + " \u2014 which is true of this and of nothing else " +
              "on the list.");
          }
          return parts.join(" ");
        }
        var other = subject.items.filter(function (i) { return i.label === chosen; })[0];
        if (!other) return "That is not one of these.";
        /* Say why the CHOSEN one is wrong, and do not name the right one.
           The version that shipped ended "one of them is true of RTO and not
           of Retention", which hands over the answer to anybody who gets it
           wrong once — and a drill you can fail your way through teaches
           nothing. */
        return (subject.confusable && subject.confusable(item, other)) ||
          (other.label + " is " + (other.oneLine || "a different thing") +
            ". Read the lines above again \u2014 at least one of them is true of what you are " +
            "looking at and not of " + other.label + ".");
      },
      /* The last rung, computed rather than written. A line whose value
         belongs to this item and to nothing else on the list settles the
         question on its own, so naming those lines hands over the method
         without handing over the answer. Falls back to the item's own hint
         where one is written, and to nothing where neither exists — a rung
         that repeats the subject's opening sentence is not a rung. */
      hint: item.hint || discriminators(subject, item),
      subjectKey: subject.key,
      itemKey: item.key
    };
  }

  if (spec.kind === "attribute") {
    var ask = subject.asks.filter(function (a) { return a.field === spec.field; })[0];
    if (!ask) {
      throw new Error('drills: subject "' + subject.key + '" has no ask on field "' +
        spec.field + '".');
    }
    var values = distinctValues(subject, spec.field);
    if (values.length < 3) {
      throw new Error('drills: "' + subject.key + "." + spec.field + '" has only ' +
        values.length + " distinct answers across the subject, so every question on it " +
        "is a coin toss. Give it more range or take the ask off.");
    }
    return {
      id: subject.key + ":" + item.key + ":" + spec.field,
      kind: "attribute",
      ask: ask.ask(item),
      rows: [],
      choices: seededShuffle(salt, values),
      answer: String(item[spec.field]),
      why: function (chosen) {
        if (chosen === String(item[spec.field])) {
          /* A fallback of "Task Manager: taskmgr." repeats the question back
             at the student and teaches nothing, which is what most of these
             were. Say which attribute was being asked for, give the answer,
             and then say what the thing IS — because the answer follows from
             that, and that is the part worth carrying away. */
          if (ask.whyRight) return ask.whyRight(item);
          var lead = item.label + " \u2014 " + String(ask.rowLabel || ask.label).toLowerCase() +
            ": " + item[spec.field] + ".";
          return item.oneLine ? lead + " It is " + item.oneLine + "." : lead;
        }
        var owner = subject.items.filter(function (i) {
          return String(i[spec.field]) === String(chosen);
        })[0];
        return (ask.whyWrong && ask.whyWrong(item, owner, chosen)) ||
          ("That is true of " + (owner ? owner.label : "something else in this subject") +
            ", which is a different thing. Go back to what " + item.label +
            " is for, and ask what follows from that.");
      },
      /* The last rung reminds them what the thing IS, because every wrong
         option here is true of something else in the subject and the right
         one follows from the purpose. Suppressed when the one-line
         description contains the answer, which would make the hint the
         answer with extra words around it. */
      hint: (ask.hint && ask.hint(item)) || item.hint || purposeRung(item, String(item[spec.field])),
      subjectKey: subject.key,
      itemKey: item.key
    };
  }

  throw new Error('drills: unknown question kind "' + spec.kind + '".');
}
