# MMV Medical Verification Baseline

**Baseline date:** 2027-01-01
**Status:** Initial documentation baseline; timings and current pass rates are not measured.
**Authority:** MMV AGENTS.md, CLAUDE.md, failures.md, consent/privacy rules and qualified clinical review remain controlling.

Shared method: [Portfolio Agent Verification Loop](https://github.com/yarednegatuassefa-coder/home/blob/agent-verification-loop-2027/standards/agent-verification-loop.md), proposed in Home PR #73 and not yet merged.

## Critical workflows and invariants

| Priority | Workflow | Required invariant | Evidence |
|---|---|---|---|
| P0 | Patient-data access | Only authorized roles access minimum necessary patient/prospect data | Negative authorization, RLS/integration and access-control review |
| P0 | Consent/coordination | Consent is explicit and traceable; it is not inferred from a message or form view | State-transition and audit tests |
| P0 | Patient communication | No message is sent without required human approval | Workflow policy tests and synthetic E2E |
| P0 | Clinical content | AI does not diagnose, promise outcomes, set final prices or issue treatment plans | Policy/evaluation cases and qualified clinical review |
| P1 | Provenance | Claims/provider information and revisions have traceable sources and review state | Contract/schema tests and human review |
| P1 | Recovery | Outage, duplicate submissions and retries cannot duplicate contact or bypass approval | Integration and idempotency tests |

## Existing verification surface

The package metadata declares npm run harness:check, npm test (Node test runner over tests/*.test.mjs), npm run type-check / npm run typecheck (TypeScript), npm run lint (ESLint), npm run build (Next.js) and npm run architecture:check. The harness README requires harness check, tests, type-check and build.

These are configured commands, not evidence of a current pass. No runtime checks were executed in this documentation-only change.

## Test strategy and data boundary

Use synthetic patient/prospect identities and fabricated medical scenarios only. Never place patient identifiers, health details, medical records, passport data, private communications or real contact details in fixtures, logs, screenshots, external agents or telemetry.

Test deny-by-default authorization, role escalation, cross-tenant access, consent revocation and stale sessions. Test that message drafting and approval are distinct states; retries and duplicate submissions cannot bypass approval or send twice. Evaluate multilingual encoding, malformed input and safe rendering without inventing clinical translations or claims. Test provider/facility provenance and stale-source handling.

Clinical correctness, treatment suitability, prices and patient-facing claims require qualified human review. Software tests cannot validate clinical truth.

## Browser QA and approval gates

Use only disposable staging with synthetic accounts/data. Disable real outbound email, WhatsApp, SMS, CRM writes, bookings and payment actions; use test sinks or provider sandboxes. Capture artifacts only with synthetic content. QA agents may flag defects and propose PRs; they cannot approve/send patient communications, write CRM records, make clinical decisions, merge or deploy.

## Performance, evidence and initial status

Measure cold/warm harness, lint, type-check, test and build timings on the same runner. Keep fast local checks focused on static checks and relevant synthetic tests; retain complete CI and privacy/security regression checks for PR gates. Do not add external telemetry without explicit approval.

Report exact commit, synthetic fixture scope, access/consent/approval invariants, commands/exit codes, test cases, browser flows/artifacts, skipped checks, independent reviewer, unresolved clinical/privacy questions and qualified human approvals. Green tests do not authorize patient contact, CRM writes, clinical advice, final pricing or launch.

- Commands: declared, not run for this documentation-only PR.
- Test quality, coverage and runtime: not audited/measured here.
- Browser QA: not performed.
- External messaging/CRM integrations: disabled or sandboxed during QA.
- Formal verification: no immediate need established; start with consent, authorization and communication-approval invariants.
- Human approval remains mandatory for clinical content, patient communications, CRM writes, privacy/security exceptions, merge and deployment.


## Recursive failure learning and factory governance

Every confirmed defect found in review, CI, QA, staging or production must improve the detector as well as the code. Follow the shared [Portfolio Agent Verification Loop](https://github.com/yarednegatuassefa-coder/home/blob/agent-verification-loop-2027/standards/agent-verification-loop.md), especially its recursive verification and software-factory sections. Record material escaped defects using the [Verification Incident Record](https://github.com/yarednegatuassefa-coder/home/blob/agent-verification-loop-2027/templates/verification-incident.md).

For each defect: reproduce safely; fix it; ask exactly why the agent's checks missed it; classify the failed detection layer; add the cheapest durable control (regression test, property/fuzz case, independent oracle, database/E2E test, model invariant, lint/architecture rule, runner fix or explicit agent-skill/blueprint gate); demonstrate that the new control catches the old failure where feasible; test adjacent cases; and obtain human review of the verifier itself. Preserve a sanitized, replayable case in the project evaluation corpus. Do not treat a passing test written from the same faulty assumption as independent proof.

Agents must state whether they executed the actual application/built artifact for user-visible changes. If not, they must explain the environment limitation and supply compensating evidence. The reviewer must challenge the verification claims, not merely read the implementation. No agent may approve its own fix or its own verification-policy change.

Keep factory workflow configuration versioned with the project: stages and transitions, human gates, worker roles, isolated runners, skills, allowlisted triggers, evaluation criteria and pinned benchmark tasks. Factory changes require PR review, security/permission review and a controlled baseline-versus-candidate evaluation. Scorers remain advisory until validated against human-labeled cases. A self-improvement agent may propose a PR but cannot merge it, weaken gates, grant itself permissions or change its own grader/holdout. No new vendor, paid service or external agent runtime is implied by this documentation.

Track correctness, escaped-defect recurrence, verification completeness, human corrections, cost per accepted change, latency and security/privacy violations separately. Speed or cost gains never compensate for weaker business invariants or safety controls.


## Project benchmark seeds (proposed; not yet executable)

Use the shared [benchmark catalog](https://github.com/yarednegatuassefa-coder/home/blob/agent-verification-loop-2027/factory/benchmarks/README.md). Initial MMV cases:
- `MMV-PRIV-001`: enquiry data must be minimized and inaccessible to unauthorized roles/tenants.
- `MMV-BOOK-001`: booking and consent states must be explicit; patient-facing automation must not invent diagnoses or unsupported clinical advice.

Use synthetic identities and messages only. Access-control tests must prove both allowed and denied paths. Clinical content and escalation criteria require qualified human review; no patient data belongs in benchmarks or agent logs.
