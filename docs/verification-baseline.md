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
