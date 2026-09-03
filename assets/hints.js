/* =====================================================================
   Guided hints

   Nothing appears for the first two wrong answers. A student who is one
   guess from it should be allowed to get there on their own, and a page
   that starts helping the moment somebody is wrong teaches them to guess
   and wait.

   From the third wrong answer, one nudge per attempt, escalating. The rule
   every one of them obeys: NEVER the answer, and never a shortlist so
   narrow that the answer falls out of it. What they give instead is the
   thing a good instructor gives — where to look, how to reason, which
   tempting option to rule out and why, and finally the reasoning that
   produces the answer without stating it.

   Four rungs, in this order:

     1  WHERE   go back and read the right instrument. Written per track,
                on the track, because that is the only place that knows
                what this bench renders.
     2  HOW     the reasoning move for this KIND of question. Identifying a
                symptom, choosing a remedy and writing a ticket are three
                different mental operations and a general nudge helps none
                of them.
     3  RULE OUT  the reflex this fault punishes, and why it is wrong.
                Built from the fault's own wrongReflex and wrongWhy.
     4  THIS ONE  the fault's own hint — written against this specific
                scenario, handing over the reasoning and stopping one step
                short of the conclusion.

   Rungs 1 and 4 are read off the track and the fault rather than looked up
   in a table here, because a table here does not grow when a track or a
   fault is added and the ladder silently gets shorter. Both are required
   by the registry check for exactly that reason.
   ===================================================================== */

import { locateHint } from "./bench.js";

/* The reasoning move, per kind of question. */
const HOW = {
  identify: "Split what the caller said into two piles: things they SAW, and things they CONCLUDED. " +
    "A symptom is something a camera in the room could have recorded. A conclusion is their guess at a cause.",
  cause: "Stop trying to recognise it and start ruling things out. Take each option in turn and look for the " +
    "one piece of evidence that would make it impossible. The option you cannot kill is your answer.",
  evidence: "Evidence is not the same as the symptom. The symptom is what is happening; the evidence is the " +
    "specific reading that tells you WHY, and it will be one line in one of the panels above.",
  part: "You have already confirmed the cause. This is asking you to name the thing you will actually change — " +
    "go back to what your isolating tool told you and read it literally.",
  locate: "Open each thing on the bench and read its note rather than its label. The label tells you what it " +
    "IS; the note tells you what it is attached to, what it is rated for, or where it is standing. Everything " +
    "here is present and most of it is correct, and this question is about the difference.",
  scope: "Before you choose a fix, settle what KIND of thing this is. A machine that cannot do what was asked, " +
    "a machine that was set up wrongly, and a machine with nothing wrong with it all produce the same phone call " +
    "and take three different answers.",
  remedy: "The list is ordered by what it costs the customer. Start at the top and work down to the first one " +
    "that addresses the specific thing your tool told you — not the first one you feel confident about. If your " +
    "answer would have been the same before you opened the tool, it is not an answer to what the tool said.",
  verify: "Ask what the user was doing when they called, and whether what you have just done would let them " +
    "do it again. Anything that proves the machine works but not that the job works is not verification.",
  prevent: "A preventive measure has to address THIS cause. Read each option and ask whether it would have " +
    "stopped this exact fault, or whether it is just good practice that happens to be true.",
  doc: "Write for the person who picks this ticket up in six months knowing nothing. What would they need " +
    "in order to trust your conclusion rather than just repeat your action?",
  backup: "This one is not about the fault at all. It is about what you would lose if the next thing you did " +
    "went wrong.",
  presents: "This asks what the call SOUNDED like, before you had any evidence at all. Take the caller's own " +
    "words and ask which domain a technician would have filed them under on the strength of those words alone. " +
    "What you have since found out is not the answer to this one — it is the answer to the next one.",
  lives: "This asks where the fault actually IS, which is settled by the reading and never by the report. Take " +
    "the domain the call presented as and rule it out first, out loud, with the evidence that rules it out. " +
    "Whatever is left after that is what you are looking at."
};

/* Which of the six methodology steps a question belongs to, for hints one
   and two. Every id the six steps render is named here; anything new falls
   to elimination, which is wrong for no question and ideal for few. */
function askKind(id) {
  if (/identify-backup/.test(id)) return "backup";
  if (/identify-symptom/.test(id)) return "identify";
  if (/theory-evidence/.test(id)) return "evidence";
  if (/theory-cause/.test(id)) return "cause";
  if (/test-locate/.test(id)) return "locate";
  if (/test-part/.test(id)) return "part";
  if (/plan-presents/.test(id)) return "presents";
  if (/plan-lives/.test(id)) return "lives";
  if (/plan-scope/.test(id)) return "scope";
  if (/plan-remedy|plan-procedure/.test(id)) return "remedy";
  if (/verify-prevent/.test(id)) return "prevent";
  if (/verify-what/.test(id)) return "verify";
  if (/doc-/.test(id)) return "doc";
  return "cause";
}

/* =====================================================================
   WHERE TO LOOK, once the hints are spent.

   Derived from the same askKind() the hint text uses, so the highlight can
   never point somewhere the words contradict. Three cases, and the third is
   the one worth being honest about:

     instruments  the readings in this step. The hint for these kinds already
                  says "go back and read the instruments", and the step only
                  renders the panels it needs, so every panel in it IS the
                  right granularity.
     brief        the caller's own words. Sending a student to a settings
                  page to settle what somebody SAID is advice that cannot
                  help, which is why the hint text refuses to do it.
     none         nothing on the page bears on it. Documentation, verification
                  and prevention are answered by reasoning about the person on
                  the other side, not by re-reading a panel. Highlighting
                  something anyway — the nearest table, the step intro — would
                  be a lie dressed as help, and a student who followed it
                  would be looking for an answer that is not there.
   ===================================================================== */
export function lookTarget(id) {
  const kind = askKind(id);
  if (kind === "identify" || kind === "presents") return "brief";
  if (kind === "doc" || kind === "verify" || kind === "prevent" || kind === "backup") return "none";
  return "instruments";
}

/* What the highlight says about itself. Never names the answer. */
export const LOOK_LABEL = {
  instruments: "The answer is in the readings, not in the options. Re-read what is marked.",
  brief: "This is settled by what the caller actually said. Re-read the marked quote, slowly.",
  none: "Nothing on this page will settle this one — that is why nothing is marked. " +
    "It is answered by thinking about the person who reads this next, not by finding a reading."
};

/* The escalating list for an ordinary graded question.

   `where` is the track's own sentence about where its evidence lives, and
   `fault` is the fault being worked. Both come from the ticket rather than
   from a table in this file, so a track or a fault added next year gets a
   full ladder on the day it is written. */
export function questionHints(id, where, fault) {
  const kind = askKind(id);
  const out = [];

  if (kind === "backup") {
    out.push("This one is not about the fault at all. It is about what you would lose if the next thing " +
      "you did went wrong.");
    out.push("The methodology puts one step ahead of every repair, and it is the same step whether the job " +
      "is a setting or a rebuild. Ask what is irreplaceable here.");
    out.push("Everything on this list is something a technician might reasonably do. Only one of them protects " +
      "the customer from you. Which option leaves them no worse off if this goes badly?");
    if (fault && fault.hint) out.push(fault.hint);
    return out;
  }

  /* Rung one. Step one is about the call, not the instruments — sending a
     student to a settings page to answer a question about what the caller
     said is advice that cannot help them. */
  if (kind === "identify" || kind === "presents") {
    out.push("Nothing in the instruments will settle this one. Go back to the caller's own words at the top " +
      "of this step and read them again, slowly.");
  } else if (kind === "doc" || kind === "verify" || kind === "prevent") {
    out.push("This is not a diagnosis question, so re-reading the instruments will not help. Think about the " +
      "person on the other side of it — the user, or the technician who picks this up next.");
  } else {
    out.push("Go back and read " + (where || "the panels above") + " again. Almost every wrong answer on this " +
      "page is an answer given before the instruments were read properly.");
  }

  /* Rung two. */
  out.push(HOW[kind] || HOW.cause);

  /* Rung three: what it is NOT, and why. This eliminates the option a
     student is most likely to have picked and hands over the reasoning
     rather than the conclusion. */
  if (kind === "presents" && fault && fault.blame) {
    /* The two domain questions are graded against each other, so the thing
       to rule out is not a remedy — it is the OTHER question. A student who
       has just done the diagnosis will answer both with where it lives. */
    out.push("Here is the one to rule out: the domain you have just proved it lives in. That is the answer " +
      "to the other question. This one wants the domain the caller's own account pointed at, and the caller " +
      "pointed at " + fault.blame.toLowerCase() + ".");
  } else if (kind === "lives" && fault && fault.evidence) {
    out.push("Here is the one to rule out: the domain it was REPORTED as. That is the answer to the other " +
      "question, and giving it here is the mistake this track exists to stop. What you actually have is: " +
      fault.evidence + ". Ask which domain that belongs to.");
  } else if (fault && fault.wrongWhy && fault.wrongReflex) {
    out.push("Here is the one to rule out. The obvious answer here is " + fault.wrongReflex +
      " — and it is wrong, because: " + fault.wrongWhy + " Now ask what is left.");
  } else if (fault && fault.observable) {
    out.push("Read the observation once more, slowly: " + fault.observable + ". Then ask which option would " +
      "produce exactly that, and nothing more and nothing less.");
  }

  /* Rung four: the fault's own hint. Deliberately the strongest, because
     the point of this is that a student who keeps working gets there. It
     still does not say the answer; it hands them the reasoning that
     produces it. */
  if (kind === "locate") {
    /* The locate question's last rung comes off the bench rather than off
       the fault, because the fault's own hint is written to get somebody to
       the DIAGNOSIS and this question wants them to get to the OBJECT. On
       the one ticket whose answer is "nothing here", the fault's hint would
       send a student hunting through six parts for a seventh that does not
       exist. */
    out.push(locateHint(fault));
    return out;
  }
  if (fault && fault.hint) out.push(fault.hint);
  return out;
}

/* =====================================================================
   DRILL HINTS

   The same contract as the tickets': silent for two, then escalating, and
   never the answer. Three rungs rather than four, because a drill question
   has no instruments to be sent back to — the whole question is on the
   screen already.

     1  the subject's own approach — how to sort this kind of thing
     2  the reasoning move for THIS kind of question, which is different for
        "name the thing from its attributes" and "give one attribute of a
        thing you have been named"
     3  the item's own hint, written for this specific item

   Rungs 1 and 3 are read off the subject and the question rather than
   looked up here, for the same reason the ticket ladder does it: a table
   here does not grow when a subject does.
   ===================================================================== */
const DRILL_HOW = {
  identify: "Do not try to recognise it whole. Take the lines one at a time and ask which " +
    "candidates each one rules OUT — most of them will be gone after two.",
  attribute: "You already know what it is. Now work forward from what it is FOR, because " +
    "every wrong option on this list is true of something else in the same subject, and " +
    "the one that fits is the one that follows from the purpose."
};

export function drillHints(q, subjectHint) {
  const out = [];
  if (subjectHint) out.push(subjectHint);
  out.push(DRILL_HOW[q.kind] || DRILL_HOW.identify);
  if (q.hint && q.hint !== subjectHint) out.push(q.hint);
  return out;
}

/* =====================================================================
   The graded controls that are not ordinary questions.

   Four of them, one per control this build renders. Each ends by pointing
   at the ticket's own evidence rather than at a rule of thumb, because a
   rule of thumb is the same sentence on every ticket and a student learns
   to skip it.
   ===================================================================== */
export const CONTROL_HINTS = {
  bench: [
    "You are being timed on this. Before you open anything else, ask what each tool would tell you if it came " +
      "back clean — a test whose answer changes nothing is a test not worth running.",
    "Look at what the caller has already told you, and pick the tool that would CONFIRM or kill that, rather " +
      "than the one that explores something new.",
    "The cheapest reading that separates two possibilities beats the thorough one that separates none. Which " +
      "single tool would let you cross off the largest number of options at once?"
  ],
  osscope: [
    "Two facts already on the last step answer this completely, and neither of them needs a tool. Go back and " +
      "read what a second account did and what anybody else on this build reported.",
    "Work outwards. If a second account on the same machine is fine, nothing about the machine can explain it. " +
      "If a second account meets it too, ask whether anybody else has — and if they have, you are standing " +
      "at the wrong computer.",
    "There are only three answers and each one is ruled in or out by one line on the scope panel. A clean second " +
      "account rules one in. A machine nobody else reports rules another in. The same symptom on a machine you " +
      "have never touched rules the third in, and it is the one people never check for."
  ],
  ladder: [
    "Every option here would work on some ticket on this track. Ask a narrower question: which one addresses the " +
      "specific reading the tool gave you, rather than which one would probably clear it up?",
    "The list is ordered by what it costs the customer — their time, their data, their afternoon. Start at " +
      "the top and work down until you reach the first one that actually addresses what you found.",
    "One option on this list fixes every fault on this track, and that is exactly what makes it wrong on all of " +
      "them. If your answer would have been the same before you opened the tool, it is not an answer to what " +
      "the tool said."
  ],
  procedure: [
    "Start from what has to be true before anything is touched, and build outward. The opening steps of every " +
      "procedure on this build are about making it safe, or lawful, or reversible to do the job at all.",
    "Take each step you have chosen and ask what it DEPENDS on. Anything that assumes the machine is contained, " +
      "or the evidence preserved, or the change approved, has to come after the step that makes it so.",
    "Read your list back as though you were carrying it out, one line at a time. The first moment you would be " +
      "acting on something you have not yet made safe — or declaring it finished before you have proved it " +
      "— is where the order breaks. And if a step on your list would do harm no matter where you put it, " +
      "take it off entirely."
  ]
};
