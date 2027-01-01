# Initial Research Constraint and Baseline Protocol

**Status:** Architecture and governance inspected; provider-acquisition baseline blocked by compliance evidence gaps. No patient records or production database were accessed.

## Architecture observed
- Next.js application with Supabase SSR/PostgreSQL and an Anthropic SDK dependency.
- Enquiry intake has explicit response consent; marketing consent is separate. CRM synchronization is disabled.
- Current permitted posture is non-promissory education and enquiry capture, subject to legal review and owner approval.
- Provider-led patient acquisition, referral claims, booking promises and treatment-package sales are not ready. Provider identity/licensing, clinical governance, jurisdiction, lawful basis, retention, processor contracts and international-transfer evidence remain unresolved.

## First constraint hypothesis
Documented provider, legal and privacy readiness—not lead conversion—is the binding constraint. Improving acquisition before these prerequisites are evidenced would increase exposure without establishing that MMV can lawfully and safely fulfil the service.

## Baseline experiment
**Experiment:** Build and independently review a provider/compliance evidence register before any provider-led acquisition.

**Primary metric:** Verified evidence coverage = applicable mandatory evidence items independently verified and in date / applicable mandatory evidence items.

Track provider legal identity, facility licence, clinical leadership, clinician credentials, service scope, clinical governance, capacity/availability, insurance/quality, aftercare, commercial agreement, referral-compensation review and refresh ownership.

**Baseline status:** The reviewed readiness register does not record a verified provider evidence bundle. Confirm the applicable denominator against the current intended jurisdiction and service scope. Missing evidence is not proof that a provider is invalid.

## Research/evaluation loop
AI researches public regulator requirements and organizes source-linked checklists. Human legal/clinical reviewers verify source, issuer, scope, currency and applicability. Use synthetic enquiry scenarios to test consent, opt-out, duplicate lead, unsupported language, urgent clinical question and approval gates. Evaluate administrative reliability and consent completeness; do not optimize conversion ahead of readiness. Qualified humans approve provider claims, clinical content, prices, patient communications and CRM writes.

## First next action
Resolve legal/controller identity and jurisdiction map, then establish the applicable provider-evidence checklist with qualified legal and clinical reviewers. Do not launch provider-led acquisition or make provider/clinical claims.

## Guardrails
No patient identifiers, health information, passport details, private conversations or raw CRM exports to external agents or telemetry. Software tests do not establish clinical validity.
