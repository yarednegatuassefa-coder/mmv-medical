# Security baseline — MMV Medical

This repository adopts the portfolio [Security & Resilience Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/portfolio-security-resilience.md), subject to MMV's stricter patient-safety, privacy, consent and clinical-review rules in `AGENTS.md`, `CLAUDE.md` and the clinical workflow specifications.

## Protected assets
Patient identifiers, health details, medical records, treatment enquiries, private communications, consent records, clinical documents, credentials and CRM records are highly sensitive.

## Mandatory controls
- Collect the minimum patient information needed for the stated purpose; define retention and deletion behavior.
- Enforce server-side authorization for patient, staff, clinician, administrator and CRM access. Verify ownership on every record and file operation.
- Never send identifiable patient data, health details, private communications or medical records to external AI providers, agents, logs, analytics or test fixtures.
- Use synthetic patient scenarios for development and tests. Treat de-identification as a governed process.
- Patient-facing messages, treatment plans, prices, clinical recommendations and CRM writes require existing authorized human/clinical review. AI cannot approve clinical conclusions.
- Keep model/API secrets server-side; use least-privilege credentials and separate environments.
- Audit access to sensitive records and privileged changes without logging sensitive payloads.
- Rate-limit public enquiry and authentication endpoints; protect file uploads and generated documents.

## Release and recovery
Test authorization denial, patient-record ownership, consent, data minimization, upload/document access and approval gates. Block release on patient-data exposure or bypass of clinical/human review. Maintain protected backups, restoration evidence and an incident/privacy response procedure.

## Status
Adoption is in progress. This is not a privacy certification or clinical security audit; record verified evidence and residual risk separately.