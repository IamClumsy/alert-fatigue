# Alert Fatigue: SOC Analyst Sim: Roadmap

Each new month is a 20-shift content pack (4 weeks, the last one a Hell Week). Besides new attacks,
each month introduces one or two "real SOC" mechanics, taught in its first week and expected afterwards.

## Shipped
- **Month 1: Hell Month** (shifts 1–20) · **Month 2: The Merger** (shifts 21–40)
- MITRE ATT&CK tagging on every step, C2 techniques, coverage in reviews
- Android build (Google Play pending), iOS project (Apple account pending, see `store/ios-setup.md`)

## Month 3: Probation's End (shifts 41–60, the 3-month review)
- **Raw logs + query bar.** Real Windows event fields (4624 logon types, 4688 command lines,
  4769 RC4/0x17, 4662 DCSync GUIDs, Sysmon 1/3/10), a raw ⇄ normalized (OCSF) toggle,
  and a small SIEM query language: `EventID=4769 AND TicketEncryption=0x17 | stats count by user`.
- **Escalation and write-ups.** Open an incident ticket (severity, scope, IOCs, actions), escalate to
  IR / on-call; end-of-shift handoff notes graded on what's open and what the day shift needs.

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
- **Detection engineering.** After an incident, pick or tune the rule that would have caught it sooner;
  it carries into future shifts.
- **Notification clocks.** SEC 4-business-day disclosure, GDPR 72 hours; when you declare an incident is graded.
- **Case grouping.** Related alerts roll up into one incident, so you work cases, not single alerts.
- **Game Center / Play Games** leaderboards and achievements (once the store accounts exist).
