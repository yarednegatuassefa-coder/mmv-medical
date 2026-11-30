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


## Evidence-first completion protocol

Before non-trivial work, write a task brief in `.github/agent-task-brief.md` (or use the PR template): state your own hypothesis, objective, user impact, constraints, exclusions, risks, and observable definition of done. Do not let the agent silently invent product intent.

After implementation, produce a report using `docs/engineering/agent-evidence-report-template.md`. Include exact commands, exit codes, test artifacts, changed files, assumptions/decisions, what each check proves and does not prove, skipped checks, unresolved risks, rollback, and a short owner comprehension quiz. Read command output and evidence before relying on the agent's summary.

Verification sequence: (1) diff hygiene and cheap static checks, (2) project unit/integration tests, (3) relevant E2E user journeys on a local/test environment, (4) property/invariant tests where meaningful, (5) differential checks for behavior-preserving migrations, and (6) a fresh-context independent review against the trusted base-branch `REVIEW.md`. Do not claim a layer ran unless there is an execution record. Challenge assumptions with boundary, malformed, retry, concurrency, and failure cases.

The independent reviewer must inspect the actual commit and list assumptions, correctness findings, severity, evidence, and pre-existing issues. It must not rely solely on the author's summary. If a change modifies `REVIEW.md`, the base-branch policy remains authoritative for that PR. If a check fails after three bounded repair attempts, stop and escalate.

A green check proves only the assertions that check executed. State explicitly what was not covered. Never treat build success, policy-file presence, or a passing unit suite as proof of end-to-end, payment, clinical, security, or production readiness. Human owners retain product, security, privacy, financial, clinical, migration, merge, and release judgment.
