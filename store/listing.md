# Google Play listing: Alert Fatigue: SOC Analyst Sim

Everything below can be pasted straight into Play Console. Character limits are checked.

---

## Main store listing

**App name** (30 max)
```
Alert Fatigue: SOC Analyst Sim
```

**Short description** (80 max)
```
Work the SOC night shift. Find the real attack in the noise. Survive probation.
```

**Full description** (4,000 max)
```
You just got hired onto the overnight security desk at Harborline Freight. Your probation is 3 months: 60 shifts, and three strikes means you're out.

Alert Fatigue: SOC Analyst Sim is a cybersecurity simulation game where you play a security operations center (SOC) analyst working the 23:00–05:00 shift. Alerts land in real time. Most of them are noise. Somewhere in the queue, a real attacker is moving through the network on a schedule, and every minute you spend chasing a false positive is a minute they get closer to the domain admin, the payroll data or the payment system.

TRIAGE THE QUEUE
Every alert is either a real attack or a false positive. Read the evidence, check the change calendar and make the call: malicious or benign.

PIVOT THROUGH THE LOGS
Tap any host, user, IP address or credential to see every event that touches it. New evidence keeps arriving after an alert fires, and the clue that cracks it is often three log lines away.

CONTAIN THE RIGHT THING
Isolate hosts, disable accounts, block IPs, revoke keys, suspend vendor access and lock down OT devices. Cut off what the attacker depends on and the rest of their kill chain never happens. Take an innocent server offline and the business pays for it.

SURVIVE PROBATION
Breaches are strikes. Heavy collateral damage earns written warnings. A clean week clears a strike. Your manager reviews you at the end of each month using your shift grades, detection rate, speed and judgment. At the end you're hired, extended or let go.

REAL ATTACKS, FICTIONAL COMPANY
Every night is modeled on real attack patterns and recent incidents:
• Invoice phishing to Kerberoasting to DCSync
• Fake recruiter "coding tests" that lead into production
• MSP remote-access tools abused for wire fraud
• Refrigeration controller tampering and hypervisor wipes
• OAuth consent phishing, help-desk vishing and AiTM session theft
• Certificate template abuse, living-off-the-land and BYOVD EDR killers
• Supply-chain updates, SIEM blinding and a long-dwell finale
• Merger trust abuse, CI/CD and Kubernetes attacks, cargo theft
• AI prompt injection, deepfake wire fraud and wipers
• Command and control: beacons with jitter, DNS tunnels, cloudflared/ngrok, remote tools

LEARN MITRE ATT&CK
Every attack step is tagged with its real ATT&CK technique. Your debrief shows each one, and your monthly review shows which tactics you catch and which you miss.

TWO MONTHS, 40 SHIFTS
Month 1, Hell Month: Orientation, Identity Crisis, Iron & Wire, and Hell Week. Month 2, The Merger: your company buys another one, along with its old compromises, then cloud attacks, cargo theft, OT sabotage, and Hell Week II with a hijacked AI assistant, a deepfake CFO and a wiper. Hell Weeks have no hints, two intruders at once, and real attacks that punish the obvious response.

LEARN WHILE YOU PLAY
Every night ends with a debrief: the full kill chain, what you blocked, what slipped through, and an explanation of every alert. Practice mode lets you replay any shift you've reached for a better grade.

Built for SOC analysts, blue teamers, students and anyone who wants to know what it's like on the other side of the alert queue.

• Fully offline, with no account needed
• No ads, no tracking and no data collection
• Realistic Windows event IDs, Sysmon, cloud, identity, EDR and OT telemetry

All companies, people and log data are fictional.
```

**App category:** Games → Simulation
**Tags (pick up to 5):** Simulation, Puzzle, Strategy, Single player, Offline
**Contact email:** *(your email, required by Play)*
**Website:** https://github.com/IamClumsy/alert-fatigue
**Privacy policy URL:** https://iamclumsy.github.io/alert-fatigue/privacy.html *(works once GitHub Pages is on)*

## Graphics (all in `store/`)
| Asset | File | Size |
|---|---|---|
| App icon | `icon-512.png` | 512 × 512 |
| Feature graphic | `feature-graphic.png` | 1024 × 500 |
| Phone screenshots | `screenshots/1-menu.png` … `7-review.png` | 1080 × 2106 |

Suggested screenshot captions (if you add a caption overlay later):
1. Survive 3 months and 60 shifts on the night shift
2. Real-time alert queue
3. Read the evidence, make the call
4. Pivot on any host, user, IP or key
5. Hunt through the logs
6. Break the kill chain
7. Monthly performance reviews

---

## App content answers (Play Console → Policy → App content)

| Question | Answer |
|---|---|
| Privacy policy | URL above |
| Ads | **No**, the app does not contain ads |
| App access | **All functionality is available without special access** |
| Content rating (IARC questionnaire) | Category: **Game**. Violence: none. Sexuality: none. Language: none. Controlled substances: none. Gambling: none. User interaction / chat: **no**. Shares location: **no**. Digital purchases: **no** (for now). Expected result: **Everyone / PEGI 3**, possibly 7 or 12 for "crime" themes. Either is fine. |
| Target audience | **13–15, 16–17, 18+** (don't select under-13 groups, which keeps you out of the Families program requirements) |
| News app | No |
| COVID-19 contact tracing | No |
| Data safety | See below |
| Government app | No |
| Financial features | None |
| Health | No |

### Data safety form
| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | (not asked once you answer No) |
| Do you provide a way for users to request that their data is deleted? | (not asked once you answer No) |

Progress is stored only on the device and is never transmitted, which Google does not count as "collection".

---

## Release checklist
1. Create the Play Console account ($25) and verify identity.
2. Add the GitHub secret `ANDROID_UPLOAD_KEY_PASSWORD` (see README), then re-run the **Android build** workflow.
3. Download the `.aab` from the workflow run → Play Console → **Testing → Closed testing** → create a release → upload.
4. Accept **Play App Signing** when asked (Google holds the app signing key; yours is the upload key).
5. Add 12+ testers (an email list or a Google Group), share the opt-in link, and keep them opted in for **14 days**.
6. Fill in the store listing and App content from this file.
7. After 14 days: **Apply for production access**.
