# Pad Passport — How It Works

Pad Passport is the companion app for **Falling Stars by Cave Labs**, a
streetwear cap with hidden impact-absorbing pads for fall-conscious
wearers who refuse obvious protective gear.

**Honesty gates, up front:** the cap is **not a helmet**, does not meet
bicycle helmet standards, and is never a helmet substitute. It does
not prevent falls. There is **no automatic fall detection**, anywhere,
ever. There is **no measured drop curve yet**. Price is **Owner
Decision, Pending**. The pad materials are **not in hand yet** —
sourcing them is a gate before one cast pad, one drop rig, and one
measured curve.

## The pipeline that built this

1. **Master prompt** — the build brief, with standing rules repeated at
   the door: no faked capability, can't-do list is part of the
   delivery, later-phase functions stay grey and named, never
   simulated.
2. **Innovation session** — multiple AI contributors generated
   candidate features; every idea was sieved before any of it entered
   the prompt. Ideas first, prompt rewritten to fit.
3. **Sieve** — each candidate was judged needed / plausible with
   rework / able to win. What survived became the prompt; what didn't
   was cut, with reasons recorded.
4. **In-house preproduction** — a private, unpublished first build made
   in-house to test the prompt. It was never published and is not the
   entry; it exists so the prompt could be proven before the real
   build.
5. **Deconstruction** — the preproduction was sieved: booted like a phone
   browser, every button clicked, claims audited, exports leak-checked.
   Verdict: **REAL — WITH FLAGS, 93/93 buttons FIRED, 0 errors.**
   See `SIEVE.html` for the full report.
6. **Reprompt from the deconstruction** — the Amplify build prompt
   (`PROMPT.md`) was written from what the deconstruction proved:
   keep exactly what was real, fix the flags, drop what hosting makes
   unnecessary. The entry was not copied from the preproduction file.
7. **Amplify reconstruction** — this repository: the app rebuilt from
   the reprompt, hosted on AWS Amplify as a static app, preview
   verified live before any production deploy.

## How to run it

Static app, no build step, no startup network, no backend — wearer
data stays on-device.

- Open `public/index.html` in a browser, or serve the `public/`
  folder with any static host.
- Core works offline and under a `file://` origin.
- On AWS Amplify, `amplify.jsonc` publishes `public/` as a static
  app. There is no backend block, by design.
- Verify locally: `node verify/boot-test.js` boots the app in jsdom
  at `file://`, clicks every button, and reports FIRED/ERROR counts.
  A real-device phone verdict is still owed; jsdom is not a phone.

## What the app does

- **Cold-buyer gate** — what it is, what it is not, proof today,
  price pending, and a not-for-you exit to a certified helmet or a
  clinician.
- **Honest Drop-Test Lab** — commit the test plan before measuring,
  void bad runs instead of deleting them, noise-floor verdicts,
  fixture data labeled and excluded from real counts.
- **Pad Passport** — pad-set identity, life tracking, coverage map,
  replacement rules labeled unknown where they are unknown.
- **Fit + Dexterity** — hair profiles, retention-dial check, big tap
  targets, weakest-day setting.
- **Caregiver Circle** — manual check-ins with honest receipt states:
  prepared → handed to OS → human replied. Never "sent", "delivered",
  or "alerted".
- **Prevention Actions** — sourced, dated cards. No risk score.
- **Evidence Firewall + Ledger** — every claim in one of three
  buckets, Known / Projected / To Prove, never blended; a
  blocked-phrases firewall on new claims; hash-chained ledger with
  witnessed checkpoints.
- **Protection-in-Practice Log** — worn / why-not / comfort.
- **What Funding Unlocks** — the prize allocation ledger, published
  in the open. No donate button.

Later-phase functions appear as grey buttons with their name,
"upgrade needed", and their gate — wired as far as the current phase
allows, never simulated, never deleted.

## Can't-do list (part of the delivery)

- No measured drop curve exists yet; no efficacy claim is made.
- Pad materials are not in hand yet; sourcing is the next gate.
- No automatic fall detection, anywhere, ever.
- No backend, no accounts, no cloud sync — data stays on-device;
  export files are the backup.
- Phone verdict on a real device is still owed.
- Price, buyer, and ask are owner decisions, still pending.

Proof beats promises. Claims publish only as fast as evidence earns
them.
