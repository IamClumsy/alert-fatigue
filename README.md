# Graveyard Shift: SOC

**A night-shift SOC analyst sim.** Store name: *Graveyard Shift: SOC*. The four-week campaign is called *Hell Month*. Triage the alert queue, pivot through the logs, and break the attacker's chain before it reaches the crown jewels.

You're the overnight analyst at Harborline Freight, from 23:00 to 05:00. Alerts land in real time, and most of them are noise. Somewhere in the queue a real intrusion is moving on a schedule. Find it, contain what it depends on, and don't take down the business by isolating the wrong things.

## Play

- **In a browser:** open `index.html`. It's a single self-contained file.
- **Online:** turn on GitHub Pages (**Settings → Pages → Deploy from branch → `main` / root**). The game is then at `https://iamclumsy.github.io/killchain/` and the privacy policy at `https://iamclumsy.github.io/killchain/privacy.html`.
- **Android:** see below.

## Android app (Google Play)

The Android app is a [Capacitor 8](https://capacitorjs.com) wrapper around the same `index.html`. It targets Android 16 (API 36), runs fully offline with bundled fonts, and handles the Android back button.

| Path | What it is |
|---|---|
| `index.html` | The game (source of truth for web and app) |
| `scripts/build-web.mjs` | Builds `www/` for the app (swaps Google Fonts for bundled fonts) |
| `capacitor.config.json` | App id `io.github.iamclumsy.graveyardshift`, name, system bars |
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
- `graveyard-shift-1.0.N.aab`: upload this to Play Console
- `graveyard-shift-1.0.N-test.apk`: install directly on an Android phone to test

The version code is the run number, so every build can be uploaded as a new version.

### Local development (optional)
```bash
npm ci
npm run sync          # build www/ and copy it into android/
npx cap open android  # open in Android Studio
npm run assets        # regenerate icons/splash after changing assets/
```

## Probation: your first 90 days

The main mode is a 90-day new-hire probation on the overnight desk (60 nights over 3 months; Month 1 is available now).

- **Breaches are strikes.** A breach ends the night but not the run. Three strikes and you're let go.
- **A clean week clears a strike.** Finish a week with no breaches and one strike comes off your record.
- **Written warnings** for heavy business disruption. Every third warning becomes a strike.
- **Your manager** (Renee Castillo, SOC Manager) leaves a note after every shift.
- **Performance reviews at days 30, 60 and 90** use your overall grade (average of nightly grades), detection rate, false-positive handling, time to close, breaches and disruption. Day 90 decides: **Hired**, **Probation extended**, or **Let go**.
- **Training shift:** a guided, clock-stopped Night 0 that walks new players through an alert, a ticket, a pivot, an intel lookup, containment and a verdict.
- **Shifts save automatically.** If Android closes the app mid-shift, the main menu offers **Resume shift** (paused) exactly where you left off. A saved probation shift can only be resumed or handed off, never restarted.
- **Every replay is different:** people, workstations and attacker IPs are re-rolled each run (across logs, tickets, hints and debriefs), 0–3 random benign carryover alerts open each shift, attack timing shifts by 0–15 minutes, and alert severity varies like real detection rules.
- **Intel lookups:** run a lookup on any external IP or domain (costs 1 minute) for owner, ASN, location, domain age and reputation. Results are realistic, not truthful.
- **Probation is one shot per night.** **Practice** mode replays any night you've reached, for best grades only, without touching your record.

## Month 1 (Hell Month): 4 weeks, 20 nights

The company and the people are fictional. The attack chains are modeled on real incidents and on published attacker tradecraft. Nights unlock in order.

### Week 1 · Orientation
| # | Night | Attack chain | Based on |
|---|-------|--------------|----------|
| 1 | **Invoice Season** | Macro phish → PowerShell → persistence → Kerberoasting → PsExec → LSASS → DCSync | The classic ransomware path |
| 2 | **The Interview** | Fake recruiter coding test → stolen cloud key → `kubectl exec` into prod → fraudulent payouts (+ poisoned CI package) | Crypto-exchange heist via fake interviews; poisoned package release |
| 3 | **Remote Hands** | MSP remote tool via third-party extension → backup remote tool → dual-control bypass → wire fraud | Remote-access platform partner abuse; bank fraud via a service provider |
| 4 | **Cold Chain** | Vendor refrigeration portal → defrost and alarm tampering → OT jump host → hypervisor wipe | Refrigeration-controller attacks; hosting-provider management-layer wipe |
| 5 | **Harbor Lights** | Post-outage chaos → VPN appliance exploit → LDAP bind creds → EDR stopped → GPO ransomware (+ leaked app API key) | Port authority outage incident; exploited VPN appliances; hardcoded app credential |

### Week 2 · Identity Crisis
| # | Night | Attack chain | Based on |
|---|-------|--------------|----------|
| 6 | **Consent** | OAuth consent phishing → mailbox search → hidden rules → CFO-mailbox BEC | Illicit consent grants |
| 7 | **Certified** | Resume ISO/LNK → template enumeration → ESC1 certificate as domain admin → DCSync | AD CS misconfigurations |
| 8 | **Help Desk** | Vishing MFA reset → rogue federated IdP → AWS admin key → S3 extortion | Help-desk social engineering |
| 9 | **Middleman** | AiTM phishing → session cookie replay → internal phishing → refund fraud | Adversary-in-the-middle phishing kits |
| 10 | **Two Weeks' Notice** | Departing DBA → data theft → logic bomb SQL job → sabotage | Departing-employee insider cases |

### Week 3 · Iron & Wire
| # | Night | Attack chain | Based on |
|---|-------|--------------|----------|
| 11 | **Edge Case** | Firewall mgmt auth bypass → rogue admin → config theft → RDP rule → ransomware | Firewall auth-bypass campaigns |
| 12 | **Living off the Land** | Valid account via SOHO router → WMIC → netsh portproxy → ntdsutil → OT prepositioning | State-actor living-off-the-land tradecraft |
| 13 | **Driver's Seat** | Malvertising fake installer → BYOVD EDR killer → cached admin creds → ransomware in under 3 hours | BYOVD EDR killers |
| 14 | **Exposed** | Forgotten Jenkins script console → IMDS credential theft → cryptomining → data extortion | SSRF-to-metadata credential theft |
| 15 | **Webshell** | SharePoint ToolShell → spinstall0.aspx → stolen machine keys → farm account → ransomware | On-prem SharePoint mass exploitation (CVE-2025-53770) |

### Week 4 · Hell Week (no hints)
| # | Night | Attack chain | Based on |
|---|-------|--------------|----------|
| 16 | **Double Trouble** | Two fatal intrusions at once: exposed RDP → ransomware, and infostealer → sold creds → data theft | Access brokers + infostealer markets |
| 17 | **Supply Line** | Signed trojanized vendor update → selective second stage → PAM vault raid → golden tickets | Trojanized vendor update |
| 18 | **The Mole** | SOC analyst account takeover → SIEM suppression rule → log forwarding cut → DCSync seen only by EDR | Attacks on security tooling |
| 19 | **Extortion** | DDoS + fake-proof ransom email as distraction; print spooler exploit → DNS tunnel payroll theft | Triple extortion |
| 20 | **Kill Chain** | Dormant NAS implant → pass-the-hash → Golden SAML → rogue OAuth app → hypervisor wipe | Long-dwell state actors |

## How it works

- **Verdicts:** every alert is a real attack or a false positive. Close each one as Malicious or Benign.
- **Pivoting:** tap any highlighted host, user, IP, credential, vendor or OT device to see every related event and to contain it (isolate, disable, block, revoke, suspend, or lock to local control).
- **The attack chain:** each attacker step needs certain footholds to still be active. Contain the right ones and every later step never happens. Some steps can be skipped, and the attacker moves on anyway.
- **Look-alikes:** each night includes traps that look like the real attack but aren't, such as signed PowerShell from SCCM, an on-call SRE's `kubectl exec`, ticketed MSP sessions or a scheduled backup prune.
- **Hell Week:** no senior-analyst hints, multiple fatal chains, and alerts that are real but shouldn't be "contained" the obvious way.
- **Scoring:** triage accuracy and speed, compromised items contained, business disruption from containing innocent assets, how early you broke the chain, side incidents, and any hints used. Grades run from S to F, and each debrief walks through the full kill chain and explains every alert.

Progress, best grades, your rank (Tier 1 up to Hell Month Survivor) and the month total are saved in your browser's localStorage.
