# Kill Chain

**A night-shift SOC analyst sim.** Triage the alert queue, pivot through the logs, and break the attacker's chain before it reaches the crown jewels.

You're the overnight analyst at Harborline Freight, from 23:00 to 05:00. Alerts land in real time, and most of them are noise. Somewhere in the queue a real intrusion is moving on a schedule. Find it, contain what it depends on, and don't take down the business by isolating the wrong things.

## Play

Open `index.html` in any modern browser. It's a single self-contained file: no build step and no dependencies apart from Google Fonts.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from branch → `main` / root**).

## The nights

Each night's attack chain is modeled on real incidents from October–November 2026. The company and the people are fictional.

| # | Night | Attack chain | Based on |
|---|-------|--------------|----------|
| 1 | **Invoice Season** | Macro phish → PowerShell → persistence → Kerberoasting → PsExec → LSASS dump → DCSync | The classic ransomware path |
| 2 | **The Interview** | Fake recruiter "coding test" → stolen cloud key → `kubectl exec` into prod → fraudulent payouts. Side incident: poisoned package in CI | Binance theft (fake job interviews, compromised engineer laptop); LiteLLM poisoned release |
| 3 | **Remote Hands** | MSP remote-access tool via a third-party extension → backup remote tool → dual-control bypass → wire fraud. Side incident: data theft | ConnectWise ScreenConnect partner-extension abuse; Crédit Mutuel Arkéa service-provider fraud |
| 4 | **Cold Chain** | Vendor refrigeration portal → defrost tampering and alarm suppression → shared vendor password → OT jump host → hypervisor → backup deletion → mass VM wipe | Refrigeration-controller attacks on French supermarkets and the blood service; the Beget management-layer wipe |

## How it works

- **Verdicts:** every alert is a real attack or a false positive. Close each one as Malicious or Benign.
- **Pivoting:** tap any highlighted host, user, IP, credential, vendor or OT device to see every related event and to contain it (isolate, disable, block, revoke, suspend, or lock to local control).
- **The attack chain:** each attacker step needs certain footholds to still be active. Contain the right ones and every later step never happens. Some steps can be skipped, and the attacker moves on anyway.
- **Look-alikes:** each night includes traps that look like the real attack but aren't, such as signed PowerShell from SCCM, an on-call SRE's `kubectl exec`, ticketed MSP sessions or a scheduled backup prune.
- **Scoring:** triage accuracy and speed, compromised items contained, business disruption from containing innocent assets, how early you broke the chain, side incidents, and any hints used. Grades run from S to F, and each debrief walks through the full kill chain and explains every alert.

Progress and best grades are saved in your browser's localStorage.
