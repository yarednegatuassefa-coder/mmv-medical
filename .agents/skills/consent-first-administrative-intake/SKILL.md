---
name: consent-first-administrative-intake
description: Handle non-clinical multilingual enquiry intake and administrative coordination. Use when checking consent, classifying administrative requests or preparing a human-reviewed response.
owner: MMV Medical
version: 0.1.0
status: experimental
---

# Consent-first administrative intake

## Purpose
Support patient autonomy and administrative coordination without turning intake into clinical triage, diagnosis or an unapproved marketing funnel.

## Procedure
1. Identify channel and exact information voluntarily supplied; use approved sources and minimum necessary data.
2. For the public form, collect only approved contact fields and one non-clinical coordination topic. Do not reintroduce treatment area, budget, travel month, free-text medical message or health-history fields.
3. Confirm response consent before processing a response-consented enquiry. Marketing preference is separate and optional.
4. If response consent is absent or withdrawn, stop the response workflow. Explain the choice without pressure.
5. Classify as administrative coordination, general non-clinical information or clinical question requiring qualified-human handling.
6. Never diagnose, prescribe, recommend treatment, set final pricing or promise appointment/provider/outcome.
7. Prepare only a draft administrative response. An authorized human reviews and sends through approved channels.
8. Respect opt-outs and preferences. Do not trigger CRM sync or outbound WhatsApp without separate approval.
9. Use fabricated contact details and synthetic scenarios. Never expose patient identifiers or health details to external agents.

## Pass criteria
Consent is explicit and server-enforced; marketing opt-in is not required for a response; clinical questions are escalated; no unapproved send, CRM write or provider promise occurs.

## Forbidden
No diagnosis, treatment recommendation, final price, clinical claim, patient-facing send, CRM write, patient-data export or external model transfer of real patient data.
