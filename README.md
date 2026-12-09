# Alert Fatigue: SOC Analyst Sim

**A night-shift SOC analyst sim.** Store name: *Alert Fatigue: SOC Analyst Sim*. 40 shifts so far: Month 1 is *Hell Month*, Month 2 is *The Merger*. Triage the alert queue, pivot through the logs, and break the attacker's chain before it reaches the crown jewels.

You're the overnight analyst at Harborline Freight, from 23:00 to 05:00. Alerts land in real time, and most of them are noise. Somewhere in the queue a real intrusion is moving on a schedule. Find it, contain what it depends on, and don't take down the business by isolating the wrong things.

## Play

- **In a browser:** open `index.html`. It's a single self-contained file.
- **Online:** turn on GitHub Pages (**Settings → Pages → Deploy from branch → `main` / root**). The game is then at `https://iamclumsy.github.io/alert-fatigue/` and the privacy policy at `https://iamclumsy.github.io/alert-fatigue/privacy.html`.
- **Android:** see below.

## Android app (Google Play)

The Android app is a [Capacitor 8](https://capacitorjs.com) wrapper around the same `index.html`. It targets Android 16 (API 36), runs fully offline with bundled fonts, and handles the Android back button.

| Path | What it is |
|---|---|
| `index.html` | The game (source of truth for web and app) |
| `scripts/build-web.mjs` | Builds `www/` for the app (swaps Google Fonts for bundled fonts) |
| `capacitor.config.json` | App id `io.github.iamclumsy.alertfatigue`, name, system bars |
| `android/` | Native Android project (icons and splash already generated from `assets/`) |
| `android/keystore/upload.jks.enc` | Upload signing key, AES-256 encrypted |
| `.github/workflows/android.yml` | Cloud build: signed `.aab` for Play + `-test.apk` to sideload |
| `store/` | Play listing text, data safety answers, icon, feature graphic, screenshots |
| `privacy.html` | Privacy policy (required by Play) |

### One-time setup: signing secret
1. GitHub → this repo → **Settings → Secrets and variables → Actions → New repository secret**
2. Name: `ANDROID_UPLOAD_KEY_PASSWORD`. Value: the password you were given. **Keep a copy somewhere safe.** You need it for every future update.
3. **Actions → Android build → Run workflow.**

### Getting a build
Every push to `main` (and every manual run) builds the app. Open the run under **Actions**, scroll to **Artifacts**, and download the zip:
- `alert-fatigue-1.0.N.aab`: upload this to Play Console
- `alert-fatigue-1.0.N-test.apk`: install directly on an Android phone to test

The version code is the run number, so every build can be uploaded as a new version.

### Local development (optional)
```bash
npm ci
npm run sync          # build www/ and copy it into android/
npx cap open android  # open in Android Studio
npm run assets        # regenerate icons/splash after changing assets/
```

## Probation: 3 months, 60 shifts

The main mode is a 3-month new-hire probation on the overnight desk: 60 shifts, 20 per month. Shifts 1–40 (Months 1 and 2) are available now.

- **Breaches are strikes.** A breach ends the night but not the run. Three strikes and you're let go.
- **A clean week clears a strike.** Finish a week with no breaches and one strike comes off your record.
- **Written warnings** for heavy business disruption. Every third warning becomes a strike.
- **Your manager** (Renee Castillo, SOC Manager) leaves a note after every shift.
- **Performance reviews after each month (shifts 20, 40 and 60)** use your overall grade (average of nightly grades), detection rate, false-positive handling, time to close, breaches and disruption. The 3-month review decides: **Hired**, **Probation extended**, or **Let go**.
- **Training shift:** a guided, clock-stopped Night 0 that walks new players through an alert, a ticket, a pivot, an intel lookup, containment and a verdict.
- **Shifts save automatically.** If Android closes the app mid-shift, the main menu offers **Resume shift** (paused) exactly where you left off. A saved probation shift can only be resumed or handed off, never restarted.
- **Every replay is different:** people, workstations and attacker IPs are re-rolled each run (across logs, tickets, hints and debriefs), 0–3 random benign carryover alerts open each shift, attack timing shifts by 0–15 minutes, and alert severity varies like real detection rules.
- **Intel lookups:** run a lookup on any external IP or domain (costs 1 minute) for owner, ASN, location, domain age and reputation. Results are realistic, not truthful.
- **Probation is one shot per night.** **Practice** mode replays any night you've reached, for best grades only, without touching your record.

## Month 1 (Hell Month): 4 weeks, shifts 1–20

The company and the people are fictional. The attack chains are modeled on real incidents and on published attacker tradecraft. Shifts unlock in order.

### Week 1 · Orientation
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 1 | **Invoice Season** | Macro phish → PowerShell → persistence → Kerberoasting → PsExec → LSASS → DCSync | The classic ransomware path |
| 2 | **The Interview** | Fake recruiter coding test → stolen cloud key → `kubectl exec` into prod → fraudulent payouts (+ poisoned CI package) | Crypto-exchange heist via fake interviews; poisoned package release |
| 3 | **Remote Hands** | MSP remote tool via third-party extension → backup remote tool → dual-control bypass → wire fraud | Remote-access platform partner abuse; bank fraud via a service provider |
| 4 | **Cold Chain** | Vendor refrigeration portal → defrost and alarm tampering → OT jump host → hypervisor wipe | Refrigeration-controller attacks; hosting-provider management-layer wipe |
| 5 | **Harbor Lights** | Post-outage chaos → VPN appliance exploit → LDAP bind creds → EDR stopped → GPO ransomware (+ leaked app API key) | Port authority outage incident; exploited VPN appliances; hardcoded app credential |

### Week 2 · Identity Crisis
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 6 | **Consent** | OAuth consent phishing → mailbox search → hidden rules → CFO-mailbox BEC | Illicit consent grants |
| 7 | **Certified** | Resume ISO/LNK → template enumeration → ESC1 certificate as domain admin → DCSync | AD CS misconfigurations |
| 8 | **Help Desk** | Vishing MFA reset → rogue federated IdP → AWS admin key → S3 extortion | Help-desk social engineering |
| 9 | **Middleman** | AiTM phishing → session cookie replay → internal phishing → refund fraud | Adversary-in-the-middle phishing kits |
| 10 | **Two Weeks' Notice** | Departing DBA → data theft → logic bomb SQL job → sabotage | Departing-employee insider cases |

### Week 3 · Iron & Wire
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 11 | **Edge Case** | Firewall mgmt auth bypass → rogue admin → config theft → RDP rule → ransomware | Firewall auth-bypass campaigns |
| 12 | **Living off the Land** | Valid account via SOHO router → WMIC → netsh portproxy → ntdsutil → OT prepositioning | State-actor living-off-the-land tradecraft |
| 13 | **Driver's Seat** | Malvertising fake installer → BYOVD EDR killer → cached admin creds → ransomware in under 3 hours | BYOVD EDR killers |
| 14 | **Exposed** | Forgotten Jenkins script console → IMDS credential theft → cryptomining → data extortion | SSRF-to-metadata credential theft |
| 15 | **Webshell** | SharePoint ToolShell → spinstall0.aspx → stolen machine keys → farm account → ransomware | On-prem SharePoint mass exploitation (CVE-2025-53770) |

### Week 4 · Hell Week (no hints)
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 16 | **Double Trouble** | Two fatal intrusions at once: exposed RDP → ransomware, and infostealer → sold creds → data theft | Access brokers + infostealer markets |
| 17 | **Supply Line** | Signed trojanized vendor update → selective second stage → PAM vault raid → golden tickets | Trojanized vendor update |
| 18 | **The Mole** | SOC analyst account takeover → SIEM suppression rule → log forwarding cut → DCSync seen only by EDR | Attacks on security tooling |
| 19 | **Extortion** | DDoS + fake-proof ransom email as distraction; print spooler exploit → DNS tunnel payroll theft | Triple extortion |
| 20 | **Kill Chain** | Dormant NAS implant → pass-the-hash → Golden SAML → rogue OAuth app → hypervisor wipe | Long-dwell state actors |

## Month 2 (The Merger): 4 weeks, shifts 21–40

Harborline acquires Bayline Logistics. Unlocks after the 1-month review and ends with the 2-month review.

### Week 5 · Merger
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 21 | **Day One** | Dormant implant in the acquired company → across the new forest trust → Harborline admin → domain | M&A integration risk |
| 22 | **Shadow Tenant** | Guest account without MFA → Teams/SharePoint discovery → internal phishing → CRM theft | Cross-tenant access during mergers |
| 23 | **Legacy VPN** | Password spray on an inherited SSL VPN → dispatch → backups destroyed → ransomware | Legacy VPNs without MFA |
| 24 | **Delegation** | Trojanized contractor tool → unconstrained delegation + printer-bug coercion → DC ticket → domain | Kerberos delegation abuse |
| 25 | **Data Room** | AiTM on an executive assistant → anonymous deal-room links → leak → extortion | M&A document leaks |

### Week 6 · Cloud Native
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 26 | **Pipeline** | `pull_request_target` injection → deploy key → cloud → payment-page skimmer | CI/CD workflow injection |
| 27 | **Container Escape** | Exposed kubelet → privileged pod → node escape → cloud role → secrets | Kubernetes misconfiguration |
| 28 | **Token Spill** | Cloud key in a public repo → bots in minutes → mining → data theft | Leaked-key bot abuse |
| 29 | **Connected App** | Stolen SaaS connected-app token → CRM bulk export → secrets mined → cloud | 2025 SaaS connected-app data theft |
| 30 | **PassRole** | Intern key → `iam:PassRole` via Lambda → admin → logging tampered → exfil | Cloud privilege escalation |

### Week 7 · Steel & Steam
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 31 | **Interlock** | USB → OT engineering workstation → PLC logic change → crane safety bypass | Stuxnet/TRITON lineage |
| 32 | **Cargo** | Dispatcher phished → fake carrier → load redirected → stolen freight | Cyber-enabled cargo theft |
| 33 | **Tailgate** | Cloned badge → network drop box → NTLM relay to AD CS (ESC8) → domain | Physical intrusion + relay |
| 34 | **Thermostat** | HVAC vendor → building-management server → flat network → payment page | Third-party HVAC pivot (Target 2013) |
| 35 | **Port Down** | Remote tool → OT historian → terminal operating system ransomware | Port and terminal ransomware |

### Week 8 · Hell Week II (no hints)
| # | Shift | Attack chain | Based on |
|---|-------|--------------|----------|
| 36 | **Prompt** | Indirect prompt injection → AI assistant collects, exfiltrates and sets up a payment change | AI agent prompt injection |
| 37 | **Deepfake** | Deepfake CFO video call → confidential wire (+ help-desk vishing for the CFO's MFA) | Deepfake executive fraud |
| 38 | **Wiper** | Internal update server → wiper posing as ransomware → credential spread → wipe | NotPetya-style wipers |
| 39 | **Two Fronts** | Stolen cloud cookies → S3 SSE-C ransomware, while an Exchange webshell races for the domain | 2025 SSE-C attacks |
| 40 | **Two Months In** | The August actor returns: Bayline NAS → directory sync server → cloud admin → hybrid wipe (+ AI assistant injection) | Hybrid identity abuse by long-dwell actors |

## MITRE ATT&CK

Every attack step (262 across 40 shifts) is tagged with real MITRE ATT&CK technique IDs (Enterprise, plus ATT&CK for ICS on the OT shifts and MITRE ATLAS for the AI-agent attacks). The debrief shows the tactic and technique for each step, linked to attack.mitre.org, and each monthly review shows coverage by tactic: which real attacks you caught and which you missed.

Command and control is its own step in 12 shifts, using the methods real crews use: HTTPS beacons with jitter, domain fronting, DNS over HTTPS, DNS tunneling, cloudflared/ngrok tunnels, reverse SSH on 443, remote-access tools, Telegram and Microsoft Graph as C2, and TLS on non-standard ports. Harmless lookalikes (backup agents, EDR hash lookups, approved tunnels and remote sessions, OneDrive sync, appliance updates) show up at random so the pattern alone never gives the answer. Blocking a C2 domain or IP while the implant's host is still up makes it fall back to backup infrastructure; isolating the host ends it.

## Field Manual and Daily Drill

- **Field Manual:** a trophy room with a card for each of the 117 ATT&CK techniques in the game. A card unlocks when you correctly flag a real attack that uses it (bronze), levels up at three catches (silver), and goes gold when caught in a Hell Week or without a hint inside the 20-minute SLA. 27 badges for milestones (Sharpshooter, Clean Week, Signal from Noise, Tunnel Rat, Second Chance, Night Owl...).
- **Daily Drill:** 8 alerts in 5 minutes, once a day, the same for everyone (seeded by date) and drawn from shifts you've reached. Wordle-style share card, an on-call streak with up to two comp days earned by perfect drills, and an optional daily reminder.

## Sound, rules and consequences

- **Sound:** synthesized in the app (no audio files): alert chimes that rise with severity, containment and verdict clicks, message pings, a breach alarm, and an optional night-office ambience. Toggle from the menu or the speaker button in the status strip.
- **Detection rule names:** every alert shows a Sigma-style rule name (`proc_access_win_lsass_memory_access`, `azure_audit_app_consent_unverified_publisher`...), chosen from the alert itself, so harmless and malicious alerts from the same detection share a name. Debriefs link the Atomic Red Team test for 74 of the techniques.
- **People notice:** contain something innocent and the business messages you (on-call teams, a locked-out exec, eventually your manager). Real employees whose machines were compromised sometimes complain too, so silence proves nothing.
- **Accuracy reports:** "Spot something wrong?" in the FAQ, every debrief and the drill results.

## How it works

- **Verdicts:** every alert is a real attack or a false positive. Close each one as Malicious or Benign.
- **Pivoting:** tap any highlighted host, user, IP, credential, vendor or OT device to see every related event and to contain it (isolate, disable, block, revoke, suspend, or lock to local control).
- **The attack chain:** each attacker step needs certain footholds to still be active. Contain the right ones and every later step never happens. Some steps can be skipped, and the attacker moves on anyway.
- **Look-alikes:** each night includes traps that look like the real attack but aren't, such as signed PowerShell from SCCM, an on-call SRE's `kubectl exec`, ticketed MSP sessions or a scheduled backup prune.
- **Hell Weeks (weeks 4 and 8):** no senior-analyst hints, multiple fatal chains, and alerts that are real but shouldn't be "contained" the obvious way.
- **Scoring:** triage accuracy and speed, compromised items contained, business disruption from containing innocent assets, how early you broke the chain, side incidents, and any hints used. Grades run from S to F, and each debrief walks through the full kill chain and explains every alert.

Progress, best grades, your rank (Tier 1 up to Two-Month Veteran) and the month total are saved in your browser's localStorage.

## iOS

The `ios/` folder is a Capacitor iOS project (iPhone, portrait). GitHub Actions → **iOS build** (manual) builds it on a macOS runner. Without Apple secrets it produces a Simulator build; with `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID` and `ASC_KEY_P8` it signs and uploads to TestFlight. Steps: `store/ios-setup.md`.
