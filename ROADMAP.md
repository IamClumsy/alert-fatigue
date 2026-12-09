# Alert Fatigue: SOC Analyst Sim: Roadmap

Each new month is a 20-shift content pack (4 weeks, the last one a Hell Week). Besides new attacks,
each month introduces one or two "real SOC" mechanics, taught in its first week and expected afterwards.

## Shipped
- Glossary: security terms are dotted; tap for a plain-English explanation and the Field Manual card
- Sound, Sigma-style rule names, Atomic Red Team links, in-shift complaints, accuracy reports as GitHub issues
- **Month 1: Hell Month** (shifts 1–20) · **Month 2: The Merger** (shifts 21–40)
- MITRE ATT&CK tagging on every step, C2 techniques, coverage in reviews
- Field Manual (117 technique cards, 27 badges) and the Daily Drill (v1.1)
- Android build (Google Play pending), iOS project (Apple account pending, see `store/ios-setup.md`)

## Shipped in v1.1: Field Manual + Daily Drill
Build these before the Google Play closed test: Google requires 12 testers for 14 straight days,
and a daily reason to open the app keeps them playing.

### Field Manual (trophy room)
A collection book on the main menu that fills in as you play. Two halves:

**Technique cards (one per ATT&CK technique in the game, ~140)**
- Locked as a silhouette ("Credential Access · ????") until you correctly flag a real alert that uses it.
- Unlocked card: technique ID and name, tactic, what it looked like in *your* logs (the evidence line
  you caught it on), the shift that taught it, the real-world incident it's based on, link to attack.mitre.org.
- Three tiers per card:
  - **Bronze:** caught once.
  - **Silver:** caught 3 times (replays and drills count).
  - **Gold:** caught in a Hell Week, or without a hint and within the 30-minute SLA.
- Pages per tactic with a completion bar; overall "Manual 47%" on the menu.
- Debrief shows "New in your Field Manual" with the cards you just earned.

**Achievements (~25 badges)**, for example:
| Badge | How |
|---|---|
| First Blood | Catch your first real attack |
| Clean Week | Five shifts, no breaches |
| Untouchable | Finish a month with zero strikes |
| Sharpshooter | A shift with no wrong calls |
| Quiet Hands | A week with no business disruption |
| Inside the SLA | Every alert in a shift closed within 30 minutes |
| Signal from Noise | Correctly clear 10 C2 lookalikes |
| Tunnel Rat | Catch every kind of C2 in the game |
| Second Chance | Replay a breached shift and get an S |
| No Training Wheels | Clear a Hell Week |
| Night Owl | Finish a shift between 23:00 and 05:00 your local time |
| Hired | Pass the 3-month review |
- Unlock toast in the moment, plus a badge wall in the Field Manual.
- Maps 1:1 to Google Play Games / Game Center achievements once those accounts exist.
- Stored on the device with the rest of progress (`PROG.manual`, `PROG.badges`).

### Daily Drill (5 minutes)
- One short queue a day: **8 alerts in 5 minutes**, verdicts only (malicious / benign), no kill chain.
- Built from alerts in shifts you've already reached (no spoilers), with names, hosts and IPs randomized.
- **Same drill for everyone that day** (seeded by the date), so results are comparable.
- Score: accuracy first, then time. Personal best and a 30-day history.
- **Share card**, spoiler-free: `Alert Fatigue · Drill #12 · 7/8 · 3:41` with a row of 🟩/🟥 per alert.
- **On-call streak:** days in a row with a finished drill. A perfect drill earns one **comp day**
  (bank up to 2) that covers a missed day automatically.
- Optional reminder notification at a time you pick (off by default).
- Correct catches count toward Field Manual cards.
- Unlocks after the training shift; always free if the game is ever monetized.

## Month 3: Probation's End (shifts 41–60, the 3-month review)
- **Raw logs + query bar.** Real Windows event fields (4624 logon types, 4688 command lines,
  4769 RC4/0x17, 4662 DCSync GUIDs, Sysmon 1/3/10), a raw ⇄ normalized (OCSF) toggle,
  and a small SIEM query language: `EventID=4769 AND TicketEncryption=0x17 | stats count by user`.
- **Escalation and write-ups.** Open an incident ticket (severity, scope, IOCs, actions), escalate to
  IR / on-call; end-of-shift handoff notes graded on what's open and what the day shift needs.
- **Pin the evidence.** Pin the log lines that prove each claim while you investigate; the incident ticket
  is built from your pins, and the debrief checks whether you pinned the lines that actually mattered.

## Month 4: Keys to the Kingdom
- **Approvals for containment.** Business-critical assets need the owner or on-call manager to sign off.
  They call back after a few minutes, sometimes push back ("mid-payroll run, are you sure?").
- **Privileged access vault (CyberArk-style).** Session checkouts, password rotation as containment,
  rotate krbtgt twice after a golden ticket, service-account passwords hiding in scripts.

## Month 5: Chain of Custody
- **Evidence before eviction.** EDR actions: collect triage package, memory capture, kill process,
  quarantine file. Isolating or reimaging before capture loses volatile evidence; the debrief scores it.
- **Messy tools.** Late log sources, UTC vs local timestamps, SIEM throttling, offline EDR agents.

## Month 6: The Human Layer
- **People.** Users calling ("I clicked something"), finance asking to release a wire,
  social engineering aimed at the analyst ("IT director" asking to whitelist an IP).
- **Red-team deconfliction.** Authorized pentest tonight: check the rules of engagement and their IPs;
  sometimes a real attacker hides inside the test window.

## Later
- **Network map.** A simple map of Harborline's segments (corporate, servers, OT, cloud, Bayline) that lights
  up as alerts fire, so you can see the attacker moving sideways and which segment a host lives on.
- **Detection engineering.** After an incident, pick or tune the rule that would have caught it sooner;
  it carries into future shifts.
- **Notification clocks.** SEC 4-business-day disclosure, GDPR 72 hours; when you declare an incident is graded.
- **Case grouping.** Related alerts roll up into one incident, so you work cases, not single alerts.
- **Game Center / Play Games** leaderboards and achievements (once the store accounts exist).
