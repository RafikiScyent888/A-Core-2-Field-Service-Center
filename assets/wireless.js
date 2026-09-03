/* =====================================================================
   Field Service Center — Core 2: wireless security, and the SOHO router

   Objectives 2.3, "compare and contrast wireless security protocols and
   authentication methods", and 2.10, "apply security settings on SOHO
   wireless and wired networks".

   THE THING THIS TRACK IS FOR. Almost everything on 2.10 is a setting on a
   page anybody can reach, which makes it feel like the easiest objective in
   the book — and it is where the most damage per unit of effort happens,
   because the whole of a small business sits behind one box that somebody
   configured once, quickly, four years ago.

   TWO IDEAS THE TRACK REPEATS UNTIL THEY STICK.

     ONE: OBSCURITY IS NOT ENCRYPTION. Hiding the network name stops it
     appearing in a list on a phone and stops nothing else — every device
     that uses it announces the name constantly, and anyone who cares is not
     reading the list. It is the single most commonly recommended non-control
     in home networking, and a technician who offers it as an answer is
     saying they do not know what the threat is.

     TWO: THE OLDEST CLIENT DECIDES THE NETWORK. Leave a legacy cipher
     enabled for one stock scanner and the whole network can be dragged onto
     it. The right answer is almost never "turn the protection down until the
     old thing works" — it is to put the old thing somewhere on its own,
     where being weak costs only itself.

   AND THE AUTHENTICATION HALF. A shared key is a shared key: everybody who
   ever had it still has it, including the people who left, and rotating it
   means visiting every device in the building. That is the argument for
   enterprise authentication, and it is the argument the exam wants — not
   that WPA2-Personal is broken, but that a key one hundred people know is
   not a credential.
   ===================================================================== */

/* =====================================================================
   What you can look at
   ===================================================================== */
export const CHECKS = [
  { key: "wifisec", where: "The SSID's security mode and cipher, exactly as configured",
    sees: "Which protocol and which cipher this network is actually offering, including the fallbacks.",
    blind: "What the clients support, which is what decides whether the strong option can be used." },
  { key: "clientlist", where: "What is associated, and what each of them can speak",
    sees: "Every connected device with the protocol it negotiated — and the one holding everybody back.",
    blind: "Whether a device needs to be on this network at all, which is the question that usually solves it." },
  { key: "radius", where: "The authentication server — its configuration and its certificate",
    sees: "What clients are being asked to trust, and whether they are checking it.",
    blind: "Whether anybody is impersonating it, which is what happens when the clients are not checking." },
  { key: "guestcfg", where: "The guest network — what it is isolated from",
    sees: "Whether guest traffic can reach the internal network, and whether guests can see each other.",
    blind: "Who is on it. A guest network is defined by what it cannot reach, not by who uses it." },
  { key: "routeradmin", where: "The router's own administrative account, and where it can be reached from",
    sees: "The username, whether the password is still the factory one, and which interfaces accept a login.",
    blind: "Whether anybody has used it. That is in the log." },
  { key: "wanexposure", where: "What is reachable from the internet side",
    sees: "Every open port and forward, with what is behind it.",
    blind: "Whether what is behind it is any good. An open port to a well-run service and to an abandoned one look identical here." },
  { key: "upnp", where: "UPnP, and the port map anything has asked it for",
    sees: "Whether devices inside can open the perimeter for themselves, and what they have opened.",
    blind: "Which device asked. The map records the port, and tracing it back is a separate job." },
  { key: "firmware", where: "The firmware version, against what the vendor currently publishes",
    sees: "How far behind this box is, and what has been fixed since.",
    blind: "Whether an update will keep the configuration. That is a release note question and it matters." },
  { key: "routerlog", where: "The router's own log — attempts, associations and blocks",
    sees: "What has been tried against this network and from where, in volume.",
    blind: "Anything older than the log's own tiny buffer, which on a SOHO box is usually hours." },
  { key: "channels", where: "Channel and band usage across the neighbourhood",
    sees: "Congestion, overlap, and which channel this network is fighting over.",
    blind: "Anything to do with security whatsoever. It is a performance page and it is where people go when they are stuck." },
  { key: "dhcpres", where: "DHCP reservations, and any address filtering",
    sees: "Which devices are pinned to which addresses, and whether filtering is being relied on as a control.",
    blind: "Whether the addresses mean anything. Filtering by address or MAC is administration, not authentication." },
  { key: "placement", where: "Where the access point physically is, and what its signal reaches",
    sees: "Coverage, including the parts of it in the car park and the flat upstairs.",
    blind: "What the coverage is protected BY. A network reaching the pavement is only a problem if it is weak." }
];

export function checkByKey(k) {
  return CHECKS.filter(function (c) { return c.key === k; })[0] || null;
}

export const READINGS = [
  { key: "sharedkey", label: "One key is shared by everybody, so nobody's access can be removed without changing everybody's" },
  { key: "weakcipher", label: "A legacy cipher is still enabled, and the network can be negotiated down onto it" },
  { key: "oldclient", label: "One old device is holding the whole network at the weakest thing it supports" },
  { key: "nocertcheck", label: "The clients are not checking the authentication server's certificate, so anything can pretend to be it" },
  { key: "guestbridged", label: "The guest network reaches the internal one, which makes it an unauthenticated way in" },
  { key: "factorypw", label: "The administrative password is the factory one, and it is printed on the box" },
  { key: "wanadmin", label: "The administration page is reachable from the internet" },
  { key: "upnpopen", label: "Devices inside are opening the perimeter for themselves, and something has" },
  { key: "forwarded", label: "A port is forwarded straight to a machine's remote desktop, and it is being hammered" },
  { key: "outofdate", label: "The firmware is years behind, and what has been fixed since is public" },
  { key: "hiddennotsecure", label: "The network name is hidden, which is not a security control and never was" },
  { key: "nothingwrong", label: "This part of the configuration is sound" }
];

export function readingByKey(k) {
  return READINGS.filter(function (r) { return r.key === k; })[0] || null;
}

/* =====================================================================
   The calls
   ===================================================================== */
export const WIRELESS_FAULTS = [
  /* ---------------- 2.3 — protocols and authentication ---------------- */
  {
    key: "sharedkey", part: "one wireless key that everybody knows", objective: "2.3",
    hint: "Changing the key works today and puts you back here the next time somebody leaves, because the problem is not the key's value \u2014 it is that sixty people share one. Ask what would let you remove ONE person without touching the other fifty-nine.",
    check: "wifisec", reading: "sharedkey",
    root: "The office wireless uses a single pre-shared key. Sixty people know it, so do the contractors who were here in the spring and everybody who has ever left, and it is written on a card at reception. Removing one person's access means changing it for all sixty.",
    observable: "a wireless network whose access cannot be withdrawn from any one person without withdrawing it from everybody",
    symptoms: ["Everyone just uses the office key", "It's on the card at reception",
      "We changed it about two years ago"],
    fixes: "Move to enterprise authentication so people sign in as themselves against the directory, and access leaves when they do. Where that is genuinely not possible, at minimum rotate the key on a schedule and keep the guests on their own network.",
    wrongReflex: "change the key",
    wrongWhy: "It buys until the next person leaves, at the cost of visiting every device in the building. The fault is not that this key is old, it is that there is one key rather than sixty credentials.",
    evidence: "A single pre-shared key on the staff network, with no per-user authentication anywhere in the configuration",
    prevent: "Authenticate people as people. A key that must be changed for everybody in order to remove access from one person will never be changed at the moment it needs to be",
    blame: "A wireless password that has been shared around too much"
  },
  {
    key: "weakcipher", part: "an old cipher still on the menu", objective: "2.3",
    hint: "Everybody blames the wireless for being slow, and modern clients are being talked down onto something old. Ask what the network still ACCEPTS as well as what it offers, and why leaving both on is not the safe middle it looks like.",
    check: "wifisec", reading: "weakcipher",
    root: "The network is set to mixed mode with the legacy cipher still enabled, from a migration years ago. Clients that could use the modern one are being negotiated onto the old one, which is both weaker and slower, and everybody has been blaming the wireless for being slow.",
    observable: "a network offering both a modern and a legacy cipher, with most clients ending up on the legacy one",
    symptoms: ["The wireless has always been slow", "It says WPA2 on the box",
      "Nobody's changed anything"],
    fixes: "Turn the legacy cipher off and leave only the modern one. Find out which client actually needed it — usually one — and deal with that separately rather than holding the whole network back for it.",
    wrongReflex: "a faster access point",
    wrongWhy: "New hardware will offer the same legacy cipher if it is configured the same way, and the speed cap comes from the cipher rather than the radio. It is an expensive way to reproduce the fault.",
    evidence: "Both ciphers enabled with most clients negotiated onto the legacy one, on hardware capable of far more",
    prevent: "Remove legacy ciphers at the end of a migration rather than leaving them enabled indefinitely, and check what clients actually negotiated rather than what the box is capable of",
    blame: "Wireless hardware that is too old and slow"
  },
  {
    key: "oldclient", part: "one device holding the whole network down", objective: "2.3",
    hint: "One device from 2013 has set the security of every laptop, phone and till in the building. The scanner does have to work \u2014 so ask where else it could work, rather than what the main network has to give up for it.",
    check: "clientlist", reading: "oldclient",
    root: "A stock scanner from 2013 only speaks an old standard. To keep it working, somebody set the main network to accept it, which put every laptop, phone and till in the building onto the weakest thing that one scanner supports.",
    observable: "an entire network configured to the capability of its single oldest device",
    symptoms: ["The scanner stops working if we change it", "We tried this before",
      "It's the only thing that won't connect"],
    fixes: "Give the scanner its own network — separate SSID, its own VLAN, reaching only what it has to reach — and put everything else on the modern configuration. Being weak is survivable when it is isolated and costs only itself.",
    wrongReflex: "leave it as it is, the scanner has to work",
    wrongWhy: "It is a real constraint and a false choice. The scanner needing something old does not require every other device to have it, and treating that as a single decision is what produced this.",
    evidence: "One client negotiating the legacy standard, against a network configured down to accommodate it",
    prevent: "Give legacy devices their own isolated network as standard practice, so the oldest thing on site stops being the thing that sets the security of everything else",
    blame: "One old scanner that is not compatible"
  },
  {
    key: "nocertcheck", part: "clients that will trust anything", objective: "2.3",
    hint: "Enterprise authentication is the right choice and it is being used, so this is not about which scheme. Ask what the client is supposed to CHECK before it hands over a credential, and what was switched off during the rollout because a certificate was inconvenient.",
    check: "radius", reading: "nocertcheck",
    root: "The network uses enterprise authentication, which is right. Certificate validation was switched off on the clients during the rollout because the certificate was inconvenient, so they will hand their credentials to anything that claims to be the authentication server.",
    observable: "clients configured not to validate the server they are authenticating to, on an otherwise well-built enterprise network",
    symptoms: ["We're using proper authentication", "It's enterprise, not a shared key",
      "It just kept prompting during the rollout"],
    fixes: "Deploy the certificate properly and turn validation back on, pinned to the right authority. Enterprise authentication without validation is a credential-harvesting opportunity with a good reputation.",
    wrongReflex: "nothing — it is already enterprise",
    wrongWhy: "The architecture is right and one setting has removed the point of it. A device that does not check who it is authenticating to will authenticate to a laptop in the car park with the same network name.",
    evidence: "Server certificate validation disabled in the client profile, on a network using enterprise authentication",
    prevent: "Deploy wireless profiles by policy with validation on and the authority pinned, so it is never a per-device setting somebody can turn off during a rollout",
    blame: "Nothing — the network already uses enterprise authentication"
  },
  {
    key: "guestbridged", part: "a guest network that is not separated", objective: "2.3",
    hint: "There is a guest network with its own name and its own password, and none of that matters here. Ask what it is connected TO, and what a stranger in the car park can reach once they are on it.",
    check: "guestcfg", reading: "guestbridged",
    root: "There is a guest network with its own name and its own password, and it is bridged to the internal network. Anybody in the car park with the guest key — which is on a poster in reception — is on the same network as the file server.",
    observable: "a guest network from which internal resources are reachable, with the key published in reception",
    symptoms: ["Guests have their own network", "It's got a different password",
      "It's just for the wi-fi"],
    fixes: "Isolate it — its own VLAN, out to the internet and nowhere else, with client isolation on so guests cannot see each other either. A guest network is defined by what it cannot reach.",
    wrongReflex: "change the guest password",
    wrongWhy: "The password is on a poster because it is meant to be. It is not a secret and it was never doing the separating; what should be separating is the routing, and there is none.",
    evidence: "Internal addresses reachable from the guest network, with the guest key publicly displayed",
    prevent: "Build guest access as an isolated segment from the start — the key is meant to be public, so isolation is the only thing doing any work",
    blame: "A guest wireless password that has got out"
  },
  {
    key: "hiddennotsecure", part: "a hidden network mistaken for a protected one", objective: "2.3",
    hint: "Every device on this network broadcasts the name constantly looking for it, so it is not hidden from anybody who cares. Ask which of the two things here is actually protecting the traffic, and which one somebody mistook for protection.",
    check: "wifisec", reading: "hiddennotsecure",
    root: "The network name is hidden and the encryption is weak, because somebody was told hiding the name was a security measure and treated it as one. Every device on it broadcasts the name constantly looking for it, so it is not even hidden.",
    observable: "a network with broadcast disabled and weak encryption, whose name is trivially observable from its own clients",
    symptoms: ["You can't even see our network", "That's why we hid it",
      "It's more secure this way"],
    fixes: "Turn the encryption up to the modern protocol with a strong key or enterprise authentication, and turn the broadcast back on, because hiding it costs support calls and buys nothing. Do the thing that is actually the control.",
    wrongReflex: "keep it hidden and hide the guest one too",
    wrongWhy: "This is the single most commonly recommended non-control in home networking. It stops the name appearing in a list on a phone; anybody who cares is not reading the list, and every client announces the name anyway.",
    evidence: "SSID broadcast disabled alongside a weak encryption setting, with the name observable from client probes",
    prevent: "Say plainly, in writing, that hiding the name is not a control — otherwise it gets re-enabled by the next person who read the same article",
    blame: "A network that is already as hidden as it can be"
  },

  /* ---------------- 2.10 — the box itself ---------------- */
  {
    key: "factorypw", part: "an administrative password printed on the case", objective: "2.10",
    hint: "The credentials are printed on the underside of the box and identical on every unit of that model, and the model is identifiable from the outside. Ask who can reach the administration page before you decide nobody can.",
    check: "routeradmin", reading: "factorypw",
    root: "The router is on its factory administrative credentials. They are printed on a label on the underside, they are the same on every unit of that model, and the model is identifiable from the network it is running.",
    observable: "a router whose administration accepts the manufacturer's published default credentials",
    symptoms: ["It's behind the firewall", "You'd have to be in the building",
      "It's just the router"],
    fixes: "Change it now, to something unique, and record it where the business can actually find it. Then check the rest of the estate, because whoever installed this one installed the others.",
    wrongReflex: "it is fine, nobody can reach it",
    wrongWhy: "Anybody on the wireless can reach it, which on a shared key means anybody who has ever had the key. And on the ticket where remote administration is also on, anybody at all can.",
    evidence: "The manufacturer's default credentials accepted at the administration page, on a model whose defaults are published",
    prevent: "Make changing the default credential the first step of any install, and audit for it — this is the most reliably present fault in small-business networking",
    blame: "A router that is safe because it is inside the building"
  },
  {
    key: "wanadmin", part: "an administration page facing the internet", objective: "2.10",
    hint: "The log shows steady attempts from things that are not the supplier, so this is already being found. A stronger password makes the door harder rather than absent \u2014 ask which INTERFACE the management page is listening on, and whether it needs to be.",
    check: "wanexposure", reading: "wanadmin",
    root: "Remote management is enabled on the internet-facing interface, switched on years ago so a supplier could help without visiting. The login page is reachable from anywhere, and the log shows it being tried steadily by things that are not the supplier.",
    observable: "the router's own administration page answering from the internet, with a steady stream of attempts against it",
    symptoms: ["Our IT company set that up", "It's password protected",
      "They need it to support us"],
    fixes: "Turn it off. Where genuine remote support is needed, it goes over a VPN into the network rather than by exposing the administration of the perimeter to the whole internet.",
    wrongReflex: "a stronger administration password",
    wrongWhy: "It raises the cost of the attack and leaves the administration of the perimeter device published to everybody. The remedy is that it should not be answering at all, not that it should be harder to get past.",
    evidence: "The administration interface answering on the internet-facing side, with unattributed login attempts in the log",
    prevent: "Disable management on the internet-facing interface as a standing rule and give suppliers a VPN, because this is switched on for a good reason and never switched off afterwards",
    blame: "An administration password that needs to be stronger"
  },
  {
    key: "upnpopen", part: "devices opening the perimeter for themselves", objective: "2.10",
    hint: "Deleting the entries removes today's ones and nothing is stopping tomorrow's, because something inside asked and was granted silently. Ask what feature grants those requests without anybody approving them.",
    check: "upnp", reading: "upnpopen",
    root: "UPnP is enabled, which means anything inside the network can ask the router to open a port to itself and be granted it silently. Something has, and the map now contains forwards nobody chose to anything that asked.",
    observable: "port forwards on the perimeter that no administrator created, to devices inside",
    symptoms: ["We haven't set up any forwarding", "There's stuff in that list",
      "The games console needed it once"],
    fixes: "Turn UPnP off and clear the map, then create by hand the one or two forwards anything legitimately needs. An automatic perimeter is a perimeter administered by whatever is behind it.",
    wrongReflex: "delete the entries",
    wrongWhy: "They are re-created within minutes by whatever asked for them the first time, because the mechanism that grants them is still enabled and still says yes to everything.",
    evidence: "Forwards present in the map with no administrator having created them, and UPnP enabled",
    prevent: "Disable UPnP on business networks as standard — the convenience it buys is a games console, and the price is that anything inside can decide what the outside can reach",
    blame: "Somebody who has been setting up port forwarding"
  },
  {
    key: "forwarded", part: "a remote desktop published to the internet", objective: "2.10",
    hint: "It is being attempted thousands of times a day and only has to succeed once. Moving the port changes which number is being tried \u2014 ask what would let the person work from home without exposing that service to the whole internet at all.",
    check: "wanexposure", reading: "forwarded",
    root: "A port is forwarded from the internet straight to a machine's remote desktop, set up so somebody could work from home. It is being attempted thousands of times a day by things working through common usernames, and it only has to work once.",
    observable: "a remote desktop port open to the internet, with thousands of authentication attempts a day against it",
    symptoms: ["It's how I work from home", "It's got a password",
      "It's been fine for two years"],
    fixes: "Close it and put remote access behind a VPN with multi-factor. Then look hard at whether that machine has already been reached, because two years of continuous attempts is a lot of chances.",
    wrongReflex: "move it to a different port",
    wrongWhy: "It reduces the noise from indiscriminate scanning and stops nothing that is looking. The service is still published to the internet; it is now published somewhere slightly less obvious.",
    evidence: "A forward from the internet to a remote desktop service, with sustained authentication attempts from many sources",
    prevent: "Never publish remote desktop to the internet. Remote working goes through a VPN with a second factor, and that has to be provided rather than forbidden, or somebody will do this again",
    blame: "A remote desktop that people keep trying to break into"
  },
  {
    key: "outofdate", part: "firmware from four years and several advisories ago", objective: "2.10",
    hint: "The vendor has published several security fixes and what each of them addresses is public and specific, which means it is public to attackers too. Weigh the risk of updating against being four years behind on a device facing the internet.",
    check: "firmware", reading: "outofdate",
    root: "The router has never been updated. The firmware on it is four years old, the vendor has published several security fixes since, and what those fixes address is public and specific.",
    observable: "a perimeter device several major versions behind, with published fixes for what it is running",
    symptoms: ["It's been working fine", "Nobody's touched it",
      "It came like that"],
    fixes: "Read the release notes, take a configuration backup, schedule it outside working hours and update — then verify the configuration survived. Where the model is past support entirely, the answer is a replacement rather than an update.",
    wrongReflex: "leave it, updating might break it",
    wrongWhy: "That fear is legitimate and it is why this happens: a change window and a configuration backup answer it. What does not answer it is running a perimeter device against a list of published vulnerabilities.",
    evidence: "Firmware several versions behind, against vendor advisories covering the running version",
    prevent: "Put perimeter firmware on a review schedule with a change window, because nobody ever updates a router that is working and every one of them is working right up until it is not",
    blame: "A router that has been reliable and should be left alone"
  },
  {
    key: "guestopen", part: "a guest network with no key at all", objective: "2.10",
    hint: "A password on the guest network would still leave everybody on it able to see everybody else, and it would still be on the same box as the business network. Ask what separates traffic rather than what gates it.",
    check: "guestcfg", reading: "guestbridged",
    root: "The café-style guest network is open — no password, no isolation between clients — and it is on the same box as the business network with no segmentation. Anybody parked outside is on the network, and everybody on it can see everybody else.",
    observable: "an open wireless network with no client isolation, sharing a box with the business network",
    symptoms: ["It's meant to be open, for customers", "That's the point of it",
      "It's a café"],
    fixes: "Keep it open if that is the business, and put it on its own segment with client isolation on, rate limits, and no route to anything internal. Open is a decision about convenience; unsegmented is just a missing configuration.",
    wrongReflex: "put a password on it",
    wrongWhy: "A password everybody is given is not access control, and in a café it is a friction the business does not want. The problem is not who gets on — it is what they can reach and see once they are.",
    evidence: "An open SSID with client isolation off and internal addresses reachable from it",
    prevent: "Treat open guest access as a segmentation problem rather than an authentication one, because in the places that want it open, authentication was never going to be the answer",
    blame: "A guest network that should have a password on it"
  }
];

/* =====================================================================
   The site, and the readings
   ===================================================================== */
export function buildWireless(r, fault) {
  var w = {
    site: r.pick(["a twelve-person surveyors", "a village pharmacy", "a two-branch estate agent",
      "a small print business"]),
    ssid: r.pick(["OFFICE-WIFI", "CORP-5G", "BRANCH-NET"]),
    guestSsid: r.pick(["GUEST", "VISITORS", "CAFE-FREE"]),
    people: r.int(9, 62),
    leavers: r.int(4, 19),
    model: r.pick(["a consumer router supplied by the internet provider",
      "a small-business gateway", "an all-in-one router and access point"]),
    fwVersion: r.pick(["1.04.02", "2.11.7", "3.0.9"]),
    fwCurrent: r.pick(["1.09.11", "2.19.4", "3.6.2"]),
    fwYears: r.int(3, 5),
    advisories: r.int(3, 11),
    attempts: r.int(1800, 14000),
    port: r.pick([3389, 33890, 3390]),
    sources: r.int(140, 900),
    scanner: r.pick(["a 2013 stock scanner", "a label printer from 2012", "a warehouse terminal"]),
    forwards: r.int(3, 9),
    key: r.pick(["the one on the card at reception", "the one on the poster", "the one everybody knows"]),
    since: r.int(2, 6),
    clients: r.int(14, 48)
  };
  return w;
}

export function output(G) {
  var w = G.wireless;
  var out = {
    sharedkey:
      "Wireless security — " + w.ssid + "\n" +
      "  Mode  . . . . . . . . : WPA2-Personal (pre-shared key)\n" +
      "  Key . . . . . . . . . : one, shared, " + w.key + "\n" +
      "  Last changed  . . . . : " + w.since + " years ago\n" +
      "  People who have held it : " + w.people + " staff and " + w.leavers + " who have left",
    weakcipher:
      "Wireless security — " + w.ssid + "\n" +
      "  Mode  . . . . . . . . : WPA/WPA2 mixed\n" +
      "  Ciphers offered . . . : TKIP and AES\n" +
      "  Clients on TKIP . . . : " + (w.clients - 3) + " of " + w.clients + "\n" +
      "  (TKIP also caps the link speed, which is the complaint people are actually making)",
    oldclient:
      "Associated clients\n" +
      "  " + w.scanner + " . . : 802.11g, legacy cipher only\n" +
      "  Everything else . . . : capable of WPA3 or WPA2 with AES\n" +
      "  Network configured to : the oldest client's capability\n" +
      "  Devices affected  . . : all " + w.clients,
    nocertcheck:
      "Enterprise authentication\n" +
      "  Method  . . . . . . . : WPA2-Enterprise, against RADIUS\n" +
      "  Server certificate  . : present and valid\n" +
      "  Clients validate it . : NO — validation disabled in the profile\n" +
      "  (a laptop advertising the same network name would be authenticated to)",
    guestbridged:
      "Guest network — " + w.guestSsid + "\n" +
      "  Key . . . . . . . . . : published on the poster in reception\n" +
      "  Isolated from the internal network : NO\n" +
      "  Internal addresses reachable from it : yes, all of them\n" +
      "  Client isolation  . . : off",
    hiddennotsecure:
      "Wireless security — " + w.ssid + "\n" +
      "  SSID broadcast  . . . : disabled (“hidden”)\n" +
      "  Encryption  . . . . . : WEP\n" +
      "  Observed from client probes : the name, broadcast constantly by every device looking for it\n" +
      "  (it is not hidden, and it is not encrypted either)",
    factorypw:
      "Router administration — " + w.model + "\n" +
      "  Username  . . . . . . : admin\n" +
      "  Password  . . . . . . : the manufacturer's default, printed on the underside\n" +
      "  Model defaults  . . . : published, identical across every unit\n" +
      "  Reachable from  . . . : the wireless network, by anybody on it",
    wanadmin:
      "What answers from the internet side\n" +
      "  Router administration : YES — the login page is reachable\n" +
      "  Enabled . . . . . . . : " + w.since + " years ago, for a supplier\n" +
      "  Attempts in the log . : " + w.attempts + " this week, from " + w.sources + " addresses\n" +
      "  From the supplier . . : none of them",
    upnpopen:
      "UPnP and the port map\n" +
      "  UPnP  . . . . . . . . : enabled\n" +
      "  Forwards created by an administrator : 0\n" +
      "  Forwards present  . . : " + w.forwards + "\n" +
      "  Created by  . . . . . : whatever asked, silently, and granted automatically",
    forwarded:
      "What answers from the internet side\n" +
      "  Port " + w.port + " forwarded to : a workstation's remote desktop\n" +
      "  Set up  . . . . . . . : " + w.since + " years ago, for home working\n" +
      "  Attempts  . . . . . . : " + w.attempts + " a day, from " + w.sources + " sources\n" +
      "  Usernames tried . . . : administrator, admin, and the company's own name",
    outofdate:
      "Firmware — " + w.model + "\n" +
      "  Running . . . . . . . : " + w.fwVersion + ", released about " + w.fwYears + " years ago\n" +
      "  Current . . . . . . . : " + w.fwCurrent + "\n" +
      "  Security advisories since : " + w.advisories + ", all naming the running version\n" +
      "  Updates applied . . . : none, ever",
    guestopen:
      "Guest network — " + w.guestSsid + "\n" +
      "  Encryption  . . . . . : none (open)\n" +
      "  Client isolation  . . : off — guests can see each other\n" +
      "  Segmentation  . . . . : none — same network as the business\n" +
      "  Coverage  . . . . . . : reaches the car park and the flats above"
  }[G.fault.key];
  return out || "";
}

export function wirelessTools(G, shuffle) {
  var right = CHECKS.filter(function (c) { return c.key === G.fault.check; });
  if (!right.length) {
    throw new Error('wireless: fault "' + G.fault.key + '" names check "' + G.fault.check +
      '", which is not one of the twelve.');
  }
  var wrong = shuffle(CHECKS.filter(function (c) { return c.key !== G.fault.check; })).slice(0, 4);
  return shuffle(right.concat(wrong)).map(function (c) {
    var iso = c.key === G.fault.check;
    return {
      key: c.key, label: c.where, mins: iso ? 2 : 3, isolating: iso,
      result: iso ? output(G) : c.blind
    };
  });
}

export function machineRows(G) {
  var w = G.wireless;
  return [
    { k: "Customer", v: w.site, bad: false },
    { k: "The whole network", v: "one box — router, firewall, wireless and switch", bad: false },
    { k: "Configured", v: "once, quickly, about " + w.since + " years ago", bad: true },
    { k: "Since then", v: "nobody has opened its administration page", bad: true },
    { k: "What is behind it", v: "everything the business has", bad: false }
  ];
}

export function correctCheck(fault) { return fault.check; }
export function correctReading(fault) { return fault.reading; }

export function readingWhy(fault, chosen) {
  if (chosen === fault.reading) return fault.fixes;
  if (chosen === "nothingwrong") {
    return "It is not, and this is the setting the ticket turns on. " + fault.root;
  }
  var r = readingByKey(chosen);
  if (!r) return "";
  return "That is not what this page says. " + fault.wrongWhy +
    " Read it again, and ask what is actually doing the protecting here.";
}

/* =====================================================================
   The reference key
   ===================================================================== */
export const WIRELESS_FACTS = [
  ["Hiding the network name is not a control",
    "It stops the name appearing in a list on a phone. Every device that uses the network announces the name " +
      "constantly looking for it, and anybody who cares is not reading the list. Offering it as an answer says " +
      "you do not know what the threat is."],
  ["The oldest client sets the security of the whole network",
    "Leave a legacy cipher enabled for one stock scanner and everything else can be negotiated down onto it. Put " +
      "the old device on its own isolated network instead, where being weak costs only itself."],
  ["A shared key is not a credential",
    "Everybody who ever had it still has it, leavers included, and removing one person's access means visiting " +
      "every device in the building. That is the argument for enterprise authentication — not that the shared key " +
      "is broken, but that it cannot be withdrawn."],
  ["Enterprise authentication without certificate validation is a harvesting opportunity",
    "A client that does not check who it is authenticating to will hand its credentials to a laptop in the car " +
      "park advertising the same network name. One setting removes the entire point of the architecture."],
  ["A guest network is defined by what it cannot reach",
    "Not by its password, which is on a poster and is meant to be. If guest traffic can reach the internal " +
      "network, there is no guest network — there is a second way onto the business one."],
  ["UPnP is a perimeter administered by whatever is behind it",
    "Anything inside can ask for a port to be opened to itself and be granted it silently. Deleting the entries " +
      "achieves nothing while the mechanism that created them is still saying yes."],
  ["Moving a service to a different port is not closing it",
    "It reduces indiscriminate noise and stops nothing that is looking. Remote desktop published to the internet " +
      "belongs behind a VPN with a second factor, at any port number."]
];
