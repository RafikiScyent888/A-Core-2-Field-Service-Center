/* =====================================================================
   Field Service Center — Core 2: the screens

   THE EXAM SHOWS YOU A DIALOG. THIS BUILD WAS DESCRIBING ONE.

   Four objectives — 1.6 Windows settings, 1.7 the client's networking,
   2.2 Windows security settings, 2.7 hardening — are about pages a
   technician is expected to recognise on sight and read correctly under
   pressure. Everything else in this build can be a text readout, because a
   DNS resolver has no appearance. These four do: the evidence is a settings
   page with one line on it that is wrong, and "the Startup apps tab shows
   nine entries" is not the same exercise as being shown nine entries and
   having to notice.

   ---------------------------------------------------------------------
   WHY THESE ARE DRAWN AND NOT PHOTOGRAPHED.

   The obvious way to close this gap is a folder of screenshots. It is the
   wrong way here, and not marginally.

   A screenshot is a picture of text. It does not reflow when the browser is
   zoomed to 400%, it reads as nothing at all to a screen reader unless
   somebody writes alt text long enough to replace it, its contrast is
   whatever Microsoft's designers chose rather than the 7:1 this build holds
   itself to, and it cannot follow the light and dark themes. Every one of
   those costs the students this was built for something real — and this
   build exists for students with damaged eyesight.

   Drawn in HTML, the same page is live text in the page's own tokens. It
   zooms, it reflows, it reads out in order, it hits AAA in both themes, and
   it is searchable. It is also honest about being a reconstruction rather
   than a photograph, which matters: a student should be learning the SHAPE
   of these pages — what lives under which heading, what a tab strip
   contains, which column tells you the thing — rather than memorising one
   Windows build's pixels.

   ---------------------------------------------------------------------
   THE RULE THESE OBEY: THE SCREEN NEVER SAYS THE ANSWER.

   A row is marked `bad` when it is the evidence, and marking it is a visual
   cue only — it is stated in the row's own text as well, and `look` is a
   sentence about where to read rather than what it says. A screen that
   captioned itself "note the paused updates" would be handing over the
   question the ticket is about to ask.
   ===================================================================== */

/* Every screen, keyed by the fault it belongs to. A fault with no entry
   simply renders no screen — most of this build has none, and that has to
   stay unremarkable rather than becoming a gap. */
const SCREENS = {

  /* ---------------- 1.7 — the client's own networking ---------------- */
  staticleft: {
    app: "Settings",
    crumb: "Network & internet › Ethernet › IP assignment",
    rows: [
      { label: "IP assignment", value: "Manual", bad: true },
      { label: "IPv4 address", value: "10.14.2.61" },
      { label: "IPv4 subnet mask", value: "255.255.255.0" },
      { label: "IPv4 gateway", value: "10.14.2.1", bad: true },
      { label: "IPv4 DNS servers", value: "10.14.2.10, 10.14.2.11" },
      { label: "DNS over HTTPS", value: "Off" }
    ],
    buttons: ["Edit", "Copy"],
    look: "Read the first row before any of the others, then read the ones that follow it as " +
      "something a person typed on a particular day rather than as something the network said."
  },
  handdns: {
    app: "Internet Protocol Version 4 (TCP/IPv4) Properties",
    chrome: "dialog",
    tabs: [{ label: "General", active: true }, { label: "Alternate Configuration" }],
    rows: [
      { label: "Obtain an IP address automatically", value: "selected" },
      { label: "Obtain DNS server address automatically", value: "not selected", bad: true },
      { label: "Preferred DNS server", value: "8.8.8.8", bad: true },
      { label: "Alternate DNS server", value: "1.1.1.1", bad: true },
      { label: "Validate settings upon exit", value: "unticked" }
    ],
    buttons: ["Advanced…", "OK", "Cancel"],
    look: "Two halves of this dialog are set differently from each other. Ask why one half was " +
      "left to the network and the other was not, and who would know the names this machine " +
      "needs to look up."
  },
  nicpowersave: {
    app: "Intel(R) Ethernet Connection Properties",
    chrome: "dialog",
    tabs: [{ label: "General" }, { label: "Advanced" }, { label: "Driver" },
      { label: "Details" }, { label: "Events" }, { label: "Power Management", active: true }],
    rows: [
      { label: "Allow the computer to turn off this device to save power", value: "ticked", bad: true },
      { label: "Allow this device to wake the computer", value: "ticked" },
      { label: "Only allow a magic packet to wake the computer", value: "unticked" }
    ],
    buttons: ["OK", "Cancel"],
    look: "This tab is three tick boxes and one of them is a permission the machine will act on " +
      "when nobody is watching. Read what it permits, and then think about when it would happen."
  },
  publicnet: {
    app: "Settings",
    crumb: "Network & internet › Ethernet › Network profile type",
    rows: [
      { label: "Public network", value: "selected", bad: true },
      { label: "Private network", value: "not selected" },
      { label: "Domain network", value: "not available — machine is domain joined" },
      { label: "Network discovery", value: "Off (set by profile)" },
      { label: "File and printer sharing", value: "Off (set by profile)" }
    ],
    buttons: ["Configure firewall and security settings"],
    look: "The top three rows are one choice, and the two under them are consequences of it " +
      "rather than separate settings. Ask which of the three this machine should be on, given " +
      "the third row."
  },
  meteredlink: {
    app: "Settings",
    crumb: "Network & internet › Ethernet › Metered connection",
    rows: [
      { label: "Metered connection", value: "On", bad: true },
      { label: "Set a data limit to help control data usage on this network", value: "not set" },
      { label: "Windows Update", value: "downloads deferred on metered connections" },
      { label: "Microsoft Store", value: "app updates paused" },
      { label: "OneDrive", value: "sync paused" }
    ],
    buttons: ["Data usage", "Edit data limit"],
    look: "One switch at the top, and three lines under it describing what other things do about " +
      "it. Those three are not faults with those things."
  },
  oldproxy: {
    app: "Settings",
    crumb: "Network & internet › Proxy",
    rows: [
      { label: "Automatically detect settings", value: "Off" },
      { label: "Use setup script", value: "Off" },
      { label: "Use a proxy server", value: "On", bad: true },
      { label: "Address", value: "proxy-old.internal", bad: true },
      { label: "Port", value: "8080" },
      { label: "Don't use the proxy server for local addresses", value: "ticked" }
    ],
    buttons: ["Edit", "Save"],
    look: "Read the address rather than the switch. The switch tells you a proxy is configured; " +
      "the address tells you which one, and whether anybody has tried reaching it lately."
  },

  /* ---------------- 1.6 — Windows settings ---------------- */
  clockdrift: {
    app: "Settings",
    crumb: "Time & language › Date & time",
    rows: [
      { label: "Set time automatically", value: "Off", bad: true },
      { label: "Set time zone automatically", value: "Off" },
      { label: "Current date and time", value: "09:12, Tuesday", bad: true },
      { label: "Time zone", value: "(UTC+00:00) Dublin, Edinburgh, Lisbon, London" },
      { label: "Additional clocks", value: "none" },
      { label: "Last successful time synchronisation", value: "never on this machine", bad: true }
    ],
    buttons: ["Sync now", "Change"],
    look: "Three of these rows are about the same thing said three ways. Read the last one, then " +
      "hold the third against what the clock on your own screen says."
  },
  defaultapp: {
    app: "Settings",
    crumb: "Apps › Default apps › Choose defaults by file type",
    list: {
      columns: ["File type", "Description", "Opens with"],
      rows: [
        [".pdf", "Adobe Acrobat Document", "Microsoft Edge"],
        [".csv", "Comma Separated Values File", "Notepad"],
        [".docx", "Word Document", "Microsoft Word"],
        [".xlsx", "Excel Worksheet", "Microsoft Excel"],
        [".eml", "E-Mail Message", "Choose a default"]
      ],
      badRow: 1
    },
    buttons: ["Set default", "Reset"],
    look: "Read the third column against the second, row by row. One of these opens in something " +
      "that can display it and cannot do anything else with it."
  },
  updatepause: {
    app: "Settings",
    crumb: "Windows Update",
    rows: [
      { label: "Status", value: "Updates paused", bad: true },
      { label: "Resume updates", value: "available", bad: true },
      { label: "Last checked", value: "5 weeks ago", bad: true },
      { label: "Pause updates", value: "paused until — date has passed" },
      { label: "Active hours", value: "08:00 to 18:00" },
      { label: "Get the latest updates as soon as they're available", value: "Off" }
    ],
    buttons: ["Resume updates", "Advanced options"],
    look: "The top of this page is a state rather than a result. Read it, then read how long it " +
      "has been in that state, and ask who chose it and whether they meant it to last."
  },
  searchindex: {
    app: "Indexing Options",
    chrome: "dialog",
    rows: [
      { label: "Items indexed", value: "48,102" },
      { label: "Indexing status", value: "Indexing complete" },
      { label: "Included locations", value: "Users, Start Menu, Internet Explorer History" },
      { label: "Excluded locations", value: "D:\\Projects", bad: true },
      { label: "Index encrypted files", value: "Off" }
    ],
    buttons: ["Modify", "Advanced", "Close"],
    look: "The status line says the job finished, which is true and is not the question. Read the " +
      "two location rows against where the thing people cannot find actually lives."
  },
  sleepjob: {
    app: "Settings",
    crumb: "System › Power & battery › Screen and sleep",
    rows: [
      { label: "When plugged in, turn off my screen after", value: "15 minutes" },
      { label: "When plugged in, put my device to sleep after", value: "30 minutes", bad: true },
      { label: "Wake timers", value: "Disabled", bad: true },
      { label: "Scheduled task", value: "Backup — 02:00 daily — 'The task did not run'", bad: true },
      { label: "Task setting: Wake the computer to run this task", value: "unticked", bad: true }
    ],
    buttons: ["Additional power settings"],
    look: "Two of these rows are power settings and two are about a job that expects to run at " +
      "two in the morning. Read them together and work out what the machine is doing at 02:00."
  },
  fwinbound: {
    app: "Windows Defender Firewall with Advanced Security",
    chrome: "console",
    crumb: "Inbound Rules",
    list: {
      columns: ["Name", "Profile", "Enabled", "Action", "Local Port"],
      rows: [
        ["Core Networking — DHCP (In)", "All", "Yes", "Allow", "68"],
        ["Remote Desktop — User Mode (TCP-In)", "All", "Yes", "Allow", "3389"],
        ["File and Printer Sharing (SMB-In)", "Private", "Yes", "Allow", "445"],
        ["Site survey tool", "All", "Yes", "Allow", "Any"],
        ["Microsoft Edge (mDNS-In)", "All", "Yes", "Allow", "5353"]
      ],
      badRow: 3
    },
    buttons: ["New Rule…", "Filter by Profile", "Properties"],
    look: "Four of these have names that say who wrote them and why. Read the Profile and Local " +
      "Port columns on the one that does not, and ask what it is currently permitting."
  },

  /* ---------------- 2.2 — Windows security settings ---------------- */
  mostrestrictive: {
    app: "Advanced Security Settings for Payroll",
    chrome: "dialog",
    tabs: [{ label: "Permissions", active: true }, { label: "Share", from: true },
      { label: "Auditing" }, { label: "Effective Access" }],
    list: {
      columns: ["Type", "Principal", "Access", "Inherited from"],
      rows: [
        ["Share permission", "Finance-Staff", "Read", "—"],
        ["NTFS permission", "Finance-Staff", "Modify", "C:\\Shares"],
        ["NTFS permission", "Finance-Managers", "Full control", "C:\\Shares"],
        ["NTFS permission", "SYSTEM", "Full control", "C:\\"]
      ],
      badRow: 0
    },
    buttons: ["Add", "Remove", "View", "Effective Access"],
    look: "The first column has two different words in it and they are two different systems. " +
      "Find the rows for the same group in each, and ask which of the two a user ends up with."
  },
  inheritbroken: {
    app: "Advanced Security Settings for Contracts",
    chrome: "dialog",
    rows: [
      { label: "Owner", value: "Administrators" },
      { label: "Inheritance", value: "Disabled", bad: true },
      { label: "Enable inheritance", value: "button available", bad: true },
      { label: "Entries inherited from parent", value: "none", bad: true },
      { label: "Parent folder", value: "C:\\Shares — 6 entries, updated last month" },
      { label: "This folder", value: "3 entries, unchanged for 4 years", bad: true }
    ],
    buttons: ["Enable inheritance", "Add", "Remove"],
    look: "Two rows near the bottom describe the same tree at two different dates. Ask why one " +
      "of them has moved on and the other has not, and what the row above them explains."
  },
  uacoff: {
    app: "User Account Control Settings",
    chrome: "dialog",
    rows: [
      { label: "Notification level", value: "Never notify", bad: true },
      { label: "Notify when apps try to install software or make changes", value: "No", bad: true },
      { label: "Notify when I make changes to Windows settings", value: "No" },
      { label: "Dim my desktop when notifying", value: "not applicable at this level" },
      { label: "Secure desktop", value: "not in use at this level", bad: true }
    ],
    buttons: ["OK", "Cancel"],
    look: "This is one slider written out as rows. Read the top one, then ask what a program " +
      "started by a user can now do without anything appearing on the screen."
  },
  guestenabled: {
    app: "Local Users and Groups",
    chrome: "console",
    crumb: "Users",
    list: {
      columns: ["Name", "Full Name", "Description", "Status"],
      rows: [
        ["Administrator", "", "Built-in account for administering", "Disabled"],
        ["DefaultAccount", "", "A user account managed by the system", "Disabled"],
        ["Guest", "", "Built-in account for guest access", "Enabled"],
        ["m.doyle", "Marie Doyle", "Reception", "Enabled"],
        ["WDAGUtilityAccount", "", "A user account managed by Defender", "Disabled"]
      ],
      badRow: 2
    },
    buttons: ["New User…", "Properties", "Delete"],
    look: "Read the Status column top to bottom and notice which built-in accounts do not match " +
      "the others. Then read the Full Name column and ask which of these is a person."
  },
  nokeyrecovery: {
    app: "Certificates — Current User",
    chrome: "console",
    crumb: "Personal › Certificates",
    list: {
      columns: ["Issued To", "Issued By", "Expiry", "Intended Purposes"],
      rows: [
        ["t.hargreaves", "CONTOSO-CA", "expired 14 months ago", "Encrypting File System"],
        ["t.hargreaves", "CONTOSO-CA", "valid", "Client Authentication"],
        ["CONTOSO-CA", "CONTOSO-CA", "valid", "All"]
      ],
      badRow: 0
    },
    rows: [
      { label: "Recovery agent configured", value: "None", bad: true },
      { label: "Certificate backed up", value: "No record", bad: true },
      { label: "Profile", value: "rebuilt 3 weeks ago", bad: true }
    ],
    buttons: ["Export…", "Import…", "Properties"],
    look: "Read the Intended Purposes column against the Expiry column, then read the three lines " +
      "under the list. One of those three explains why this cannot simply be renewed."
  },
  unencryptedmedia: {
    app: "Manage BitLocker",
    chrome: "dialog",
    list: {
      columns: ["Drive", "Type", "Protection", "Method"],
      rows: [
        ["C:", "Operating system drive", "On", "XTS-AES 128"],
        ["D:", "Fixed data drive", "On", "XTS-AES 128"],
        ["E:", "Removable data drive", "Off", "—"]
      ],
      badRow: 2
    },
    rows: [
      { label: "BitLocker To Go policy", value: "Not configured", bad: true },
      { label: "Write access to unprotected removable drives", value: "Allowed", bad: true }
    ],
    buttons: ["Turn on BitLocker", "Back up your recovery key"],
    look: "The list says what is protected and the two lines under it say what the estate " +
      "REQUIRES. Read the Type column on the row that differs, and ask where that drive goes."
  },

  /* ---------------- 2.7 — hardening ---------------- */
  nolockout: {
    app: "Local Group Policy Editor",
    chrome: "console",
    crumb: "Computer Configuration › Windows Settings › Security Settings › Account Lockout Policy",
    list: {
      columns: ["Policy", "Security Setting"],
      rows: [
        ["Account lockout duration", "Not Applicable"],
        ["Account lockout threshold", "0 invalid logon attempts"],
        ["Allow Administrator account lockout", "Disabled"],
        ["Reset account lockout counter after", "Not Applicable"]
      ],
      badRow: 1
    },
    buttons: ["Properties", "Help"],
    look: "Three of these four say they do not apply, and one of them is the reason the other " +
      "three do not. Read what a threshold of zero means before assuming it means none."
  },
  sessionopen: {
    app: "Local Group Policy Editor",
    chrome: "console",
    crumb: "Computer Configuration › … › Interactive logon",
    list: {
      columns: ["Policy", "Security Setting"],
      rows: [
        ["Machine inactivity limit", "0 seconds"],
        ["Do not require CTRL+ALT+DEL", "Not Defined"],
        ["Prompt user to change password before expiration", "5 days"],
        ["Number of previous logons to cache", "10 logons"]
      ],
      badRow: 0
    },
    rows: [
      { label: "Screen saver timeout (user policy)", value: "Not configured", bad: true },
      { label: "On resume, display logon screen", value: "Not configured" }
    ],
    buttons: ["Properties", "Help"],
    look: "The top row is a number of seconds and one of the values a number can take here means " +
      "something other than a duration. Read it, then read the two lines below the list."
  },
  sharedadminpw: {
    app: "Local Users and Groups",
    chrome: "console",
    crumb: "Groups › Administrators › Members",
    list: {
      columns: ["Member", "Type", "Source", "Password last set"],
      rows: [
        ["CONTOSO\\Domain Admins", "Group", "Domain", "—"],
        [".\\svc-image", "User", "Local", "3 years ago"],
        [".\\localadmin", "User", "Local", "3 years ago"],
        ["CONTOSO\\j.pereira", "User", "Domain", "41 days ago"]
      ],
      badRow: 2
    },
    rows: [
      { label: "Local account present on", value: "every machine imaged from this build", bad: true },
      { label: "LAPS or equivalent", value: "not deployed", bad: true }
    ],
    buttons: ["Add…", "Remove", "Properties"],
    look: "Read the Source and Password last set columns together, then read the first line under " +
      "the list. The question is not whether this account is strong — it is how many doors it opens."
  },
  autorunon: {
    app: "Settings",
    crumb: "Bluetooth & devices › AutoPlay",
    rows: [
      { label: "Use AutoPlay for all media and devices", value: "On", bad: true },
      { label: "Removable drive", value: "Open folder to view files (File Explorer)", bad: true },
      { label: "Memory card", value: "Open folder to view files (File Explorer)" },
      { label: "Camera", value: "Import photos and videos" },
      { label: "Group Policy: Turn off Autoplay", value: "Not configured", bad: true }
    ],
    buttons: ["Reset all defaults"],
    look: "The top switch and the bottom line are the same setting from two directions, and one " +
      "of them can override the other. Ask what the machine does the instant something is plugged in."
  },
  bootorder: {
    app: "UEFI Setup — Boot",
    chrome: "console",
    crumb: "Boot › Boot Option Priorities",
    list: {
      columns: ["#", "Device", "Notes"],
      rows: [
        ["1", "USB Hard Disk", "if present"],
        ["2", "USB CD/DVD", "if present"],
        ["3", "Windows Boot Manager", "internal NVMe"],
        ["4", "Network (PXE) IPv4", "enabled"]
      ],
      badRow: 0
    },
    rows: [
      { label: "Secure Boot", value: "Disabled", bad: true },
      { label: "Setup (BIOS) password", value: "Not set", bad: true }
    ],
    buttons: ["Save & Exit", "Discard"],
    look: "Read the order first and ask what the machine reaches for before its own disk. Then " +
      "read the two lines underneath and ask who can change that order."
  },
  /* ---------------- 1.4 and 3.1 — the Windows tools ----------------

     The objective that is most about recognising a window. Each of these is
     the page the ticket's own `tool` field already names, so the instrument
     a student picks and the page they are shown cannot drift apart. */
  startupapp: {
    app: "Task Manager",
    chrome: "console",
    tabs: [{ label: "Processes" }, { label: "Performance" }, { label: "App history" },
      { label: "Startup apps", active: true }, { label: "Users" }, { label: "Details" },
      { label: "Services" }],
    list: {
      columns: ["Name", "Publisher", "Status", "Startup impact"],
      rows: [
        ["Windows Security notification icon", "Microsoft Corporation", "Enabled", "Low"],
        ["OneDrive", "Microsoft Corporation", "Enabled", "Medium"],
        ["Vendor Sync Agent", "—", "Enabled", "High"],
        ["Realtek Audio Console", "Realtek", "Enabled", "Low"],
        ["Microsoft Teams", "Microsoft Corporation", "Disabled", "Not measured"]
      ],
      badRow: 2
    },
    buttons: ["Enable", "Disable", "Open file location"],
    look: "Sort this page in your head by the last column and read the top of it. Then read the " +
      "second column on that same line and ask whether anybody chose to put it here."
  },
  driverbad: {
    app: "Device Manager",
    chrome: "console",
    crumb: "Network adapters › Properties › Driver",
    rows: [
      { label: "Device status", value: "Windows has stopped this device because it has reported problems. (Code 43)", bad: true },
      { label: "Driver provider", value: "Vendor Inc." },
      { label: "Driver date", value: "installed 11 days ago", bad: true },
      { label: "Driver version", value: "22.140.0.4" },
      { label: "Previous version", value: "21.90.2.1 — available to roll back", bad: true },
      { label: "Digital signer", value: "Microsoft Windows Hardware Compatibility Publisher" }
    ],
    buttons: ["Update Driver", "Roll Back Driver", "Uninstall Device"],
    look: "Read the top row for what Windows is reporting, then read the two rows about dates " +
      "and versions and ask what changed on this machine recently."
  },
  diskfull: {
    app: "Settings",
    crumb: "System › Storage",
    rows: [
      { label: "Local Disk (C:) — used", value: "236 GB of 237 GB", bad: true },
      { label: "Free", value: "612 MB", bad: true },
      { label: "Temporary files", value: "41.2 GB" },
      { label: "Apps and features", value: "88.6 GB" },
      { label: "Storage Sense", value: "Off" },
      { label: "Windows Update status", value: "Couldn't install — 0x80070070" }
    ],
    buttons: ["Temporary files", "Cleanup recommendations"],
    look: "The first two rows are the same fact stated twice, and everything below them is " +
      "downstream of it. Read the last row and ask which direction the causation runs."
  },
  updateloop: {
    app: "Settings",
    crumb: "Windows Update › Update history",
    list: {
      columns: ["Update", "Status", "Date"],
      rows: [
        ["2024-?? Cumulative Update (KB5xxxxxx)", "Failed to install — 0x800f0922", "today"],
        ["2024-?? Cumulative Update (KB5xxxxxx)", "Failed to install — 0x800f0922", "yesterday"],
        ["2024-?? Cumulative Update (KB5xxxxxx)", "Failed to install — 0x800f0922", "2 days ago"],
        ["Defender definition update", "Successfully installed", "today"],
        ["Windows Malicious Software Removal Tool", "Successfully installed", "last week"]
      ],
      badRow: 0
    },
    buttons: ["Retry", "Uninstall updates"],
    look: "Read the whole list rather than the top line. Two things are happening on this " +
      "machine at once and only one of them is going wrong — and the one that is has been going " +
      "wrong the same way."
  },
  profilecorrupt: {
    app: "System Properties",
    chrome: "dialog",
    tabs: [{ label: "Computer Name" }, { label: "Hardware" }, { label: "Advanced", active: true },
      { label: "System Protection" }, { label: "Remote" }],
    crumb: "User Profiles › Settings",
    list: {
      columns: ["Name", "Size", "Type", "Status", "Modified"],
      rows: [
        ["CONTOSO\\r.mensah", "4.10 GB", "Local", "Backup", "today"],
        ["CONTOSO\\a.silva", "1.88 GB", "Local", "Local", "today"],
        ["Default Profile", "1.02 GB", "Local", "Local", "3 years ago"]
      ],
      badRow: 0
    },
    buttons: ["Change Type", "Delete", "Copy To"],
    look: "One account on this machine behaves badly and a second one on the same machine does " +
      "not. Read the Status column and ask which row is not in the state the others are."
  },
  servicedisabled: {
    app: "Services",
    chrome: "console",
    list: {
      columns: ["Name", "Status", "Startup Type", "Log On As"],
      rows: [
        ["Print Spooler", "", "Disabled", "Local System"],
        ["Workstation", "Running", "Automatic", "Network Service"],
        ["Windows Time", "Running", "Automatic (Trigger)", "Local Service"],
        ["Remote Procedure Call (RPC)", "Running", "Automatic", "Network Service"],
        ["Server", "Running", "Automatic", "Local System"]
      ],
      badRow: 0
    },
    buttons: ["Start", "Stop", "Restart", "Properties"],
    look: "Two columns matter here and they say different things. Read them together, top row " +
      "first, and ask what would have to change for the feature people are asking about to work."
  },
  pagefile: {
    app: "Virtual Memory",
    chrome: "dialog",
    crumb: "System Properties › Advanced › Performance Options › Advanced",
    rows: [
      { label: "Automatically manage paging file size for all drives", value: "unticked", bad: true },
      { label: "Drive [C:] paging file size", value: "Custom size — initial 1024 MB, maximum 1024 MB", bad: true },
      { label: "Total paging file size for all drives — recommended", value: "12278 MB", bad: true },
      { label: "Currently allocated", value: "1024 MB" },
      { label: "Installed physical memory", value: "8.00 GB" },
      { label: "Commit charge", value: "at its limit during the reported window", bad: true }
    ],
    buttons: ["Set", "OK", "Cancel"],
    look: "Three of these rows are numbers that should be read against one another rather than " +
      "on their own. Find the one Windows is asking for and the one it has been given."
  },
  devicecode10: {
    app: "Device Manager",
    chrome: "console",
    crumb: "Universal Serial Bus controllers › Properties › General",
    rows: [
      { label: "Device type", value: "Universal Serial Bus controllers" },
      { label: "Manufacturer", value: "Generic USB Device" },
      { label: "Device status", value: "This device cannot start. (Code 10)", bad: true },
      { label: "Driver", value: "installed, digitally signed, current" },
      { label: "Resources", value: "no conflicts reported" },
      { label: "Location", value: "on the front panel header" }
    ],
    buttons: ["Update Driver", "Properties", "Uninstall"],
    look: "Read the status row against the three rows under it. Windows is telling you what it " +
      "cannot do, and the rows below rule out most of the reasons a technician reaches for first."
  },
  thirdparty: {
    app: "System Configuration",
    chrome: "dialog",
    tabs: [{ label: "General" }, { label: "Boot" },
      { label: "Services", active: true }, { label: "Startup" }, { label: "Tools" }],
    rows: [
      { label: "Hide all Microsoft services", value: "ticked" },
      { label: "Services remaining after that filter", value: "6", bad: true },
      { label: "Boot mode", value: "Normal startup" },
      { label: "Behaviour in Safe Mode", value: "completely stable, every time", bad: true },
      { label: "Behaviour in Normal boot", value: "unstable within the hour, every time", bad: true }
    ],
    buttons: ["Enable all", "Disable all", "Apply"],
    look: "The two bottom rows are the same machine under two different conditions. Ask what is " +
      "loaded in one and not the other, then read the row that counts what is left after the filter."
  },
  sysfiles: {
    app: "Event Viewer",
    chrome: "console",
    crumb: "Windows Logs › System",
    list: {
      columns: ["Level", "Date and Time", "Source", "Event ID"],
      rows: [
        ["Error", "today 09:14", "Microsoft-Windows-Servicing", "4373"],
        ["Error", "yesterday 09:02", "Microsoft-Windows-Servicing", "4373"],
        ["Warning", "yesterday 08:58", "disk", "153"],
        ["Information", "yesterday 08:55", "Service Control Manager", "7040"],
        ["Error", "3 days ago 17:41", "Microsoft-Windows-Servicing", "4373"]
      ],
      badRow: 0
    },
    buttons: ["Filter Current Log…", "Find…", "Save Selected Events…"],
    look: "Read down the Source column rather than across the top row. One name appears more " +
      "than once on more than one day, and the dates say when this started."
  },
  scheduledjob: {
    app: "Task Scheduler",
    chrome: "console",
    crumb: "Task Scheduler Library › Maintenance",
    list: {
      columns: ["Name", "Status", "Triggers", "Last Run Time"],
      rows: [
        ["Nightly index rebuild", "Ready", "At 10:30 every day", "today 10:30"],
        ["Defrag", "Ready", "At 01:00 every Sunday", "last Sunday"],
        ["Log rotation", "Ready", "At 23:00 every day", "yesterday 23:00"]
      ],
      badRow: 0
    },
    rows: [
      { label: "Reported slow window", value: "10:30 to about 11:15, every weekday", bad: true },
      { label: "Task created", value: "at a desk, by an account that is not a service account", bad: true }
    ],
    buttons: ["Run", "End", "Disable", "Properties"],
    look: "Read the Triggers column against the line under the list. Two of these run when " +
      "nobody is here and one of them does not."
  },
  addincrash: {
    app: "Event Viewer",
    chrome: "console",
    crumb: "Windows Logs › Application",
    list: {
      columns: ["Level", "Source", "Faulting application", "Faulting module"],
      rows: [
        ["Error", "Application Error", "EXCEL.EXE", "vendorlink.dll"],
        ["Error", "Application Error", "EXCEL.EXE", "vendorlink.dll"],
        ["Error", "Application Error", "EXCEL.EXE", "vendorlink.dll"],
        ["Information", "Windows Error Reporting", "EXCEL.EXE", "—"]
      ],
      badRow: 0
    },
    buttons: ["Filter Current Log…", "Properties", "Attach Task To This Event…"],
    look: "The third column is the same on every line and is the thing everybody is blaming. " +
      "Read the fourth column instead, and ask whether that file shipped with the application."
  },

  /* ---------------- 2.11 — the browser ----------------

     2.5 sits on the same track and gets nothing, on purpose. A vishing call
     is a phone ringing and an impersonation is a person at a desk; there is
     no dialog to draw for either, and inventing one would be decoration on
     six tickets that are better without it. The registry rule is written per
     OBJECTIVE for exactly this reason. */
  untrusted: {
    app: "Windows protected your PC",
    chrome: "dialog",
    rows: [
      { label: "Message", value: "Microsoft Defender SmartScreen prevented an unrecognised app from starting" },
      { label: "App", value: "reader-setup-v9.exe" },
      { label: "Publisher", value: "Unknown publisher", bad: true },
      { label: "Downloaded from", value: "a search result, not the vendor's own site", bad: true },
      { label: "Digital signature", value: "none present", bad: true }
    ],
    buttons: ["Run anyway", "Don't run"],
    look: "Two of these lines are about where this file came from and who vouches for it. Read " +
      "them before you read the message at the top, which is the same on every one of these."
  },
  overpermitted: {
    app: "Extensions",
    chrome: "dialog",
    crumb: "Browser › Extensions › Details",
    rows: [
      { label: "Name", value: "Coupon Finder Plus" },
      { label: "Users", value: "2,000,000+" },
      { label: "Site access", value: "On all sites", bad: true },
      { label: "Permissions", value: "Read and change all your data on all websites", bad: true },
      { label: "Added", value: "by the user, from the store" },
      { label: "Last updated", value: "3 weeks ago, ownership changed", bad: true }
    ],
    buttons: ["Remove", "Details", "Site access"],
    look: "The middle rows say what this can reach. Hold them against what the first row " +
      "suggests it needs to do its job, and then read the last row."
  },
  realwarning: {
    app: "Your connection isn't private",
    chrome: "dialog",
    rows: [
      { label: "Error", value: "NET::ERR_CERT_AUTHORITY_INVALID", bad: true },
      { label: "Site", value: "the payroll provider, reached from a link in an email", bad: true },
      { label: "Issued to", value: "a name that is not the site's" , bad: true },
      { label: "Issued by", value: "an authority this machine does not trust", bad: true },
      { label: "How often staff see a warning here", value: "most weeks, on the internal test site" }
    ],
    buttons: ["Advanced", "Back to safety"],
    look: "The bottom row is why nobody stopped. Read the four rows above it and ask whether " +
      "this is the same page they have been dismissing, or a different one that looks like it."
  },
  syncedout: {
    app: "Settings",
    chrome: "dialog",
    crumb: "Browser › You and Google/Microsoft › Sync",
    rows: [
      { label: "Signed in as", value: "a personal address, not the work account", bad: true },
      { label: "Passwords", value: "syncing", bad: true },
      { label: "Autofill and addresses", value: "syncing" },
      { label: "History", value: "syncing" },
      { label: "Profile", value: "one profile, used for both work and personal" , bad: true },
      { label: "Managed by organisation", value: "No", bad: true }
    ],
    buttons: ["Turn off", "Manage what you sync"],
    look: "Read the first row and the last row together — they are the same fact from two ends. " +
      "Then ask where the second row's contents are being copied to."
  },
  scarepopup: {
    app: "System Alert — immediate action required",
    chrome: "dialog",
    rows: [
      { label: "Rendered by", value: "a web page, in a browser tab", bad: true },
      { label: "Claim", value: "5 viruses detected, call this number now" },
      { label: "Appearance", value: "imitates a Windows dialog, including the title bar" },
      { label: "Full screen", value: "yes, with the browser chrome hidden", bad: true },
      { label: "Windows Security says", value: "no threats found", bad: true }
    ],
    buttons: ["Call now", "Scan again"],
    look: "The first row and the last row settle this between them. One says what is drawing " +
      "this and the other says what the machine's own tooling reports."
  },
  malvert: {
    app: "Developer Tools — Network",
    chrome: "console",
    crumb: "Browser › More tools › Developer tools › Network",
    list: {
      columns: ["Name", "Domain", "Type", "Initiator"],
      rows: [
        ["article.html", "the news site the user opened", "document", "—"],
        ["bundle.js", "the news site the user opened", "script", "article.html"],
        ["tag.js", "an advertising exchange", "script", "article.html"],
        ["payload.js", "a domain registered 4 days ago", "script", "tag.js"]
      ],
      badRow: 3
    },
    buttons: ["Preserve log", "Disable cache", "Clear"],
    look: "Read the Initiator column down the list. The site the user typed loaded two things, " +
      "and one of those loaded something else again — follow that chain to the bottom."
  },

  /* ---------------- the mixed track ----------------

     Four of its twelve sit on objectives whose evidence is a page, so they
     get one. It does not leak the domain: the screen appears only after the
     isolating instrument has been run, and that instrument's own label
     already names what it looks at. */
  bandnotfault: {
    app: "Wireless adapter properties",
    chrome: "dialog",
    tabs: [{ label: "General" }, { label: "Advanced", active: true }, { label: "Driver" }],
    list: {
      columns: ["Client", "Standard supported", "Bands supported", "Associated"],
      rows: [
        ["Newer laptops (24)", "802.11ax", "2.4 and 5 GHz", "yes"],
        ["Handheld scanner A", "802.11g", "2.4 GHz only", "no"],
        ["Handheld scanner B", "802.11g", "2.4 GHz only", "no"],
        ["Access point, since the consolidation", "802.11ax", "5 GHz only", "—"]
      ],
      badRow: 3
    },
    buttons: ["Properties", "Configure"],
    look: "Read the third column down the list, including the bottom row, which is not a client. " +
      "Then ask what the two devices in the middle would have to be able to do to join."
  },
  clocknotpassword: {
    app: "Settings",
    crumb: "Time & language › Date & time",
    rows: [
      { label: "Set time automatically", value: "On" },
      { label: "Synchronising with", value: "nothing, for several weeks", bad: true },
      { label: "This machine's clock", value: "well outside the domain's tolerance", bad: true },
      { label: "Domain controller time", value: "correct" },
      { label: "Same account, another machine", value: "signs in normally", bad: true }
    ],
    buttons: ["Sync now"],
    look: "The first row says what this machine is meant to do and the second says what it has " +
      "actually been doing. Then read the last row and ask what it rules out."
  },
  diskfullnotinfection: {
    app: "Settings",
    crumb: "System › Storage",
    rows: [
      { label: "System drive free space", value: "under 200 MB", bad: true },
      { label: "Windows Update", value: "failing" },
      { label: "Applications", value: "cannot save" },
      { label: "Printing", value: "stopped" },
      { label: "Antivirus scan", value: "completed, nothing found", bad: true },
      { label: "Storage Sense", value: "Off" }
    ],
    buttons: ["Temporary files", "Cleanup recommendations"],
    look: "Rows two to four are three separate complaints and the top row would explain all " +
      "three at once. Read the fifth row and ask what it takes off the table."
  },
  unencryptednotloss: {
    app: "Manage BitLocker",
    chrome: "dialog",
    list: {
      columns: ["Item", "Encrypted", "Where it is now"],
      rows: [
        ["The laptop that was lost", "Yes", "gone"],
        ["The copy taken before the trip", "No", "on a memory stick, also gone"]
      ],
      badRow: 1
    },
    rows: [
      { label: "Estate policy", value: "full-disk encryption on all laptops — met" },
      { label: "Removable media policy", value: "none configured", bad: true }
    ],
    buttons: ["Turn on BitLocker", "Back up your recovery key"],
    look: "Two rows, and the relief everybody feels is about the first one. Read the second row " +
      "across all three columns, then read the two lines under the list."
  },

  predictable: {
    app: "Local Group Policy Editor",
    chrome: "console",
    crumb: "Computer Configuration › … › Password Policy",
    list: {
      columns: ["Policy", "Security Setting"],
      rows: [
        ["Enforce password history", "0 passwords remembered"],
        ["Maximum password age", "30 days"],
        ["Minimum password length", "8 characters"],
        ["Password must meet complexity requirements", "Enabled"],
        ["Minimum password age", "0 days"]
      ],
      badRow: 0
    },
    rows: [
      { label: "Observed pattern at the last audit", value: "Season + year, on 34 of 51 accounts", bad: true },
      { label: "Multi-factor authentication", value: "Not deployed", bad: true }
    ],
    buttons: ["Properties", "Help"],
    look: "Every row in this list is switched on or set to something, which is why nobody has " +
      "questioned it. Read the first and last rows together, then read what the audit found."
  }
};

/* The screen for a fault, or null. Most faults have none, and callers must
   handle that without leaving a frame behind — an empty window chrome sitting
   on the page reads as something that failed to load. */
export function screenFor(key) {
  return (key && SCREENS[key]) || null;
}

/* Which faults have one. Exported so the registry can hold the screens
   against the tracks that claim them rather than trusting this file. */
export function screenKeys() { return Object.keys(SCREENS); }

/* =====================================================================
   LOAD-TIME CHECKS.

   A screen is a keyed table, which is the defect family this build has been
   bitten by more than any other: an entry filed under a key nothing uses
   never appears, and nothing says so. These catch the two ways that happens
   from inside this file; the verifier holds the keys against the real fault
   lists, which this file cannot see without importing four tracks.
   ===================================================================== */
Object.keys(SCREENS).forEach(function (k) {
  var s = SCREENS[k];
  if (!s.app || !String(s.app).trim()) {
    throw new Error('screens: "' + k + '" has no `app`, so its window has no title and a ' +
      "student cannot tell which page they are looking at — which is most of the exercise.");
  }
  if (!s.look || String(s.look).trim().length < 40) {
    throw new Error('screens: "' + k + '" has no usable `look` line. The screen is evidence and ' +
      "the line under it says where to read; without it the page is decoration.");
  }
  var rows = s.rows || [], list = s.list;
  if (!rows.length && !list) {
    throw new Error('screens: "' + k + '" draws a window with nothing in it.');
  }
  if (list) {
    if (!list.columns || !list.columns.length) {
      throw new Error('screens: "' + k + '" has a list with no columns.');
    }
    (list.rows || []).forEach(function (r, i) {
      if (r.length !== list.columns.length) {
        throw new Error('screens: "' + k + '" row ' + i + " has " + r.length + " cells for " +
          list.columns.length + " columns, so the table is misaligned and reads as the wrong " +
          "value under the wrong heading.");
      }
    });
    if (list.badRow !== undefined && !(list.rows || [])[list.badRow]) {
      throw new Error('screens: "' + k + '" marks row ' + list.badRow +
        " as the evidence and there is no such row.");
    }
  }
  /* The `look` line must not name a value that appears in the screen. It is
     a pointer at where to read, and a pointer that reads the value out is
     the answer with a question mark after it.

     WORD BOUNDARIES, NOT SUBSTRINGS. The first version of this matched
     anywhere in the string and immediately refused a `look` line reading
     "two different systems" because the screen has a row for the SYSTEM
     account. That is the same false positive the drills check was taught out
     of: a substring rule flags every word that happens to contain a value and
     catches nothing real, so the rule becomes noise and then gets deleted. */
  var values = rows.map(function (r) { return String(r.value); })
    .concat(list ? [].concat.apply([], list.rows || []).map(String) : []);
  values.forEach(function (v) {
    var t = v.trim();
    if (t.length < 6) return;
    var re = new RegExp("(^|[^0-9A-Za-z])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
      "([^0-9A-Za-z]|$)", "i");
    if (re.test(s.look)) {
      throw new Error('screens: the `look` line on "' + k + '" contains "' + t +
        '", which is a value shown on the screen. It should say where to read, never what it says.');
    }
  });
});
