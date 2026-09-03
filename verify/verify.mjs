/* =====================================================================
   ONE COMMAND THAT CHECKS THE BUILD.

       node verify/verify.mjs                    everything, about four minutes
       node verify/verify.mjs --list             names the checks and exits
       node verify/verify.mjs --only=hints,route  runs a subset, for when you
                                                 are fixing one thing

   THERE IS NO WAY TO SKIP A CHECK ON A FULL RUN. There was a --quick that
   left out the slowest one, and it went the moment that one came down to
   under a minute: a flag whose purpose is to make the suite finish sooner is
   a flag whose purpose is to produce a pass that covered less, which is the
   thing this file exists to prevent. --only is for development and says
   loudly in the summary how many checks did not run.

   Exit code 0 means every check ran and every check passed. Anything else
   means read the output.

   THE RULE THIS FILE EXISTS TO ENFORCE: A CHECK THAT DID NOT RUN IS A
   FAILURE, NOT A PASS.

   That is not a general principle, it is the specific way this project has
   been misled, repeatedly, by its own tests:

     - A contrast sweep reported zero failures on a page it was not looking
       at. Twice. It had been pointed at drill.html while the change was on
       path.html, and "0 below AAA" is what a sweep of the wrong page says.
     - A contrast sweep reported zero failures because it ignored inherited
       opacity, and was believed. Thirty real failures were sitting in front
       of it.
     - A walker reported "0 problems" having answered most questions
       correctly by chance, so the thing it existed to exercise — the hint
       ladder — was never reached at all.
     - A reachability walk reported "500 exercises opened, 0 problems" on a
       build containing 543. Nothing in that sentence was false.

   So every check here declares what it EXPECTED to cover, expectations are
   derived from the build rather than typed in, and coverage below
   expectation fails the run. The two sweeps that can go blind carry
   calibration: they plant a fault they must detect, and a calibration that
   does not fire fails the check regardless of what else it found.
   ===================================================================== */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { inventory } from "./inventory.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ARGS = process.argv.slice(2);
const BROWSER = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome";

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml" };

/* Its own server on its own port, so the command needs nothing set up first
   and cannot accidentally test a stale copy somebody left running. */
function serve() {
  return new Promise((resolve) => {
    const s = createServer(async (req, res) => {
      const path = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
      const file = join(ROOT, path === "/" ? "index.html" : path);
      try {
        const body = await readFile(file);
        res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
        res.end(body);
      } catch { res.writeHead(404); res.end("not found"); }
    });
    s.listen(0, "127.0.0.1", () => resolve({ port: s.address().port, close: () => s.close() }));
  });
}

/* ------------------------------------------------------------------ */
/* The contrast scanner. Cascade-resolved, and it multiplies inherited  */
/* opacity into the foreground, which is the thing an earlier version   */
/* of this did not do while reporting a clean build.                    */
/* ------------------------------------------------------------------ */
const SCAN = `(() => {
  const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
  const lum=c=>0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]);
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);const[h,l]=x>y?[x,y]:[y,x];return (h+0.05)/(l+0.05)};
  const parse=s=>{const m=/rgba?\\(([^)]+)\\)/.exec(s);if(!m)return null;
    const p=m[1].split(',').map(Number);return{c:[p[0],p[1],p[2]],a:p.length>3?p[3]:1}};
  const over=(fg,a,bg)=>bg.map((v,i)=>fg[i]*a+v*(1-a));
  function ground(n){
    const stack=[];
    for(let e=n;e;e=e.parentElement){
      const cs=getComputedStyle(e);
      if(cs.backgroundImage&&cs.backgroundImage!=='none') return {bad:1};
      const p=parse(cs.backgroundColor); if(!p) continue;
      if(p.a>=0.999){let g=p.c;for(let i=stack.length-1;i>=0;i--)g=over(stack[i].c,stack[i].a,g);return {c:g}}
      if(p.a>0) stack.push(p);
    }
    let g=[255,255,255];
    for(let i=stack.length-1;i>=0;i--)g=over(stack[i].c,stack[i].a,g);
    return {c:g};
  }
  const out=[];
  document.querySelectorAll('*').forEach(n=>{
    const kids=[...n.childNodes].filter(x=>x.nodeType===3&&x.textContent.trim());
    if(!kids.length)return;
    const cs=getComputedStyle(n);
    if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return;
    const r=n.getBoundingClientRect(); if(r.width<2||r.height<2)return;
    const fgp=parse(cs.color); if(!fgp)return;
    const g=ground(n); if(g.bad)return;
    let alpha=fgp.a; for(let e=n;e;e=e.parentElement) alpha*=+getComputedStyle(e).opacity;
    const fg=alpha>=0.999?fgp.c:over(fgp.c,alpha,g.c);
    const px=parseFloat(cs.fontSize),bold=parseInt(cs.fontWeight,10)>=700;
    out.push({r:+ratio(fg,g.c).toFixed(2),need:(px>=24||(px>=18.66&&bold))?4.5:7,px,
      t:kids.map(x=>x.textContent.trim()).join(' ').slice(0,44)});
  });
  return out;
})()`;

/* ------------------------------------------------------------------ */
/* Checks. Each returns { covered, expected, problems, notes }.        */
/* Throwing counts as a failure; returning without a coverage number   */
/* counts as a failure too, which is the whole point of the file.      */
/* ------------------------------------------------------------------ */
const CHECKS = [];
const check = (name, what, fn) => CHECKS.push({ name, what, fn });

/* --only=<name>[,<name>] runs a subset. Useful while fixing one thing, and
   useful for proving a check can still fail: break something on purpose and
   run just that check. A suite that has never failed on purpose is a suite
   nobody has any reason to trust. */
const ONLY = (ARGS.find((a) => a.startsWith("--only=")) || "").slice(7)
  .split(",").filter(Boolean);

/* ---- 1. The registries agree with each other ---- */
check("registry", "every exercise, subject and objective lines up", async (ctx) => {
  const inv = ctx.inv;
  return { covered: inv.units, expected: inv.units, problems: inv.faults,
    notes: inv.tracks + " tracks and " + inv.subjects + " drill subjects in " + inv.units +
      " units, " + inv.ticketExercises + " tickets, " + inv.distinctDrill +
      " drill questions plus a " + inv.drawnDrill + "-question mixed sitting drawn from them, " +
      inv.objectives + " objectives" };
});

/* ---- 7. Contrast, on every page, with a calibration that must fire ---- */
check("contrast", "AAA on every page, at three widths, in both themes", async (ctx) => {
  const problems = []; const fails = new Set();
  let covered = 0, calibrations = 0, pagesDone = 0;
  /* Every ticket exercise, deep-linked, rather than the bare page. Core 2
     has one page and all of its content is behind a track choice, so a sweep
     of /index.html alone measures the shell and passes while every ticket in
     the build goes unmeasured — the exact "0 below AAA on a page it was not
     looking at" this file's header is about. */
  const pages = [];
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    pages.push(["/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : ""), u.id]);
  }
  if (!pages.length) throw new Error("contrast: the inventory names no ticket exercises to sweep.");
  /* The route page has its own stylesheet — state pills, progress bars and
     mono meta lines that appear nowhere else — so sweeping only the ticket
     pages measures none of it. */
  pages.push(["/path.html", "path"]);
  /* And one page per drill subject. The question card, the attribute list
     and the option rows are markup that appears nowhere else in the build,
     so a sweep of the ticket pages measures none of it. */
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "drill") continue;
    pages.push(["/drill.html?ex=" + encodeURIComponent(u.key), u.id]);
  }
  for (const [path, wantExercise] of pages) {
    const wantSubject = null;      // Core 2 has no drill picker to land on
    void wantExercise;
    for (const w of [1300, 820, 390]) {
      for (const theme of ["light", "dark"]) {
        const p = await ctx.page({ width: w, height: 1300, colorScheme: theme });
        await p.goto(ctx.url(path), { waitUntil: "networkidle" });
        await p.evaluate((t) => document.documentElement.setAttribute("data-theme", t), theme);
        /* OPEN WHAT THE SWEEP WAS SKIPPING.

           SCAN drops anything at `display:none`, and steps three to six of a
           ticket are exactly that until the step before them is answered. So
           for as long as this check has existed it has measured step one,
           step two and the page furniture, reported a number in the tens of
           thousands, and passed — while the bench readouts, the reading
           options, the procedure builder, the verify questions and the
           document questions went unmeasured on every ticket in the build.
           A sweep that cannot see is indistinguishable from a clean one, and
           the header of this file is about exactly that.

           Unlocking the steps and running the instruments brings all six
           steps, the drawn Windows pages and the domain 4 bench into the
           measurement. On the drill and route pages there is nothing to
           unlock and this does nothing. */
        /* THE ORDER OF THESE TWO IS THE WHOLE THING.

           Running an instrument grades a question, which re-runs the gate
           logic, which puts `step--locked` straight back on every step the
           student has not earned. Unlocking first and clicking second
           therefore measures exactly what it measured before and reports a
           number that looks fine — which is how this was written the first
           time. Click, THEN unlock. Measured on one winsec ticket: 117
           elements the old way, 245 the right way. */
        await p.evaluate(() => {
          document.querySelectorAll(".tests .test .btn").forEach((b) => b.click());
        });
        await p.waitForTimeout(80);
        await p.evaluate(() => {
          document.querySelectorAll(".step--locked").forEach((s) => {
            s.classList.remove("step--locked");
          });
          document.querySelectorAll(".lockbox").forEach((l) => { l.hidden = true; });
        });
        await p.waitForTimeout(120);
        if (wantSubject) {
          const landed = await p.$eval("#subjectSelect", (s) => s.value).catch(() => null);
          if (landed !== wantSubject) {
            problems.push("Asked for subject \"" + wantSubject + "\" and landed on \"" + landed +
              "\" — this sweep would have measured the wrong page and passed.");
          }
        }
        if (w === 1300 && theme === "light") {
          /* PLANT A FAILURE THIS SWEEP MUST SEE. A sweep that cannot see is
             indistinguishable from a clean one, and has twice been believed
             on this project.

             The first version of this planted a colour on named classes, and
             on index.html none of those classes existed — so the calibration
             silently did not fire and the page's clean result meant nothing,
             which is the exact failure it was written to catch. It now
             inserts its own element, so it depends on no page's markup. */
          const fired = await p.evaluate(() => {
            const n = document.createElement("p");
            n.id = "__calib";
            n.textContent = "calibration probe";
            n.style.cssText = "color:#c9c9c9;background:#ffffff;font-size:14px;padding:4px";
            document.body.appendChild(n);
            return true;
          });
          await p.waitForTimeout(50);
          const probe = (await p.evaluate(SCAN)).filter((o) => o.r < o.need &&
            /calibration probe/.test(o.t));
          if (!fired || !probe.length) {
            problems.push("Calibration did not fire on " + path + ": a deliberately unreadable " +
              "element was planted and this sweep did not see it, so its clean result on that " +
              "page means nothing.");
          } else calibrations++;
          await p.evaluate(() => { const n = document.getElementById("__calib"); if (n) n.remove(); });
          await p.waitForTimeout(30);
        }
        const out = await p.evaluate(SCAN);
        covered += out.length;
        out.filter((o) => o.r < o.need).forEach((x) =>
          fails.add(path + " " + theme + " " + w + "px — " + x.r + ":1 needs " + x.need +
            ' at ' + x.px + 'px — "' + x.t + '"'));
        await p.close();
      }
    }
    pagesDone++;
  }
  [...fails].forEach((f) => problems.push(f));
  if (!calibrations) problems.push("No calibration fired anywhere in the contrast sweep.");
  return { covered, expected: pagesDone, problems,
    notes: covered + " text elements measured across " + pagesDone + " pages, " +
      calibrations + " calibrations fired" };
});

/* ---- 8. Every ticket exercise opens ---- */
check("ticket pages", "every ticket of every track opens a distinct scenario", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  /* Reached by the exercise's own deep link rather than by driving the two
     pickers, because a track that serves two objectives appears twice and
     the picker's value alone does not say which half is being dealt. */
  const wanted = [];
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    wanted.push({ id: u.id, obj: u.obj,
      href: "/index.html?ex=" + encodeURIComponent(u.id) +
        (u.obj ? "&obj=" + encodeURIComponent(u.obj) : ""), slots: u.slots });
  }
  for (const e of wanted) {
    await p.goto(ctx.url(e.href), { waitUntil: "networkidle" });
    await p.waitForTimeout(220);
    const offered = await p.$$eval("#slotSelect option", (os) => os.length);
    if (offered !== e.slots) {
      problems.push(e.id + (e.obj ? " (" + e.obj + ")" : "") + ": the page offers " + offered +
        " tickets, the build says " + e.slots + ".");
    }
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    const seen = new Set();
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(70);
      covered++;
      /* `.ans--list .opt__t` as well as the select's options: long choices
         render as a radio list now, and a fingerprint that reads only
         `select option` would compare two different tickets by the handful
         of short questions they have in common and call them identical. */
      const fp = await p.$$eval(".q select option, .ans--list .opt__t, .kv dd, .panel dd, .ticket__body",
        (ns) => ns.map((n) => n.textContent).join("|")).catch(() => "");
      if (!fp.trim()) problems.push(e + " ticket " + sl + ": nothing scenario-specific rendered");
      else if (seen.has(fp)) problems.push(e + " ticket " + sl + ": identical to an earlier ticket");
      seen.add(fp);
    }
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets opened" };
});

/* ---- Every question on every ticket has an answer that is actually there ----

   THIS CHECK EXISTS BECAUSE THE BUILD SHIPPED WITHOUT IT AND IT MATTERED.
   The preventive measure in step five came from a table keyed by fault key,
   and the two tracks written after that table was last touched were not in
   it. Twenty of the thirty tickets therefore reached step five with
   `undefined` as the correct answer — an empty option in the list, no way
   for a student to be right, and step six locked behind it permanently.

   Nothing caught it. The ticket check opens every ticket and reads what
   rendered, and an empty option renders perfectly. The contrast sweep
   measured the text that was there. A question with no correct answer is
   only visible if you ask the page what the answer IS, so that is what this
   does, through the read-only seam app.js exposes.

   Two conditions, both fatal:
     - a graded question whose answer is empty, null or undefined;
     - a multiple-choice question whose answer is not among its own choices,
       which is the same fault wearing a different coat — the student is
       picking from a list the right answer is not in. */
check("answerable", "every question on every ticket has a correct answer in reach", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(200);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      const seam = await p.evaluate(() => {
        if (!window.__FSCanswers) return { missing: true };
        return { t: window.__FSCticket(), qs: window.__FSCanswers() };
      });
      if (seam.missing) {
        problems.push("the debug seam is not on the page; this check cannot see anything");
        return { covered, expected: ctx.inv.ticketExercises, problems, notes: "no seam" };
      }
      covered++;
      const where = seam.t.track + " ticket " + sl + " (" + seam.t.fault + ")";
      seam.qs.forEach((q) => {
        if (q.kind === "control") return;
        if (q.error) {
          problems.push(where + ": " + q.id + " threw computing its answer — " + q.error);
          return;
        }
        const a = q.answer;
        if (a === null || a === undefined || String(a).trim() === "") {
          problems.push(where + ": " + q.id + " has no correct answer at all (" +
            String(a) + "), so the step it gates never opens.");
          return;
        }
        if (q.kind === "choice" && Array.isArray(q.choices) &&
            q.choices.indexOf(a) === -1) {
          problems.push(where + ": " + q.id + " offers " + q.choices.length +
            " choices and its correct answer is not one of them.");
        }
        /* A free-text box with no `accept` is graded on an exact string
           match. That is fine for "84" and unwinnable for a sentence, and
           one of these sat in front of step five grading a two-hundred
           character remedy. Unanswerable in practice is unanswerable. */
        if (q.kind !== "choice" && !q.accepts && String(a).trim().length > 24) {
          problems.push(where + ": " + q.id + " is a free-text box with no `accept`, and its " +
            "correct answer is " + String(a).trim().length + " characters — it can only be " +
            "passed by typing the sentence verbatim, so the step behind it never opens.");
        }
      });
    }
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets checked for an answer on every question" };
});

/* ---- Nothing on a ticket is cut off ----

   The owner found this one by using the build. Almost every choice here is a
   full sentence, and a native select sizes its popup to the longest option
   and lets the browser clip it at the window edge; the closed control
   truncates mid-word. The AAA sweep passed it every time across thousands of
   measured elements, because contrast is not clipping. Nothing was asking
   whether text could be READ — only whether it was legible.

   Two measurements, at two widths:
     - no element's content is wider than the box drawn around it;
     - the page itself does not scroll sideways. */
check("clipping", "no answer is cut off, and no page scrolls sideways", async (ctx) => {
  const problems = []; let covered = 0;
  const wanted = [];
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    wanted.push("/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : ""));
  }
  /* The route page too. It is thirty-six rows of long objective titles at
     whatever width the student's window is, which is exactly the shape of
     thing that clips — and a page nothing sweeps is a page that passes by
     not being looked at. */
  wanted.push("/path.html");
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "drill") continue;
    wanted.push("/drill.html?ex=" + encodeURIComponent(u.key));
  }
  for (const w of [1280, 900]) {
    const p = await ctx.page({ width: w, height: 1200 });
    for (const href of wanted) {
      await p.goto(ctx.url(href), { waitUntil: "networkidle" });
      await p.waitForTimeout(150);
      /* Instructor mode opens every step, so the sweep sees the controls in
         steps three to six as well — which is where the long evidence
         strings live and where the clipping actually was. */
      await p.evaluate(() => {
        document.querySelectorAll(".step--locked").forEach((s) => s.classList.remove("step--locked"));
        document.querySelectorAll(".lockbox").forEach((l) => { l.hidden = true; });
      });
      const out = await p.evaluate(() => {
        const bad = [];
        document.querySelectorAll(".ans--list .opt__t, .q select.ans, .q__ask, .fb__why, " +
          ".dq__ask, .dq__rows dd, .step-link, .step-row__title")
          .forEach((n) => {
            const r = n.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return;
            /* +2px: sub-pixel rounding makes a perfectly fitted box report a
               scrollWidth one greater than its clientWidth often enough to
               drown a real finding in noise. */
            if (n.scrollWidth > n.clientWidth + 2) {
              bad.push({ why: "cut off horizontally", t: (n.textContent || "").trim().slice(0, 70) });
            }
          });
        return { bad: bad, docScroll: document.documentElement.scrollWidth,
          docClient: document.documentElement.clientWidth };
      });
      covered++;
      out.bad.forEach((b) => problems.push(w + "px — " + b.why + ': "' + b.t + '"'));
      if (out.docScroll > out.docClient + 2) {
        problems.push(w + "px — the page scrolls sideways (" + out.docScroll + " wide in a " +
          out.docClient + " viewport), so something is pushing the layout past the window.");
      }
    }
    await p.close();
  }
  return { covered, expected: wanted.length * 2, problems,
    notes: covered + " pages measured for clipped text at two widths (the route page among them)" };
});

/* ---- Trying the wrong tool first does not take the ticket away ----

   Also found by the owner, also invisible to everything else here. Step
   four's gate was set from whether the student had opened ONLY the right
   instrument, and since the button disables after a run, one wrong tool set
   the flag false with no way back: step four locked permanently, telling the
   student to finish a step they had just finished.

   Trying the wrong instrument first is what diagnosis looks like. So the
   check opens deliberately wrong tools before the right one, and then asks
   the page whether step four is open. A screenshot cannot tell a gate that
   fired wrongly from a student who has not finished. */
check("gates", "a wrong tool first still opens step four", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      covered++;
      /* Run every instrument on the bench, wrong ones included, in the order
         they are offered — the worst case a student can produce.

         Clicked in page context rather than through Playwright, because step
         three is legitimately locked until steps one and two are answered and
         `.step--locked .step__work` is display:none. Playwright refuses to
         click what it cannot see, so the first version of this check ran no
         instruments at all and then reported all thirty tickets as locked —
         a check describing its own blind spot as an application fault, which
         is the failure this whole file is written against. What is under test
         is the flag, and the flag is read from the seam. */
      const clicked = await p.evaluate(() => {
        const bs = [...document.querySelectorAll('.step[data-step="test"] .test .btn')];
        bs.forEach((b) => { if (!b.disabled) b.click(); });
        return bs.length;
      });
      if (!clicked) {
        problems.push("ticket " + sl + ": the bench rendered no instruments at all, so this " +
          "check exercised nothing.");
        continue;
      }
      await p.waitForTimeout(40);
      const state = await p.evaluate(() => ({
        graded: window.__FSCgraded(),
        need: window.__FSCrequired("test"),
        t: window.__FSCticket()
      }));
      /* And it has to have SAID something. Every reading track's output()
         is a table keyed by fault that ends `return out || ""`, so a fault
         with no entry renders an isolating tool that runs, satisfies the
         gate, and shows the student a blank panel. That is the same defect
         as osdeploy's hitFor returning null, in seventeen more files, and
         nothing here could see it. */
      /* The ISOLATING tool specifically. The others legitimately return a
         short line saying what they cannot see, so measuring every panel
         flags those; measuring only the longest can miss a blank one. An
         earlier version of this measured the whole bench, counted the tool
         labels, and passed with a readout deliberately blanked — a check
         describing its own blind spot, caught by planting one. */
      const bench = await p.evaluate(() => (window.__FSCbench ? window.__FSCbench() : null));
      if (bench) {
        const iso = bench.filter((t) => t.isolating);
        if (iso.length !== 1) {
          problems.push(state.t.track + " ticket " + sl + " (" + state.t.fault + "): the bench " +
            "flags " + iso.length + " tools as isolating. Exactly one has to be.");
        } else if (iso[0].result.trim().length < 40) {
          problems.push(state.t.track + " ticket " + sl + " (" + state.t.fault + "): the " +
            "isolating tool returns " + iso[0].result.trim().length + " characters. Every " +
            "reading track's output() ends `return out || \"\"`, so a fault missing from that " +
            "table shows a blank panel and still opens step four.");
        }
      }
      if (state.graded["test-isolate"] !== true) {
        problems.push(state.t.track + " ticket " + sl + " (" + state.t.fault +
          "): every instrument on the bench was run and test-isolate is " +
          String(state.graded["test-isolate"]) + " — step four is locked with no way to open it.");
      }
    }
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets driven through the bench with the wrong tools first" };
});

/* ---- The procedure builder actually grades a correct procedure ----

   Objective 2.6 is an ordered sequence, so step four on those tickets is
   built rather than chosen — which means the `answerable` check cannot see
   it at all (it has no choices and no answer function, and correctly reports
   itself as a control). A control nothing exercises is a control that can
   silently stop grading, which is precisely how step four came to be locked
   for good the first time.

   So this drives it as a student would, twice per ticket:

     - the correct steps in the correct order must PASS;
     - a step marked as something that must never happen must FAIL, whatever
       else is in the list.

   The second half is the calibration. A builder that passed everything would
   sail through the first half and teach nothing. */
check("procedures", "an ordered procedure grades, and a forbidden step fails it", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      const want = await p.evaluate(() => window.__FSCprocedure && window.__FSCprocedure());
      if (!want) continue;                 // not a procedure ticket
      covered++;
      const where = u.id + " ticket " + sl;

      /* 1. the right steps, in the right order */
      const built = await p.evaluate((seq) => {
        const btns = [...document.querySelectorAll(".procbtn")];
        const byLabel = new Map(btns.map((b) => [b.textContent.trim(), b]));
        void byLabel;
        /* Clicking by key needs the key, and the button only carries the
           label — so ask the page to map them. */
        const labels = window.__FSCprocLabels ? window.__FSCprocLabels() : null;
        if (!labels) return { err: "no label map on the seam" };
        let clicked = 0;
        for (const k of seq) {
          const label = labels[k];
          const b = btns.find((x) => x.textContent.trim() === label);
          if (!b) return { err: "no button for step " + k + " (" + label + ")" };
          b.click(); clicked++;
        }
        const chk = [...document.querySelectorAll(".q .btn")]
          .find((b) => /check the procedure/i.test(b.textContent));
        if (!chk) return { err: "no check button" };
        chk.click();
        return { clicked };
      }, want);
      if (built.err) { problems.push(where + ": " + built.err); continue; }
      await p.waitForTimeout(40);
      let graded = await p.evaluate(() => window.__FSCgraded()["plan-procedure"]);
      if (graded !== true) {
        problems.push(where + ": the correct procedure, in the correct order, did not grade as " +
          "correct (plan-procedure is " + String(graded) + ") — step five is locked behind it.");
      }

      /* 2. calibration: a forbidden step must fail it */
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      const cal = await p.evaluate((seq) => {
        const labels = window.__FSCprocLabels(), forb = window.__FSCprocForbidden();
        if (!forb.length) return { err: "no forbidden step exists to calibrate with" };
        const btns = [...document.querySelectorAll(".procbtn")];
        const pick = (k) => btns.find((x) => x.textContent.trim() === labels[k]);
        const bad = pick(forb[0]);
        if (!bad) return { err: "no button for the forbidden step" };
        bad.click();
        for (const k of seq) { const b = pick(k); if (b && !b.disabled) b.click(); }
        [...document.querySelectorAll(".q .btn")]
          .find((b) => /check the procedure/i.test(b.textContent)).click();
        return {};
      }, want);
      if (cal.err) { problems.push(where + ": " + cal.err); continue; }
      await p.waitForTimeout(40);
      graded = await p.evaluate(() => window.__FSCgraded()["plan-procedure"]);
      if (graded === true) {
        problems.push(where + ": a step marked as something that must never happen was accepted — " +
          "this builder would pass anything, so its clean result above means nothing.");
      }

      /* 3. calibration: the RIGHT steps in the WRONG order must fail too.
         On 2.6 the order IS the objective, so a builder that only checked
         the set would pass a procedure that reconnects the machine to the
         network before cleaning it. */
      if (want.length > 2) {
        await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
        const swapped = want.slice();
        swapped.push(swapped.shift());          // first step moved to last
        await p.evaluate((seq) => {
          const labels = window.__FSCprocLabels();
          const btns = [...document.querySelectorAll(".procbtn")];
          for (const k of seq) {
            const b = btns.find((x) => x.textContent.trim() === labels[k]);
            if (b && !b.disabled) b.click();
          }
          [...document.querySelectorAll(".q .btn")]
            .find((b) => /check the procedure/i.test(b.textContent)).click();
        }, swapped);
        await p.waitForTimeout(40);
        graded = await p.evaluate(() => window.__FSCgraded()["plan-procedure"]);
        if (graded === true) {
          problems.push(where + ": the right steps in the wrong order were accepted, and on this " +
            "objective the order is the whole point.");
        }
      }
    }
  }
  if (!covered) {
    problems.push("No procedure tickets were found at all, so this check exercised nothing.");
  }
  return { covered, expected: covered || 1, problems,
    notes: covered + " ordered procedures built correctly, then broken two ways" };
});

/* ---- The hint ladder is four rungs long and the last one is this ticket's ----

   The ladder shipped generic. hints.js had been carried over whole from the
   other build, so its table of "where the evidence lives" was keyed by that
   build's thirteen track names and contained none of these nineteen. Every
   first hint on every question therefore fell to the default — "go back and
   read the panels above" — which is true of every page ever written and
   helps nobody, and the registry could not see it because a fallback is not
   a missing value.

   So this drives one question wrong four times on every ticket and reads
   what actually comes back:

     - four rungs appear, numbered, and the fourth is the last;
     - rung one NAMES this track's instruments rather than falling back;
     - rung four is this fault's own hint, so two tickets on one track do
       not end with the same sentence;
     - no rung anywhere contains the correct answer.

   The last of those is the point of the whole feature. A hint that says the
   answer is not a hint, and nothing but reading the rendered text can tell. */
check("hints", "four rungs, track-specific, fault-specific, and never the answer", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  const lastRungs = new Map();     // track -> Set of final rungs seen
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      covered++;
      const got = await p.evaluate(() => {
        /* Step one is open on arrival, so a question there can be driven
           without answering anything first. */
        const card = document.querySelector('.step[data-step="identify"] .q[data-q]');
        if (!card) return { err: "step one rendered no gradeable question" };
        const qid = card.getAttribute("data-q");
        const answers = window.__FSCanswers();
        const rec = answers.filter((a) => a.id === qid)[0];
        if (!rec) return { err: "no answer record for " + qid };
        const correct = String(rec.answer == null ? "" : rec.answer);
        const wrong = (rec.choices || []).filter((c) => String(c) !== correct)[0];
        if (wrong === undefined) return { err: qid + " offers no wrong choice to give" };
        const input = card.querySelector(".ans, input[type=text]");
        const btn = card.querySelector(".q__row .btn");
        if (!input || !btn) return { err: qid + " has no answer control" };
        /* Six wrong answers, not four. The first two are silent by design
           and the ladder is four rungs long, so the last rung only appears
           on the sixth — driving it four times reads rung two and reports
           the fault's own hint as missing, which is a checker describing
           its own blind spot. */
        const rungs = [];
        for (let i = 0; i < 6; i++) {
          input.value = wrong;
          btn.click();
          const box = card.querySelector(".hint");
          if (box && !box.hidden) {
            const n = box.querySelector(".hint__n");
            const t = box.querySelector(".hint__t");
            rungs.push({ n: n ? n.textContent : "", t: t ? t.textContent : "" });
          } else {
            rungs.push(null);
          }
        }
        return { qid: qid, correct: correct, rungs: rungs,
          t: window.__FSCticket(),
          where: window.__FSCwhere(), hint: window.__FSChint() };
      });
      const label = (got.t ? got.t.track + " ticket " + sl + " (" + got.t.fault + ")" : "ticket " + sl);
      if (got.err) { problems.push(label + ": " + got.err); continue; }

      /* Silent for the first two. A page that helps on the first wrong
         answer teaches guessing, and that is a behaviour, not a preference. */
      if (got.rungs[0] || got.rungs[1]) {
        problems.push(label + ": a hint appeared before the third wrong answer.");
      }
      const shown = got.rungs.slice(2).filter(Boolean);
      if (shown.length < 4) {
        problems.push(label + ": only " + shown.length + " rung(s) appeared across four further " +
          "wrong answers — the ladder is not running to the end.");
        continue;
      }
      const total = (shown[0].n.match(/of (\d+)/) || [])[1];
      if (Number(total) !== 4) {
        problems.push(label + ": the ladder is " + total + " rungs long, not four. The fourth is " +
          "the fault's own hint, so a short ladder means it is not being reached.");
      }
      /* Rung one has to name this track. The generic fallback is the exact
         string that shipped, so look for it by name. */
      if (/read the panels above/.test(shown[0].t)) {
        problems.push(label + ": the first hint fell back to \"the panels above\" — this track's " +
          "`where` is not reaching hints.js, so the first rung names nothing.");
      } else if (got.where && shown[0].t.indexOf(got.where.slice(0, 40)) === -1 &&
                 !/caller's own words|not a diagnosis question/.test(shown[0].t)) {
        problems.push(label + ": the first hint does not carry this track's `where`.");
      }
      /* The last rung must be this fault's own, and must therefore differ
         from every other ticket's on the same track. */
      const last = shown[shown.length - 1].t;
      if (got.hint && last.trim() !== got.hint.trim()) {
        problems.push(label + ": the last rung is not this fault's hint, so every ticket on this " +
          "track ends the ladder with the same sentence.");
      }
      if (!lastRungs.has(got.t.track)) lastRungs.set(got.t.track, new Set());
      lastRungs.get(got.t.track).add(last.trim());
      /* And none of it may say the answer. */
      const correct = String(got.correct || "").trim();
      if (correct.length > 12) {
        shown.forEach((r, i) => {
          if (r.t.toLowerCase().indexOf(correct.toLowerCase()) !== -1) {
            problems.push(label + ": hint " + (i + 3) + " contains the correct answer verbatim.");
          }
        });
      }
    }
  }
  for (const [track, set] of lastRungs) {
    if (set.size < 2) {
      problems.push('track "' + track + '": every ticket on it ended the ladder with the same ' +
        "sentence, so the last rung is not per-fault.");
    }
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets driven to the end of the hint ladder, " +
      lastRungs.size + " tracks with distinct final rungs" };
});

/* ---- Every drill question has one answer, and no hint gives it away ----

   The drills generate their questions from a table, which removes one whole
   class of fault — there is no hand-written answer to be wrong — and creates
   another: a table with two items sharing a value produces a question with
   two correct options, and neither the page nor a student can tell which
   was meant.

   The logic half runs in Node against the generator, because eight hundred
   questions through a browser is four minutes to prove something arithmetic.
   The rendering half then drives one question per subject in the page, so a
   generator that is right and a page that does not show it still fails.

   Three rules:

     - exactly one option grades correct, on every question;
     - the answer never appears in any rung of that question's ladder;
     - the ladder is at least two rungs, so a stuck student gets more than
       the subject's opening sentence. */
check("drills", "one answer per question, and no hint that says it", async (ctx) => {
  const problems = []; let covered = 0;
  const mod = await import("../assets/drills.js");
  const hintsMod = await import("../assets/hints.js");

  for (const s of mod.SUBJECTS) {
    /* An ask kept on a field with fewer than three answers is a coin toss.
       The generator drops those; this proves the subject did not need it. */
    s.asks.forEach((a) => {
      const vals = mod.distinctValues(s, a.field);
      if (!vals.length) {
        problems.push('drill subject "' + s.key + '" asks about "' + a.field +
          '", which no item carries — every question on it would be blank.');
      }
    });
    for (const spec of mod.questionsFor(s)) {
      covered++;
      let q;
      try { q = mod.buildQuestion(spec, 1); }
      catch (e) { problems.push(s.key + "/" + spec.item + ": " + e.message); continue; }

      const matches = q.choices.filter((c) => String(c) === String(q.answer)).length;
      if (matches !== 1) {
        problems.push(q.id + ": " + matches + " of its " + q.choices.length +
          " options equal the answer, so " +
          (matches ? "more than one is correct" : "none of them is") + ".");
      }
      if (q.choices.length < 3) {
        problems.push(q.id + ": only " + q.choices.length + " options, which is a guess " +
          "rather than a question.");
      }
      /* The explanation has to explain. On a name-it question this used to
         return the item's name and a full stop for any subject whose items
         carried no `tell`, so getting it right taught nothing — and getting
         it wrong named the right answer outright, which is a drill you can
         fail your way through. */
      const rightWhy = String(q.why(q.answer) || "");
      if (rightWhy.trim().length < 40) {
        problems.push(q.id + ': the explanation for a correct answer is "' + rightWhy.trim() +
          '", which says nothing a student did not just say themselves.');
      }
      const aWrong = q.choices.filter((c) => String(c) !== String(q.answer))[0];
      if (aWrong !== undefined) {
        const wrongWhy = String(q.why(aWrong) || "");
        if (wrongWhy.trim().length < 40) {
          problems.push(q.id + ": the explanation for a wrong answer is too short to teach " +
            "anything.");
        }
        if (mod.namesIt(wrongWhy, String(q.answer)) && String(q.answer).length > 3) {
          problems.push(q.id + ": the explanation for a WRONG answer names the right one, so " +
            "one wrong guess hands the question over.");
        }
      }
      const ladder = hintsMod.drillHints(q, s.hint);
      if (ladder.length < 2) {
        problems.push(q.id + ": the hint ladder is " + ladder.length + " rung(s) long.");
      }
      /* Word boundaries, not substrings. "WPA" inside "WPA2" is not the
         answer being given away, and a substring rule flags every numbered
         family in the build while catching nothing real. */
      const ans = String(q.answer).trim();
      if (ans.length > 3) {
        ladder.forEach((rung, i) => {
          if (mod.namesIt(rung, ans)) {
            problems.push(q.id + ": hint " + (i + 1) + " contains the answer verbatim.");
          }
        });
      }
      /* And the question must not answer itself. On an identify question
         the attribute lines are what the student reads; if one of them
         contains the item's own name there is nothing to work out. */
      if (q.kind === "identify") {
        q.rows.forEach((r) => {
          if (mod.namesIt(r.value, ans)) {
            problems.push(q.id + ': the line about "' + r.label + '" names the answer, so the ' +
              "question reads itself out.");
          }
        });
        /* And the lines have to separate it from every sibling. Two items
           whose shown attributes all read the same are one question with two
           right answers, and no student and no marker can tell them apart —
           the ambiguity that counting the options cannot see, because the
           duplicate values are deduped before they become options. */
        const mine = q.rows.map((r) => r.label + "=" + r.value).sort().join("|");
        const twin = s.items.filter((other) => {
          if (other.key === spec.item) return false;
          const theirs = q.rows.map((r) => {
            const a = s.asks.filter((x) => (x.rowLabel || x.label) === r.label)[0];
            return r.label + "=" + (a ? String(other[a.field]) : "");
          }).sort().join("|");
          return theirs === mine;
        })[0];
        if (twin) {
          problems.push(q.id + ": every line shown is identical to " + twin.label +
            ", so this question has two right answers and nothing on the page separates them.");
        }
      }
    }
  }

  /* Now prove the page renders and grades what the generator produced. One
     question per subject: the generator half above is exhaustive, and this
     half is about the wiring.

     THE MIXED SITTING IS DRIVEN HERE AND NOT ABOVE. Every question it deals
     is one of the other subjects' and has already been checked to
     destruction under the subject that owns it, so re-generating them under
     "mixed" would only inflate the count. Its WIRING is new, though — a
     subject with no items of its own, a hint ladder read off the question's
     home rather than off the chosen subject — and that is exactly what this
     half exists to prove. */
  const p = await ctx.page();
  let rendered = 0;
  for (const s of mod.SUBJECTS.concat([mod.MIXED_SUBJECT])) {
    await p.goto(ctx.url("/drill.html?ex=" + encodeURIComponent(s.key)), { waitUntil: "networkidle" });
    await p.waitForTimeout(120);
    const out = await p.evaluate(() => {
      if (!window.__FSCdrill) return { err: "the page exposed no __FSCdrill seam" };
      const d = window.__FSCdrill();
      const opts = [...document.querySelectorAll(".dq .opt input")];
      const check = document.querySelector(".dq .q__row .btn");
      if (!opts.length || !check) return { err: "no options or no Check button rendered" };
      const right = opts.filter((o) => o.value === d.answer)[0];
      if (!right) return { err: "the answer is not among the rendered options", d: d };
      right.checked = true;
      check.click();
      /* Read the card that was clicked. Querying the document afterwards
         found whatever the page had put there since, which is how this
         reported eleven subjects failing when the page was correct. */
      const card = right.closest(".dq");
      const fb = card ? card.querySelector(".fb") : null;
      return { subject: d.subject, options: opts.length,
        fb: fb ? fb.textContent.slice(0, 60) : "(no feedback element)",
        graded: fb ? /fb--ok/.test(fb.className) : false };
    });
    rendered++;
    if (out.err) { problems.push("drill " + s.key + ": " + out.err); continue; }
    if (!out.graded) {
      problems.push("drill " + s.key + ": the correct option was selected and the page did not " +
        'mark it correct — it said: "' + out.fb + '"');
    }
  }
  if (rendered !== mod.SUBJECTS.length + 1) {
    problems.push("Only " + rendered + " of " + (mod.SUBJECTS.length + 1) +
      " drill subjects rendered (the thirty-six, and the mixed sitting).");
  }
  return { covered, expected: covered || 1, problems,
    notes: covered + " drill questions generated and checked, " + rendered +
      " subjects driven in the page" };
});

/* ---- Nothing in assets/ is shipped that nothing loads ----

   This build was carrying 872KB of the other one's 3D engine — a copy of
   three.js and four modules that draw a workbench — plus a stylesheet for a
   page that does not exist here. Not one line of it was imported by
   anything. It is a static site somebody uploads and a student opens from a
   folder, so every one of those bytes was a download for nothing, and worse
   than nothing: five files in assets/ that look like part of the build and
   are not.

   So this walks the import graph from the HTML pages outward and requires
   that it reaches every file in assets/. It is a cheap check and it is the
   only one here that would ever have said so. */
check("deadweight", "every file in assets/ is reachable from a page", async (ctx) => {
  const { readdir, readFile: rf } = await import("node:fs/promises");
  const problems = [];
  const files = (await readdir(join(ROOT, "assets"))).filter((f) => !f.startsWith("."));
  const pages = (await readdir(ROOT)).filter((f) => f.endsWith(".html"));
  if (!pages.length) throw new Error("deadweight: no HTML pages at the top level to start from.");

  const reached = new Set();
  const queue = [];
  for (const page of pages) {
    const html = await rf(join(ROOT, page), "utf8");
    for (const m of html.matchAll(/(?:src|href)="assets\/([^"?#]+)/g)) {
      queue.push(m[1]); reached.add(m[1]);
    }
  }
  while (queue.length) {
    const f = queue.shift();
    let body;
    try { body = await rf(join(ROOT, "assets", f), "utf8"); } catch { continue; }
    if (!f.endsWith(".js")) continue;
    for (const m of body.matchAll(/from\s+"\.\/([^"]+)"|import\s*\(\s*"\.\/([^"]+)"/g)) {
      const dep = m[1] || m[2];
      if (!reached.has(dep)) { reached.add(dep); queue.push(dep); }
    }
  }
  files.forEach((f) => {
    if (!reached.has(f)) {
      problems.push('assets/' + f + " is shipped and nothing loads it. Either wire it up or " +
        "delete it — a file in assets/ that no page reaches is a download the student pays " +
        "for and a thing the next person will believe is in use.");
    }
  });
  reached.forEach((f) => {
    if (!files.includes(f)) {
      problems.push("a page or module asks for assets/" + f + ", which does not exist.");
    }
  });
  return { covered: files.length, expected: files.length, problems,
    notes: files.length + " files in assets/, all reached from " + pages.length + " pages" };
});

/* ---- Instructor mode reveals something true on every ticket ----

   Its truth panel branched on four track names from the other build, so
   every Core 2 ticket fell through to the parts-ordering rows and an
   instructor was shown an approved budget and a shipping method on a call
   about retention policy — with "Correct options" permanently blank, because
   the field behind it is only ever filled on a hardware track.

   An empty row is the tell, and it is the one thing a check can look for
   without knowing what the answer should be. So this opens instructor mode
   on every ticket and requires that the reveal completes without throwing
   and that no row it renders is empty. */
check("instructor", "the truth panel is complete on every ticket", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0, rowsSeen = 0;
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      errors.length = 0;
      /* Instructor mode survives a slot change and the button toggles it
         OFF, so unlocking blind on the second ticket turns it off and then
         waits for a PIN box that will never appear. Ask the page what state
         it is in first. */
      const already = await p.evaluate(() => {
        const tp = document.getElementById("truthPanel");
        return !!(tp && !tp.hidden);
      });
      if (!already) {
        await p.click("#instructorBtn");
        await p.waitForSelector("#pinInput", { state: "visible" });
        await p.fill("#pinInput", "3693");
        await p.click("#pinOk");
        await p.waitForTimeout(120);
      }
      covered++;
      const out = await p.evaluate(() => {
        const dl = document.querySelector("#truthPanel .kv");
        if (!dl) return { err: "instructor mode rendered no truth panel" };
        const dts = [...dl.querySelectorAll("dt")].map((n) => n.textContent.trim());
        const dds = [...dl.querySelectorAll("dd")].map((n) => n.textContent.trim());
        return { dts: dts, dds: dds, t: window.__FSCticket() };
      });
      const label = out.t ? out.t.track + " ticket " + sl + " (" + out.t.fault + ")" : "ticket " + sl;
      if (out.err) { problems.push(label + ": " + out.err); continue; }
      if (errors.length) {
        problems.push(label + ": instructor mode threw — " + errors[0] +
          " — so the reveal stopped part-way and every step after it stayed hidden.");
      }
      if (out.dts.length !== out.dds.length) {
        problems.push(label + ": the truth panel has " + out.dts.length + " labels and " +
          out.dds.length + " values.");
      }
      out.dds.forEach((v, i) => {
        rowsSeen++;
        if (!v || v === "undefined" || v === "null") {
          problems.push(label + ': the truth panel row "' + (out.dts[i] || "?") +
            '" is ' + (v ? v : "empty") + ", so it belongs to a track this build does not have.");
        }
      });
    }
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets revealed in instructor mode, " + rowsSeen + " rows read" };
});

/* ---- Every button control has an answer that grades correct ----

   The `answerable` check reads the debug seam, which lists questions: an id,
   a kind, an answer and a set of choices. Three of step four's controls are
   not questions in that sense. They are panels of buttons with their own
   handler, they register in allQs with a reveal and nothing else, and so
   they are invisible to it.

   Both of the Windows track's controls were therefore unanswerable on all
   twelve of its tickets, in the build that passed seven checks out of seven.
   `G.osScope` and `G.remedy` were read by the handlers and never assigned by
   the generator, so every comparison was against undefined: all three scope
   buttons returned "Not that scope" and every remedy returned "Not that
   one". It is the same defect as the twenty tickets with no correct answer
   in step five, hidden in the one place the check written for that could not
   look.

   So this drives the buttons. For every ticket, for every panel of choice
   buttons, it presses each option in turn followed by that panel's own
   confirm button, and requires that at least one of them comes back
   correct. It does not know or care what the right answer is — only that
   one exists. */
check("controls", "every button control on a ticket has a correct answer", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0, panels = 0;
  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(60);
      covered++;
      const out = await p.evaluate(() => {
        /* Locked steps are display:none, so the buttons have to be reached
           in page context — the same reason the gates check clicks here. */
        document.querySelectorAll(".step--locked").forEach((s) => s.classList.remove("step--locked"));
        const found = [];
        document.querySelectorAll(".panel").forEach((panel) => {
          const opts = [...panel.querySelectorAll(".pbtnlist .pbtn")];
          const confirm = panel.querySelector(".q__row .btn");
          const fb = panel.querySelector(".fb");
          if (!opts.length || !confirm || !fb) return;
          const heading = (panel.querySelector("h3") || {}).textContent || "a panel";
          let anyCorrect = false;
          const verdicts = [];
          opts.forEach((b) => {
            b.click(); confirm.click();
            const ok = /fb--ok/.test(fb.className);
            verdicts.push(ok);
            if (ok) anyCorrect = true;
          });
          found.push({ heading: heading.trim(), options: opts.length,
            correct: verdicts.filter(Boolean).length, anyCorrect: anyCorrect });
        });
        return { found: found, t: window.__FSCticket() };
      });
      const label = out.t.track + " ticket " + sl + " (" + out.t.fault + ")";
      out.found.forEach((f) => {
        panels++;
        if (!f.anyCorrect) {
          problems.push(label + ': the "' + f.heading + '" control has ' + f.options +
            " options and not one of them grades correct, so this control cannot be answered " +
            "and the step it gates cannot be finished.");
        } else if (f.correct > 1) {
          problems.push(label + ': the "' + f.heading + '" control accepts ' + f.correct +
            " of its " + f.options + " options, so it is not discriminating between them.");
        }
      });
    }
  }
  if (!panels) {
    problems.push("No button controls were found on any ticket, so this check exercised nothing.");
  }
  return { covered, expected: ctx.inv.ticketExercises, problems,
    notes: covered + " tickets checked, " + panels + " button controls driven option by option" };
});

/* ---- The route page agrees with the pages it links to ----

   The same map on the other build told a student that objective 1.3 held
   five tickets when the page offered thirteen, because the map and the page
   filtered a split track two different ways and both looked reasonable in
   isolation. A map that confidently reports the wrong number is worse than
   no map, because a student trusts it and stops early.

   So this follows every link the map renders, opens it, and compares the
   number the map advertised against the number of tickets the page actually
   put in its dropdown. Then it checks that every sub-objective in the
   syllabus has a row, since a map that quietly omits an objective is the
   other half of the same fault. */
/* ---- The bench: the picture and the list say the same thing ----

   The domain 4 tracks put an object in front of the student, and an object
   raises failures no other check on this build can see. Four of them, and
   every one has a precedent somewhere in this codebase:

     - The faulty part is drawn exactly like the other five, so the picture
       carries no information and the student is reading prose with a
       decoration beside it.
     - Two parts carry the same note, which means the question has two right
       answers and nothing separates them. This is the "indistinguishable
       twins" fault the drills check already refuses, in a new place.
     - A part's note says nothing is wrong with it AND it is the answer, or
       says something is wrong with it AND it is not. Either way the written
       evidence contradicts the marking, and the student who read carefully
       is the one who gets it wrong.
     - A button that does not respond, so the note is unreachable and the
       only route to the answer is the picture — which is exactly the route
       a student with damaged sight does not have.

   The last one is why this drives the page rather than reading the module.
   Every other property here could be checked in node; whether the button
   works could not, and that is the one that fails the people this was built
   for. */
check("bench", "the object in the room says what the marking says", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0, benches = 0;
  const mod = await import("../assets/bench.js");
  const faultsByKey = new Map();
  const tick = await import("../assets/ticket.js");
  Object.keys(tick.TRACKS).forEach((k) => {
    (tick.TRACKS[k].faults || []).forEach((f) => faultsByKey.set(f.key, f));
  });

  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket" || mod.BENCH_TRACKS.indexOf(u.key) === -1) continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(200);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(160);
      covered++;
      const out = await p.evaluate(() => {
        document.querySelectorAll(".step--locked").forEach((s) => s.classList.remove("step--locked"));
        if (!window.__FSCmodel) return { err: "no __FSCmodel seam — the bench did not render" };
        const m = window.__FSCmodel();
        /* Click every part button and read what came back, so "the button
           works" is measured rather than assumed. */
        const reads = [];
        document.querySelectorAll(".pbtn").forEach((b) => {
          b.click();
          const r = document.querySelector(".bench__read");
          reads.push({ part: b.getAttribute("data-part"),
            pressed: b.getAttribute("aria-pressed") === "true",
            text: r ? r.textContent.trim() : "" });
        });
        return { m: m, reads: reads,
          buttons: document.querySelectorAll(".pbtn").length };
      });
      if (out.err) { problems.push(u.key + " ticket " + sl + ": " + out.err); continue; }
      benches++;
      const m = out.m;
      const label = u.key + " ticket " + sl + " (" + m.fault + ", " + m.layout + ")";

      /* One button per part, plus the "nothing here" option. */
      if (out.buttons !== m.parts.length + 1) {
        problems.push(label + ": " + m.parts.length + " parts and " + out.buttons +
          " buttons, so something in the room cannot be looked at.");
      }
      /* Every button responds, and shows that part rather than the last one. */
      out.reads.forEach((r) => {
        if (!r.pressed) {
          problems.push(label + ': the "' + r.part + '" button did not take the selection, so ' +
            "its note is unreachable without the picture.");
        }
        if (r.text.length < 40) {
          problems.push(label + ': looking at "' + r.part + '" produced ' + r.text.length +
            " characters, which is not a description of anything.");
        }
      });
      /* The faulty part is drawn differently from the other five. */
      if (m.target !== "none") {
        const hit = m.parts.filter((x) => x.key === m.target)[0];
        if (!hit) {
          problems.push(label + ': the answer is "' + m.target + '", which is not in the room.');
        } else {
          const others = m.parts.filter((x) => x.key !== m.target).map((x) => x.color);
          if (others.indexOf(hit.color) !== -1) {
            problems.push(label + ": the faulty part is drawn the same colour as something that " +
              "is fine, so the picture carries no information the list does not already have.");
          }
        }
      }
      /* No two parts read the same, and the notes agree with the marking. */
      const seen = new Map();
      m.parts.forEach((x) => {
        if (seen.has(x.note)) {
          problems.push(label + ': "' + x.key + '" and "' + seen.get(x.note) +
            '" carry the same note, so the question has two answers and nothing separates them.');
        }
        seen.set(x.note, x.key);
        /* "Nothing wrong with it" is how a healthy part is written on this
           bench, so a part that says it cannot also be the answer. */
        const clean = /nothing wrong with it|nothing to catch|which is the only distance/i.test(x.note);
        if (clean && x.key === m.target) {
          problems.push(label + ': "' + x.key + '" is the answer and its note says there is ' +
            "nothing wrong with it. A student who read it carefully is the one who gets this wrong.");
        }
      });
      /* And the module and the page agree about where the answer is. */
      const f = faultsByKey.get(m.fault);
      if (f && mod.locateTarget(f) !== m.target) {
        problems.push(label + ": the page says the answer is " + m.target +
          " and the module says " + mod.locateTarget(f) + ".");
      }
    }
  }
  if (!benches) {
    problems.push("No bench rendered on any ticket, so this check exercised nothing.");
  }
  return { covered, expected: covered || 1, problems,
    notes: benches + " benches driven, every part clicked and read" };
});

/* ---- The screens: written is not the same as rendered ----

   The registry proves a screen EXISTS for every fault whose evidence is a
   page. It cannot prove any page draws it, and that distinction is not
   academic: twelve screens for 1.4 and 3.1 were written, filed under the
   right keys, passed the registry — and were unreachable, because the Windows
   track has its own step three rather than sharing the reading tracks' one,
   and only the shared one had been wired. The registry said yes and the
   student saw nothing.

   So this drives the page. It runs every instrument on every ticket that
   should have a screen and requires the window to appear, carry the app name
   the module says, and mark exactly one row as the evidence. It also
   requires screens NOT to appear where none is meant, because a screen on
   the wrong instrument would hand over which instrument was right. */
check("screens", "a drawn page appears where one is meant, and nowhere else", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0, drawn = 0;
  const mod = await import("../assets/screens.js");
  const want = new Set(mod.screenKeys());
  const seen = new Set();

  for (const [, u] of ctx.inv.list) {
    if (u.kind !== "ticket") continue;
    const href = "/index.html?ex=" + encodeURIComponent(u.id) +
      (u.obj ? "&obj=" + encodeURIComponent(u.obj) : "");
    await p.goto(ctx.url(href), { waitUntil: "networkidle" });
    await p.waitForTimeout(180);
    const slots = await p.$$eval("#slotSelect option", (os) => os.map((o) => o.value));
    for (const sl of slots) {
      await p.selectOption("#slotSelect", sl); await p.waitForTimeout(70);
      covered++;
      const out = await p.evaluate(() => {
        /* Run every instrument, then unlock — in that order, because grading
           re-runs the gate logic and re-locks what was opened. */
        document.querySelectorAll(".tests .test .btn").forEach((b) => b.click());
        document.querySelectorAll(".step--locked").forEach((s) => {
          s.classList.remove("step--locked");
        });
        const wins = [...document.querySelectorAll(".screen")];
        return {
          fault: window.__FSCticket().fault,
          count: wins.length,
          apps: wins.map((w) => (w.querySelector(".screen__app") || {}).textContent || ""),
          marked: wins.map((w) => w.querySelectorAll(".screen__row--mark, [data-bad]").length),
          looks: [...document.querySelectorAll(".screen__look")].length
        };
      });
      const label = u.key + " ticket " + sl + " (" + out.fault + ")";
      const expected = want.has(out.fault);
      if (expected) {
        seen.add(out.fault);
        if (!out.count) {
          problems.push(label + ": screens.js draws a page for this fault and the ticket " +
            "rendered none, so the screen is written and unreachable.");
          continue;
        }
        drawn++;
        const named = mod.screenFor(out.fault).app;
        if (out.apps[0] !== named) {
          problems.push(label + ': the window is titled "' + out.apps[0] + '" and the module ' +
            'says "' + named + '" — the page is drawing a different screen from the one filed ' +
            "against this fault.");
        }
        if (!out.marked[0]) {
          problems.push(label + ": the screen rendered with nothing marked as the evidence, so " +
            "it is a picture of a settings page rather than a reading.");
        }
        if (out.looks !== out.count) {
          problems.push(label + ": " + out.count + " screen(s) and " + out.looks +
            " instruction line(s) — a screen with no line under it is decoration.");
        }
      } else if (out.count) {
        problems.push(label + ": a screen was drawn for a fault that has none filed, which " +
          "means it belongs to a different ticket and is being shown against this one.");
      }
      if (out.count > 1) {
        problems.push(label + ": " + out.count + " screens drawn at once. Only the isolating " +
          "instrument opens one — more than that tells the student which instrument was right.");
      }
    }
  }
  /* Every screen in the module has to have been reached by something. */
  [...want].filter((k) => !seen.has(k)).forEach((k) => {
    problems.push('the screen for "' + k + '" was never reached by any ticket in the sweep, so ' +
      "nothing in the build shows it to a student.");
  });
  return { covered, expected: covered || 1, problems,
    notes: drawn + " screens drawn and read across " + covered + " tickets, " +
      want.size + " in the module" };
});

check("route", "the map's numbers are the page's numbers", async (ctx) => {
  const p = await ctx.page();
  const problems = []; let covered = 0;
  await p.goto(ctx.url("/path.html"), { waitUntil: "networkidle" });
  await p.waitForTimeout(200);
  const route = await p.evaluate(() => (window.__FSCroute ? window.__FSCroute() : null));
  if (!route) throw new Error("route: path.html exposed no __FSCroute seam, so nothing here " +
    "can compare the map against the pages. Either the page failed to load or the seam is gone.");

  const wantObjectives = new Set();
  for (const [, u] of ctx.inv.list) {
    if (u.kind === "ticket" && u.obj) wantObjectives.add(u.obj);
  }
  /* Rows that are deliberately not against a number — the mixed track, whose
     whole design is that it does not tell you which domain you are in — are
     still rows on this page, so they are counted rather than excused. What
     the check will not accept is an exercise that fell off the numbered map
     by accident: the seam says which is which, and an undeclared one fails
     here rather than sitting quietly in a section headed "Not on the map". */
  const loose = await p.evaluate(() => (window.__FSCloose ? window.__FSCloose() : null));
  if (!loose) throw new Error("route: path.html exposed no __FSCloose seam, so an exercise that " +
    "fell off the numbered map would be counted as an objective missing from the page.");
  const stray = loose.filter((x) => !x.deliberate);
  stray.forEach((x) => {
    problems.push('exercise "' + x.id + '" carries no sub-objective the syllabus knows and is ' +
      "not marked `unnumbered`, so it is off the numbered map by accident. Either tag it with " +
      "its objectives or say in the syllabus that being unnumbered is the point of it.");
  });
  const rowsRendered = await p.$$eval(".step-row", (ns) => ns.length);
  const rowsWanted = route.length + loose.length;
  if (rowsRendered !== rowsWanted) {
    problems.push("The map rendered " + rowsRendered + " rows for " + route.length +
      " sub-objectives and " + loose.length + " unnumbered exercise(s), which wanted " +
      rowsWanted + ". At least one exercise is on the route and not on the page.");
  }
  for (const obj of wantObjectives) {
    if (!route.some((s) => s.obj === obj)) {
      problems.push("objective " + obj + " has tickets behind it and no row on the route, so a " +
        "student working down the map would never meet them.");
    }
  }

  /* Follow every link and count what the page offers. The unnumbered rows
     are followed with the rest: they are off the numbered map, not off the
     page, and a row promising twelve tickets that opens on a track offering
     none is the same defect whether or not it has a number beside it. */
  const seen = new Set();
  for (const step of route.concat([{ exercises: loose }])) {
    for (const ex of step.exercises) {
      if (seen.has(ex.href)) continue;
      seen.add(ex.href);
      await p.goto(ctx.url("/" + ex.href), { waitUntil: "networkidle" });
      await p.waitForTimeout(120);
      /* A ticket page counts its dropdown; a drill page has no dropdown and
         reports its total through its own seam. Asking the wrong one would
         return zero and read as "the map links to an empty page". */
      const offered = ex.href.indexOf("drill.html") === 0
        ? await p.evaluate(() => (window.__FSCdrill ? window.__FSCdrill().total : 0))
        : await p.$$eval("#slotSelect option", (os) => os.length);
      covered++;
      if (!offered) {
        problems.push(ex.href + ": the map links here and the page offers no tickets at all.");
      } else if (offered !== ex.total) {
        problems.push(ex.href + ": the map says " + ex.total + " tickets and the page offers " +
          offered + ". A student trusts the map and stops " +
          (ex.total < offered ? "early" : "short of what is there") + ".");
      }
    }
  }
  if (!covered) problems.push("The route rendered no links at all, so this check exercised nothing.");
  return { covered, expected: seen.size || 1, problems,
    notes: covered + " route links followed and counted against the page, " +
      route.length + " sub-objectives on the map" };
});

/* ------------------------------------------------------------------ */
/* The runner.                                                         */
/* ------------------------------------------------------------------ */
if (ARGS.includes("--list")) {
  CHECKS.forEach((c) => console.log("  " + c.name + " — " + c.what));
  process.exit(0);
}
const unknownOnly = ONLY.filter((n) => !CHECKS.some((c) => c.name === n));
if (unknownOnly.length) {
  console.error("No such check: " + unknownOnly.join(", ") + "\nTry --list.");
  process.exit(2);
}

/* Loaded here rather than at the top so --list works on a bare checkout.
   The site itself has no dependencies and is not going to acquire any — it
   is static files somebody uploads — so the browser this needs is declared
   in verify/package.json and nowhere else. */
let chromium;
try { ({ chromium } = await import("playwright")); }
catch {
  console.error("This needs Playwright, which the site itself does not.\n" +
    "  cd verify && npm install\n" +
    "Then run it again from the top of the repo: node verify/verify.mjs");
  process.exit(2);
}

const server = await serve();
const launch = { args: ["--headless=new", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] };
/* Use the pre-installed browser when there is one, and Playwright's own
   otherwise, so this runs on a plain machine as well as on a build box. */
const { existsSync } = await import("node:fs");
if (existsSync(BROWSER)) launch.executablePath = BROWSER;
const browser = await chromium.launch(launch);

const pageErrors = [];
const ctx = {
  inv: inventory(),
  url: (p) => "http://127.0.0.1:" + server.port + p,
  page: async (opts) => {
    const p = await browser.newPage({
      viewport: { width: (opts && opts.width) || 1300, height: (opts && opts.height) || 1200 },
      colorScheme: (opts && opts.colorScheme) || "light" });
    p.on("pageerror", (e) => pageErrors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" && !/favicon/.test(m.text())) pageErrors.push(m.text());
    });
    return p;
  }
};

console.log("Field Service Center — verifying");
console.log("  " + ctx.inv.ticketExercises + " tickets and " + ctx.inv.distinctDrill +
  " drill questions in " + ctx.inv.units + " units \u2014 " + ctx.inv.tracks + " tracks, " +
  ctx.inv.subjects + " drill subjects, " + ctx.inv.objectives + " objectives");
console.log("  plus a " + ctx.inv.drawnDrill + "-question mixed sitting, drawn from those " +
  ctx.inv.subjects + " subjects rather than added to them");
if (ONLY.length) console.log("  --only: running " + ONLY.join(", ") + " and nothing else");
console.log("");

const results = [];
for (const c of CHECKS) {
  if (ONLY.length && !ONLY.includes(c.name)) {
    results.push({ name: c.name, skipped: true });
    continue;
  }
  const t0 = Date.now();
  let r;
  try { r = await c.fn(ctx); }
  catch (e) { r = { threw: e.message }; }
  const secs = ((Date.now() - t0) / 1000).toFixed(0) + "s";

  /* A check that threw, returned nothing, or covered less than it expected,
     FAILS — no matter how few problems it found. */
  let verdict = "PASS", why = "";
  if (r.threw) { verdict = "ERROR"; why = r.threw; }
  else if (typeof r.covered !== "number" || typeof r.expected !== "number") {
    verdict = "ERROR"; why = "the check reported no coverage, so its result cannot be trusted";
  } else if (r.covered < r.expected) {
    verdict = "FAIL";
    why = "covered " + r.covered + " of an expected " + r.expected +
      " — it did not check everything it was supposed to";
  } else if (r.problems && r.problems.length) {
    verdict = "FAIL"; why = r.problems.length + " problem" + (r.problems.length === 1 ? "" : "s");
  }
  results.push({ name: c.name, verdict, why, r, secs });
  console.log(verdict.padEnd(6) + c.name.padEnd(14) + secs.padStart(5) + "  " +
    (r.notes || why || ""));
  if (verdict !== "PASS") {
    if (why && r.notes) console.log("        " + why);
    (r.problems || []).slice(0, 12).forEach((x) => console.log("        - " + x));
    if ((r.problems || []).length > 12) {
      console.log("        - ...and " + (r.problems.length - 12) + " more");
    }
  }
}

if (pageErrors.length) {
  console.log("\nJavaScript errors on the pages (" + pageErrors.length + "):");
  [...new Set(pageErrors)].slice(0, 10).forEach((e) => console.log("  - " + e.slice(0, 150)));
}

await browser.close();
server.close();

const failed = results.filter((x) => x.verdict && x.verdict !== "PASS");
const skipped = results.filter((x) => x.skipped);
const ran = results.filter((x) => x.verdict).length;
const notRun = CHECKS.length - ran;
console.log("");
if (failed.length) {
  console.log(failed.length + " of the " + ran + " checks that ran failed: " +
    failed.map((f) => f.name).join(", "));
} else if (pageErrors.length) {
  console.log("Every check passed, but the pages threw " + pageErrors.length +
    " JavaScript errors. That is a failure.");
} else {
  /* Say plainly how many did NOT run. "All checks passed" over a filtered
     run is the same kind of sentence this whole file exists to stop. */
  console.log(ran + " of " + CHECKS.length + " checks ran, and all of them passed." +
    (notRun ? " " + notRun + " did NOT run, filtered out by --only, so this is not a " +
      "clean bill of health for the build." : ""));
}
process.exit(failed.length || pageErrors.length ? 1 : 0);
