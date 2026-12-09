# iOS: the Apple piece (do this whenever you're ready)

Everything else is already done. The iOS app builds on GitHub (Actions → **iOS build** → Run workflow).
Until the four secrets below exist, that run only proves the app compiles. Once they exist, the same
run signs the app and uploads it to TestFlight. No Mac needed.

## 1. Join the Apple Developer Program ($99/year)
- developer.apple.com/programs/enroll, with an Apple Account that has two-factor authentication on.
- Enroll as an **individual** (your legal name shows as the seller) or an **organization**
  (needs a legal entity and a free D-U-N-S number; the company name shows as the seller).
- Approval can take a day or two.

## 2. Create the app record in App Store Connect
- appstoreconnect.apple.com → Apps → **+** → New App.
- Platform: iOS. Name: **Alert Fatigue: SOC Analyst Sim**. Primary language: English (U.S.).
- Bundle ID: **io.github.iamclumsy.alertfatigue** (register it first under
  developer.apple.com → Certificates, IDs & Profiles → Identifiers if it isn't offered).
- SKU: anything, e.g. `alert-fatigue-soc`.

## 3. Create an App Store Connect API key
- App Store Connect → Users and Access → **Integrations** → App Store Connect API → **+**.
- Name: `GitHub CI`. Access: **App Manager**.
- Download the `.p8` file (you can only download it once). Note the **Key ID** and the **Issuer ID**.

## 4. Add four secrets to the GitHub repo
github.com/IamClumsy/alert-fatigue → Settings → Secrets and variables → Actions → New repository secret:

| Secret | Value |
|---|---|
| `APPLE_TEAM_ID` | 10-character Team ID (developer.apple.com → Account → Membership details) |
| `ASC_KEY_ID` | the API key's Key ID |
| `ASC_ISSUER_ID` | the Issuer ID shown above the keys list |
| `ASC_KEY_P8` | open the `.p8` file in a text editor and paste the whole thing, including the BEGIN/END lines |

## 5. Run the build
- Actions → **iOS build** → Run workflow.
- When it finishes, the build appears in App Store Connect → TestFlight after Apple processes it (10–30 minutes).
- Install the **TestFlight** app on your iPhone; internal testers (you) can install right away.
- Outside testers need a short beta review the first time.

## 6. Submitting to the App Store
- Screenshots: iPhone 6.9" (1320×2868 or 1290×2796). I can generate these from the game.
- Privacy: "Data Not Collected" (the game stores progress only on the device).
- Age rating questionnaire: no violence/gore beyond descriptions of cyberattacks; no gambling, no user content.
- Review notes: mention it's a fully offline single-player training game with no account.
