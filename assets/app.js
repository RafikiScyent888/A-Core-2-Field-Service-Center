/* =====================================================================
   Field Service Center — page wiring
   Six steps of CompTIA's troubleshooting methodology, gated in order,
   worked against one generated ticket. Every graded answer is a function
   of the ticket object, never a literal written beside the rows.
   The gating is not decoration. You cannot establish a theory before you
   have identified the problem, and you cannot order parts before you have
   tested the theory. That is the discipline the exam asks for and the
   habit the job requires, and a page that lets a student jump to the fix
   and back-fill the reasoning teaches the opposite.
   ===================================================================== */
import { buildTicket, mulberry32, STEPS, TRACKS, dealFaults, noArticle, dayName } from "./ticket.js";
import { mountPicker } from "./picker.js";
import { faultObjective } from "./syllabus.js";
import { threadFor, primaryFor } from "./thread.js";
import { questionHints, CONTROL_HINTS, lookTarget, LOOK_LABEL } from "./hints.js";
import { ticketSlots } from "./slots.js";
import { exerciseKeyFor, progressHas, progressMark, progressCount, nextUnseen,
  progressClear, progressAvailable } from "./progress.js";
import { callerClaims, firstOccurrence, changeRows } from "./instruments.js";
/* SCOPE_OPTIONS is aliased because Core 1 had two of them — the power track
   has its own — and the held blocks were written against the alias. Kept so
   the blocks stay a paste rather than a rewrite, and so the name still says
   which track's scope it is. */
import { osMachineRows, osToolRows, osScopeWhy, winosTests, remedyByKey, remedyWhy,
  REMEDIES, SCOPE_OPTIONS as OS_SCOPE_OPTIONS,
  WINOS_FACTS } from "./winos.js";
import { machineRows as cmdMachineRows, cmdlineTools, READINGS, correctReading,
  readingWhy, CMDLINE_FACTS } from "./cmdline.js";
import { osdeployRows, requirementRows, osdeployTools, VERDICTS, PATHS,
  correctVerdict, correctPath, verdictWhy, pathWhy, pathByKey,
  OSDEPLOY_FACTS } from "./osdeploy.js";
import { machineRows as setMachineRows, winsettingsTools, FINDINGS,
  correctFinding, findingWhy, WINSETTINGS_FACTS } from "./winsettings.js";
import { machineRows as uxMachineRows, unixdeskTools, READINGS as UX_READINGS, correctReading as uxCorrectReading,
  readingWhy as uxReadingWhy, UNIXDESK_FACTS } from "./unixdesk.js";
import { machineRows as acMachineRows, appcloudTools, READINGS as AC_READINGS, correctReading as acCorrectReading,
  readingWhy as acReadingWhy, APPCLOUD_FACTS } from "./appcloud.js";
import { machineRows as psMachineRows, physsecTools,
  READINGS as PS_READINGS, correctReading as psCorrectReading,
  readingWhy as psReadingWhy, PHYSSEC_FACTS } from "./physsec.js";
import { machineRows as wsMachineRows, winsecTools,
  READINGS as WS_READINGS, correctReading as wsCorrectReading,
  readingWhy as wsReadingWhy, WINSEC_FACTS } from "./winsec.js";
import { machineRows as maMachineRows, mobileappTools,
  READINGS as MA_READINGS, correctReading as maCorrectReading,
  readingWhy as maReadingWhy, MOBILEAPP_FACTS } from "./mobileapp.js";
import { machineRows as saMachineRows, scriptaiTools,
  READINGS as SA_READINGS, correctReading as saCorrectReading,
  readingWhy as saReadingWhy, SCRIPTAI_FACTS } from "./scriptai.js";
import { benchFor, locateTarget, locateChoices, locateWhy,
  BENCH_TRACKS } from "./bench.js";
import { screenFor } from "./screens.js";
import { machineRows as mxMachineRows, mixedTools,
  READINGS as MX_READINGS, correctReading as mxCorrectReading,
  readingWhy as mxReadingWhy, MIXED_FACTS,
  DOMAINS as MX_DOMAINS, domainByKey as mxDomainByKey,
  correctPresents as mxCorrectPresents, correctLives as mxCorrectLives,
  presentsWhy as mxPresentsWhy, livesWhy as mxLivesWhy } from "./mixed.js";
import { machineRows as poMachineRows, policycommsTools,
  READINGS as PO_READINGS, correctReading as poCorrectReading,
  readingWhy as poReadingWhy, POLICYCOMMS_FACTS,
  ACTIONS as PO_ACTIONS, actionByKey as poActionByKey,
  procedureFor as poProcedureFor, procedureWhy as poProcedureWhy,
  orderWhy as poOrderWhy } from "./policycomms.js";
import { machineRows as seMachineRows, safetyenvTools,
  READINGS as SE_READINGS, correctReading as seCorrectReading,
  readingWhy as seReadingWhy, SAFETYENV_FACTS,
  ACTIONS as SE_ACTIONS, actionByKey as seActionByKey,
  procedureFor as seProcedureFor, procedureWhy as seProcedureWhy,
  orderWhy as seOrderWhy } from "./safetyenv.js";
import { machineRows as bkMachineRows, backupTools,
  READINGS as BK_READINGS, correctReading as bkCorrectReading,
  readingWhy as bkReadingWhy, BACKUP_FACTS } from "./backup.js";
import { machineRows as dcMachineRows, docchangeTools,
  READINGS as DC_READINGS, correctReading as dcCorrectReading,
  readingWhy as dcReadingWhy, DOCCHANGE_FACTS,
  ACTIONS as DC_ACTIONS, actionByKey as dcActionByKey,
  procedureFor as dcProcedureFor, procedureWhy as dcProcedureWhy,
  orderWhy as dcOrderWhy } from "./docchange.js";
import { machineRows as pcMachineRows, pcsecTools,
  READINGS as PC_READINGS, correctReading as pcCorrectReading,
  readingWhy as pcReadingWhy, PCSEC_FACTS } from "./pcsec.js";
import { machineRows as msMachineRows, mobilesecTools,
  READINGS as MS_READINGS, correctReading as msCorrectReading,
  readingWhy as msReadingWhy, MOBILESEC_FACTS } from "./mobilesec.js";
import { machineRows as swMachineRows, socialwebTools,
  READINGS as SW_READINGS, correctReading as swCorrectReading,
  readingWhy as swReadingWhy, SOCIALWEB_FACTS } from "./socialweb.js";
import { machineRows as wlMachineRows, wirelessTools,
  READINGS as WL_READINGS, correctReading as wlCorrectReading,
  readingWhy as wlReadingWhy, WIRELESS_FACTS } from "./wireless.js";
import { machineRows as mwMachineRows, malwareTools,
  READINGS as MW_READINGS, correctReading as mwCorrectReading,
  readingWhy as mwReadingWhy, MALWARE_FACTS,
  ACTIONS as MALWARE_ACTIONS, actionByKey as malwareActionByKey,
  procedureFor, procedureWhy as malwareProcedureWhy,
  orderWhy as malwareOrderWhy } from "./malware.js";

const PIN = "3693";
/* No Core 2 track builds a procedure yet. Domain 4 will. */
const PROCEDURE_TRACKS = [];
/* HOW MANY TICKETS A STUDENT CAN ACTUALLY REACH.

   This was a flat 5 against tracks holding fifteen to twenty-two faults, so
   most of what is built here could not be opened: 214 ticket scenarios
   exist and 65 were reachable. `dealFaults` already returns one ticket per
   fault key, so the deal was never the limit — this constant was.

   It now follows the deal. Reading the length of what was actually dealt,
   rather than the length of the fault list, means a track that filters by
   sub-objective (mobile is 1.3 or 5.4, cloud is 4.1 or 4.2) offers exactly
   the tickets that survived the filter and never a slot with nothing
   behind it. */
function slotsFor(tr, obj) {
  /* One definition, in slots.js, because there were two and they disagreed:
     the route map reported five tickets on an objective the page offered
     thirteen of. */
  return ticketSlots(sessionSeed, tr, obj);
}
let SLOTS = 5;

let sessionSeed = Math.floor(Math.random() * 100000) + 1;
let track = "winos";
/* Set when the student picked a sub-objective on a track that carries two
   of them — a mobile ticket is 1.3 or 5.4, a cloud ticket 4.1 or 4.2 — so
   the deal only offers faults on the objective they asked for. Null means
   the whole track. */
let objective = null;
let slot = 1;
let G = null;
let instructor = false;
const graded = {};
let allQs = [];
let stepDone = {};
/* The live 3D bench, so a re-render can shut its loop down before the
   container is cleared. No Core 2 track mounts one yet — domain 4's safety
   and ESD work will — and the disposal hook stays because a leaked WebGL
   context was a real fault on Core 1 and is cheaper to keep than to
   rediscover. */
let liveScene = null;

const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h !== undefined) n.innerHTML = h; return n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* A fault's `observable` is written to follow "what it is actually doing:",
   so it starts lower case. Standing on its own in a list of capitalised
   options it reads as the odd one out, and a student who notices that is
   answering the formatting rather than the question. */
function sentence(s) {
  s = String(s);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* "1 other", "3 others". The count is computed, so the sentence around it
   has to agree with whatever it turns out to be. */
function plural(n, word) {
  return n + " " + word + (n === 1 ? "" : "s");
}
const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");

/* Questions whose correct answer is the same string on every ticket sit at
   option one in all five unless they are shuffled. Deterministic off the
   ticket, so the position moves per ticket and holds still while a student
   works. */
function ordShuffle(key, arr) {
  let h = (2166136261 ^ G.slot ^ (sessionSeed << 5)) >>> 0;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  const rng = mulberry32(h);
  const x = arr.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = x[i]; x[i] = x[j]; x[j] = t; }
  return x;
}

function table(cols, rows, cell) {
  const w = el("div", "logwrap");
  const t = el("table", "log");
  t.innerHTML = "<thead><tr>" + cols.map((c) => `<th>${esc(c)}</th>`).join("") + "</tr></thead>";
  const tb = el("tbody");
  rows.forEach((r) => {
    const tr = el("tr");
    if (r._bad) tr.setAttribute("data-bad", "1");
    tr.innerHTML = cell(r);
    tb.appendChild(tr);
  });
  t.appendChild(tb); w.appendChild(t);
  const out = el("div");
  out.appendChild(w);
  const cap = el("p", "logcount", `${rows.length} entries`);
  out.appendChild(cap);
  requestAnimationFrame(() => {
    if (w.scrollHeight > w.clientHeight + 2) cap.innerHTML = `${rows.length} entries &mdash; scroll for the rest`;
  });
  return out;
}

/* =====================================================================
   Guided hints

   Silent for the first two wrong answers — a student one guess away should
   get there on their own, and a page that helps the moment somebody is
   wrong teaches them to guess and wait for it.

   From the third, one nudge per attempt, escalating. None of them is ever
   the answer.
   ===================================================================== */
/* Where this track's evidence lives, in words, for the first rung of the
   ladder. It is read off the track rather than out of a table in hints.js,
   because a table in hints.js does not grow when a track is added and the
   ladder quietly loses its first rung on the new one. The registry check
   requires every track to carry it, so this cannot come back empty. */
function whereToLook() {
  const t = TRACKS[G.track];
  if (t && t.where) return t.where;
  throw new Error('whereToLook: track "' + G.track + '" has no `where`. Add one to its entry in ' +
    "TRACKS naming the instruments this bench renders — the first hint on every question of this " +
    "track reads it.");
}

/* Everything currently marked, so a second question's highlight does not
   leave the first one's glowing behind it. */
let litNodes = [];
function clearHighlight() {
  litNodes.forEach((n) => { n.classList.remove("lit"); n.removeAttribute("data-lit"); });
  litNodes = [];
}

/* WHAT TO LOOK AT, once the hints are spent.

   The rule this obeys: mark where the answer LIVES, never which option it
   is. Marking the readings is the same instruction the hint text already
   gave, made impossible to miss; marking the control is so a student who
   has scrolled away knows where to come back to. Neither narrows the
   choices, so a student still has to make the call.

   `card` is the question's own control, always marked. `where` comes from
   the question id, so it cannot drift from what the hints say. */
function highlight(card, where) {
  clearHighlight();
  const step = card.closest(".step");
  let marks = [];
  if (where === "instruments" && step) marks = [...step.querySelectorAll(".panel")];
  else if (where === "brief" && step) marks = [...step.querySelectorAll(".quote")];
  marks.forEach((n, i) => {
    n.classList.add("lit");
    /* A number, not just a glow: colour alone would say nothing to a student
       who cannot see it, and "look here" is useless if several things glow
       and none of them says why. */
    n.setAttribute("data-lit", marks.length > 1 ? "Look here " + (i + 1) + " of " + marks.length : "Look here");
    litNodes.push(n);
  });
  card.classList.add("lit");
  card.setAttribute("data-lit", "Change this");
  litNodes.push(card);
  return marks.length;
}

/* Twenty of the graded controls on this page are not ordinary questions —
   bench tests, the locate grid, the procedure builder — and they call this
   with no options at all. Defaulting from `host` rather than requiring each
   of them to be wired means they get the highlight and the reset for free,
   and cannot silently fall out of the feature later when a new control is
   added. Anything that needs different behaviour still passes it. */
function hintBox(host, opts) {
  opts = opts || {};
  if (!opts.onLight) opts.onLight = (w) => highlight(host, w);
  if (!opts.onReset) opts.onReset = () => {
    const fields = host.querySelectorAll("input, select");
    fields.forEach((f) => {
      if (f.type === "checkbox" || f.type === "radio") f.checked = false;
      else f.value = "";
    });
    host.querySelectorAll(".fb").forEach((f) => {
      f.style.display = "none"; f.innerHTML = ""; f.className = "fb";
    });
    if (fields[0]) fields[0].focus();
  };
  const box = el("div", "hint");
  box.hidden = true;
  box.setAttribute("role", "status");
  box.setAttribute("aria-live", "polite");
  host.appendChild(box);
  let wrong = 0;
  const wipe = () => {
    wrong = 0; box.hidden = true; box.innerHTML = "";
    if (opts.onFourth) opts.onFourth(false);
  };
  return {
    right: () => { wipe(); clearHighlight(); },
    wrong: (list) => {
      wrong++;
      /* On the fourth, mark it on the machine as well as in words. Three
         wrong guesses is where the written hints start; a student still
         wrong after the fourth has read a hint and not been able to turn it
         into a part, which is a different problem from not knowing, and
         more words will not fix it. */
      if (wrong === 4 && opts.onFourth) opts.onFourth(true);
      if (wrong < 3 || !list || !list.length) return;
      const i = Math.min(wrong - 3, list.length - 1);
      const last = i === list.length - 1;
      box.hidden = false;
      box.innerHTML = '<b class="hint__n">Hint ' + (i + 1) + " of " + list.length + "</b>" +
        '<span class="hint__t">' + esc(list[i]) + "</span>";
      if (!last) return;

      /* The hints are spent. Show them where to look, and give them a clean
         field to try it in — because the commonest reason a stuck student
         stays stuck is that their own wrong pick is still sitting in the box
         they are staring at. */
      const where = opts.where || "instruments";
      const marked = opts.onLight ? opts.onLight(where) : 0;
      box.appendChild(el("span", "hint__t hint__t--last",
        (where === "none" || !marked) ? LOOK_LABEL.none : LOOK_LABEL[where]));
      if (opts.onReset) {
        const again = el("button", "btn btn--again", "Clear my answer and try again");
        again.type = "button";
        again.addEventListener("click", () => {
          opts.onReset();
          /* The hints stay. They were earned, and wiping them would send a
             student who is finally reading the right panel back to a blank
             card. The wrong-count stays too, so nobody can farm a fresh
             ladder by failing on purpose. */
          again.disabled = true;
          again.textContent = "Cleared \u2014 your turn";
        });
        box.appendChild(again);
      }
    },
    reset: () => { wipe(); clearHighlight(); },
    /* How many wrong so far. The locate step needs it because a student can
       reach the bench with the outline already earned — going back a step
       and forward again must not take the help away. */
    wrongCount: () => wrong
  };
}

/* ---------------- questions ---------------- */
function renderQuestions(host, qs) {
  const box = el("div", "qs");
  qs.forEach((q) => {
    const card = el("div", "q");
    /* Names the question this card grades. Nothing on the page reads it; the
       hints check does, so it can drive one named question wrong four times
       and read the ladder that comes back. Without it a checker has to guess
       which card is which from its rendered text. */
    card.setAttribute("data-q", q.id);
    card.appendChild(el("p", "q__ask", q.ask));
    if (q.note) card.appendChild(el("p", "q__note", esc(q.note)));
    const row = el("div", "q__row");
    let input;
    if (q.kind === "choice") {
      const opts = q.shuffle ? ordShuffle(q.id, q.choices()) : q.choices();
      /* A native select sizes its popup to the longest option and the browser
         clips that at the window edge, so a sentence-length choice loses its
         end — and the closed control truncates mid-word on top of it. Almost
         every choice on this build is a full statement, so long options get a
         wrapped radio list instead. Short ones keep the select: a radio list
         for five two-word answers is scrolling for nothing. The group exposes
         `value` and `focus()`, so the checker, the hint reset and the keyboard
         handler below need to know nothing about which one it got. */
      const LONG = 60;
      if (opts.some((c) => String(c).length > LONG)) {
        input = el("div", "ans ans--list");
        input.setAttribute("role", "radiogroup");
        input.setAttribute("aria-label", String(q.ask).replace(/<[^>]+>/g, ""));
        opts.forEach((c, i) => {
          const id = "opt-" + q.id + "-" + i;
          const lab = el("label", "opt");
          const rad = el("input"); rad.type = "radio"; rad.name = "r-" + q.id;
          rad.value = String(c); rad.id = id;
          const txt = el("span", "opt__t", esc(c));
          lab.appendChild(rad); lab.appendChild(txt);
          input.appendChild(lab);
        });
        Object.defineProperty(input, "value", {
          get() {
            const on = input.querySelector("input:checked");
            return on ? on.value : "";
          },
          set(v) {
            input.querySelectorAll("input").forEach((r) => {
              r.checked = String(v) !== "" && r.value === String(v);
            });
          }
        });
        input.focus = function () {
          const first = input.querySelector("input");
          if (first) first.focus();
        };
      } else {
        input = el("select", "ans");
        input.innerHTML = '<option value="">— select —</option>' +
          opts.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
      }
    } else {
      input = el("input"); input.type = "text";
      input.setAttribute("aria-label", String(q.ask).replace(/<[^>]+>/g, ""));
      if (q.placeholder) input.placeholder = q.placeholder;
    }
    const btn = el("button", "btn", "Check"); btn.type = "button";
    row.appendChild(input); row.appendChild(btn); card.appendChild(row);
    const fb = el("p", "fb"); fb.style.display = "none"; card.appendChild(fb);
    const hints = hintBox(card, {
      where: lookTarget(q.id),
      onLight: (w) => highlight(card, w),
      onReset: () => {
        /* Clears the attempt, not the progress. The feedback goes with the
           pick that produced it — leaving "Not yet" above an empty box reads
           as a verdict on nothing. */
        input.value = "";
        fb.style.display = "none"; fb.innerHTML = ""; fb.className = "fb";
        input.focus();
      }
    });

    function check() {
      const val = input.value;
      if (!norm(val)) return;
      const ok = q.accept ? q.accept(val) : norm(val) === norm(q.answer());
      graded[q.id] = ok;
      if (q._answered) q._answered();
      fb.style.display = "";
      fb.className = "fb " + (ok ? "fb--ok" : "fb--no");
      fb.innerHTML = (ok ? "Correct" : "Not yet") + '<span class="fb__why">' + esc(q.why()) + "</span>";
      if (ok) hints.right();
      else hints.wrong(q.hints ? q.hints() : questionHints(q.id, whereToLook(), G.fault));
      updateScore();
    }
    btn.addEventListener("click", check);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } });

    let revealed = false, beneath = null;
    q._reveal = () => {
      if (!revealed) beneath = { html: fb.innerHTML, cls: fb.className, disp: fb.style.display };
      revealed = true;
      fb.style.display = ""; fb.className = "fb fb--ok";
      fb.innerHTML = "Answer: " + esc(q.answer()) + '<span class="fb__why">' + esc(q.why()) + "</span>";
    };
    q._unreveal = () => {
      if (!revealed) return;
      revealed = false;
      fb.innerHTML = beneath ? beneath.html : "";
      fb.className = beneath ? beneath.cls : "fb";
      fb.style.display = beneath ? beneath.disp : "none";
      beneath = null;
    };
    q._answered = () => { revealed = false; beneath = null; };
    box.appendChild(card);
  });
  host.appendChild(box);
  return qs;
}

/* Which exercise this is, for the progress store. The sub-objective is part
   of the key: a mobile ticket on 1.3 and one on 5.4 are different work. */
function exerciseKey() { return exerciseKeyFor("ticket", track, objective); }

function updateScore() {
  const done = Object.keys(graded).length;
  const right = Object.keys(graded).filter((k) => graded[k]).length;
  /* Worked, not necessarily right — see the note in progress.js. A student
     who struggled through a ticket has still seen it, and hiding the mark
     until they are perfect would send them back over the ones they already
     understand. */
  if (allQs.length && done >= allQs.length) {
    progressMark(exerciseKey(), slot, right === allQs.length);
    markSlotDone(slot);
  }
  const seen = progressCount(exerciseKey());
  document.getElementById("scorebar").innerHTML =
    `<span>Answered <b>${done}</b> of <b>${allQs.length}</b></span>` +
    `<span>Correct <b>${right}</b></span>` +
    `<span>Accuracy <b>${done ? Math.round((right / done) * 100) : 0}%</b></span>` +
    `<span>Ticket <b>${slot}</b> of ${SLOTS}</span>` +
    (progressAvailable() ? `<span>Worked <b>${seen}</b> of ${SLOTS} on this track</span>` : "");
  applyGates();
}

/* Update the one option rather than rebuilding the list, so the dropdown
   does not close under the student mid-ticket. */
function markSlotDone(n) {
  const sel = document.getElementById("slotSelect");
  if (!sel) return;
  const o = sel.querySelector(`option[value="${n}"]`);
  if (o && o.textContent.indexOf("\u2713") === -1) o.textContent = "Ticket " + n + "  \u2713 done";
}

/* ---------------- hold-to-read key ---------------- */
function holdKey(labelText, entries) {
  const wrap = el("div");
  const btn = el("button", "btn btn--peek", labelText);
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  const panel = el("div", "gloss");
  panel.hidden = true;
  panel.innerHTML = entries.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("");
  btn.setAttribute("aria-controls", panel.id = "key-" + Math.random().toString(36).slice(2, 8));
  let held = false;
  const show = (e) => { if (e) e.preventDefault(); held = true; panel.hidden = false; btn.setAttribute("aria-expanded", "true"); };
  const hide = () => { if (!held) return; held = false; panel.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("mousedown", show);
  btn.addEventListener("touchstart", show, { passive: false });
  ["mouseup", "mouseleave", "touchend", "touchcancel", "blur"].forEach((ev) => btn.addEventListener(ev, hide));
  btn.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !held) show(e); });
  btn.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") hide(); });
  wrap.appendChild(btn); wrap.appendChild(panel);
  return wrap;
}

/* ---------------- the objective thread ----------------
   Which objective this step is actually exercising, and why. Rendered on
   every step of a track that has been mapped to the book, so a student sees
   the connective tissue while they are in it rather than as a list
   afterwards. It never names the fault, the reading or the part \u2014 a
   student who reads all of it still has the whole ticket to do. */
/* Every track's home objective, in the book's numbering. Two of them carry
   more than one and `primaryFor` narrows those per fault: a mobile ticket is
   1.3 or 5.4, a cloud ticket 4.1 or 4.2. The value here is the fallback for
   everything else on the track.

   This used to list two tracks. Eleven of the thirteen therefore rendered no
   objective band at all, which meant a student could work a RAID array or a
   fuser end to end without the page once saying which objective they were
   in. */
/* The objective a track lives on when the fault does not narrow it. */
const TRACK_PRIMARY = {
  winos: "3.1",
  osdeploy: "1.3",
  cmdline: "1.5",
  winsettings: "1.7",
  unixdesk: "1.8",
  appcloud: "1.10",
  physsec: "2.1",
  winsec: "2.2",
  malware: "2.4",
  wireless: "2.3",
  socialweb: "2.5",
  mobilesec: "2.8",
  mobileapp: "3.2",
  pcsec: "3.4",
  docchange: "4.1",
  backup: "4.3",
  safetyenv: "4.4",
  policycomms: "4.6",
  scriptai: "4.8",
  /* Never used as a fallback: every mixed fault names an objective that has
     a spine of its own, so primaryFor() always narrows past this. It is here
     because a track absent from this table renders no band at all, and the
     mixed track does render one — just not until step five. */
  mixed: "4.1"
};

/* WHICH STEP A TRACK MAY FIRST SHOW ITS OBJECTIVE BAND ON.

   Everywhere else the answer is step one, and that is the whole point of the
   band: a student should see which objective they are in while they are
   working it, not as a list afterwards.

   The mixed track is the exception, because there the number IS one of the
   two graded answers. A band at step one reading "3.4 — Troubleshoot common
   software problems" hands over the domain before the student has read the
   call. So it waits for step five, which opens only when step four is
   complete, and step four is where the domain is named. Locked steps are
   display:none, so the number is not readable ahead of time either. The
   student names the domain themselves and the band then tells them what it
   was called, which is the reveal this track is built around. */
const BAND_FROM = { mixed: "verify" };

function objectiveBand(stepKey) {
  const fallback = TRACK_PRIMARY[G.track];
  if (!fallback) return null;
  const from = BAND_FROM[G.track];
  if (from) {
    const iFrom = STEPS.map((s) => s.key).indexOf(from);
    const iThis = STEPS.map((s) => s.key).indexOf(stepKey);
    if (iFrom === -1) {
      throw new Error('BAND_FROM names step "' + from + '", which is not one of the six.');
    }
    if (iThis < iFrom) return null;
  }
  /* The mobile track sits on two objectives and which one a ticket belongs to
     is a property of the fault, not of the track. */
  const primary = primaryFor(G.fault, fallback);
  const t = threadFor(G.fault, stepKey, primary);
  if (!t) return null;

  const box = el("div", "objband");
  const head = el("p", "objband__head");
  head.innerHTML = '<span class="objband__no">' + esc(t.primary) + "</span>" +
    '<span class="objband__title">' + esc(t.primaryTitle) + "</span>";
  box.appendChild(head);
  box.appendChild(el("p", "objband__line", esc(t.line)));

  if (t.crosses.length) {
    const pend = el("p", "objband__pending",
      t.crosses.length === 1
        ? "This step also reaches into objective " + esc(t.crosses[0].obj) +
          ". That comes up once the step opens \u2014 it is a look back at what you did, not a hint."
        : "This step also reaches into objectives " +
          esc(t.crosses.map((c) => c.obj).join(" and ")) +
          ". Those come up once the step opens \u2014 they are a look back at what you did, not a hint.");
    box.appendChild(pend);
  }
  t.crosses.forEach((c) => {
    const x = el("div", "objband__cross");
    x.innerHTML = '<p class="objband__head"><span class="objband__no objband__no--x">' +
      esc(c.obj) + '</span><span class="objband__title">' + esc(c.title) + "</span></p>" +
      '<p class="objband__line">' + esc(c.line) + "</p>" +
      '<p class="objband__fwd"><strong>Where this goes next.</strong> ' + esc(c.forward) + "</p>";
    box.appendChild(x);
  });
  return box;
}

/* ---------------- step shell ---------------- */
const HUES = ["crimson", "cyan", "amber", "green", "violet", "blue"];
function step(i) {
  const s = STEPS[i];
  const sec = el("section", "step");
  sec.setAttribute("data-hue", HUES[i]);
  sec.setAttribute("data-step", s.key);
  const h = el("div", "step__head");
  h.appendChild(el("span", "step__n", String(s.n)));
  h.appendChild(el("h2", null, esc(s.name)));
  const st = el("span", "step__state", "");
  h.appendChild(st);
  sec.appendChild(h);
  const b = el("div", "step__body");
  b.appendChild(el("p", "step__hint", esc(s.hint)));
  const band = objectiveBand(s.key);
  if (band) b.appendChild(band);
  const lock = el("div", "lockbox");
  b.appendChild(lock);
  const work = el("div", "step__work");
  b.appendChild(work);
  sec.appendChild(b);
  return { section: sec, body: work, lock: lock, state: st, key: s.key };
}

/* =====================================================================
   Step 1 — Identify the problem
   ===================================================================== */
function stepIdentify() {
  const t = step(0);
  const claims = callerClaims(G);

  t.body.appendChild(el("p", "count",
    `${esc(G.org.name)} · ${esc(G.tier.label)}, ${esc(G.tier.staff)} · ${esc(G.org.site)}` +
    ` · asset ${esc(G.asset.tag)} · ${esc(G.urgency.label)} — ${esc(G.urgencyWhy)}`));

  const ar = el("div", "panel");
  ar.appendChild(el("h3", null, "Asset register"));
  const adl = el("dl", "kv");
  [["Asset", G.assetRecord.tag], ["Age", G.assetRecord.age],
  ["Last service", G.assetRecord.lastService], ["Prior tickets", G.assetRecord.prior]].forEach(([k, v]) => {
    adl.appendChild(el("dt", null, esc(k)));
    adl.appendChild(el("dd", null, esc(v)));
  });
  ar.appendChild(adl);
  t.body.appendChild(ar);

  const q = el("div", "quote");
  q.innerHTML = "&ldquo;" + esc(G.report.quote) + "&rdquo;" +
    `<b>${esc(G.caller.name)} — ${esc(G.caller.title)}, ${esc(G.caller.dept)}</b>`;
  t.body.appendChild(q);

  t.body.appendChild(el("p", "step__hint",
    "<strong>Work the call, not the caller.</strong> Some of this holds up and some of it does not. " +
    "Mark each statement against what you can actually establish &mdash; and if nothing on this page settles it, say so. " +
    "Guessing is what got the caller here."));

  const box = el("div", "claims");
  claims.forEach((c, i) => {
    const card = el("div", "claim");
    card.setAttribute("data-verdict", "Answer: " + c.verdict + " — " + c.source);
    card.appendChild(el("p", "claim__text", esc(c.text)));
    const opts = el("div", "claim__opts");
    [["confirmed", "Confirmed"], ["contradicted", "Contradicted"], ["unknown", "Can't tell from here"]]
      .forEach(([v, lbl]) => {
        const id = "cl" + i + v;
        const l = el("label");
        l.innerHTML = `<input type="radio" name="claim${i}" value="${v}" id="${id}"><span>${lbl}</span>`;
        opts.appendChild(l);
      });
    card.appendChild(opts);
    box.appendChild(card);
  });
  t.body.appendChild(box);

  const chk = el("button", "btn", "Check the call"); chk.type = "button";
  chk.style.marginTop = ".7rem";
  const fb = el("p", "fb"); fb.style.display = "none";
  chk.addEventListener("click", () => {
    const picks = claims.map((c, i) => {
      const sel = box.querySelector(`input[name="claim${i}"]:checked`);
      return sel ? sel.value : null;
    });
    if (picks.some((p) => p === null)) {
      fb.style.display = ""; fb.className = "fb fb--no";
      fb.innerHTML = "Not yet" + '<span class="fb__why">Mark every statement before checking. Leaving one blank is not the same as saying you cannot tell.</span>';
      return;
    }
    const wrong = claims.map((c, i) => picks[i] === c.verdict ? null : c).filter(Boolean);
    const ok = wrong.length === 0;
    graded["identify-claims"] = ok;
    fb.style.display = "";
    fb.className = "fb " + (ok ? "fb--ok" : "fb--no");
    fb.innerHTML = (ok ? "Correct" : "Not yet") + '<span class="fb__why">' + esc(
      (ok ? "" : "Not right yet: " + wrong.map((c) => "“" + c.text + "” is " + c.verdict + ". " + c.why).join("  ") + "  ") +
      G.report.distortion.label + " — " + G.report.distortion.lesson) + "</span>";
    updateScore();
  });
  t.body.appendChild(chk); t.body.appendChild(fb);

  const qs = [
    {
      id: "identify-symptom", kind: "choice", shuffle: true,
      ask: "Strip the call back. What is the <em>symptom</em> — the thing that was actually observed?",
      choices: () => [
        /* Capitalised here and nowhere else: `observable` is written to
           follow "what it is actually doing:" in the claims panel, and a
           lower-case entry in a list of capitalised ones is a tell that has
           nothing to do with the question. */
        sentence(G.fault.observable),
        /* The caller's own diagnosis, in the fault's own words.

           This USED to be built — "A failed " plus the fault's wrongReflex
           with its article stripped — which works while a reflex names a
           part and collapses the moment it names an action. Twenty of the
           forty-two faults in this build produced "A failed run it again",
           "A failed more technicians", "A failed reset the password". It was
           on every ticket, twice. */
        G.fault.blame,
        "An old machine that needs replacing",
        "Something the user did"
      ],
      answer: () => sentence(G.fault.observable),
      why: () => "A symptom is what the machine does. The others are conclusions, blame, or a budget conversation — none of them are evidence, and all three get reached for on real calls."
    },
    {
      id: "identify-backup", kind: "choice", shuffle: true,
      ask: "Before you touch anything, what does the methodology require?",
      choices: () => [
        "Back up the user's data, or confirm a current backup exists",
        "Restart the machine and see if it clears",
        "Order the replacement part so it arrives sooner",
        "Reinstall the operating system to rule out software"
      ],
      answer: () => "Back up the user's data, or confirm a current backup exists",
      why: () => "Step one ends with backing up before making changes. On this ticket that matters" +
        (G.fault.key === "drive" ? " more than usual — the drive is failing, and every hour it stays powered is a risk to data you have not copied yet." : ", because every step after this one can lose data if it goes wrong.")
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));
  return t;
}

/* =====================================================================
   Step 2 — Establish a theory
   ===================================================================== */
function stepTheory() {
  const t = step(1);
  const grid = el("div", "instr instr--two");
  const p1 = el("div", "panel");
  if (G.track === "winos") {
    p1.appendChild(el("h3", null, "The machine"));
    const wdl = el("dl", "kv");
    osMachineRows(G).forEach((r) => {
      const dt = el("dt", null, esc(r.k)), dd = el("dd", null, esc(r.v));
      if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
      wdl.appendChild(dt); wdl.appendChild(dd);
    });
    p1.appendChild(wdl);
    grid.appendChild(p1);
    const wp2 = el("div", "panel");
    wp2.appendChild(el("h3", null, "Change record — last three weeks"));
    const wul = el("div", "kv");
    changeRows(G).forEach((c) => {
      wul.appendChild(el("dt", null, c.day >= 0 ? esc(dayName(c.day)) : esc("wk-" + Math.ceil(-c.day / 5))));
      wul.appendChild(el("dd", null, esc(c.text)));
    });
    wp2.appendChild(wul);
    grid.appendChild(wp2);
    t.body.appendChild(grid);
    return osTheoryQuestions(t);
  }
  /* Every reading track draws the same two panels: whatever the track says
     the machine is, and the change record. The four copies of this that
     stood here differed only in a heading and which rows function they
     called, so both live in the descriptor now. */
  const rt = READING_TRACKS[G.track];
  if (rt) {
    if (rt.theoryPanel) {
      p1.appendChild(el("h3", null, esc(tx(rt.theoryPanel.title))));
      const rdl = el("dl", "kv");
      rt.theoryPanel.rows().forEach((r) => {
        const dt = el("dt", null, esc(r.k)), dd = el("dd", null, esc(r.v));
        if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
        rdl.appendChild(dt); rdl.appendChild(dd);
      });
      p1.appendChild(rdl);
      grid.appendChild(p1);
      const rp2 = el("div", "panel");
      rp2.appendChild(el("h3", null, "Change record — last three weeks"));
      const rul = el("div", "kv");
      changeRows(G).forEach((c) => {
        rul.appendChild(el("dt", null, c.day >= 0 ? esc(dayName(c.day)) : esc("wk-" + Math.ceil(-c.day / 5))));
        rul.appendChild(el("dd", null, esc(c.text)));
      });
      rp2.appendChild(rul);
      grid.appendChild(rp2);
      t.body.appendChild(grid);
    }
    return rtTheoryQuestions(t);
  }
  if (G.track === "osdeploy") {
    return odTheoryQuestions(t);
  }

  /* Core 1 drew a POST report here. Core 2 domain 1 has no POST to read:
     the machine started perfectly and Windows is what is wrong with it. */
  const post = null;
  const ch = changeRows(G);
  p1.appendChild(el("h3", null, "Power-on self test"));
  const dl = el("dl", "kv");
  [["Beep code", post.beeps], ["Meaning", post.meaning], ["Power LED", post.powerLed],
  ["Drive LED", post.driveLed], ["Fans", post.fansSpin], ["Screen", post.display]].forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(v)));
  });
  p1.appendChild(dl);
  grid.appendChild(p1);

  const p2 = el("div", "panel");
  p2.appendChild(el("h3", null, "Change record — last three weeks"));
  const ul = el("div", "kv");
  ch.forEach((c) => {
    ul.appendChild(el("dt", null, c.day >= 0 ? esc(dayName(c.day)) : esc("wk-" + Math.ceil(-c.day / 5))));
    ul.appendChild(el("dd", null, esc(c.text)));
  });
  p2.appendChild(ul);
  grid.appendChild(p2);
  t.body.appendChild(grid);

  t.body.appendChild(el("p", "count",
    `Machine: ${esc(G.asset.caseType)}, ${esc(G.asset.socket)}, ${G.asset.cpuTdp}W processor, ` +
    `${G.asset.ramCap}GB ${esc(G.asset.ramType)}-${G.asset.ramSpeed}, ${esc(G.asset.psuWatts)}W supply, ` +
    `${G.asset.driveCap}GB ${esc(G.asset.driveIface)} boot device, ${G.asset.age} years old`));

  const qs = [
    {
      id: "theory-cause", kind: "choice",
      ask: "Question the obvious first. What is your theory of probable cause?",
      choices: () => ordShuffle("theory-cause", [
        G.fault.root.split(".")[0] + ".",
        "The operating system is corrupt and needs reinstalling.",
        "The user is doing something wrong.",
        "The machine is past its refresh date and is simply worn out.",
        "A recent Windows update broke it."
      ]),
      answer: () => G.fault.root.split(".")[0] + ".",
      why: () => G.fault.root + " The other four are the theories techs reach for when they have not looked yet — and each one costs somebody a day to disprove."
    },
    {
      id: "theory-evidence", kind: "choice", shuffle: true,
      ask: "Which piece of evidence in front of you most supports that theory?",
      choices: () => [
        evidenceFor(G),
        "The machine is " + G.asset.age + " years old",
        "The event log has warnings going back weeks",
        "The user says it has never been reliable"
      ],
      answer: () => evidenceFor(G),
      why: () => "Age, a noisy event log and a user's general impression are true of almost every machine in the building. Evidence has to point at this fault and not at all the others."
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));
  return t;
}

/* Step two on the network track. Same two questions as the hardware track —
   commit to a cause, then name the evidence — against different instruments. */
function evidenceFor(G) {
  if (G.track === "mixed") return G.fault.convicts;
  return {
    ram: "The POST beep code reports a memory failure",
    psu: "The fans spin for a second and stop, and the log shows unexpected shutdowns",
    drive: "SMART reports reallocated and pending sectors on the boot device",
    thermal: "The CPU fan reads zero RPM while the package sits near its limit",
    video: "The POST beep code reports a video adapter failure",
    cable: "CRC errors are climbing while every other SMART attribute is clean",
    cmos: "The clock and BIOS settings reset on every cold start",
    psufan: "It stops after twenty minutes with every sensor in the machine reading normal",
    gpufan: "The graphics fans read zero RPM while the card sits at its thermal limit",
    nvmethermal: "The drive's temperature is above its throttling threshold with every other attribute clean",
    m2loose: "The boot device disappears on a knock and SMART is clean on every attribute",
    frontpanel: "It starts every time from the header and almost never from the button",
    ramslot: "Either module reports its full size in another slot and neither is seen in this one",
    cpupaste: "The processor at its limit with the fan turning correctly and the heatsink barely warm",
    bulgecap: "Capacitors beside the processor socket that are domed instead of flat, one of them split and dried, on a machine that resets under load with its supply rails in tolerance",
    dimmspeed: "Two modules at different speeds, with the pair trained down and the machine stable on the original alone",
    gpuseat: "A picture that returns when the card is pressed home and drops when the chassis is knocked",
    fanheader: "One fan at full speed constantly on a machine whose every temperature is normal"
  }[G.fault.key];
}

/* =====================================================================
   The Windows and OS track

   The only track with no bench and no model, because an operating system is
   not a thing in a room and a 3D box with WINDOWS written on it would be
   decoration. What replaces the bench is the tools: eleven of them, one of
   which answers the question in front of you and ten of which are honest
   work that tells you nothing.

   Step four is an escalation ladder rather than a procedure. There is always
   a bigger hammer; the graded judgement is reaching for the smallest thing
   that could work and stopping when it does.
   ===================================================================== */
function osTheoryQuestions(t) {
  const qs = [
    {
      id: "theory-cause", kind: "choice", shuffle: true,
      ask: "What is your theory of probable cause?",
      choices: () => TRACKS.winos.faults.map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root + " " + G.fault.fixes
    },
    {
      id: "theory-evidence", kind: "choice", shuffle: true,
      ask: "And what is the evidence for it?",
      choices: () => TRACKS.winos.faults.map((f) => f.evidence),
      answer: () => G.fault.evidence,
      why: () => "On this track the evidence is always one reading in one tool. The skill is knowing which tool " +
        "before you open it, because opening all of them takes the whole afternoon."
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));
  return t;
}

function osStepTest(t) {
  const w = G.winos;

  const mp = el("div", "panel");
  mp.appendChild(el("h3", null, "What the tools say, if you open them"));
  const mdl = el("dl", "kv");
  osToolRows(G).forEach((r) => {
    const dt = el("dt", null, esc(r.k)), dd = el("dd", null, esc(r.v));
    if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
    mdl.appendChild(dt); mdl.appendChild(dd);
  });
  mp.appendChild(mdl);
  mp.appendChild(el("p", "count",
    "This panel is here so the readings exist. On a real call none of it is in front of you until you " +
    "have decided which tool to open, which is what the bench below is for."));
  t.body.appendChild(mp);

  const sp = el("div", "panel");
  sp.appendChild(el("h3", null, "Scope, as reported"));
  const sdl = el("dl", "kv");
  [["A second account on this machine", w.secondAccount],
  ["The same machine in safe mode", w.safeMode],
  ["Anybody else on this build", w.others]].forEach(([k, v]) => {
    const dt = el("dt", null, esc(k)), dd = el("dd", null, esc(v));
    sdl.appendChild(dt); sdl.appendChild(dd);
  });
  sp.appendChild(sdl);
  t.body.appendChild(sp);

  t.body.appendChild(holdKey("Hold to read: scope first, what safe mode proves, and least invasive first",
    WINOS_FACTS));

  t.body.appendChild(el("p", "step__hint",
    "<strong>There is nothing to open and nothing to point at.</strong> Pick the one tool that answers the " +
    "question in front of you. Every one of these is the right answer somewhere on this track and the wrong " +
    "answer everywhere else, and two of them cost most of the visit."));

  const box = el("div", "tests");
  const benchHint = hintBox(box);
  const ran = {};
  let benchClean = true;
  const timeSpent = el("p", "count", "Time spent: 0 minutes");
  const fb = el("p", "fb"); fb.style.display = "none";
  const tests = winosTests(G, (x) => ordShuffle("ostest", x));
  tests.forEach((tt) => {
    const card = el("div", "test");
    const out = el("span", "test__out"); out.hidden = true;
    const run = el("button", "btn", "Open it"); run.type = "button";
    /* The drawn page, same contract as the reading tracks. This track has its
       own step three rather than sharing rtStepTest, which is exactly how
       twelve screens came to be written for 1.4 and 3.1 and reachable from
       nowhere: the registry rule proved a screen EXISTED for every fault that
       needed one and had no way to know whether any page rendered it. The
       screens check drives the page for that reason. */
    const sc = tt.isolating ? screenFor(G.fault.key) : null;
    const shot = el("div", "screen__slot");
    shot.hidden = true;
    run.addEventListener("click", () => {
      ran[tt.key] = true;
      out.hidden = false; out.textContent = tt.result; run.disabled = true;
      if (sc && shot.hidden) { shot.hidden = false; screenPanel(shot, sc); }
      const spent = tests.filter((x) => ran[x.key]).reduce((acc, x) => acc + x.mins, 0);
      timeSpent.textContent = "Time spent: " + spent + " minutes";
      if (tt.isolating) benchHint.right(); else benchHint.wrong(CONTROL_HINTS.bench);
      if (tt.isolating) {
        const clean = tests.filter((x) => ran[x.key] && !x.isolating).length === 0;
        /* Finding it is the pass; how tidily is the feedback. Grading the
           gate on `clean` meant one wrong tool locked the rest of the ticket
           permanently, because the button disables and the flag could never
           go true again. Trying the wrong instrument first is what diagnosis
           looks like. */
        graded["test-isolate"] = true;
        benchClean = clean;
        fb.style.display = "";
        fb.className = "fb " + (clean ? "fb--ok" : "fb--no");
        fb.innerHTML = (clean ? "Correct" : "Confirmed, eventually") + '<span class="fb__why">' +
          esc(clean
            ? "Straight to it in " + tt.mins + " minutes, with one tool opened once."
            : "That is the tool that answers it, but you spent " + spent + " minutes getting there" +
            (ran.reimage ? " — including reimaging the machine, which fixes everything on this track and explains none of it."
              : ran.malwarescan ? " — including three quarters of an hour ruling out the thing nothing pointed at."
              : ".")) +
          "</span>";
        updateScore();
      }
    });
    card.appendChild(el("span", "test__label", esc(tt.label)));
    card.appendChild(el("span", "test__mins", tt.mins + " min"));
    card.appendChild(run); card.appendChild(out); card.appendChild(shot);
    box.appendChild(card);
  });
  t.body.appendChild(box);
  t.body.appendChild(timeSpent);
  t.body.appendChild(fb);

  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "test-part", kind: "choice", shuffle: true,
      ask: "Theory confirmed. What is actually wrong?",
      choices: () => TRACKS.winos.faults.map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root + " " + G.fault.fixes
    }
  ]));
  return t;
}

function osStepPlan(t) {
  t.body.appendChild(el("p", "step__hint",
    "<strong>Say the scope out loud first.</strong> One user, one machine, or every machine of this build. It " +
    "is the question that decides whether you are working on the right computer at all, and the two things that " +
    "answer it &mdash; a second account and a word with anybody else &mdash; are already on the last step."));

  /* ---- scope ---- */
  const sp = el("div", "panel");
  sp.appendChild(el("h3", null, "Who is affected?"));
  const slist = el("div", "pbtnlist");
  const sbtns = {};
  let sChosen = null;
  OS_SCOPE_OPTIONS.forEach((o) => {
    const b = el("button", "pbtn", esc(o.label));
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      sChosen = o.key;
      Object.keys(sbtns).forEach((k) => sbtns[k].setAttribute("aria-pressed", k === o.key ? "true" : "false"));
    });
    sbtns[o.key] = b;
    slist.appendChild(b);
  });
  sp.appendChild(slist);
  const srow = el("div", "q__row");
  const sBtn = el("button", "btn", "Set the scope");
  sBtn.type = "button";
  srow.appendChild(sBtn);
  sp.appendChild(srow);
  const sFb = el("p", "fb"); sFb.style.display = "none";
  sp.appendChild(sFb);
  const sHints = hintBox(sp);
  t.body.appendChild(sp);

  let sRevealed = false, sBeneath = null;
  sBtn.addEventListener("click", () => {
    if (!sChosen) {
      sFb.style.display = ""; sFb.className = "fb";
      sFb.textContent = "Pick one of the three first.";
      return;
    }
    sRevealed = false; sBeneath = null;
    const ok = sChosen === G.osScope;
    graded["plan-scope"] = ok;
    sFb.style.display = "";
    sFb.className = "fb " + (ok ? "fb--ok" : "fb--no");
    sFb.innerHTML = (ok ? "Correct" : "Not that scope") +
      '<span class="fb__why">' + esc(osScopeWhy(G.fault, sChosen)) + "</span>";
    if (ok) sHints.right(); else sHints.wrong(CONTROL_HINTS.osscope);
    updateScore();
  });
  allQs.push({
    id: "plan-scope",
    _reveal: () => {
      if (!sRevealed) sBeneath = { html: sFb.innerHTML, cls: sFb.className, disp: sFb.style.display };
      sRevealed = true;
      if (sbtns[G.osScope]) sbtns[G.osScope].classList.add("pbtn--answer");
      sFb.style.display = ""; sFb.className = "fb fb--ok";
      sFb.innerHTML = "Answer: " + esc(OS_SCOPE_OPTIONS.filter((o) => o.key === G.osScope)[0].label) +
        '<span class="fb__why">' + esc(osScopeWhy(G.fault, G.osScope)) + "</span>";
    },
    _unreveal: () => {
      if (!sRevealed) return;
      sRevealed = false;
      if (sbtns[G.osScope]) sbtns[G.osScope].classList.remove("pbtn--answer");
      sFb.innerHTML = sBeneath ? sBeneath.html : "";
      sFb.className = sBeneath ? sBeneath.cls : "fb";
      sFb.style.display = sBeneath ? sBeneath.disp : "none";
      sBeneath = null;
    }
  });

  /* ---- the escalation ladder ---- */
  t.body.appendChild(el("p", "step__hint",
    "<strong>Now the smallest thing that fixes it.</strong> Every option below would work on some ticket on " +
    "this track, and one of them works on all of them &mdash; which is exactly what makes it the wrong answer " +
    "everywhere. Reimaging costs the customer the rest of the day, tells you nothing about the cause, and tells " +
    "you nothing about whether it comes back on Thursday."));

  const rp = el("div", "panel");
  rp.appendChild(el("h3", null, "What do you do?"));
  rp.appendChild(el("p", "count",
    "Ordered on the list below by how much they cost the customer, cheapest first. Pick the least " +
    "invasive one that actually addresses what you found."));
  const rlist = el("div", "pbtnlist");
  const rbtns = {};
  let rChosen = null;
  ordShuffle("osremedy", REMEDIES.slice()).forEach((o) => {
    const b = el("button", "pbtn", esc(o.label));
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      rChosen = o.key;
      Object.keys(rbtns).forEach((k) => rbtns[k].setAttribute("aria-pressed", k === o.key ? "true" : "false"));
    });
    rbtns[o.key] = b;
    rlist.appendChild(b);
  });
  rp.appendChild(rlist);
  const rrow = el("div", "q__row");
  const rBtn = el("button", "btn", "Do it");
  rBtn.type = "button";
  rrow.appendChild(rBtn);
  rp.appendChild(rrow);
  const rFb = el("p", "fb"); rFb.style.display = "none";
  rp.appendChild(rFb);
  const rHints = hintBox(rp);
  t.body.appendChild(rp);

  let rRevealed = false, rBeneath = null;
  rBtn.addEventListener("click", () => {
    if (!rChosen) {
      rFb.style.display = ""; rFb.className = "fb";
      rFb.textContent = "Pick one first.";
      return;
    }
    rRevealed = false; rBeneath = null;
    const ok = rChosen === G.remedy;
    graded["plan-remedy"] = ok;
    rFb.style.display = "";
    rFb.className = "fb " + (ok ? "fb--ok" : "fb--no");
    rFb.innerHTML = (ok ? "Correct" : "Not that one") +
      '<span class="fb__why">' + esc(remedyWhy(G.fault, rChosen)) + "</span>";
    if (ok) rHints.right(); else rHints.wrong(CONTROL_HINTS.ladder);
    updateScore();
  });
  allQs.push({
    id: "plan-remedy",
    _reveal: () => {
      if (!rRevealed) rBeneath = { html: rFb.innerHTML, cls: rFb.className, disp: rFb.style.display };
      rRevealed = true;
      if (rbtns[G.remedy]) rbtns[G.remedy].classList.add("pbtn--answer");
      rFb.style.display = ""; rFb.className = "fb fb--ok";
      rFb.innerHTML = "Answer: " + esc(remedyByKey(G.remedy).label) +
        '<span class="fb__why">' + esc(remedyWhy(G.fault, G.remedy)) + "</span>";
    },
    _unreveal: () => {
      if (!rRevealed) return;
      rRevealed = false;
      if (rbtns[G.remedy]) rbtns[G.remedy].classList.remove("pbtn--answer");
      rFb.innerHTML = rBeneath ? rBeneath.html : "";
      rFb.className = rBeneath ? rBeneath.cls : "fb";
      rFb.style.display = rBeneath ? rBeneath.disp : "none";
      rBeneath = null;
    }
  });
  return t;
}




/* =====================================================================
   Step 3 — Test the theory
   ===================================================================== */

/* =====================================================================
   Choosing and deploying an operating system

   Objectives 1.1, 1.2 and 1.3. No bench and no pre-read instrument panel:
   everything here is settled by putting what was ASKED FOR beside what was
   DELIVERED, which is why step three is two lists rather than a reading.
   ===================================================================== */
function odTheoryQuestions(t) {
  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "theory-cause", kind: "choice", shuffle: true,
      ask: "What is your theory of probable cause?",
      choices: () => TRACKS.osdeploy.faults.map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root
    },
    {
      id: "theory-evidence", kind: "choice", shuffle: true,
      ask: "Which single reading would confirm it?",
      choices: () => ordShuffle("od-ev", TRACKS.osdeploy.faults.map((f) => f.evidence)),
      answer: () => G.fault.evidence,
      why: () => "That is the reading that separates this from everything else it could be. " + G.fault.wrongWhy
    }
  ]));
  return t;
}

function odStepTest(t) {
  const rp = el("div", "panel");
  rp.appendChild(el("h3", null, "What was asked for, against what arrived"));
  const rdl = el("dl", "kv");
  requirementRows(G).forEach((r) => {
    rdl.appendChild(el("dt", null, esc(r.k)));
    rdl.appendChild(el("dd", null, esc(r.v)));
  });
  rp.appendChild(rdl);
  t.body.appendChild(rp);

  const mp = el("div", "panel");
  mp.appendChild(el("h3", null, "The machines, as delivered"));
  const mdl = el("dl", "kv");
  osdeployRows(G).forEach((r) => {
    const dt = el("dt", null, esc(r.k)), dd = el("dd", null, esc(r.v));
    if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
    mdl.appendChild(dt); mdl.appendChild(dd);
  });
  mp.appendChild(mdl);
  mp.appendChild(el("p", "count",
    "A row marked here is a capability the edition does not have. On more than one ticket " +
    "nothing is marked at all, and the fault is still real."));
  t.body.appendChild(mp);

  t.body.appendChild(holdKey("Hold to read: what Home cannot do, which way upgrades run, and what reset keeps",
    OSDEPLOY_FACTS));

  t.body.appendChild(el("p", "step__hint",
    "<strong>Every tool here is free and takes a minute or two.</strong> That is the point of this domain: " +
    "it is decided before anything is installed, by somebody willing to look. Two of the choices cost most " +
    "of the visit and answer nothing."));

  const box = el("div", "tests");
  const benchHint = hintBox(box);
  const ran = {};
  let benchClean = true;
  const timeSpent = el("p", "count", "Time spent: 0 minutes");
  const fb = el("p", "fb"); fb.style.display = "none";
  const tests = osdeployTools(G, (x) => ordShuffle("odtest", x));
  tests.forEach((tt) => {
    const card = el("div", "test");
    const out = el("span", "test__out"); out.hidden = true;
    const run = el("button", "btn", "Open it"); run.type = "button";
    run.addEventListener("click", () => {
      ran[tt.key] = true;
      out.hidden = false; out.textContent = tt.result; run.disabled = true;
      const spent = tests.filter((x) => ran[x.key]).reduce((acc, x) => acc + x.mins, 0);
      timeSpent.textContent = "Time spent: " + spent + " minutes";
      if (tt.isolating) benchHint.right(); else benchHint.wrong(CONTROL_HINTS.bench);
      if (tt.isolating) {
        const clean = tests.filter((x) => ran[x.key] && !x.isolating).length === 0;
        /* Finding it is the pass; how tidily is the feedback. Grading the
           gate on `clean` meant one wrong tool locked the rest of the ticket
           permanently, because the button disables and the flag could never
           go true again. Trying the wrong instrument first is what diagnosis
           looks like. */
        graded["test-isolate"] = true;
        benchClean = clean;
        fb.style.display = "";
        fb.className = "fb " + (clean ? "fb--ok" : "fb--no");
        fb.innerHTML = (clean ? "Correct" : "Confirmed, eventually") + '<span class="fb__why">' +
          esc(clean
            ? "Straight to it in " + tt.mins + " minutes, without installing anything."
            : "That is the one that answers it, but you spent " + spent + " minutes getting there" +
              (ran.reimage ? " \u2014 including an hour rebuilding a machine to learn one thing a screen would have told you, and destroying the evidence on the way."
                : ran.memtest ? " \u2014 including three quarters of an hour testing memory that is not faulty."
                : ".")) +
          "</span>";
        updateScore();
      }
    });
    card.appendChild(el("span", "test__label", esc(tt.label)));
    card.appendChild(el("span", "test__mins", tt.mins + " min"));
    card.appendChild(run); card.appendChild(out);
    box.appendChild(card);
  });
  t.body.appendChild(box);
  t.body.appendChild(timeSpent);
  t.body.appendChild(fb);

  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "test-part", kind: "choice", shuffle: true,
      ask: "Confirmed. What is actually wrong?",
      choices: () => TRACKS.osdeploy.faults.map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root + " " + G.fault.fixes
    }
  ]));
  return t;
}

function odStepPlan(t) {
  t.body.appendChild(el("p", "step__hint",
    "<strong>Two calls, and the second one costs money either way.</strong> First say what KIND of thing is " +
    "wrong. Then pick the installation path &mdash; and read what each one keeps before you choose, because " +
    "the office uses one word for all five of them."));

  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "plan-scope", kind: "choice", shuffle: true,
      ask: "What kind of problem is this?",
      choices: () => VERDICTS.map((v) => v.label),
      answer: () => VERDICTS.filter((v) => v.key === correctVerdict(G.fault))[0].label,
      why: (chosen) => verdictWhy(G.fault, (VERDICTS.filter((v) => v.label === chosen)[0] || {}).key)
    },
    {
      id: "plan-remedy", kind: "choice", shuffle: true,
      ask: "Which installation path?",
      choices: () => PATHS.map((x) => x.label + " \u2014 keeps " + x.keeps),
      answer: () => {
        const p = pathByKey(correctPath(G.fault));
        return p.label + " \u2014 keeps " + p.keeps;
      },
      why: (chosen) => {
        const p = PATHS.filter((x) => (x.label + " \u2014 keeps " + x.keeps) === chosen)[0];
        return pathWhy(G.fault, p ? p.key : "");
      }
    }
  ]));
  return t;
}


/* =====================================================================
   THE READING TRACKS

   Five of the six tracks in this build share one shape, because five of the
   objectives behind them do: open the ONE instrument that decides it, read
   what its output actually SAYS, and then choose the remedy. The command
   line, Windows settings, the two Unix desktops and the application-and-
   cloud track are all that, and only the vocabulary differs.

   THEY USED TO BE FOUR NEAR-IDENTICAL COPIES of about a hundred and thirty
   lines each. That is how the step-four gate came to need fixing at eleven
   separate sites and still got missed at two of them, and it is how a
   free-text remedy graded on an exact two-hundred-character match survived
   in one copy after being replaced in another. A fault fixed in one copy of
   four is a fault that is still shipping.

   So a track is a DESCRIPTOR now, and the behaviour lives in one place. The
   two older tracks — Windows/OS troubleshooting and OS deployment — keep
   their own handlers, because their step four is genuinely different work
   (a scope call and a remedy ladder; an edition verdict and an install
   path) rather than the same work with different words.
   ===================================================================== */
const READING_TRACKS = {
  cmdline: {
    /* The panel above the bench in step three. */
    panelTitle: "The machine, and the prompt you are at",
    panelRows: () => cmdMachineRows(G),
    factsLabel: "Hold to read: what 169.254 means, DISM before SFC, and reading the first line",
    facts: CMDLINE_FACTS,
    seed: "cltest",
    runLabel: "Run it",
    /* Some tools carry a warning on the label itself. */
    labelSuffix: (tt) => (tt.needsAdmin ? "   (needs an elevated prompt)" : ""),
    tools: (sh) => cmdlineTools(G, sh),
    /* Which of the track's faults are offered as answers. Filtered where a
       track spans two worlds, so that a Linux answer in front of a Mac does
       not halve the list for free. */
    peers: () => TRACKS.cmdline.faults,
    evSeed: "cl-ev",
    readings: READINGS,
    correctReading: (f) => correctReading(f),
    readingWhy: (f, k) => readingWhy(f, k),
    theoryAsk: "What is your theory of probable cause?",
    testHint: "<strong>Every one of these is a real command that returns something plausible.</strong> " +
      "Pick the one whose answer changes what you do next. Then read all of what comes back &mdash; " +
      "the first line as well as the last.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what the output means before you say what to do.</strong> This is the half " +
      "of 1.5 that gets skipped, and it is where the objective is actually failed.",
    scopeAsk: "What does that output actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "One command, once. Now read what it actually says.",
    benchLate: (n) => "That is the one that answers it, and you ran " + plural(n, "other") +
      " first. Each of those returned something true and irrelevant, which is how this objective is failed."
  },

  winsettings: {
    panelTitle: null,               // its panel is drawn in step two instead
    factsLabel: "Hold to read: a setting is not an error, five minutes of clock skew, and why a " +
      "timeout is a stopwatch",
    theoryPanel: { title: "The machine, and the floor it is on", rows: () => setMachineRows(G) },
    facts: WINSETTINGS_FACTS,
    seed: "settest",
    runLabel: "Open it",
    tools: (sh) => winsettingsTools(G, sh),
    peers: () => TRACKS.winsettings.faults,
    evSeed: "set-ev",
    readings: FINDINGS,
    correctReading: (f) => correctFinding(f),
    readingWhy: (f, k) => findingWhy(f, k),
    theoryAsk: "Nothing here is broken. What is your theory of what is <em>set</em> wrongly?",
    testHint: "<strong>Every one of these pages is real and every one of them will show you " +
      "something.</strong> On this ticket eleven of the twelve show you a machine that is working " +
      "correctly. Open the one whose answer changes what you do next &mdash; then read what the " +
      "setting MEANS, not whether it looks unusual.",
    partAsk: "Confirmed. What is actually set wrongly?",
    planHint: "<strong>Say what the page means before you say what to change.</strong> Nothing on it " +
      "is flagged as wrong, because nothing on it IS wrong &mdash; it is a correct setting for a " +
      "situation that no longer applies, and that is the reading this objective is testing.",
    scopeAsk: "What does that page actually tell you?",
    remedyAsk: "And so what do you change?",
    benchOkLabel: "Correct", benchLateLabel: "Found it, eventually",
    benchOk: "One page, straight to it. Now read what it says rather than what it looks like.",
    benchLate: (n) => "That is the page that answers it, and you opened " + plural(n, "other") +
      " first. Each of those showed you a correctly configured machine, which is what browsing looks " +
      "like from the inside."
  },

  unixdesk: {
    panelTitle: null,
    factsLabel: "Hold to read: why the reflex is translation rather than ignorance, what chmod 777 " +
      "actually costs, and why permission denied is usually correct",
    theoryPanel: { title: "The machine in front of you", rows: () => uxMachineRows(G) },
    facts: UNIXDESK_FACTS,
    seed: "uxtest",
    runLabel: "Run it",
    tools: (sh) => unixdeskTools(G, sh),
    /* Same platform only. A Linux answer in front of a Mac ticket narrows
       the list by half without the student knowing anything. */
    peers: () => TRACKS.unixdesk.faults.filter((f) => f.os === G.fault.os),
    evSeed: "ux-ev",
    readings: UX_READINGS,
    correctReading: (f) => uxCorrectReading(f),
    readingWhy: (f, k) => uxReadingWhy(f, k),
    theoryAsk: "What is your theory of probable cause?",
    testHint: () => "<strong>Every tool here is a " + esc(G.fault.os) + " tool, and every one of them " +
      "is useful on the right ticket.</strong> That is what makes opening four of them feel like " +
      "progress. Pick the one whose answer changes what you do next.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Read the output on its own terms.</strong> Then pick the remedy &mdash; and " +
      "notice that the wrong ones here are not stupid. Every one of them is a habit that works on " +
      "Windows, which is what makes it the thing you will actually reach for.",
    scopeAsk: "What does that output actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "One tool, once. Now read what it says on its own terms.",
    benchLate: (n) => "That is the one that answers it, and you ran " + plural(n, "other") +
      " first. On an unfamiliar platform that is how an afternoon goes: every tool returns something, " +
      "and none of it is the answer."
  },

  mobileapp: {
    panelTitle: null,
    theoryPanel: { title: "The device, and what is on offer", rows: () => maMachineRows(G) },
    factsLabel: "Hold to read: why the reset is wrong on all of these, how storage masquerades as " +
      "everything, and the difference between sudden and gradual",
    facts: MOBILEAPP_FACTS,
    seed: "matest",
    runLabel: "Check it",
    tools: (sh) => mobileappTools(G, sh),
    peers: () => TRACKS.mobileapp.faults,
    evSeed: "ma-ev",
    readings: MA_READINGS,
    correctReading: (f) => maCorrectReading(f),
    readingWhy: (f, k) => maReadingWhy(f, k),
    theoryAsk: "What is your theory &mdash; and it is usually something small?",
    testHint: "<strong>Find the smallest thing that explains ALL of the symptoms.</strong> A phone at " +
      "capacity is slow, cannot update, crashes apps and loses battery, which is one cause wearing " +
      "four coats &mdash; and it is the last thing anybody checks.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>A factory reset would fix this, and it is the wrong answer.</strong> It costs " +
      "the customer their evening and whatever the backup does not actually hold, and it guarantees " +
      "nobody ever learns what it was.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to it. Now say what it means.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first &mdash; " + (n === 1 ? "which" : "each of which") +
      " told you something true about a phone that is working."
  },

  scriptai: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "4.10"
      ? "The tool, and what it is actually good at"
      : String(G.fault.objective) === "4.9" ? "The access, and who still has it"
      : "The fleet, and what a script is",
      rows: () => saMachineRows(G) },
    factsLabel: "Hold to read: one then some then all, why delivered is not executed, and why fluency " +
      "and correctness are unrelated",
    facts: SCRIPTAI_FACTS,
    seed: "satest",
    runLabel: "Check it",
    tools: (sh) => scriptaiTools(G, sh),
    peers: () => TRACKS.scriptai.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "sa-ev",
    readings: SA_READINGS,
    correctReading: (f) => saCorrectReading(f),
    readingWhy: (f, k) => saReadingWhy(f, k),
    theoryAsk: "What is your theory of what went wrong?",
    testHint: "<strong>These three objectives are about tools that multiply whatever you give " +
      "them.</strong> Look at the thing that decides the scale &mdash; what it was pointed at, who " +
      "can still reach in, what was actually submitted.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what happened before you say what to do.</strong> Several of the wrong " +
      "answers here are the reasonable next step applied to the half that worked &mdash; reviewing a " +
      "script that was correct, asking the model again, moving a published service to a different port.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the thing that decides it. Now say what happened.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first — on a fault that had already happened everywhere at once."
  },

  /* THE ONE TRACK THAT WITHHOLDS THE DOMAIN.

     Structurally it is an ordinary reading track — panel, facts, bench,
     part, reading, remedy — with one addition: `extraQuestions`, two graded
     controls that run ahead of the reading at step four and ask what the
     call presented as and where it actually lives. They exist only here
     because they are only a question here; every other exercise answers the
     first of them in the picker before the student has read a word.

     `peers` returns all twelve rather than the same-objective ones. Every
     other track carries two or three objectives with four to six faults
     each, so filtering by objective gives a real field of wrong answers.
     This one carries twelve faults on twelve different objectives, and
     filtering would leave each question with a single choice — the answer,
     alone, presented as a question. */
  mixed: {
    panelTitle: null,
    theoryPanel: { title: "The call, in the caller's own words", rows: () => mxMachineRows(G) },
    factsLabel: "Hold to read: why nobody tells you the domain, why ruling one out counts, and why " +
      "the cheapest check goes first",
    facts: MIXED_FACTS,
    seed: "mxtest",
    runLabel: "Check it",
    tools: (sh) => mixedTools(G, sh),
    peers: () => TRACKS.mixed.faults,
    evSeed: "mx-ev",
    readings: MX_READINGS,
    correctReading: (f) => mxCorrectReading(f),
    readingWhy: (f, k) => mxReadingWhy(f, k),
    theoryAsk: "What is your theory of what went wrong?",
    testHint: "<strong>Six instruments, from all four domains, and five of them have nothing to do " +
      "with this call.</strong> That is deliberate: each of the five returns something true, and " +
      "reading a true answer as a relevant one is the mistake. Pick the one check that could rule " +
      "a whole domain in or out, and do it before you open anything else.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Two questions before the usual ones, and they are not the same question.</strong> " +
      "One asks what the call sounded like on the strength of the caller's words alone. The other asks " +
      "where the fault turned out to live. Answering both with the second is the habit this track exists " +
      "to break — a technician who cannot say what it looked like cannot explain to the customer why it " +
      "was not that.",
    extraQuestions: () => [
      {
        id: "plan-presents", kind: "choice", shuffle: true,
        ask: "Before any evidence: which domain did this call <em>present</em> as?",
        choices: () => MX_DOMAINS.map((d) => d.label),
        answer: () => {
          const want = mxCorrectPresents(G.fault);
          const hit = mxDomainByKey(want);
          if (!hit) {
            throw new Error('plan-presents: fault "' + G.fault.key + '" presents as domain "' + want +
              '", which is not one of the four.');
          }
          return hit.label;
        },
        why: (chosen) => mxPresentsWhy(G.fault,
          (MX_DOMAINS.filter((d) => d.label === chosen)[0] || {}).key)
      },
      {
        id: "plan-lives", kind: "choice", shuffle: true,
        ask: "And on the evidence: which domain does it actually <em>live</em> in?",
        choices: () => MX_DOMAINS.map((d) => d.label),
        answer: () => {
          const want = mxCorrectLives(G.fault);
          const hit = mxDomainByKey(want);
          if (!hit) {
            throw new Error('plan-lives: fault "' + G.fault.key + '" lives in domain "' + want +
              '", which is not one of the four.');
          }
          return hit.label;
        },
        why: (chosen) => mxLivesWhy(G.fault,
          (MX_DOMAINS.filter((d) => d.label === chosen)[0] || {}).key)
      }
    ],
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "One check, one domain ruled in, and five instruments you did not need to open.",
    benchLate: (n) => "That is the one that settles it, and you opened " + plural(n, "other") +
      " first — every one of which told you something true about a domain this call is not in."
  },

  policycomms: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "4.7"
      ? "The customer, and what actually went wrong" : "The organisation, and what is at stake",
      rows: () => poMachineRows(G) },
    factsLabel: "Hold to read: stop, preserve, report; why working and licensed are unrelated; and " +
      "why a nod is not comprehension",
    facts: POLICYCOMMS_FACTS,
    seed: "potest",
    runLabel: "Look at it",
    tools: (sh) => policycommsTools(G, sh),
    peers: () => TRACKS.policycomms.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "po-ev",
    readings: PO_READINGS,
    correctReading: (f) => poCorrectReading(f),
    readingWhy: (f, k) => poReadingWhy(f, k),
    theoryAsk: "Nothing technical is wrong here. What is your theory of what is?",
    testHint: "<strong>The technical answer is never the answer on this pair.</strong> Look at the " +
      "thing that decides it &mdash; what the terms actually say, what the customer was actually " +
      "told, what was actually opened.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it is before you act.</strong> Nearly every wrong answer here is a " +
      "reasonable-sounding defence of what was done, and a defence answers a complaint nobody has " +
      "made.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the thing that decides it. Now say what it is.",
    benchLate: (n) => "That is the one that answers it, and you looked at " + plural(n, "other") +
      " first — " + (n === 1 ? "which was not about" : "none of which were about") +
      " the thing that has actually gone wrong.",
    /* The prohibited-content ticket is built in order. */
    procActions: PO_ACTIONS,
    actionByKey: poActionByKey,
    procedureFor: poProcedureFor,
    procedureWhy: poProcedureWhy,
    orderWhy: poOrderWhy,
    procMachineLabel: "Customer",
    procMachine: () => G.policycomms.org,
    procHint: "<strong>Build the response, in order.</strong> Three of the things on this list are " +
      "entirely natural instincts &mdash; look a bit further to be sure, mention it to a colleague, " +
      "finish the repair the customer is waiting for &mdash; and all three are wrong. Two must never " +
      "happen at all, and one of those is usually done with good intentions.",
    procDone: "Every step, in order. Note that stopping and NOT looking further come before anything " +
      "else: you already had enough to escalate, and everything after that point is either preserving " +
      "a case or damaging one."
  },

  safetyenv: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "4.4"
      ? "The job, and what is actually at risk" : "The equipment, and the room it lives in",
      rows: () => seMachineRows(G) },
    factsLabel: "Hold to read: the two answers that are never right, why unplugged is not discharged, " +
      "and why the room is the fault",
    facts: SAFETYENV_FACTS,
    seed: "setest",
    runLabel: "Check it",
    tools: (sh) => safetyenvTools(G, sh),
    peers: () => TRACKS.safetyenv.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "se-ev",
    readings: SE_READINGS,
    correctReading: (f) => seCorrectReading(f),
    readingWhy: (f, k) => seReadingWhy(f, k),
    theoryAsk: "What is your theory of what is actually wrong here?",
    testHint: () => String(G.fault.objective) === "4.4"
      ? "<strong>Check the thing that is about to hurt somebody.</strong> Everything else on this " +
        "list is a reasonable check on a job that is going fine."
      : "<strong>The equipment is identical to equipment elsewhere that lasts for years.</strong> " +
        "What is different is the room, and the room is the thing nobody has measured.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it is before you act &mdash; and note which remedies are treatments " +
      "rather than cures.</strong> Cleaning a machine more often, replacing a supply with a better " +
      "one, re-taping a cable: all three work for a while and leave the cause exactly where it was.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to it. Now say what it means.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first. On the safety half of this objective, the time between the two is the part that hurts " +
      "somebody.",
    /* 4.4's half builds the procedure in order. */
    procActions: SE_ACTIONS,
    actionByKey: seActionByKey,
    procedureFor: seProcedureFor,
    procedureWhy: seProcedureWhy,
    orderWhy: seOrderWhy,
    procMachineLabel: "Customer",
    procMachine: () => G.safetyenv.org,
    procHint: "<strong>Build the safety procedure, in order.</strong> Click the steps you would carry " +
      "out, in the sequence you would carry them out. Three of the things on this list are real " +
      "actions in the wrong place &mdash; including a strap, which is correct on a board and wrong " +
      "inside a supply &mdash; and two must never happen at all.",
    procDone: "Every step, in order. Note how far down the list the actual work is: on this objective " +
      "most of the job happens before the job. And note that isolation and discharge come BEFORE the " +
      "strap, because a strap deliberately connects you to ground."
  },

  backup: {
    panelTitle: null,
    theoryPanel: { title: "The customer, and what runs every night", rows: () => bkMachineRows(G) },
    factsLabel: "Hold to read: 3-2-1, why a job log proves nothing, and why synchronisation is not " +
      "backup",
    facts: BACKUP_FACTS,
    seed: "bktest",
    runLabel: "Check it",
    tools: (sh) => backupTools(G, sh),
    peers: () => TRACKS.backup.faults,
    evSeed: "bk-ev",
    readings: BK_READINGS,
    correctReading: (f) => bkCorrectReading(f),
    readingWhy: (f, k) => bkReadingWhy(f, k),
    theoryAsk: "The job has been running successfully for years. What is your theory of what is missing?",
    testHint: "<strong>Do not ask whether it is backed up.</strong> Ask what would happen if you " +
      "restored it right now, and how long it would take &mdash; because every organisation on this " +
      "track has been doing the visible half faithfully and has never tested the other one.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what is missing before you say what to do.</strong> Several of the wrong " +
      "answers here are the right fix arriving four months too late to recover anything, which is " +
      "worth saying out loud rather than quietly doing.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to it. Now say what that means for the restore.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first — " + (n === 1 ? "which showed" : "every one of which showed") +
      " a backup system doing its job perfectly."
  },

  docchange: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "4.2"
      ? "The change, and the process around it" : "The work, and the record of it",
      rows: () => dcMachineRows(G) },
    factsLabel: "Hold to read: why ruling something out is a finding, why documentation that is wrong " +
      "costs more than none, and why the rollback plan is the step that gets left out",
    facts: DOCCHANGE_FACTS,
    seed: "dctest",
    runLabel: "Look it up",
    tools: (sh) => docchangeTools(G, sh),
    peers: () => TRACKS.docchange.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "dc-ev",
    readings: DC_READINGS,
    correctReading: (f) => dcCorrectReading(f),
    readingWhy: (f, k) => dcReadingWhy(f, k),
    theoryAsk: "Nothing here is technically wrong. What is your theory of what is missing?",
    testHint: "<strong>Five places the answer could be written down, and on this ticket four of them " +
      "are fine.</strong> Ask what the next person would need in order not to start from nothing.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what is missing before you say what to do.</strong> The remedy on this " +
      "domain is nearly always a change to a process rather than to a machine, which is why it is the " +
      "domain that gets skipped.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to it. Now say what is missing.",
    benchLate: (n) => "That is the one that answers it, and you looked in " + plural(n, "other") +
      " place" + (n === 1 ? "" : "s") + " first — " + (n === 1 ? "which was" : "each of which was") +
      " in good order, which is what makes this domain quietly difficult.",
    /* 4.2's half builds the process in order. */
    procActions: DC_ACTIONS,
    actionByKey: dcActionByKey,
    procedureFor: dcProcedureFor,
    procedureWhy: dcProcedureWhy,
    orderWhy: dcOrderWhy,
    procMachineLabel: "Customer",
    procMachine: () => G.docchange.org,
    procHint: "<strong>Build the change process, in order.</strong> Click the steps you would carry " +
      "out, in the sequence you would carry them out. Two of the things on this list are what people " +
      "actually do instead, one is a reasonable action in the wrong place, and two must never happen " +
      "&mdash; including the one that gets said in earnest every Friday afternoon.",
    procDone: "Every step, in order. Note that the risk analysis comes AFTER the scope — you cannot " +
      "assess the risk of a change whose extent nobody has defined — and that the rollback plan and " +
      "end-user acceptance both come BEFORE approval, which is what makes the approval mean anything."
  },

  pcsec: {
    panelTitle: null,
    theoryPanel: { title: "The machine, and the two explanations", rows: () => pcMachineRows(G) },
    factsLabel: "Hold to read: why every symptom here has an innocent twin, what a removal leaves " +
      "behind, and why no warnings can be the symptom",
    facts: PCSEC_FACTS,
    seed: "pctest",
    runLabel: "Check it",
    tools: (sh) => pcsecTools(G, sh),
    peers: () => TRACKS.pcsec.faults,
    evSeed: "pc-ev",
    readings: PC_READINGS,
    correctReading: (f) => pcCorrectReading(f),
    readingWhy: (f, k) => pcReadingWhy(f, k),
    theoryAsk: "Both explanations exist for this symptom. Which does your theory say it is?",
    testHint: "<strong>The evidence separates the innocent explanation from the serious one, and it " +
      "usually takes a minute.</strong> Treating every one of these as an incident stops a department " +
      "for nothing; treating every one as ordinary loses a day of the business.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say which of the two it is before you act, because the actions are wildly " +
      "different sizes.</strong> And where a machine was cleaned recently, remember that the removal " +
      "is only half of a clean machine.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the evidence that separates them. Now say which it is.",
    benchLate: (n) => "That is the one that settles it, and you checked " + plural(n, "other") +
      " first. On the ticket where something is still writing, that time is measured in files."
  },

  mobilesec: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "2.8"
      ? "The customer, and whose phones these are" : "The handset, and what it is doing",
      rows: () => msMachineRows(G) },
    factsLabel: "Hold to read: why the device is usually not yours, what a remote wipe actually " +
      "depends on, and why the boring explanation is usually right",
    facts: MOBILESEC_FACTS,
    seed: "mstest",
    runLabel: "Check it",
    tools: (sh) => mobilesecTools(G, sh),
    peers: () => TRACKS.mobilesec.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "ms-ev",
    readings: MS_READINGS,
    correctReading: (f) => msCorrectReading(f),
    readingWhy: (f, k) => msReadingWhy(f, k),
    theoryAsk: "What is your theory?",
    testHint: () => String(G.fault.objective) === "2.8"
      ? "<strong>Four of these five will tell you about the technical controls, which are the easy " +
        "half.</strong> One of them is about what was agreed in writing, which is what decides " +
        "whether any of the technical options can actually be used."
      : "<strong>Every symptom on this ticket has a boring explanation that is usually right.</strong> " +
        "Look at the thing that separates the boring one from the other one &mdash; on a phone that " +
        "is nearly always what it does while nobody is holding it.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it means before you say what to do &mdash; and check who owns the " +
      "device before you do anything to it.</strong> The most damaging wrong answer on this track " +
      "is technically correct and nobody agreed to it.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the one that decides it. Now say what it means.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first. On a lost handset that time is the whole of the window you had."
  },

  socialweb: {
    panelTitle: null,
    theoryPanel: { title: "The customer, and the person this happened to",
      rows: () => swMachineRows(G) },
    factsLabel: "Hold to read: why the person is not the fault, what separates these attacks from each " +
      "other, and why a daily warning is training in dismissal",
    facts: SOCIALWEB_FACTS,
    seed: "swtest",
    runLabel: "Look at it",
    tools: (sh) => socialwebTools(G, sh),
    peers: () => TRACKS.socialweb.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "sw-ev",
    readings: SW_READINGS,
    correctReading: (f) => swCorrectReading(f),
    readingWhy: (f, k) => swReadingWhy(f, k),
    theoryAsk: "What is your theory &mdash; and the channel and the target are what separate these?",
    testHint: "<strong>Look at the thing that identifies which attack this is.</strong> These are not " +
      "interchangeable words for a scam: the channel and the target decide the remedy, and getting " +
      "that wrong produces a fix aimed at the wrong half of the organisation.",
    partAsk: "Confirmed. What actually happened here?",
    planHint: "<strong>Say what happened before you say what to do &mdash; and watch what the remedy " +
      "is aimed at.</strong> Every wrong answer on this track is a version of blaming the person, " +
      "which is satisfying, changes nothing, and costs you the next report.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the thing that identifies it. Now say what happened.",
    benchLate: (n) => "That is the one that answers it, and you looked at " + plural(n, "other") +
      " first. On this objective the cost of that is usually somebody else getting the same call " +
      "while you work."
  },

  wireless: {
    panelTitle: null,
    theoryPanel: { title: "The customer, and the one box it all runs on",
      rows: () => wlMachineRows(G) },
    factsLabel: "Hold to read: why hiding the name is not a control, how the oldest client sets the " +
      "security of the whole network, and why a shared key is not a credential",
    facts: WIRELESS_FACTS,
    seed: "wltest",
    runLabel: "Open it",
    tools: (sh) => wirelessTools(G, sh),
    peers: () => TRACKS.wireless.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "wl-ev",
    readings: WL_READINGS,
    correctReading: (f) => wlCorrectReading(f),
    readingWhy: (f, k) => wlReadingWhy(f, k),
    theoryAsk: "What is your theory of what is actually not protected here?",
    testHint: "<strong>Five pages on the same box, and one of them decides this.</strong> One of the " +
      "five is a performance page rather than a security one, and it is where people go when they are " +
      "stuck &mdash; which is worth noticing about yourself.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what is doing the protecting before you say what to change.</strong> Half " +
      "the wrong answers on this track are real actions that raise the cost of an attack slightly and " +
      "leave the actual gap exactly where it was.",
    scopeAsk: "What does that page actually tell you?",
    remedyAsk: "And so what do you change?",
    benchOk: "Straight to the page that decides it. Now say what it means.",
    benchLate: (n) => "That is the page that answers it, and you opened " + plural(n, "other") +
      " first. On a box this small that is most of the administration interface, and none of it was " +
      "the question."
  },

  malware: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "2.6"
      ? "The machine, and what is already established" : "The machine, and what it is doing",
      rows: () => mwMachineRows(G) },
    factsLabel: "Hold to read: the seven steps in order, why System Restore goes off before you clean, " +
      "and why a clean scan can mean nothing",
    facts: MALWARE_FACTS,
    seed: "mwtest",
    runLabel: "Look at it",
    tools: (sh) => malwareTools(G, sh),
    peers: () => TRACKS.malware.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "mw-ev",
    readings: MW_READINGS,
    correctReading: (f) => mwCorrectReading(f),
    readingWhy: (f, k) => mwReadingWhy(f, k),
    theoryAsk: "What is your theory — and on this track the behaviour is what narrows it?",
    testHint: "<strong>What the machine is DOING is what identifies this.</strong> Ransomware " +
      "announces itself; a keylogger never will; and a system that reports itself clean is telling " +
      "you something only if you know what alters the thing that reports.",
    partAsk: "Confirmed. What is this?",
    planHint: "<strong>Say what it is before you say what to do about it.</strong> The remedy on " +
      "this half of the track follows from the identification, and the two most expensive wrong " +
      "answers &mdash; paying, and cleaning machines one at a time while it spreads &mdash; both " +
      "come from getting the identification right and stopping there.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the thing that identifies it. Now say what it is.",
    benchLate: (n) => "That is the one that answers it, and you looked at " + plural(n, "other") +
      " first. On a live infection that is not a neutral cost — it is still running while you look.",
    /* Objective 2.6 is an ordered sequence, so its half of this track builds
       step four rather than choosing it. */
    procActions: MALWARE_ACTIONS,
    actionByKey: malwareActionByKey,
    procedureFor: procedureFor,
    procedureWhy: malwareProcedureWhy,
    orderWhy: malwareOrderWhy,
    procMachineLabel: "Machine",
    procMachine: () => G.malware.host,
    procHint: "<strong>Build the procedure, in order.</strong> Click the steps you are going to carry " +
      "out, in the sequence you will carry them out. Some of what is on this list belongs to a " +
      "different job, some of it is the trap rather than the fix &mdash; a restore point holds the " +
      "malware as faithfully as it holds everything else &mdash; and two of them must never happen at all.",
    procDone: "Every step that belongs here, in the order the objective gives them. Note where " +
      "quarantine sits — second, before the careful diagnosis — and that System Restore goes off " +
      "before you clean and back on with a fresh point afterwards."
  },

  winsec: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "2.7"
      ? "The estate, and what the build decided" : "The machine, and the setting that is configured",
      rows: () => wsMachineRows(G) },
    factsLabel: "Hold to read: share against NTFS, what BitLocker does not protect, and why a monthly " +
      "change produces Season2026!",
    facts: WINSEC_FACTS,
    seed: "wstest",
    runLabel: "Check it",
    tools: (sh) => winsecTools(G, sh),
    peers: () => TRACKS.winsec.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "ws-ev",
    readings: WS_READINGS,
    correctReading: (f) => wsCorrectReading(f),
    readingWhy: (f, k) => wsReadingWhy(f, k),
    theoryAsk: "The setting is configured and it is not covering this. What is your theory?",
    testHint: "<strong>Five settings you could check, and four of them are correct.</strong> " +
      "&ldquo;Configured&rdquo; and &ldquo;adequate&rdquo; are different findings, and this objective " +
      "lives entirely in the gap between them. Pick the one that shows what the setting does not govern.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it governs before you say what to change.</strong> Two things get " +
      "swapped for each other constantly here: encryption answers &ldquo;who can read this disk when " +
      "it is off&rdquo;, permissions answer &ldquo;who can read this file while it is on&rdquo;.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you change?",
    benchOk: "Straight to it. Now say what that setting actually governs.",
    benchLate: (n) => "That is the one that answers it, and you checked " + plural(n, "other") +
      " first — " + (n === 1 ? "which came" : "every one of which came") +
      " back correctly configured, which is what this objective is about."
  },

  physsec: {
    panelTitle: null,
    theoryPanel: { title: () => String(G.fault.objective) === "2.9"
      ? "What is leaving, and what the policy says" : "The site, and the control that is fitted",
      rows: () => psMachineRows(G) },
    factsLabel: "Hold to read: why the question is never \u201cis there a control\u201d, what a format " +
      "leaves behind, and why degaussing an SSD is theatre",
    facts: PHYSSEC_FACTS,
    seed: "pstest",
    runLabel: "Go and look",
    tools: (sh) => physsecTools(G, sh),
    /* Two objectives, two worlds — a disposal answer in front of a badge-log
       ticket is free elimination. */
    peers: () => TRACKS.physsec.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "ps-ev",
    readings: PS_READINGS,
    correctReading: (f) => psCorrectReading(f),
    readingWhy: (f, k) => psReadingWhy(f, k),
    theoryAsk: "Every control here exists and was paid for. What is your theory of what it is not doing?",
    testHint: "<strong>Five things you could go and look at, and four of them will show you a control " +
      "that is working.</strong> That is the trap on this objective: the answer is never &ldquo;there " +
      "is no control&rdquo;. Pick the one that shows what this control does NOT prevent.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it means before you say what to do.</strong> Nothing here is flagged " +
      "as a failure, because from the control's own point of view nothing failed &mdash; it did " +
      "precisely what it was fitted to do, to the thing it was fitted for.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the one that shows the gap. Now say what it means.",
    benchLate: (n) => "That is the one that answers it, and you looked at " + plural(n, "other") +
      " first — " + (n === 1 ? "which showed" : "each of which showed") +
      " you a control working correctly, which is exactly how this objective is failed."
  },

  appcloud: {
    panelTitle: null,
    factsLabel: "Hold to read: why requirements is plural, what installed size does not tell you, and " +
      "why a cloud suite degrades rather than refusing",
    theoryPanel: { title: () => String(G.fault.objective) === "1.11"
      ? "The tenant, and the account" : "What was bought, and what it has to run",
      rows: () => acMachineRows(G) },
    facts: APPCLOUD_FACTS,
    seed: "actest",
    runLabel: "Check it",
    tools: (sh) => appcloudTools(G, sh),
    /* This track's two objectives are different worlds — a licence answer in
       front of a failed installer is free elimination. */
    peers: () => TRACKS.appcloud.faults
      .filter((f) => String(f.objective) === String(G.fault.objective)),
    evSeed: "ac-ev",
    readings: AC_READINGS,
    correctReading: (f) => acCorrectReading(f),
    readingWhy: (f, k) => acReadingWhy(f, k),
    theoryAsk: "What is your theory of probable cause?",
    testHint: "<strong>Five checks, and every one of them is something a careful technician does.</strong> " +
      "Four of them will tell you something true about a deployment that is fine. Pick the one whose " +
      "answer changes what you do next.",
    partAsk: "Confirmed. What is actually wrong?",
    planHint: "<strong>Say what it means, then what you do.</strong> The wrong remedies here are the " +
      "ones a deployment day produces: turn the requirement off, buy hardware nobody needed, or ask " +
      "for a security control to be lifted because one program is too old to meet it.",
    scopeAsk: "What does that actually tell you?",
    remedyAsk: "And so what do you do about it?",
    benchOk: "Straight to the one that decides it. Now read what it means.",
    benchLate: (n) => "That is the check that answers it, and you ran " + plural(n, "other") +
      " first — " + (n === 1 ? "which confirmed" : "each of which confirmed") +
      " that some part of a working deployment is working."
  }
};

/* A descriptor field that is allowed to be either a string or a function of
   the ticket, because two of the hints want to name the platform. */
function tx(v) { return typeof v === "function" ? v() : v; }

function readingTrack() { return READING_TRACKS[G.track] || null; }

function rtTheoryQuestions(t) {
  const d = readingTrack();
  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "theory-cause", kind: "choice", shuffle: true,
      ask: tx(d.theoryAsk),
      choices: () => d.peers().map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root
    },
    {
      id: "theory-evidence", kind: "choice", shuffle: true,
      ask: "Which single reading would confirm it?",
      choices: () => ordShuffle(d.evSeed, d.peers().map((f) => f.evidence)),
      answer: () => G.fault.evidence,
      why: () => "That is what separates it from everything else it could be. " + G.fault.wrongWhy
    }
  ]));
  return t;
}

function rtStepTest(t) {
  const d = readingTrack();

  if (d.panelTitle) {
    const mp = el("div", "panel");
    mp.appendChild(el("h3", null, d.panelTitle));
    const mdl = el("dl", "kv");
    d.panelRows().forEach((r) => {
      const dt = el("dt", null, esc(r.k)), dd = el("dd", null, esc(r.v));
      if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
      mdl.appendChild(dt); mdl.appendChild(dd);
    });
    mp.appendChild(mdl);
    t.body.appendChild(mp);
  }

  t.body.appendChild(holdKey(d.factsLabel, d.facts));
  t.body.appendChild(el("p", "step__hint", tx(d.testHint)));

  const box = el("div", "tests");
  const benchHint = hintBox(box);
  const ran = {};
  const timeSpent = el("p", "count", "Time spent: 0 minutes");
  const fb = el("p", "fb"); fb.style.display = "none";
  const tests = d.tools((x) => ordShuffle(d.seed, x));
  tests.forEach((tt) => {
    const card = el("div", "test");
    const out = el("pre", "test__out"); out.hidden = true;
    const run = el("button", "btn", d.runLabel); run.type = "button";
    /* The drawn page, under the readout of the tool that opens it. Only the
       ISOLATING tool gets one: the wrong instruments return a true sentence
       about somewhere this fault is not, and drawing a settings page for
       each of them would turn "pick the right instrument" into "look at five
       pictures". Hidden until the tool is run, like the readout above it —
       an empty window chrome sitting on the page reads as something that
       failed to load. */
    const sc = tt.isolating ? screenFor(G.fault.key) : null;
    const shot = el("div", "screen__slot");
    shot.hidden = true;
    run.addEventListener("click", () => {
      ran[tt.key] = true;
      out.hidden = false; out.textContent = tt.result; run.disabled = true;
      if (sc && shot.hidden) { shot.hidden = false; screenPanel(shot, sc); }
      const spent = tests.filter((x) => ran[x.key]).reduce((a, x) => a + x.mins, 0);
      timeSpent.textContent = "Time spent: " + spent + " minutes";
      if (tt.isolating) benchHint.right(); else benchHint.wrong(CONTROL_HINTS.bench);
      if (tt.isolating) {
        const wrong = tests.filter((x) => ran[x.key] && !x.isolating).length;
        /* FINDING IT IS THE PASS; HOW TIDILY IS THE FEEDBACK.

           This gate was once set from whether the bench was clean, and since
           the button disables after a run, one wrong tool made it false with
           no way back — step four locked permanently, telling the student to
           finish a step they had just finished. Trying the wrong instrument
           first is what diagnosis looks like. It costs bench time, the
           feedback says so, and it no longer takes the ticket away. */
        graded["test-isolate"] = true;
        fb.style.display = "";
        fb.className = "fb " + (wrong ? "fb--no" : "fb--ok");
        fb.innerHTML = (wrong ? (d.benchLateLabel || "Confirmed, eventually")
          : (d.benchOkLabel || "Correct")) + '<span class="fb__why">' +
          esc(wrong ? d.benchLate(wrong) : d.benchOk) + "</span>";
        updateScore();
      }
    });
    card.appendChild(el("span", "test__label",
      esc(tt.label) + (d.labelSuffix ? d.labelSuffix(tt) : "")));
    card.appendChild(el("span", "test__mins", tt.mins + " min"));
    card.appendChild(run); card.appendChild(out); card.appendChild(shot);
    box.appendChild(card);
  });
  t.body.appendChild(box);
  t.body.appendChild(timeSpent);
  t.body.appendChild(fb);

  /* The bench, on the tracks that have a thing in a room. It goes AFTER the
     instrument and BEFORE the two naming questions, because that is the
     order the job happens in: you check the thing that decides it, then you
     look at what is in front of you, then you say what is wrong with it. */
  if (BENCH_TRACKS.indexOf(G.track) !== -1) benchPanel(t);

  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "test-part", kind: "choice", shuffle: true,
      ask: tx(d.partAsk),
      choices: () => d.peers().map((f) => f.part),
      answer: () => G.fault.part,
      why: () => G.fault.root + " " + G.fault.fixes
    }
  ].concat(BENCH_TRACKS.indexOf(G.track) === -1 ? [] : [
    /* POINTING AT IT AND SAYING WHAT IS WRONG WITH IT ARE TWO SKILLS.

       test-part is the diagnosis in words. This is the same conclusion
       against the objects in the room, and a student can hold one without
       the other — "the strap is not earthed" is a sentence somebody can
       repeat, and walking up to the right one of six things is not. It is
       only asked where there is a room to point at. */
    {
      id: "test-locate", kind: "choice", shuffle: true,
      ask: "Now point at it. Which of these is actually at fault?",
      choices: () => locateChoices(benchModel(), G.fault).map((c) => c.label),
      answer: () => {
        const m = benchModel();
        const want = locateTarget(G.fault);
        const hit = locateChoices(m, G.fault).filter((c) => c.key === want)[0];
        if (!hit) {
          throw new Error('test-locate: fault "' + G.fault.key + '" points at "' + want +
            '", which is not one of the things on this bench.');
        }
        return hit.label;
      },
      why: (chosen) => {
        const m = benchModel();
        const pick = locateChoices(m, G.fault).filter((c) => c.label === chosen)[0];
        return locateWhy(G.fault, pick ? pick.key : null, m);
      }
    }
  ])));
  return t;
}

/* =====================================================================
   THE SCREEN

   Four objectives are about a page a technician has to recognise on sight
   and read correctly. Everywhere else the evidence is a text readout,
   because a DNS resolver has no appearance. Here it does, and describing it
   in prose asked the student to supply the thing being examined.

   DRAWN, NOT PHOTOGRAPHED, and the reason is this audience. A screenshot is
   a picture of text: it does not reflow at 400% zoom, it reads as nothing to
   a screen reader, its contrast is whatever Microsoft chose rather than the
   7:1 this build holds, and it cannot follow the theme. Drawn in HTML the
   same page is live text in the page's own tokens — it zooms, it reflows, it
   reads out in order, it hits AAA in both themes.
   ===================================================================== */
function screenPanel(host, sc) {
  const win = el("div", "screen");

  const bar = el("div", "screen__bar");
  bar.appendChild(el("span", "screen__app", esc(sc.app)));
  /* The window buttons are drawn and inert, and marked so nothing offers
     them to a keyboard or reads them out as controls. They are there because
     the chrome is part of what makes a page recognisable. */
  const dots = el("span", "screen__dots", "─  □  ✕");
  dots.setAttribute("aria-hidden", "true");
  bar.appendChild(dots);
  win.appendChild(bar);

  if (sc.crumb) win.appendChild(el("p", "screen__crumb", esc(sc.crumb)));

  if (sc.tabs && sc.tabs.length) {
    const strip = el("div", "screen__tabs");
    sc.tabs.forEach((t) => {
      const b = el("span", "screen__tab" + (t.active ? " screen__tab--on" : ""), esc(t.label));
      strip.appendChild(b);
    });
    win.appendChild(strip);
  }

  if (sc.list) {
    /* Its own scroller. A settings table is the widest thing on these pages
       and the body must never scroll sideways because of it. */
    const scroll = el("div", "screen__scroll");
    const tb = el("table", "screen__table");
    const thead = el("thead");
    const hr = el("tr");
    sc.list.columns.forEach((c) => hr.appendChild(el("th", null, esc(c))));
    thead.appendChild(hr); tb.appendChild(thead);
    const body = el("tbody");
    sc.list.rows.forEach((r, i) => {
      const tr = el("tr", i === sc.list.badRow ? "screen__row--mark" : null);
      r.forEach((cell) => tr.appendChild(el("td", null, esc(cell))));
      body.appendChild(tr);
    });
    tb.appendChild(body);
    scroll.appendChild(tb);
    win.appendChild(scroll);
  }

  if (sc.rows && sc.rows.length) {
    const dl = el("dl", "screen__kv");
    sc.rows.forEach((r) => {
      const dt = el("dt", null, esc(r.label));
      const dd = el("dd", null, esc(r.value));
      if (r.bad) { dt.setAttribute("data-bad", "1"); dd.setAttribute("data-bad", "1"); }
      dl.appendChild(dt); dl.appendChild(dd);
    });
    win.appendChild(dl);
  }

  if (sc.buttons && sc.buttons.length) {
    const row = el("div", "screen__btns");
    row.setAttribute("aria-hidden", "true");
    sc.buttons.forEach((b) => row.appendChild(el("span", "screen__btn", esc(b))));
    win.appendChild(row);
  }

  host.appendChild(win);
  /* Outside the window chrome on purpose: it is this build talking to the
     student, not something Windows would say. */
  host.appendChild(el("p", "screen__look", esc(sc.look)));
}

/* The model for the ticket being worked. Built on demand rather than held,
   because the question's `choices` and `answer` are called at render time
   and again at check time, and a stale copy would mark a right answer
   wrong the moment a shuffle changed the payload. */
function benchModel() { return benchFor(G); }

/* =====================================================================
   THE BENCH PANEL

   A list of labelled buttons, and — if this browser can run it — a drawing
   of the same thing beside them. The list is built first and unconditionally.
   If WebGL is off, if the import fails, if the renderer refuses to start,
   the student loses the picture and keeps every part, every label, every
   spec line and every note. That is not a fallback bolted on afterwards:
   the notes are written to settle the ticket on their own.
   ===================================================================== */
function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) { return false; }
}

function benchPanel(t) {
  const model = benchFor(G);

  /* A seam for the verifier, not for the student. "Is the faulty part
     actually drawn differently?" was answered on the other build by
     photographing the canvas and comparing pixels, which cannot tell a part
     that never changed from one that changed by less than the comparison
     could see — it called both identical. Reading the built model answers it
     exactly. Nothing on the page reads this. */
  window.__FSCmodel = () => ({
    track: G.track, fault: G.fault.key, layout: model.key,
    target: locateTarget(G.fault),
    parts: model.parts.map((p) => ({ key: p.key, label: p.label, color: p.color,
      spec: p.spec, note: p.note, pieces: (p.build || []).length }))
  });

  const wrap = el("div", "bench");
  const view = el("div", "bench__view");
  const stage = el("div", "bench__stage");
  view.appendChild(stage);
  const cam = el("div", "bench__cam");
  view.appendChild(cam);
  wrap.appendChild(view);

  const list = el("div", "bench__list");
  list.appendChild(el("h4", null, esc(model.title)));
  list.appendChild(el("p", "count", esc(model.caption)));
  const grid = el("div", "pbtnlist");
  const btns = {};
  locateChoices(model, G.fault).forEach((c) => {
    const b = el("button", "pbtn" + (c.key === "none" ? " pbtn--none" : ""), esc(c.label));
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    /* The part this button stands for, so a check can name one exactly
       rather than matching on its label — matching on labels is how a
       checker on the other build came to mis-drive the "nothing here" answer,
       whose wording differs on every track that offers it. */
    b.setAttribute("data-part", c.key);
    b.addEventListener("click", () => look(c.key));
    btns[c.key] = b;
    grid.appendChild(b);
  });
  list.appendChild(grid);
  wrap.appendChild(list);
  t.body.appendChild(wrap);

  const read = el("div", "bench__read");
  read.setAttribute("role", "status");
  read.setAttribute("aria-live", "polite");
  read.innerHTML = '<p class="count">Pick something to look at it. Five of these are fine, and ' +
    "being present is not the same as being connected, rated, or in the right place &mdash; " +
    "telling those apart is the whole of this objective.</p>";
  t.body.appendChild(read);

  let chosen = null;
  function look(k) {
    chosen = k;
    Object.keys(btns).forEach((x) => btns[x].setAttribute("aria-pressed", x === k ? "true" : "false"));
    if (liveScene) liveScene.select(k === "none" ? null : k);
    const p = model.parts.filter((x) => x.key === k)[0];
    read.innerHTML = p
      ? "<h4>" + esc(p.label) + "</h4>" +
        '<p class="bench__spec">' + esc(p.spec) + "</p><p>" + esc(p.note) + "</p>"
      : "<h4>Nothing on this bench</h4>" +
        '<p class="bench__spec">No physical part</p>' +
        "<p>You are saying every object in this room is correct, in date and in place, and that " +
        "what is missing is not a thing you could point at.</p>";
  }

  function flat(msg) {
    stage.innerHTML = "";
    stage.appendChild(el("p", "bench__nogl", msg));
  }
  if (!webglOk()) {
    flat("This browser cannot draw the 3D view. Nothing is lost — every part is in the list " +
      "beside it, with what it is and what is wrong with it written out.");
    return;
  }
  const loading = el("p", "count", "Loading the view…");
  stage.appendChild(loading);
  import("./scene.js").then((S) => {
    const h = S.mountScene(stage, model, {
      height: Math.min(500, Math.max(340, model.parts.length * 46)),
      onPick: look
    });
    if (!h) {
      flat("The 3D view could not start. Nothing is lost — every part is in the list beside it.");
      return;
    }
    liveScene = h;
    if (loading.parentNode) loading.remove();
    [["←", "Rotate the view left", () => h.orbit(-0.3, 0)],
     ["→", "Rotate the view right", () => h.orbit(0.3, 0)],
     ["↑", "Tilt the view up", () => h.orbit(0, 0.18)],
     ["↓", "Tilt the view down", () => h.orbit(0, -0.18)],
     ["＋", "Zoom in", () => h.zoom(-2)],
     ["−", "Zoom out", () => h.zoom(2)],
     ["Reset", "Reset the view", () => h.reset()]].forEach(([glyph, aria, fn]) => {
      const b = el("button", "btn btn--cam", glyph);
      b.type = "button";
      b.setAttribute("aria-label", aria);
      b.title = aria;
      b.addEventListener("click", fn);
      cam.appendChild(b);
    });
    if (chosen) h.select(chosen);
  }).catch(() => flat("The 3D view could not load. Nothing is lost — every part is in the list " +
    "beside it, with what it is and what is wrong with it written out."));
}

function rtStepPlan(t) {
  const d = readingTrack();
  t.body.appendChild(el("p", "step__hint", tx(d.planHint)));

  /* A track may put its own graded questions ahead of the reading. Exactly
     one does — the mixed track, whose two domain controls have to be
     answered before "what does that tell you", because on that track what it
     tells you IS which domain it is in. Written as a hook rather than an
     `if (G.track === "mixed")` branch so the next track that needs one is a
     descriptor entry rather than another branch in here. */
  allQs = allQs.concat(renderQuestions(t.body, d.extraQuestions ? d.extraQuestions() : []));

  allQs = allQs.concat(renderQuestions(t.body, [
    {
      id: "plan-scope", kind: "choice", shuffle: true,
      ask: tx(d.scopeAsk),
      choices: () => d.readings.map((r) => r.label),
      answer: () => {
        const want = d.correctReading(G.fault);
        const hit = d.readings.filter((r) => r.key === want)[0];
        if (!hit) {
          throw new Error('plan-scope: fault "' + G.fault.key + '" reads as "' + want +
            '", which is not in this track\'s reading list.');
        }
        return hit.label;
      },
      why: (chosen) => d.readingWhy(G.fault, (d.readings.filter((r) => r.label === chosen)[0] || {}).key)
    },
    {
      /* A remedy is a judgement between real alternatives, so it is offered
         as one. It was a free-text box here once, graded on an exact match
         against two hundred characters — unanswerable, with step five behind
         it. Every other option is a genuine action somebody takes; on this
         ticket it is the wrong one. */
      id: "plan-remedy", kind: "choice", shuffle: true,
      ask: tx(d.remedyAsk),
      choices: () => d.peers().map((f) => f.fixes),
      answer: () => G.fault.fixes,
      why: (chosen) => (chosen === G.fault.fixes
        ? G.fault.fixes
        : "That is the right answer to a different ticket. Here: " + G.fault.fixes) +
        " Not the reflex: " + G.fault.wrongWhy
    }
  ]));
  return t;
}

function stepTest() {
  const t = step(2);
  if (G.track === "winos") return osStepTest(t);
  if (G.track === "osdeploy") return odStepTest(t);
  if (READING_TRACKS[G.track]) return rtStepTest(t);
  const smart = smartRows(G);
  const ev = eventRows(G);
  const th = thermalRows(G);
  const tests = benchTests(G);

  /* the instruments */
  const boot = smart[0];
  const sp = el("div", "panel");
  sp.appendChild(el("h3", null, "SMART — " + boot.name + ", " + boot.cap));
  boot.rows.forEach((r) => { r._bad = r.bad; });
  sp.appendChild(table(["ID", "Attribute", "Value", "Note"], boot.rows,
    (r) => `<td>${esc(r.id)}</td><td>${esc(r.attr)}</td><td>${r.value}</td><td>${esc(r.note)}</td>`));
  sp.appendChild(el("p", "count", "Overall assessment: " + boot.verdict +
    " · second drive " + smart[1].name + ": " + smart[1].verdict));
  t.body.appendChild(sp);

  const tp = el("div", "panel");
  tp.appendChild(el("h3", null, "Temperatures and fans under load"));
  th.rows.forEach((r) => {
    const b = el("div", "bar");
    b.appendChild(el("span", "test__mins", esc(r.name)));
    const track = el("div", "bar__track");
    const fill = el("div", "bar__fill" + (r.bad ? " bar__fill--hatch" : ""));
    fill.style.width = Math.min(100, Math.round(100 * r.load / r.limit)) + "%";
    track.appendChild(fill);
    b.appendChild(track);
    b.appendChild(el("span", "bar__n", r.load + "°C of " + r.limit + (r.bad ? " ✗" : " ✓")));
    tp.appendChild(b);
  });
  th.fans.forEach((f) => {
    tp.appendChild(el("p", "count",
      esc(f.name) + ": " + f.rpm + " RPM (expected " + esc(f.expect) + ")" + (f.bad ? " ✗" : " ✓")));
  });
  t.body.appendChild(tp);

  const ep = el("div", "panel");
  ep.appendChild(el("h3", null, "Event log"));
  ev.forEach((r) => { r._bad = r._t === "fault"; });
  ep.appendChild(table(["When", "Level", "Source", "ID", "Message"], ev,
    (r) => `<td>${esc(r.day >= 0 ? dayName(r.day) : "wk-" + Math.ceil(-r.day / 5))}</td>` +
      `<td>${esc(r.level)}</td><td>${esc(r.src)}</td><td>${r.id}</td><td>${esc(r.msg)}</td>`));
  t.body.appendChild(ep);

  /* Open it up and look, before you touch a tester. It is free, it takes a
     minute, and on two of the seven faults it answers the question. */
  t.body.appendChild(el("p", "step__hint",
    "<strong>Take the side off and look first.</strong> It costs nothing and it is the step people " +
    "skip. Some faults are visible from the doorway; some are completely invisible and no amount of " +
    "staring will change that. Knowing which is which is why you look."));

  /* the bench */
  t.body.appendChild(el("p", "step__hint",
    "<strong>One test at a time.</strong> Pick the test that isolates your theory and run it. " +
    "Everything here is honest work; only one of them tells you anything about this fault."));

  const box = el("div", "tests");
  const benchHint = hintBox(box);
  const ran = {};
  let benchClean = true;
  tests.forEach((tt) => {
    const card = el("div", "test");
    const lab = el("span", "test__label", esc(tt.label));
    const mins = el("span", "test__mins", tt.mins + " min");
    const run = el("button", "btn", "Run"); run.type = "button";
    const out = el("span", "test__out"); out.hidden = true;
    run.addEventListener("click", () => {
      ran[tt.key] = true;
      out.hidden = false;
      out.textContent = tt.result;
      run.disabled = true;
      const spent = tests.filter((x) => ran[x.key]).reduce((a, x) => a + x.mins, 0);
      timeSpent.textContent = "Bench time spent: " + spent + " minutes";
      /* Running a test that cannot isolate anything is not a wrong answer,
         it is wasted bench time — so it counts the same way. */
      if (tt.isolating) benchHint.right(); else benchHint.wrong(CONTROL_HINTS.bench);
      if (tt.isolating) {
        graded["test-isolate"] = tests.filter((x) => ran[x.key] && !x.isolating).length === 0;
        fb.style.display = "";
        fb.className = "fb " + (graded["test-isolate"] ? "fb--ok" : "fb--no");
        fb.innerHTML = (graded["test-isolate"] ? "Correct" : "Confirmed, eventually") +
          '<span class="fb__why">' + esc(graded["test-isolate"]
            ? "Straight to it, in " + tt.mins + " minutes. That is the difference between a short call and an afternoon."
            : "That is the right test, but you spent " + spent + " minutes getting there. On a " +
            G.urgency.label.toLowerCase() + " ticket the customer is counting every one of them.") + "</span>";
        updateScore();
      }
    });
    card.appendChild(lab); card.appendChild(mins); card.appendChild(run); card.appendChild(out);
    box.appendChild(card);
  });
  t.body.appendChild(box);
  const timeSpent = el("p", "count", "Bench time spent: 0 minutes");
  t.body.appendChild(timeSpent);
  const fb = el("p", "fb"); fb.style.display = "none";
  t.body.appendChild(fb);

  bench.askLocate();

  const qs = [
    {
      id: "test-part", kind: "choice",
      ask: "Theory confirmed. Which part are you replacing?",
      /* Derived from the fault list rather than typed out, so a fault added
         to the track is offered here automatically. The hand-written version
         of this list silently stopped offering five of the twelve. */
      choices: () => ordShuffle("test-part", TRACKS[G.track].faults.map((f) => f.part)),
      answer: () => G.fault.part,
      why: () => G.fault.root + " " + G.fault.fixes
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));
  return t;
}

/* =====================================================================
   Step 4 — Plan of action, and order the part
   ===================================================================== */
/* =====================================================================
   THE PROCEDURE BUILDER

   Objective 2.6 is "implement procedures for basic SOHO malware removal",
   and the word the exam means is IMPLEMENT: the seven steps in the order
   they are given, with nothing skipped. That cannot honestly be asked as a
   multiple choice — an ordered sequence has to be built, and the two things
   worth grading are what a student leaves out and where they put quarantine.

   Ported from Core 1's repair-procedure builder, which grades the same two
   things about a laptop teardown. Three verdicts, in this order: anything
   forbidden fails outright and says why in full; then missing or surplus
   steps; then, only when the set is exactly right, the sequence.
   ===================================================================== */
/* Where a procedure track keeps its steps. A fault carries the ordered keys;
   the track carries the pool they are drawn from and the reasons. Read from
   the descriptor rather than from a table keyed by track, because a table
   keyed by track is the thing this build keeps having to fix. */
function procSource() {
  const d = READING_TRACKS[G.track];
  if (!d || !d.procActions) {
    throw new Error('Fault "' + G.fault.key + '" on track "' + G.track + '" carries an ordered ' +
      "procedure, and its track descriptor has no `procActions`. The builder has nothing to offer.");
  }
  return d;
}

function stepPlanProcedure(t) {
  const src = procSource();
  const want = src.procedureFor(G.fault);

  t.body.appendChild(el("p", "step__hint", tx(src.procHint)));

  const money = el("div", "money");
  money.innerHTML =
    `<span>${esc(src.procMachineLabel || "Machine")} <b>${esc(src.procMachine())}</b></span>` +
    `<span>Urgency <b>${esc(G.urgency.label)}</b></span>` +
    `<span>Correct procedure <b>${want.length} steps</b></span>`;
  t.body.appendChild(money);

  const wrap = el("div", "proc");
  const poolBox = el("div", "proc__pool");
  poolBox.appendChild(el("h3", null, "Available steps"));
  const poolList = el("div", "proclist");
  poolBox.appendChild(poolList);

  const seqBox = el("div", "proc__seq");
  seqBox.appendChild(el("h3", null, "Your procedure"));
  const seqList = el("ol", "proc__list");
  seqBox.appendChild(seqList);
  const empty = el("p", "count", "Nothing added yet. Click a step on the left to add it.");
  seqBox.appendChild(empty);

  wrap.appendChild(poolBox);
  wrap.appendChild(seqBox);
  t.body.appendChild(wrap);

  const chosen = [];
  const pool = ordShuffle("proc", src.procActions.slice());
  const btns = {};

  function redraw() {
    seqList.innerHTML = "";
    empty.hidden = chosen.length > 0;
    chosen.forEach((k, i) => {
      const a = src.actionByKey(k);
      const li = el("li", "proc__step");
      li.appendChild(el("span", "proc__label", esc(a.label)));
      const rm = el("button", "btn btn--cam", "Remove");
      rm.type = "button";
      rm.setAttribute("aria-label", "Remove step " + (i + 1) + ", " + a.label);
      rm.addEventListener("click", () => {
        chosen.splice(i, 1);
        btns[k].disabled = false;
        btns[k].setAttribute("aria-pressed", "false");
        redraw();
      });
      li.appendChild(rm);
      seqList.appendChild(li);
    });
  }

  pool.forEach((a) => {
    const b = el("button", "procbtn", esc(a.label));
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      if (chosen.indexOf(a.key) !== -1) return;
      chosen.push(a.key);
      b.disabled = true;
      b.setAttribute("aria-pressed", "true");
      redraw();
    });
    btns[a.key] = b;
    poolList.appendChild(b);
  });
  redraw();

  const row = el("div", "q__row");
  const check = el("button", "btn", "Check the procedure");
  check.type = "button";
  row.appendChild(check);
  const q = el("div", "q");
  q.appendChild(el("p", "q__ask", "Ready? Check it before you touch the machine."));
  q.appendChild(row);
  const fb = el("p", "fb"); fb.style.display = "none";
  q.appendChild(fb);
  const hints = hintBox(q);
  t.body.appendChild(q);

  let revealed = false, beneath = null;

  check.addEventListener("click", () => {
    if (!chosen.length) {
      fb.style.display = ""; fb.className = "fb";
      fb.textContent = "Add the steps you would carry out, then check it.";
      return;
    }
    revealed = false; beneath = null;

    const bad = chosen.filter((k) => (src.actionByKey(k) || {}).forbidden);
    let ok = false, headline = "", why = "";
    if (bad.length) {
      headline = "Stop";
      why = bad.map((k) => {
        const a = src.actionByKey(k);
        return [a.label, a.why];
      });
    } else {
      const missing = want.filter((k) => chosen.indexOf(k) === -1);
      const extra = chosen.filter((k) => want.indexOf(k) === -1);
      if (missing.length || extra.length) {
        headline = "Not yet";
        const bits = [];
        if (missing.length) {
          bits.push(plural(missing.length, "step") + " missing — the first one you have left out is " +
            "\u201c" + src.actionByKey(missing[0]).label + "\u201d. " +
            src.procedureWhy(G.fault, missing[0]));
        }
        if (extra.length) {
          bits.push(plural(extra.length, "step") + " that does not belong on this job. " +
            src.procedureWhy(G.fault, extra[0]));
        }
        why = bits.join("  ");
      } else {
        let firstWrong = -1;
        for (let i = 0; i < want.length; i++) if (chosen[i] !== want[i]) { firstWrong = i; break; }
        if (firstWrong === -1) {
          ok = true;
          headline = "Correct";
          why = tx(src.procDone);
        } else {
          headline = "Right steps, wrong order";
          why = "Step " + (firstWrong + 1) + " should be \u201c" +
            src.actionByKey(want[firstWrong]).label + "\u201d, and you have \u201c" +
            src.actionByKey(chosen[firstWrong]).label + "\u201d there instead. " +
            src.orderWhy(want[firstWrong], chosen[firstWrong]);
        }
      }
    }
    graded["plan-procedure"] = ok;
    fb.style.display = "";
    fb.className = "fb " + (ok ? "fb--ok" : "fb--no");
    fb.innerHTML = headline + '<span class="fb__why">' + (Array.isArray(why)
      ? '<ul class="fb__ul">' + why.map((l) => "<li><b>" + esc(l[0]) + "</b> &mdash; " +
        esc(l[1]) + "</li>").join("") + "</ul>"
      : esc(why)) + "</span>";
    if (ok) hints.right(); else hints.wrong(CONTROL_HINTS.procedure);
    updateScore();
  });

  allQs.push({
    id: "plan-procedure",
    _reveal: () => {
      if (!revealed) beneath = { html: fb.innerHTML, cls: fb.className, disp: fb.style.display };
      revealed = true;
      fb.style.display = ""; fb.className = "fb fb--ok";
      fb.innerHTML = "Answer, in order:" + '<span class="fb__why"><ol class="fb__ol">' +
        want.map((k) => "<li>" + esc(src.actionByKey(k).label) + "</li>").join("") +
        "</ol></span>";
    },
    _unreveal: () => {
      if (!revealed) return;
      revealed = false;
      fb.innerHTML = beneath ? beneath.html : "";
      fb.className = beneath ? beneath.cls : "fb";
      fb.style.display = beneath ? beneath.disp : "none";
      beneath = null;
    }
  });
  return t;
}

function stepPlan() {
  const t = step(3);
  if (G.track === "winos") return osStepPlan(t);
  if (G.track === "osdeploy") return odStepPlan(t);
  /* A fault that carries an ordered procedure is built rather than chosen —
     see stepPlanProcedure. The rest of the track is a reading track. */
  if (G.fault.procedure) return stepPlanProcedure(t);
  if (READING_TRACKS[G.track]) return rtStepPlan(t);

  /* NOTHING REACHES HERE. Every one of the nineteen tracks is answered by
     one of the five branches above, and this used to be a hundred lines of
     the other build's parts-ordering bench: a catalogue of memory modules
     and power supplies, an approved budget and a shipping method. Core 2
     has no hardware in it, so no ticket could ever open it — and dead code
     that renders a whole step is dead code that will be believed the day
     somebody adds a track and forgets to wire step four.

     It throws instead, naming what is missing, because an unwired track
     that silently renders a parts catalogue is worse than one that stops. */
  throw new Error('stepPlan: track "' + G.track + '" has no step four. Add it to ' +
    "READING_TRACKS, give its faults a procedure, or write it a branch here — this build " +
    "has no generic fallback and should not have one.");
}

/* =====================================================================
   Step 5 — Verify, and prevent
   ===================================================================== */
function stepVerify() {
  const t = step(4);
  t.body.appendChild(el("p", "step__hint",
    "<strong>&ldquo;It booted&rdquo; is not verification.</strong> Everything the machine did before the fault has to do it again, " +
    "and the customer has to see it working before you leave."));

  const qs = [
    {
      id: "verify-what", kind: "choice", shuffle: true,
      ask: "What counts as verifying full system functionality here?",
      choices: () => [
        "Run the machine through the work the user actually does, with the user watching",
        "Confirm it reaches the desktop",
        "Check the part shows up in Device Manager",
        "Leave it running overnight and ask them to call if it happens again"
      ],
      answer: () => "Run the machine through the work the user actually does, with the user watching",
      why: () => "Reaching the desktop proves it boots. Device Manager proves the part is present. Neither proves the fault is gone, and asking the customer to be your monitoring system is how a ticket gets reopened."
    },
    {
      id: "verify-prevent", kind: "choice",
      ask: "And the preventive measure — what stops this one coming back?",
      choices: () => ordShuffle("verify-prevent", [
        preventFor(G),
        "Tell the user to shut down properly every night",
        "Schedule a full reimage every six months",
        "Add the machine to the replacement list for next year"
      ]),
      answer: () => preventFor(G),
      why: () => "Preventive means acting on the cause you just found. The other three are general hygiene, and general hygiene does not stop a specific fault recurring."
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));
  return t;
}

/* THE PREVENTIVE MEASURE, AND WHY THIS FUNCTION THROWS.

   This was a table keyed by fault key, with a Windows branch and a Core 1
   hardware fallback — and neither of the two tracks written after it was in
   either. Twenty of the thirty tickets in the build therefore reached step
   five's second question with `undefined` as the correct answer: an empty
   option in the list, no way to get it right, and step six locked behind it
   for good. Nothing reported this, because a table that returns undefined
   looks exactly like a table that has not been asked yet.

   So a fault now carries its own preventive measure, and a fault that does
   not carry one stops the page rather than quietly dealing an unanswerable
   ticket. The Windows table below stays because those ten faults were
   written before the field existed and their lines are good; it is a
   fallback, not the route. */
function preventFor(G) {
  if (G.fault.prevent) return G.fault.prevent;
  throw new Error('preventFor: fault "' + G.fault.key + '" on track "' + G.track +
    '" has no preventive measure. Give it a `prevent:` line in its track file — ' +
    "without one, step five has no correct answer and step six never opens.");
}

/* =====================================================================
   Step 6 — Document
   ===================================================================== */
function stepDocument() {
  const t = step(5);
  t.body.appendChild(el("p", "step__hint",
    "<strong>The next tech is you, six months from now, with no memory of this.</strong> " +
    "Write the entry that would save that person an hour."));

  const qs = [
    {
      id: "doc-content", kind: "choice", shuffle: true,
      ask: "Which of these is the useful ticket note?",
      choices: () => [
        "Symptom, what the instruments showed, the test that confirmed it, the part fitted, and what was verified",
        "Fixed.",
        "Replaced " + G.fault.part + ".",
        "User reported the machine was broken. Resolved on site."
      ],
      answer: () => "Symptom, what the instruments showed, the test that confirmed it, the part fitted, and what was verified",
      why: () => "“Fixed” and “replaced the " + noArticle(G.fault.part) + "” both tell the next person what you did and nothing about why, so they cannot tell whether your reasoning applies to the machine in front of them."
    },
    {
      id: "doc-caller", kind: "choice", shuffle: true,
      ask: "The caller's original account was wrong. What goes in the record about that?",
      choices: () => [
        "Record what was reported and what was found, without editorialising about the caller",
        "Note that the user gave incorrect information",
        "Leave the caller's account out entirely",
        "Write it up as the caller described it, to avoid contradicting them"
      ],
      answer: () => "Record what was reported and what was found, without editorialising about the caller",
      why: () => "Both halves matter: the reported symptom is how it will be reported next time, and the finding is what it turned out to be. Editorialising about the user makes the record about them; omitting it loses the pattern; writing it up as they described it makes the record wrong."
    }
  ];
  allQs = allQs.concat(renderQuestions(t.body, qs));

  const sum = el("div");
  sum.id = "truthPanel";
  sum.hidden = true;
  sum.appendChild(el("p", "step__hint", "<strong>What it actually was</strong>"));
  const dl = el("dl", "kv");
  /* WHAT THE INSTRUCTOR IS SHOWN.

     This cascade used to branch on mixed, cloud, mobile and network — four
     tracks from the other build, none of which exists here — so every one of
     the thirty-six Core 2 units fell to its final else and was shown the
     parts-ordering rows: "Part fitted", an always-empty "Correct options",
     an "Approved budget" and a "Shipping" method, on a call about retention
     policy. Three of those four rows were meaningless and the fourth was
     mislabelled.

     Rows common to every ticket first, then whatever step four on this
     particular track actually grades. */
  const rows = [
    ["Root cause", G.fault.root],
    ["Objective", G.fault.objective],
    ["Caller's distortion", G.report.distortion.label],
    ["First occurrence", firstOccurrence(G).label],
    ["What was wrong", G.fault.part],
    ["The evidence for it", G.fault.evidence],
    ["The reflex it punishes", G.fault.wrongReflex + " — " + G.fault.wrongWhy],
    ["What fixes it", G.fault.fixes],
    ["Preventive measure", preventFor(G)]
  ];
  if (G.track === "winos") {
    rows.push(["Scope", (OS_SCOPE_OPTIONS.filter((o) => o.key === G.osScope)[0] || {}).label]);
    rows.push(["Smallest remedy that works", remedyByKey(G.remedy).label]);
  } else if (G.track === "osdeploy") {
    rows.push(["What kind of problem", (VERDICTS.filter((v) => v.key === correctVerdict(G.fault))[0] || {}).label]);
    rows.push(["Installation path", (pathByKey(correctPath(G.fault)) || {}).label]);
  } else if (G.fault.procedure) {
    rows.push(["The procedure, in order", G.fault.procedure.join(" → ")]);
  } else if (READING_TRACKS[G.track]) {
    const rt = READING_TRACKS[G.track];
    const read = rt.readings.filter((x) => x.key === rt.correctReading(G.fault))[0];
    /* Which instrument answers it comes off the bench rather than off a
       field on the fault, because the field is not called the same thing on
       every track — `check` on some, `cmd` or `panel` on others — and
       reading the wrong name produced a row saying "undefined" on twenty of
       the thirty-six units. The bench knows: exactly one tool on it is
       flagged isolating. */
    const iso = rt.tools((x) => x).filter((tt) => tt.isolating)[0];
    rows.push(["The instrument that answers it", iso ? iso.label : "—"]);
    rows.push(["What it says", read ? read.label : "—"]);
    /* The bench answer, on the one track that has a bench. An instructor
       marking this by eye needs the object as well as the diagnosis — the
       two are graded separately and a student can get one and miss the
       other, which is the whole reason the control exists. */
    if (BENCH_TRACKS.indexOf(G.track) !== -1) {
      const m = benchModel();
      const want = locateTarget(G.fault);
      const hit = locateChoices(m, G.fault).filter((c) => c.key === want)[0];
      rows.push(["What to point at on the bench", hit ? hit.label : "—"]);
    }
  }
  rows.forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(String(v))));
  });
  sum.appendChild(dl);
  t.body.appendChild(sum);
  return t;
}

/* ---------------- gating ----------------
   A step opens when the one before it has been answered correctly. Not
   merely attempted — the methodology is a sequence of conclusions, and a
   wrong conclusion carried forward is how a tech ends up replacing a
   motherboard because a coin cell was flat. */
const REQUIRED = {
  identify: ["identify-claims", "identify-symptom", "identify-backup"],
  theory: ["theory-cause", "theory-evidence"],
  test: ["test-isolate", "test-part"],
  plan: ["plan-order"],
  verify: ["verify-what", "verify-prevent"],
  document: ["doc-content", "doc-caller"]
};

/* Three of the five tracks have a physical model to point at, so step three
   carries an extra graded answer on those and not on the other two. Building
   the list per track rather than hard-coding it keeps cloud and mixed
   tickets from waiting forever on an id their page never renders. */
/* Tracks that put a bench in step three.

   For a long time this was empty, with a note saying an operating system is
   not a thing in a room and that domain 4 would bring benches back. It has.
   4.4 and 4.5 are the two objectives in Core 2 where the evidence is an
   object you could walk up to — an earth lead that reaches or does not, an
   extinguisher of the right class or the wrong one, a cupboard whose shut
   door is a temperature — and describing those in prose asked the student to
   supply the one thing the objective is about.

   Nothing else joins this list unless it earns it the same way. A bench on a
   track whose fault is a registry value would be decoration, and decoration
   on this build costs a student with damaged eyesight real effort for
   nothing. */
/* Imported from bench.js rather than declared here, so the list of tracks
   that draw an object and the map of objectives that have one cannot drift
   apart — two statements of the same fact is how a track comes to render a
   bench the hint ladder knows nothing about. */

/* The printer tracks grade a different set: step four is a procedure rather
   than a part, step five adds the cleaning, and the laser repeating-defect
   ticket adds the measurement. Held per render rather than as a static list,
   because the measurement question only exists on one of the tickets
   and gating on an id the page never rendered would lock the step forever. */
let stepRequired = null;

/* The Windows and OS track grades a different set. There is no part to
   locate — an operating system is not a thing in a room — and step four is
   a scope call plus the smallest remedy, rather than ordering a part. */
const TRACK_REQUIRED = {
  cmdline: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  osdeploy: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  winos: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  winsettings: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  unixdesk: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  appcloud: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  /* The second track with a bench, so the second whose step three grades
     three things. Listed here for the same reason safetyenv is: a track with
     its own entry returns before the BENCH_TRACKS clause at the bottom of
     requiredFor() is ever reached, which would leave the locate question
     rendered, gradeable and not required. */
  physsec: {
    test: ["test-isolate", "test-part", "test-locate"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  winsec: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  /* The malware track's step four depends on the FAULT, not the track: a 2.4
     ticket names the malware and its remedy, a 2.6 ticket builds the removal
     procedure. render() sets stepRequired accordingly, and this entry is the
     2.4 shape it falls back to. */
  malware: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  wireless: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  socialweb: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  mobilesec: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  mobileapp: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  pcsec: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  docchange: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  backup: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  /* The one track with a bench, so the one track whose step three grades
     three things. `test-locate` is listed here explicitly rather than left
     to the BENCH_TRACKS clause at the bottom of requiredFor(), because a
     track with its own entry returns before that clause is ever reached —
     which would have left the locate question rendered, gradeable, and not
     required, so a student could walk past the only control on this build
     that asks them to point at something. */
  safetyenv: {
    test: ["test-isolate", "test-part", "test-locate"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  policycomms: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  scriptai: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  },
  /* The only step four in the build that grades four things. The two domain
     calls are gating rather than decorative on purpose: naming where a fault
     lives is the entire skill this track teaches, and a step that opened
     without it would let a student past on the strength of a remedy they
     picked for the wrong reason. */
  mixed: {
    test: ["test-isolate", "test-part"],
    plan: ["plan-presents", "plan-lives", "plan-scope", "plan-remedy"],
    verify: ["verify-what", "verify-prevent"]
  }
};

function requiredFor(key) {
  if (stepRequired && stepRequired[key]) return stepRequired[key];
  const per = TRACK_REQUIRED[track];
  if (per && per[key]) return per[key];
  const base = REQUIRED[key];
  return key === "test" && BENCH_TRACKS.indexOf(track) !== -1
    ? base.concat(["test-locate"]) : base;
}

function applyGates() {
  let prevComplete = true;                 // step one is always open
  STEPS.forEach((s) => {
    const sec = document.querySelector(`.step[data-step="${s.key}"]`);
    if (!sec) return;
    const ids = requiredFor(s.key);
    const complete = ids.every((id) => graded[id] === true);
    const open = instructor || prevComplete;
    sec.classList.toggle("step--locked", !open);
    sec.classList.toggle("step--done", complete);
    const lock = sec.querySelector(".lockbox");
    if (lock) {
      lock.hidden = open;
      if (!open) {
        const prev = STEPS[s.n - 2];
        lock.innerHTML = "<strong>Locked.</strong> Finish step " + (s.n - 1) + " &mdash; " +
          esc(prev.name.toLowerCase()) + " &mdash; first. The methodology is a sequence for a reason: " +
          "a conclusion you skipped is one you carry into every step after it.";
      }
    }
    const st = sec.querySelector(".step__state");
    if (st) st.textContent = !open ? "Locked" : complete ? "Done" : "In progress";
    prevComplete = complete;
  });
}

/* ---------------- render ---------------- */
function render() {
  /* Clearing the container removes the canvas but leaves the old render loop
     running against a detached context. Shut it down first or every shuffle
     leaks one. */
  if (liveScene) { try { liveScene.dispose(); } catch (e) {} liveScene = null; }
  G = buildTicket(sessionSeed, slot, track,
    objective ? (f) => faultObjective(track, f, primaryFor) === objective : null);
  allQs = [];
  Object.keys(graded).forEach((k) => delete graded[k]);

  /* Per-track step gating is declared in TRACK_REQUIRED, not assigned here.
     Core 1 set it per track inside render(); Core 2 has one track and a
     table, and the table is checked at load. */
  /* A fault that carries an ordered procedure grades step four as a built
     sequence rather than as two choices. It is a property of the FAULT
     because one track holds both: a 2.4 ticket identifies the malware, a 2.6
     ticket removes it in order. */
  stepRequired = G.fault.procedure
    ? { plan: ["plan-procedure"] }
    : null;


  document.getElementById("brief").innerHTML =
    `<strong>${esc(TRACKS[track].label)} ticket ${slot}</strong> &middot; ${esc(G.org.name)} &middot; ` +
    `${esc(G.caller.name)}, ${esc(G.caller.title)} &middot; raised ${esc(dayName(G.trueDay))} ` +
    `&middot; <strong>${esc(G.urgency.label)}</strong>`;

  const host = document.getElementById("steps");
  host.innerHTML = "";
  [stepIdentify(), stepTheory(), stepTest(), stepPlan(), stepVerify(), stepDocument()]
    .forEach((s) => host.appendChild(s.section));

  /* Register every graded control this track actually renders, derived from
     the gates' own required map rather than from a list typed here.

     The list WAS typed here, and it named three ids while eleven exist —
     test-locate, plan-procedure, verify-clean, plan-link, plan-deploy,
     plan-class, plan-scope and plan-terminate all wrote a grade that
     nothing was counting. The scorebar has been undercounting its own
     total ever since those controls were added ("answered 10 of 15" on a
     ticket holding eighteen), and a track can grade more things than it
     admits to needing. requiredFor() is what the gates consult, so
     deriving from it means a control added next year is counted the day it
     is written. */
  const known = new Set(allQs.map((q) => q.id));
  STEPS.forEach((st) => {
    requiredFor(st.key).forEach((id) => {
      if (!known.has(id)) { known.add(id); allQs.push({ id: id }); }
    });
  });
  applyInstructor();
  updateScore();
}

function applyInstructor() {
  document.body.classList.toggle("reveal", instructor);
  const tp = document.getElementById("truthPanel");
  if (tp) tp.hidden = !instructor;
  allQs.forEach((q) => {
    if (instructor) { if (q._reveal) q._reveal(); }
    else if (q._unreveal) q._unreveal();
  });
  applyGates();
}

/* ---------------- chrome ---------------- */
/* Objective first, then the sub-objective inside it. The picker owns both
   selects and knows which exercises live on which page, so choosing a
   drill from here simply goes to the drill page. */
const picker = mountPicker({
  page: "index",
  domSelect: document.getElementById("domainSelect"),
  exSelect: document.getElementById("trackSelect"),
  onChoose: (ex, obj) => {
    track = ex.track; objective = obj; slot = 1;
    rebuildSlots();
    render();
  }
});
if (picker.start && picker.start.ex) {
  track = picker.start.ex.track;
  objective = picker.start.ex.split ? picker.start.obj : null;
}

const sel = document.getElementById("slotSelect");

/* The slot list has to be rebuilt whenever the track changes, because the
   tracks are not the same size — fifteen faults on cabling, twenty-two on
   mobile. Building it once at startup was what pinned every track to the
   same five and made the rest unreachable. */
function rebuildSlots() {
  SLOTS = slotsFor(track, objective);
  if (slot > SLOTS) slot = 1;
  sel.innerHTML = "";
  for (let i = 1; i <= SLOTS; i++) {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = "Ticket " + i + (progressHas(exerciseKey(), i) ? "  \u2713 done" : "");
    sel.appendChild(o);
  }
  sel.value = String(slot);
}
sel.addEventListener("change", () => { slot = parseInt(sel.value, 10); render(); });
/* Jump to the first ticket on this track they have not worked. Without this
   a student on a twenty-two ticket track has to remember where they were,
   which is exactly the job the progress store exists to take off them. */
const nextBtn = document.getElementById("nextNewBtn");
if (nextBtn) nextBtn.addEventListener("click", () => {
  const n = nextUnseen(exerciseKey(), SLOTS, slot);
  if (n === null) {
    nextBtn.textContent = "All worked on this track";
    nextBtn.disabled = true;
    return;
  }
  slot = n;
  document.getElementById("slotSelect").value = String(n);
  render();
});

const clearBtn = document.getElementById("clearProgBtn");
if (clearBtn) clearBtn.addEventListener("click", () => {
  /* Destructive and easy to hit by accident, so it asks once. It clears
     THIS track only — a student wanting to reset one subject should not
     lose the other twelve. */
  if (!window.confirm("Forget which tickets you have worked on this track? Nothing else is stored, and this cannot be undone.")) return;
  progressClear(exerciseKey());
  rebuildSlots();
  if (nextBtn) { nextBtn.disabled = false; nextBtn.innerHTML = "Next unworked &rarr;"; }
  render();
});

document.getElementById("shuffleBtn").addEventListener("click", () => {
  sessionSeed = Math.floor(Math.random() * 100000) + 1;
  render();
});

const ov = document.getElementById("pinOverlay");
const pinInput = document.getElementById("pinInput");
const pinErr = document.getElementById("pinErr");
const insBtn = document.getElementById("instructorBtn");
function closePin() { ov.classList.add("hidden"); pinInput.value = ""; pinErr.style.display = "none"; }
insBtn.addEventListener("click", () => {
  if (instructor) { instructor = false; insBtn.textContent = "Instructor mode"; applyInstructor(); return; }
  ov.classList.remove("hidden"); pinInput.focus();
});
document.getElementById("pinCancel").addEventListener("click", closePin);
document.getElementById("pinOk").addEventListener("click", tryPin);
pinInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); tryPin(); } });
ov.addEventListener("click", (e) => { if (e.target === ov) closePin(); });
function tryPin() {
  if (pinInput.value.trim() === PIN) {
    instructor = true; insBtn.textContent = "Instructor mode: on";
    closePin(); applyInstructor();
  } else { pinErr.style.display = ""; pinErr.textContent = "Wrong PIN."; }
}

(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const KEY = "fsc-theme";
  const sys = () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  function apply(th) {
    root.setAttribute("data-theme", th);
    btn.textContent = th === "light" ? "Light" : "Dark";
    btn.setAttribute("aria-pressed", th === "light" ? "true" : "false");
    try { localStorage.setItem(KEY, th); } catch (e) { /* storage unavailable */ }
    /* The model reads its ground and its outlines off the page tokens, so it
       has to be told when they change or a dark model sits on a light page. */
    if (liveScene) { try { liveScene.retheme(); } catch (e) {} }
  }
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
  apply(saved === "light" || saved === "dark" ? saved : (root.getAttribute("data-theme") || sys()));
  btn.addEventListener("click", () => apply(root.getAttribute("data-theme") === "light" ? "dark" : "light"));
})();


/* =====================================================================
   The debug seam

   Read-only, and it exists because two of the worst faults in this build
   were invisible from outside the page. A question whose correct answer is
   `undefined` renders as an empty option and locks every step behind it;
   a gate that fires wrongly looks, from a screenshot, exactly like a
   student who has not finished the step. Neither is visible to a check
   that only reads what is on screen, so the check needs a way to ask.
   ===================================================================== */
window.__FSCgraded = () => Object.assign({}, graded);
window.__FSCrequired = (k) => requiredFor(k);
window.__FSCanswers = () => allQs.map((q) => {
  /* A stub — an id registered by requiredFor for a control that is not a
     question — has no answer to check, and says so rather than looking
     like a question with a missing one. */
  if (!q.answer) return { id: q.id, kind: "control" };
  let answer = null, choices = null, err = null;
  try { answer = q.answer(); } catch (e) { err = String(e && e.message || e); }
  if (q.kind === "choice" && q.choices) {
    try { choices = q.choices(); } catch (e) { err = err || String(e && e.message || e); }
  }
  return { id: q.id, kind: q.kind || "text", answer: answer, choices: choices,
    accepts: !!q.accept, error: err };
});
window.__FSCticket = () => ({ track: G.track, fault: G.fault.key, slot: slot,
  objective: objective || null });
/* The two ends of the hint ladder, so a check can prove the rendered rungs
   came from this track and this fault rather than from a default. */
window.__FSCwhere = () => whereToLook();
/* What the bench is offering, and what each tool would say. A check needs
   the ISOLATING tool's readout specifically: the others legitimately return
   a short line saying what they cannot see, so measuring the shortest panel
   on the page flags those and measuring the longest can miss a blank one. */
window.__FSCbench = () => {
  const d = READING_TRACKS[G.track];
  if (!d) return null;
  const tools = d.tools((x) => x);
  return tools.map((t) => ({ label: t.label, isolating: !!t.isolating,
    result: String(t.result == null ? "" : t.result) }));
};
window.__FSChint = () => G.fault.hint || null;
/* The ordered answer for a procedure ticket, so a check can drive the
   builder the way a student would. Read-only, like the rest of the seam. */
window.__FSCprocedure = () => (G.fault.procedure ? G.fault.procedure.slice() : null);
/* The pool buttons carry a label and not a key, so a check driving the
   builder needs the mapping — and the list of steps that must never be
   clicked, which is what its calibration presses on purpose. */
window.__FSCprocLabels = () => {
  const d = READING_TRACKS[G.track];
  const out = {};
  if (d && d.procActions) d.procActions.forEach((a) => { out[a.key] = a.label; });
  return out;
};
window.__FSCprocForbidden = () => {
  const d = READING_TRACKS[G.track];
  if (!d || !d.procActions) return [];
  return d.procActions.filter((a) => a.forbidden).map((a) => a.key);
};

/* Build the slot list before the first paint, or the dropdown keeps the
   five options the markup shipped with and the rest stay unreachable. */
rebuildSlots();
render();
