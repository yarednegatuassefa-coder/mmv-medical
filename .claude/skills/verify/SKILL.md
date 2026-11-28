---
name: verify
description: Verify MMV changes with clinical and privacy gates intact.
---

1. Read AGENTS.md, CLAUDE.md, failures.md, and harness docs.
2. Run git diff --check and npm ci.
3. Run npm run harness:check, npm run architecture:check, npm run type-check, npm test, and npm run build.
4. Test changed lead/patient flows with synthetic fixtures; verify consent, authorization, duplicate handling, and audit events.
5. No live CRM writes, patient messages, real patient data, treatment documents, or paid provider calls.
6. Record exact commands, outcomes, skipped checks, and manual clinical/privacy acceptance.
