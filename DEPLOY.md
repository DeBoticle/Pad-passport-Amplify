# Deploy — prepared up to Dennis's tap (nothing executed)
Static-only Amplify Gen 3. No backend block (honest: zero-account
local vault by design). Skill: aws-amplify v3 (~/.claude/skills).
Proof logs: docs/agent-toolkit-proof/ (Dec 15 install; retry CLI
skill registration before submission — registry was empty Dec 15).

## Dennis taps first
1. Confirm AWS account + plan (Basic free tier for contest lane;
   Paid Tier only if Activate credits pursued — his call).
2. Sign in himself; credentials via secure route only, never chat.

## Then Max runs (preview first, production only on Dennis yes)
```
aws amplifygen3 app list                 # verify credentials
aws amplifygen3 create --name pad-passport
aws amplifygen3 deploy                   # preview environment
```
Checksum live preview vs public/ md5s, Dennis phone-tests the
preview URL, fixes, then production ONLY on his explicit yes:
```
aws amplifygen3 deploy -e production
```
Weekly backend/hosting visit through judging; log visits in repo.

## Local state verified Dec 17 2026
- public/index.html 93/93 buttons FIRED, 0 errors (jsdom file://)
- 3 script blocks node --check PASS; zero external refs
- icons: icon-512/192, apple-touch-icon 180, favicon-32, manifest
- aws amplifygen3 app list from this VM: cannot reach AWS
  (no credentials configured, by design) — stops at Dennis sign-in.
