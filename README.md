# A+ Core 2 Field Service Center

Generated service calls for CompTIA A+ Core 2 (220-1202). Every one of the
book's **thirty-six sub-objectives** has tickets behind it.

A student picks an objective, then a sub-objective, then a ticket, and works
it through all six steps of CompTIA's troubleshooting methodology. Nothing is
memorisable: every ticket is generated when the page loads, from a seed, and
Shuffle rebuilds the whole track. The answers are computed from the
instruments that were actually rendered, so they stay true after a
regenerate.

Open `index.html`. There is no build step, no server requirement and no
account — progress is remembered in the browser and nowhere else.

---

## What is here

Three pages.

**`index.html` — the tickets.** Twenty tracks, 262 of them, six behind
every sub-objective that has fewer than ten of its own. Six steps of the
methodology, gated in order.

The twentieth is the **mixed** track, and it is the only exercise here that
does not tell you where to look. Every other one announces its objective in
the picker before you have read a word of the call, which is right for
learning one objective and wrong for everything else — neither a real phone
nor an exam scenario arrives labelled. Its twelve tickets each present as one
domain and live in another, and two things are graded there that are graded
nowhere else: what the call presented as, and where it actually lives. The
objective number is withheld until step five, which opens only once step four
has been answered — so the number arrives as the reward for placing it, not
as a hint before you start.

**Pictures, on the two places in Core 2 that have one.** Eighteen of the
twenty tracks have nothing to draw — a DNS resolver is not an object and a
change record is not a shape — and for a long time this build had no graphics
at all, which was right for those eighteen. Two exceptions now carry one:

*Two benches, thirty-four tickets.* Four objectives are about things you
walk up to. 4.4 and 4.5: an earth lead that reaches or does not, an
extinguisher of the right class or the wrong one, a cupboard whose shut door
is a temperature. 2.1 and 2.9: a vestibule whose interlock was switched off
because it slowed the morning queue, a camera that overwrote the evidence
before anybody asked, and — the one this objective most wants held — a
degausser that did nothing whatsoever to the solid-state drives it was
correctly and certifiably run against.

Each puts six to nine objects in a room, drawn in 3D, and grades a control
that exists nowhere else: *point at the one that is at fault*. On three of
those tickets the right answer is that nothing in the room is, because what
is missing is a training record, a permissions state, or a choice about a
protocol rather than a thing. That option has to be correct somewhere or it
becomes a giveaway by elimination the first time a student notices it never
is.

*The drawn Windows pages.* Forty-six of them, across every objective whose
evidence is a dialog a technician is expected to recognise on sight — 1.4,
1.6, 1.7, 2.2, 2.7, 2.11 and 3.1. Task Manager's Startup tab, a Code 10 in
Device Manager, the Services console, the Event Viewer log, the permissions
dialog, an extension's site access, a certificate warning. The tab strip, the
breadcrumb, the table, and the one row that is the evidence.

The rule that decides which tickets get one is written per OBJECTIVE rather
than per track, and 2.5 is why: it shares a track with 2.11 and is six phone
calls and a person at a reception desk. There is nothing to draw for a
vishing call, and a rule stated per track would have forced six invented
screens onto tickets that are better without them.

**Both are drawn, not photographed, and for this audience that is the better
answer rather than the cheaper one.** A screenshot is a picture of text — it
does not reflow at 400% zoom, it reads as nothing to a screen reader, its
contrast is whatever Microsoft chose rather than the 7:1 this build holds
itself to, and it cannot follow the theme. Drawn in HTML the same page is
live text in the page's own tokens. The 3D view is the same bargain from the
other side: every part is an ordinary labelled focusable button with its own
written description before any WebGL runs, so turning the graphics off costs
you the picture and nothing else.

**`drill.html` — the drills.** Thirty-six subjects, 2,523 questions — one
subject per sub-objective, with no sharing. Plus a **mixed sitting** of 72,
drawn from those thirty-six rather than added to them, with nothing saying
which is which: being told "this is a malware question" hands over the half
of the work that separates malware from a permissions problem in the first
place. Its 72 are counted separately everywhere they are reported, because a
total that quietly includes its own repeats overstates the build. That last part is deliberate:
the route page reports one number per row, and a subject shared between
three objectives reported one number that meant a third as much for each
of them. A ticket
teaches a student to work a call and assumes the recall; these are the
recall. Nothing here is a question bank either: each subject is a table of
items, and the questions are derived from it two ways round — show the
attributes and ask for the name, or name it and ask for one attribute. Every
wrong option is another real item from the same subject, so a student is
always choosing between things that exist. An attribute is only asked about
when at least three distinct answers exist across the subject, because a
field that is yes on some and no on the rest is a coin toss wearing the
clothes of a question.

**`path.html` — the route through.** Every sub-objective in the order the
book numbers them, what exercises it, how much of it you have worked, and
one button that goes to the next thing you have not finished. Nothing on it
is locked — the order is a recommendation, not a gate. Every number on it is
derived from the same function the pages themselves call.

| Domain | Objectives | Tracks |
|---|---|---|
| 1.0 Operating Systems | 1.1 – 1.11 | choosing and deploying an OS · Windows and OS troubleshooting · the command line · Windows settings and the client's network · macOS and Linux desktops · installing applications and cloud tools |
| 2.0 Security | 2.1 – 2.11 | security measures and disposal · Windows security settings and hardening · malware and its removal · wireless security and the SOHO router · social engineering and the browser · securing mobile devices |
| 3.0 Software Troubleshooting | 3.1 – 3.4 | Windows OS issues · mobile OS and application problems · mobile security faults · PC security problems |
| 4.0 Operational Procedures | 4.1 – 4.10 | documentation and change management · backup and recovery · safety and the environment · policy, licensing and conduct · scripting, remote access and AI |

Every sub-objective has both. The tickets teach the call; the drills teach
the recall the call assumes.

| Domain | Drill subjects | Questions |
|---|---|---|
| 1.0 Operating Systems | 11 | 791 |
| 2.0 Security | 11 | 762 |
| 3.0 Software Troubleshooting | 4 | 298 |
| 4.0 Operational Procedures | 10 | 672 |

The exact counts are computed by `verify/inventory.mjs`; the run banner
prints them, which is the number to trust if this table has gone stale.

## How a ticket works

Six steps, gated in order, because you cannot establish a theory before you
have identified the problem and you cannot plan a fix before you have tested
one. Each step carries a band naming the objective it sits on and what that
objective is asking of you at that moment.

Step three is a bench: a handful of instruments, of which one answers the
question and the rest return something true and irrelevant. Opening the wrong
one first costs bench time and says so — it does not take the ticket away,
because trying the wrong instrument first is what diagnosis looks like.

Step four is usually two judgements: what the evidence MEANS, and what to do
about it. On four objectives with a defined order — malware removal (2.6),
change management (4.2), safety procedures (4.4) and the response to
prohibited content (4.6) — step four is **built** instead: a pool of steps, an
ordered answer, and three verdicts. A step that must never happen fails it
outright; then missing or surplus steps; then the sequence.

Three wrong answers on any control opens a hint ladder that guides without
giving the answer. It is four rungs and it escalates:

1. where to look, naming the instruments **this track** renders;
2. the reasoning move for this kind of question — identifying a symptom,
   choosing the smallest remedy and writing a ticket are three different
   operations;
3. the reflex this fault punishes, and why it is wrong;
4. a hint written for **this scenario**, which hands over the reasoning and
   stops one step short of the conclusion.

All 262 faults carry their own fourth rung and all twenty tracks carry
their own first, and the registry check requires both, because the ladder
originally shipped with neither: its table of where-to-look was keyed by the
Core 1 track names and contained none of these, so every hint on every
question opened with "go back and read the panels above".

The drills run the same ladder in three rungs — how to sort this kind of
thing, the reasoning move for this kind of question, and then a last rung
computed from the table itself: on a name-it question it names the one or
two lines that are true of this item and of nothing else on the list. Where
that last rung would contain the answer, it is suppressed and the ladder
ends a rung shorter rather than giving the game away.

## Accessibility

Every page is checked at WCAG **AAA** — 7:1 for body text, 4.5:1 for large —
at three widths, in both themes, with the sweep calibrated on each page
against a deliberately unreadable element it must detect. That is every
ticket, every drill subject and the route page: forty-eight pages a run. Long answers render
as a wrapped radio list rather than a native select, which clips sentences at
the window edge.

## Checking it

```
node verify/verify.mjs            # everything
node verify/verify.mjs --list     # names the checks
node verify/verify.mjs --only=hints,controls
```

Thirteen checks. Exit code 0 means every check ran and every check passed; a
check that did not run counts as a failure, which is stated in the summary.

| check | what it proves |
|---|---|
| registry | the syllabus, the tracks and the faults all agree, and every fault carries every field the six steps read — including its own hint |
| contrast | AAA on every ticket exercise and the route page, three widths, both themes, with a calibration that must fire |
| ticket pages | every ticket opens and is a distinct scenario |
| answerable | every question has a correct answer that is actually reachable |
| clipping | no answer is cut off and no page scrolls sideways |
| gates | opening every wrong instrument first still opens step four |
| procedures | an ordered procedure grades, and both a forbidden step and a wrong order fail it |
| hints | four rungs appear, the first names this track, the last is this fault's, and none of them says the answer |
| deadweight | every file in `assets/` is reached from a page |
| instructor | the truth panel opens on every ticket, throws nothing, and has no empty row |
| controls | every panel of buttons has exactly one option that grades correct |
| route | the map's ticket counts are the counts the pages actually offer |
| bench | the object in the room is drawn as the marking says it is: every part clickable and readable, the faulty one drawn unlike the rest, no two parts reading the same, and no part whose note says it is fine while the marking says it is the answer |
| screens | a drawn page appears on every ticket that should have one and on no ticket that should not, titled as the module says, with exactly one row marked as the evidence — because written and reachable are different claims, and twelve screens once passed the registry while rendering nowhere |
| drills | every drill question has exactly one correct option, no two items are indistinguishable, and no rung of any ladder says the answer |

Every one of them exists because a fault of that kind shipped. Twenty tickets
with no correct answer in step five. A step-four gate that locked permanently
if you looked in the wrong place first. Choices clipped mid-sentence. A hint
ladder whose first rung named nothing. 872KB of a 3D engine nothing imported.
An instructor panel showing an approved budget and a shipping method on a call
about retention policy. Two controls on the Windows track — the scope and the
remedy — where every option came back wrong on all twelve tickets, because the
generator never set the value they were graded against.

None of those were visible to a suite that measured contrast and counted
tickets, and the last one was not visible to `answerable` either: it reads
questions, and those two are panels of buttons.

`verify/` needs Playwright; the site itself has no dependencies at all.

---

Companies, callers, asset tags and part numbers are synthetic. For
educational purposes only. Not affiliated with, endorsed by, or sponsored by
CompTIA®.
