# Agent Toolkit proof — Dec 15, 2026

- AWS CLI installed user-local: aws-cli/2.44.0 (~/workspace/bin/aws),
  meets runbook 2.43+ for amplifygen3.
- `aws agent-toolkit add-skill --skill-name aws-amplify` first failed:
  "No supported AI coding agents found" (Max is not on the supported
  list: claude-code, cline, codex, cursor, devin, gemini-cli, kiro,
  openclaw, opencode, pi, universal, windsurf).
- After creating the standard skill home ~/.claude/skills, detection
  passed but the CLI's skill download failed through this machine's
  egress proxy (two attempts, logs in this folder).
- Installed via the other official route from builder.aws.com:
  `npx skills add aws/agent-toolkit-for-aws/skills --skill aws-amplify`
  Exit 0, "Installed 1 skill ✓ aws-amplify". Skill version 3 files at
  ~/.claude/skills/aws-amplify/ (SKILL.md + references/), read by Max
  directly before build commands.
- Honest flag: `aws agent-toolkit list-installed-skills` still reports
  an empty registry — the CLI did not register the npx-route install.
  Retry the CLI route before submission; if it still fails, this folder
  is the proof record: official command attempted, official alternate
  route succeeded, skill present and used.
- No AWS account calls made. No credentials touched. Account creation
  and sign-in are Dennis's taps.
