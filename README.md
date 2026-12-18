# Pad Passport — Falling Stars by Cave Labs

Built for a $15,000 judged contest (AWS Amplify, deadline Jan 15, 2027
11:59 PM PST). Stakes stated plainly; honesty hard lines unchanged.

Falling Stars is a streetwear cap with hidden impact-absorbing pad
cassettes, for fall-conscious people who won't wear obvious protective
gear. **The cap is NOT a helmet, does not meet bicycle helmet
standards, and is never a helmet substitute. It does not prevent
falls. There is no automatic fall detection, anywhere, ever.** No
measured drop curve exists yet. Price: **Owner Decision, Pending.**

Pad Passport is the companion app: honest bench test, pad-set life
tracking, manual caregiver check-in, prevention completion receipts,
and claims published only as fast as evidence earns them (Known /
Projected / To Prove, never blended).

## Run it
Static app, no build step, no startup network. Open `public/index.html`
in a browser, or serve `public/`. Core works offline and under file://
in an Android WebView wrap (webpage + PWA + APK conversion target).
Hosted on AWS Amplify Gen 3 as a static app — no backend, by design:
all wearer data stays on-device (zero-account local vault).

## Process (how this was built)
In-house private preproduction (never published) → sieve (REAL — WITH
FLAGS, 93/93 buttons) → orderly deconstruction → reprompt from the
deconstruction (PROMPT.md) → this reconstruction. Fixes applied are
listed in REMOVALS.md (delete-first).

## Verify
`node verify/boot-test.js` — jsdom boot at file://, clicks every
button, census FIRED/ERROR. Script blocks pass `node --check`.
Phone verdict on a real device is still owed; jsdom is not a phone.

## Can't do (full size — part of the delivery)
- No measured drop curve yet: no cast pad, no drop rig data. The Lab
  measures relative bench deltas only; phone peak-g is never a
  headline or safety claim (~60 Hz sampling, clipping).
- No protective efficacy claim of any kind. Material (starting
  candidate: butyl rubber + hollow glass microspheres) is a candidate
  family to test, not proven, not chosen forever.
- No automatic fall detection — manual check-in only. Caregiver
  receipts show prepared / handed to OS / human replied
  (wearer-confirmed); the app cannot confirm sent/delivered/alerted.
- No price, segment, country, regulatory lane, or license decided —
  owner decisions pending, flagged in-app, never invented.
- No backend/accounts/cloud sync in this build (static-only Amplify).
  Online checkpoint anchoring, rig-over-wireless, NFC seal reading,
  sentinel cohort, recall network, personalized prevention pathway:
  grey Phase 2/3 buttons, named with gates, never simulated.
- Service-life/replacement rule is a labeled placeholder pending
  sentinel data. No replacement interval is asserted.
- Prevention cards are general information with verified sources
  (CDC STEADI, NHS falls prevention, CDC Heads Up; verified
  Dec 17, 2026). No risk score, diagnosis, or personalized verdict.
  Clinical/legal review of wording is still owed.
- Hash chain is tamper-evident only against a witnessed checkpoint
  held outside the device; it is not tamper-proof.
- First-run Button Log + code analysis ship in this build and are
  REMOVED after test/export in the final build (standing rule).
- Not deployed yet: AWS account/sign-in is the owner's tap; preview
  first, phone test, production only on owner yes.

## Innovations (builder additions, gated)
A. Paper Witness Pocket Card — printable checkpoint card a witness
   signs; offline anchoring for the ledger.
B. Feelable coverage map — tappable zones showing where padding is
   and is NOT, usable by touch/screen reader. Geometry disclosure,
   not a protection claim.

## Demo
See DEMO-WALKTHROUGH.md — outcome-agnostic, never scripted to a
fixed result.
