# MMV Medical — Deployment Strategy

**Status:** Proposed release policy; not evidence that production controls are configured.

## Release model

Use CI → isolated preview/staging → human review → controlled production promotion. Prefer immutable application artifacts tied to a commit SHA. Use platform-managed preview deployments as validation environments, not as proof of production health. Canary or blue-green exposure is optional and only appropriate if the hosting platform offers real traffic control and monitoring; do not add Kubernetes or a service mesh solely to obtain those labels.

## Required gates

- Lint, typecheck, unit/integration tests, production build, and relevant browser/API smoke tests must pass on the exact commit.
- Test with synthetic patient/enquiry fixtures. Do not copy patient identifiers, health details, passport data, medical records, or private communications into previews, logs, telemetry, or external agent tools.
- Verify consent capture, purpose limitation, approved-staff authorization, workspace/row-level access controls, and audit events before release.
- AI must not diagnose, make clinical decisions, or issue final treatment plans/prices. Patient-facing communication and CRM writes remain behind the documented human approval gate.
- Clinical content and treatment-related claims require appropriate human/clinical review.
- Production promotion and patient-data access require explicit human approval.

## Database and migrations

Use expand/contract migrations. Add compatible schema first, deploy code that tolerates old/new schema, backfill idempotently, and remove obsolete structures only in a later release. Review Supabase/Postgres RLS policies and test authorized and unauthorized roles. Back up production data before risky migrations and verify restore capability. Never use a destructive schema reset against production.

## Rollout and recovery

Feature flags may control new enquiry journeys and staff-facing functionality; default sensitive features off. Flags require an owner and review date. Shadow validation is allowed only for read-only processing using synthetic or properly de-identified data; suppress all outbound messages and writes. Do not duplicate patient notifications, CRM writes, or external API side effects.

Define readiness and smoke checks for application startup, database connectivity, authentication, consent submission, approved-staff access, and audit logging. Monitor errors, latency, failed submissions, access denials, and integration failures without logging patient content. On a privacy, authorization, or clinical-safety regression, stop rollout immediately, disable the affected feature, preserve audit evidence, and use the approved incident process.

## Release checklist

- [ ] Human-reviewed PR and exact-SHA CI pass
- [ ] Synthetic-data tests; no sensitive production data in preview
- [ ] Consent, authorization, RLS and audit tests pass
- [ ] Clinical/human approval boundaries verified
- [ ] Backward-compatible migration and backup/restore plan reviewed
- [ ] Preview smoke tests pass
- [ ] Secrets are in encrypted environment configuration
- [ ] Readiness, error and privacy-safe telemetry verified
- [ ] Rollback/feature-disable procedure tested
- [ ] Human production approval recorded

No automatic merge, autonomous production deployment, clinical decision automation, or unapproved patient communication is authorized.
