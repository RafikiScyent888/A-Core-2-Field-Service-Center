/* =====================================================================
   Drill subjects — 3.0 Software Troubleshooting and 4.0 Operational
   Procedures

   Four subjects. Domain 4 is the one students revise last and the one where
   the answers are recall rather than reasoning: what a change record has to
   contain, which extinguisher, how long a record may be kept. A ticket can
   teach the judgement; it cannot make somebody know the list.
   ===================================================================== */

/* ---------------------------------------------------------------------
   4.3 — Backup and recovery
   --------------------------------------------------------------------- */
const BACKUP = {
  key: "backupdrill",
  label: "Backup and recovery",
  objs: ["4.3"],
  blurb: "Sixteen terms, and one sentence underneath all of them: nobody wants a backup, they " +
    "want a RESTORE, and the backup is only the half you can watch happening.",
  identifyAsk: "Which one is this?",
  hint: "For each of these ask what it costs and what it protects against. Two schemes that " +
    "both restore everything can differ by hours on the day it matters.",
  asks: [
    { field: "kind", rowLabel: "What kind of thing it is",
      label: "What kind of thing it is",
      ask: function (i) { return "What kind of thing is " + i.label + "?"; } },
    { field: "means", rowLabel: "What it means",
      label: "What it means",
      ask: function (i) { return "What does " + i.label + " mean?"; } },
    { field: "costs", rowLabel: "What it costs",
      label: "What it costs",
      ask: function (i) { return "What does " + i.label + " cost?"; } },
    { field: "prevents", rowLabel: "The failure it addresses",
      label: "The failure it addresses",
      ask: function (i) { return "Which failure does " + i.label + " address?"; } }
  ],
  items: [
    { key: "full", label: "Full backup", kind: "A backup method",
      means: "Every selected file, every time, independent of any other copy",
      costs: "The most space and the longest backup window, and the shortest restore",
      prevents: "A restore that depends on a chain of other copies being intact",
      oneLine: "everything, every time" },
    { key: "incremental", label: "Incremental backup", kind: "A backup method",
      means: "Only what changed since the last backup of any kind",
      costs: "The least space and the shortest window, and the longest and most fragile restore",
      prevents: "Long nightly backup windows on a large data set",
      oneLine: "only what changed since the last backup" },
    { key: "differential", label: "Differential backup", kind: "A backup method",
      means: "Everything that changed since the last FULL backup, growing each night",
      costs: "More space each night, and a restore needing only the full and the latest one",
      prevents: "The long chain a run of incrementals builds",
      oneLine: "everything changed since the last full" },
    { key: "synthetic", label: "Synthetic full", kind: "A backup method",
      means: "A full copy assembled at the destination from a full plus the increments after it",
      costs: "Processing at the destination, and nothing extra from the machines being backed up",
      prevents: "Taking a full backup across a link or a window that cannot carry one",
      oneLine: "a full built from the pieces at the far end" },
    { key: "snapshot", label: "Snapshot", kind: "A point-in-time copy, not a backup",
      means: "A frozen view of a volume at one instant, usually on the same storage",
      costs: "Very little, and it dies with the storage it lives on",
      prevents: "A bad change made minutes ago — and nothing at all about losing the storage",
      oneLine: "a point in time on the same storage" },
    { key: "image", label: "Image backup", kind: "A backup method",
      means: "The whole disk including the operating system and applications, not just the files",
      costs: "Space, and a restore that puts a working machine back rather than files",
      prevents: "Rebuilding a machine from nothing and reinstalling everything by hand",
      oneLine: "the whole machine, not the files" },
    { key: "filelevel", label: "File-level backup", kind: "A backup method",
      means: "The selected files and folders, without the operating system around them",
      costs: "Less space, and a machine rebuild before anything can be restored to it",
      prevents: "Losing documents — and it does nothing about losing the machine",
      oneLine: "the files, without the machine" },
    { key: "threetwoone", label: "3-2-1", kind: "A rule of thumb",
      means: "Three copies, on two kinds of media, one of them off site",
      costs: "The off-site copy, which is the part that gets left out",
      prevents: "One event in one building reaching every copy at once",
      oneLine: "three copies, two media, one off site" },
    { key: "gfs", label: "Grandfather-father-son", kind: "A rotation scheme",
      means: "Daily, weekly and monthly sets kept for different lengths of time",
      costs: "Enough media to actually hold three generations, which is where it usually fails",
      prevents: "Discovering a problem that began months ago with nothing old enough to restore",
      oneLine: "daily, weekly and monthly generations" },
    { key: "rpo", label: "RPO", kind: "A target the business sets",
      means: "How much work the business can afford to lose, expressed as time",
      costs: "More frequent copies as it shortens",
      prevents: "Backing up nightly when the business cannot afford to lose an afternoon",
      oneLine: "how much data you can afford to lose" },
    { key: "rto", label: "RTO", kind: "A target the business sets",
      means: "How long the business can be stopped before the loss is unacceptable",
      costs: "Faster restore paths as it shortens — usually the expensive part",
      prevents: "A perfect off-site backup that takes thirty hours to bring back",
      oneLine: "how long you can be stopped" },
    { key: "retention", label: "Retention", kind: "A policy setting",
      means: "How long a copy is kept before it is overwritten",
      costs: "Storage, in direct proportion",
      prevents: "A deletion noticed in August against a copy overwritten in May",
      oneLine: "how long copies are kept" },
    { key: "offsite", label: "Off-site copy", kind: "A placement rule",
      means: "At least one copy somewhere the building's own disasters cannot reach",
      costs: "Bandwidth or courier, and the discipline to keep doing it",
      prevents: "Fire, flood and theft taking every copy together",
      oneLine: "a copy in another building" },
    { key: "immutable", label: "Immutable or air-gapped copy", kind: "A placement rule",
      means: "A copy that cannot be altered or deleted, by anybody, for a set period",
      costs: "Storage that cannot be reclaimed early, and a little inconvenience",
      prevents: "Ransomware encrypting the backups along with everything else it could write to",
      oneLine: "a copy nothing can overwrite" },
    { key: "restoretest", label: "Restore test", kind: "A practice, not a technology",
      means: "Actually bringing something back, on a schedule, and timing it",
      costs: "A few hours a quarter",
      prevents: "Four years of successful jobs and a first restore that fails on a corrupt catalogue",
      oneLine: "proving the restore works" },
    { key: "quiesced", label: "Application-consistent backup", kind: "A backup property",
      means: "The application is paused or flushed so the copy is internally coherent",
      costs: "A moment's pause, and integration with the application",
      prevents: "Files that restore perfectly and will not load as a database",
      oneLine: "a copy taken at a coherent moment" }
  ]
};

export const OPS_SUBJECTS = [BACKUP];
