/* =====================================================================
   The route through — 1.1 to 4.10

   A picker tells a student what exists. It does not tell them where to
   start, what they have already done, or what is left, and on a build with
   thirty-six sub-objectives and a couple of hundred tickets behind them
   that is most of the problem. (The totals are counted below rather than
   written here: every number this project has ever put in prose has gone
   stale within a week of somebody adding a track.)

   This is the map. Every sub-objective in numbered order, what exercises
   it, how much of it the student has worked, and one button that goes to
   the next thing they have not finished.

   IT RECOMMENDS, IT DOES NOT GATE. Nothing here is locked behind anything
   else. A student revising operational procedures the night before an exam
   should not have to work through operating systems to reach them, and an
   instructor pulling one objective up on a projector should not have to
   defeat a lock to do it. The order is the order CompTIA numbers them, and
   it is a suggestion.

   EVERY NUMBER ON THIS PAGE IS DERIVED. The count of tickets behind an
   objective comes from slots.js, which is also what the ticket page calls,
   because the same map on the other build once told a student an objective
   held five tickets when the page offered thirteen. A map that confidently
   reports the wrong thing is worse than no map.
   ===================================================================== */
import { OBJECTIVES, DOMAINS, EXERCISES } from "./syllabus.js";
import { ticketSlots, drillSlots } from "./slots.js";
import { exerciseKeyFor, progressCount, progressCorrectCount, progressAvailable } from "./progress.js";

const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h !== undefined) n.innerHTML = h; return n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* How many tickets sit behind one entry, and under which key its progress
   is recorded. Both are derived the way the ticket page derives them rather
   than copied, so the map cannot drift away from what the page offers. */
function unitFor(ex, obj) {
  if (ex.page === "drill") {
    /* A drill is one subject, not split by objective — the same questions
       serve both of the objectives it sits on, so counting it twice would
       inflate the total on the row and again in the grand sum. */
    return {
      key: exerciseKeyFor("drill", ex.subject),
      total: drillSlots(ex.subject),
      href: "drill.html?ex=" + encodeURIComponent(ex.subject),
      kind: "Drill"
    };
  }
  if (ex.page !== "index") {
    throw new Error('path: exercise "' + ex.id + '" is on page "' + ex.page +
      '", which this map does not know how to count. Teach unitFor about it ' +
      "rather than letting it render an empty row.");
  }
  /* A split track is two different ticket sets on one track — winos is 1.4
     or 3.1, wireless is 2.3 or 2.10 — and the ticket page keys its progress
     by the sub-objective when it has one. Link WITH the objective so the key
     the map reads is the key the page writes. */
  const split = ex.split && obj;
  return {
    key: exerciseKeyFor("ticket", ex.track, split ? obj : null),
    total: ticketSlots(1, ex.track, split ? obj : null),
    href: "index.html?ex=" + encodeURIComponent(ex.id) + (split ? "&obj=" + encodeURIComponent(obj) : ""),
    kind: "Tickets"
  };
}

/* Objectives in the order they are numbered, each with whatever exercises
   it. Built from the syllabus rather than listed here, so a track added
   later appears on the route without anybody remembering to add it. */
function route() {
  const byObj = {};
  EXERCISES.forEach((ex) => {
    (ex.objs || []).forEach((o) => { (byObj[o] = byObj[o] || []).push(ex); });
  });
  return Object.keys(OBJECTIVES)
    .sort((a, b) => {
      const [ad, an] = a.split(".").map(Number), [bd, bn] = b.split(".").map(Number);
      return ad - bd || an - bn;
    })
    .map((o) => ({ obj: o, title: OBJECTIVES[o], exercises: byObj[o] || [] }));
}

const ROUTE = route();
const HAS_STORE = progressAvailable();

/* One row's state. `worked` counts tickets started, not answers right — the
   same rule the tick in the picker obeys, and for the same reason: hiding
   the mark until a student is perfect sends them back over the ones they
   already understand. */
function stateOf(step) {
  let worked = 0, total = 0, correct = 0;
  step.exercises.forEach((ex) => {
    const u = unitFor(ex, step.obj);
    total += u.total;
    worked += Math.min(progressCount(u.key), u.total);
    correct += Math.min(progressCorrectCount(u.key), u.total);
  });
  return { worked, total, correct,
    done: total > 0 && worked >= total,
    started: worked > 0 };
}

function render() {
  const host = document.getElementById("route");
  host.innerHTML = "";
  let firstUnfinished = null;
  /* Counted by DISTINCT unit, not by row. Twelve of the nineteen tracks
     serve two objectives, and although a split track keys them separately,
     summing the rows would still double-count anything that is ever added
     unsplit. Each row shows what ITS objective exercises, which is the
     useful number there; only the grand total dedupes. */
  const seenUnits = new Map();
  /* Which of those units came from the unnumbered section, so the headline
     can count the numbered work and name the rest separately. */
  const looseKeys = new Set();

  DOMAINS.forEach((d) => {
    const steps = ROUTE.filter((s) => s.obj.split(".")[0] === d.key);
    if (!steps.length) return;
    const sec = el("section", "domain");
    sec.appendChild(el("h2", "domain__h", esc(d.label)));
    const list = el("ol", "steps");

    steps.forEach((step) => {
      const st = stateOf(step);
      step.exercises.forEach((ex) => {
        const u = unitFor(ex, step.obj);
        if (!seenUnits.has(u.key)) {
          seenUnits.set(u.key, { total: u.total, worked: Math.min(progressCount(u.key), u.total) });
        }
      });
      if (!st.done && step.exercises.length && !firstUnfinished) firstUnfinished = step;

      const li = el("li", "step-row" + (st.done ? " step-row--done" : st.started ? " step-row--part" : ""));
      const head = el("div", "step-row__head");
      head.appendChild(el("span", "step-row__num", esc(step.obj)));
      head.appendChild(el("span", "step-row__title", esc(step.title)));
      /* A word, not just a colour — a state carried by hue alone says
         nothing to a student who cannot separate it from the row. */
      if (HAS_STORE) {
        head.appendChild(el("span", "step-row__state",
          st.done ? "Finished" : st.started ? "In progress" : "Not started"));
      }
      li.appendChild(head);

      const links = el("div", "step-row__links");
      step.exercises.forEach((ex) => {
        const u = unitFor(ex, step.obj);
        const a = el("a", "step-link");
        a.href = u.href;
        a.innerHTML = "<b>" + esc(ex.label) + "</b>" +
          '<span class="step-link__meta">' + esc(u.kind) + " · " + u.total + " to work" +
          (HAS_STORE ? " · " + Math.min(progressCount(u.key), u.total) + " done" : "") + "</span>";
        links.appendChild(a);
      });
      if (!step.exercises.length) {
        links.appendChild(el("p", "step-row__none", "Nothing exercises this objective yet."));
      }
      li.appendChild(links);

      if (HAS_STORE && st.total) {
        const bar = el("div", "bar");
        const fill = el("i", "bar__fill");
        fill.style.width = Math.round((st.worked / st.total) * 100) + "%";
        bar.appendChild(fill);
        bar.setAttribute("role", "img");
        bar.setAttribute("aria-label", st.worked + " of " + st.total + " worked");
        li.appendChild(bar);
        li.appendChild(el("p", "step-row__count",
          st.worked + " of " + st.total + " worked" +
          (st.correct ? " · " + st.correct + " with everything right" : "")));
      }
      list.appendChild(li);
    });
    sec.appendChild(list);
    host.appendChild(sec);
  });

  /* An exercise tagged with no objective the syllabus knows would never
     appear in any domain section above, so it would be on the build and off
     the map — which is how the other build lost a whole track for a while.
     The syllabus throws on an unknown tag, so this can only fire if an
     exercise carries no tags at all, and it says so rather than hiding it. */
  /* TWO KINDS OF UNNUMBERED, AND THEY MEAN OPPOSITE THINGS.

     An exercise can be off the numbered map by accident — somebody wrote it
     and never tagged it — and that is a defect, which is what this section
     was written for. It can also be off the map ON PURPOSE, because not
     being told which objective you are in is the exercise. Those two want
     different words in front of a student: one is an apology, the other is
     an instruction. So the syllabus entry says which it is with `unnumbered`
     and this renders them as separate sections. */
  const loose = EXERCISES.filter((ex) => !(ex.objs || []).some((o) => OBJECTIVES[o]));
  [
    { rows: loose.filter((ex) => ex.unnumbered), head: "Deliberately unnumbered",
      note: "There is no objective number on these because withholding it IS the exercise. " +
        "Every other thing on this page tells you which corner of the book you are in before " +
        "you have read a word of the call; the exam does not, and neither does a real phone. " +
        "Work these last, when the numbered rows above are done and you want to find out " +
        "whether you can place a call without being told where it came from." },
    { rows: loose.filter((ex) => !ex.unnumbered), head: "Not on the map",
      note: "These carry no sub-objective, so nothing above links to them. That is a fault in " +
        "the syllabus rather than a category — they are listed here so they are reachable " +
        "while it is put right." }
  ].filter((group) => group.rows.length).forEach((group) => {
    const sec = el("section", "domain");
    sec.appendChild(el("h2", "domain__h", group.head));
    sec.appendChild(el("p", "pathnote", group.note));
    const list = el("ol", "steps");
    group.rows.forEach((ex) => {
      const u = unitFor(ex, null);
      looseKeys.add(u.key);
      if (!seenUnits.has(u.key)) {
        seenUnits.set(u.key, { total: u.total, worked: Math.min(progressCount(u.key), u.total) });
      }
      const done = Math.min(progressCount(u.key), u.total);
      const li = el("li", "step-row" + (done >= u.total ? " step-row--done" : done ? " step-row--part" : ""));
      const head = el("div", "step-row__head");
      /* A numbered row's head carries the OBJECTIVE title and its link
         carries the exercise's, which are two different sentences. An
         unnumbered row has only the one, so putting it in both printed it
         twice — the row read as a stutter rather than as a heading over a
         link. The head says what kind of row it is; the link names it. */
      head.appendChild(el("span", "step-row__num", "—"));
      head.appendChild(el("span", "step-row__title",
        "No sub-objective — working out where it belongs is the exercise"));
      li.appendChild(head);
      const links = el("div", "step-row__links");
      const a = el("a", "step-link");
      a.href = u.href;
      a.innerHTML = "<b>" + esc(ex.label) + '</b><span class="step-link__meta">' +
        esc(u.kind) + " · " + u.total + " to work</span>";
      links.appendChild(a);
      li.appendChild(links);
      list.appendChild(li);
    });
    sec.appendChild(list);
    host.appendChild(sec);
  });

  const overall = document.getElementById("overall");
  /* THE HEADLINE COUNTS THE NUMBERED ROWS AND SAYS THE REST SEPARATELY.

     The unnumbered sittings are real work and they are also, in part, the
     same work again: the mixed drill draws its seventy-two from the
     thirty-six subjects rather than adding to them. Rolling those into one
     total would tell a student the build is larger than it is, and a map
     that overstates itself is the fault this page exists to prevent. So the
     figure a student measures themselves against is the numbered one, and
     the sittings are named after it, in their own sentence. */
  let gw = 0, gt = 0, lw = 0, lt = 0;
  seenUnits.forEach((v, k) => {
    if (looseKeys.has(k)) { lw += v.worked; lt += v.total; } else { gw += v.worked; gt += v.total; }
  });
  const empty = ROUTE.filter((s) => !s.exercises.length).length;
  const looseLine = lt
    ? " Then " + lt + " more across the unnumbered sittings at the bottom, where the objective " +
      "is withheld — some of those questions you will have met already, which is the point of them."
    : "";
  if (!HAS_STORE) {
    overall.textContent = "This browser is not letting the page remember anything — a private " +
      "window, or site data switched off. Everything still works; nothing will be marked. " +
      "There are " + gt + " exercises across " + (ROUTE.length - empty) + " of " + ROUTE.length +
      " sub-objectives." + looseLine;
  } else {
    overall.innerHTML = "<b>" + gw + "</b> of <b>" + gt + "</b> exercises worked \u2014 tickets " +
      "and drill questions together \u2014 across <b>" + (ROUTE.length - empty) + "</b> of <b>" +
      ROUTE.length + "</b> sub-objectives" +
      (empty ? " — " + empty + " still have nothing behind them, and say so below." : ".") +
      esc(looseLine) + (lt ? " <b>" + lw + "</b> of those worked." : "");
  }

  const btn = document.getElementById("continueBtn");
  if (!firstUnfinished) {
    btn.textContent = "Every objective finished";
    btn.disabled = true;
  } else {
    const ex = firstUnfinished.exercises[0];
    /* Every exercise on this build is "— six-step tickets", so carrying that
       on the button spends half its width saying the one thing that is true
       of all of them. */
    btn.textContent = "Continue: " + firstUnfinished.obj + " — " +
      String(ex.label).replace(/\s*—\s*six-step tickets$/, "");
    btn.addEventListener("click", () => { location.href = unitFor(ex, firstUnfinished.obj).href; });
  }
}

render();

/* Theme, same contract as the ticket page. */
(function () {
  const root = document.documentElement, btn = document.getElementById("themeBtn");
  const KEY = "fsc-theme";
  const sys = () => (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function apply(t) {
    root.setAttribute("data-theme", t);
    btn.textContent = t === "dark" ? "Light" : "Dark";
    btn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
    try { localStorage.setItem(KEY, t); } catch (e) { /* storage unavailable */ }
  }
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
  apply(saved === "light" || saved === "dark" ? saved : (root.getAttribute("data-theme") || sys()));
  btn.addEventListener("click", () => apply(root.getAttribute("data-theme") === "light" ? "dark" : "light"));
})();

/* A seam, like the ticket page's, so a check can read what the map decided
   rather than scraping the rendered rows. */
window.__FSCroute = () => ROUTE.map((s) => ({
  obj: s.obj,
  exercises: s.exercises.map((ex) => {
    const u = unitFor(ex, s.obj);
    return { id: ex.id, href: u.href, total: u.total, key: u.key };
  })
}));

/* The rows this page renders that are NOT against a sub-objective number.

   The route check counts rendered rows against the map and fails when they
   disagree, which is how it catches an objective that is on the route and
   off the page. Unnumbered rows are real rows and would look like exactly
   that drift, so they are declared here instead of hidden behind a second
   class name — the check adds them to what it expects and, separately,
   fails on any that is not deliberate. Making them invisible to the check
   would also make an accidentally untagged exercise invisible, which is the
   defect the section exists to surface. */
window.__FSCloose = () => EXERCISES
  .filter((ex) => !(ex.objs || []).some((o) => OBJECTIVES[o]))
  .map((ex) => {
    const u = unitFor(ex, null);
    return { id: ex.id, deliberate: !!ex.unnumbered, label: ex.label,
      href: u.href, total: u.total, key: u.key };
  });
