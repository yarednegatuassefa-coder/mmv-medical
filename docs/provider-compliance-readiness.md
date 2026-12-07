# MMV Medical — Provider & Compliance Readiness Register

**Assessment date:** 7 December 2026  
**Assessment type:** Repository/source-document review; not a legal opinion, clinical audit, provider credential verification or production-system certification.  
**Current decision:** **NOT READY for provider-led patient acquisition, referral claims, booking promises or treatment-package sales.**  
**Permitted posture:** Non-promissory education and enquiry capture with current privacy/consent controls, subject to legal review and owner approval.

## 1. Executive assessment

The public enquiry component explicitly states that MMV is still building its provider network, cannot promise clinic availability or a treatment booking, and that clinical assessment and treatment decisions belong to a licensed treating provider. The form also says no clinic partnership or treatment availability is implied.

The repository's clinical/treatment marketing register marks prices, savings comparisons, package inclusions, clinical superiority/material claims, provider credentials, facility licensing, manufacturer brands, treatment duration, outcome-like wording, popularity and "free" claims as **Pending**. The repository contains no approved evidence bundle or signed approval record for those claim classes.

The privacy notice itself says MMV still needs to confirm its legal entity, controller details, actual retention periods, processor agreements, processing locations, lawful bases, international-transfer safeguards and jurisdiction-specific rights before treating the notice as final.

This is not a finding that a provider or claim is false. It means documentary proof and accountable approval are not yet recorded in the reviewed project source.

## 2. Evidence reviewed

- `AGENTS.md`, `CLAUDE.md`, `failures.md`, `harness/README.md`, `harness/feature-list.json`, and latest `harness/progress.md`.
- `docs/clinical-marketing-claims-approval.md` and `docs/workflow-governance.md`.
- Public enquiry form and Zod validation schema.
- Lead-capture server action and privacy notice.
- Existing dashboard/analytics source code (source review only; no CRM/database records accessed).
- Current public-form copy concerning provider network status.

No patient records, CRM rows, credentials, provider portals, clinic documents or production database records were accessed.

## 3. Provider onboarding evidence register

No provider should be described as a partner, recommended provider, licensed facility or available treatment destination until each applicable row is evidenced and approved.

| Evidence item | Minimum acceptable evidence | Current state | Accountable reviewer |
|---|---|---|---|
| Provider legal identity | Registered legal name, registration number, official address and independent registry verification | Not evidenced | MMV owner / legal |
| Facility identity | Exact facility legal entity, address and operating site | Not evidenced | Provider / legal |
| Facility licence | Current official licence/certificate, issuing authority, validity, service scope and entity/address match | Pending | Facility compliance owner |
| Clinical leadership | Named clinical director and current professional registration | Pending | Clinical governance owner |
| Individual clinicians | Named treating professionals, current registration, specialty/qualification evidence, scope and facility affiliation | Pending | Clinic credentialing owner |
| Service scope | Procedures/services the facility is legally and clinically authorized to provide | Pending | Clinical director |
| Clinical governance | Patient assessment, consent, treatment planning, complications, infection control, escalation and record ownership | Pending | Clinical director |
| Capacity and availability | Dated confirmation of service availability, staffing, appointment capacity and blackout periods | Pending | Provider operations |
| Quality and insurance | Appropriate professional indemnity, facility insurance and quality/incident process evidence | Pending | Legal / provider |
| Aftercare and continuity | Written post-treatment follow-up, complication escalation, records handoff and home-country continuity process | Pending | Clinical director |
| Commercial agreement | Signed scope, fees, responsibilities, cancellation/refund terms, liability, complaints and termination clauses | Pending | MMV owner / legal |
| Referral compensation | Written fee model and jurisdiction-specific legal review of any referral/marketing compensation | Pending | Legal / finance |
| Provider data refresh | Named owner, evidence expiry dates and periodic re-verification schedule | Not established | MMV operations |

**Hard stop:** do not publish a provider name, badge, credential, ranking, partnership, availability, treatment quote or referral offer on the strength of an informal WhatsApp conversation, website claim, brochure or undated screenshot.

## 4. Public claims and clinical approval

The existing `docs/clinical-marketing-claims-approval.md` remains the authoritative claim register. Its current state is Pending across all listed high-impact categories.

Before any treatment or provider claim is published:
1. Capture the exact wording and all language translations.
2. Attach the current primary evidence, issuer, date, scope and expiry.
3. Obtain written approval from the named clinical director for clinical/provider claims.
4. Obtain commercial approval for price, package, inclusion and comparison claims.
5. Obtain jurisdiction-specific compliance/legal review.
6. Publish only the approved wording and record the deployment commit.
7. Revalidate at least every 90 days and whenever the provider, price, facility, service or law changes.

Until then, avoid numerical savings, final treatment prices, superiority claims, guaranteed outcomes, guaranteed timelines, "best" or "most popular" claims, and any wording that implies a confirmed provider relationship.

## 5. Privacy, consent and data-flow review

### Controls evidenced in source

- The public enquiry form collects name, email, WhatsApp number, country and a non-clinical coordination topic. It explicitly tells users not to submit health records, diagnoses, symptoms, passport details or payment information.
- The response-consent checkbox is required and is validated as `true`; marketing consent is a separate optional boolean.
- Lead capture records response consent, marketing preference, privacy-notice version `2026-11-28`, timestamp, and a manual-review status in the lead activity metadata.
- The external CRM synchronisation path is explicitly disabled.
- The privacy notice says HubSpot contact sync and third-party advertising/visitor tracking are disabled while data flows and consent are reviewed.
- Cookiebot is installed; its live configuration and any future analytics integrations still require testing.
- The draft-only administrative coordination policy escalates missing consent, opt-out, urgent/clinical content, unsupported language, unavailable provider, conflicting sources and timeouts.

### Unresolved privacy/compliance controls

| Control | Required evidence | Current state |
|---|---|---|
| Legal entity and controller identity | Exact registered entity, address, contact and controller determination | Pending |
| Jurisdiction map | Establishment, patient source countries, provider country, hosting/processor locations and transfer destinations | Not established |
| Purpose/lawful basis | Counsel-reviewed purpose and lawful-basis record for each processing purpose | Pending |
| Retention/deletion | Approved retention schedule, deletion workflow and backup expiry | Pending |
| Processor contracts | Current agreements and subprocessor list for hosting, database, email, WhatsApp and consent tooling | Pending |
| International transfers | Applicable transfer mechanism, safeguards and transfer assessment where required | Pending |
| Data-subject rights | Operational access/correction/deletion/objection workflow and response owner | Pending |
| Security/access | Role review, MFA, least privilege, audit-log review and incident response | Needs evidence |
| Cookie/analytics consent | Verify opt-in/out behavior, tags before/after consent, regional configuration and withdrawal | Pending |
| Breach response | Incident owner, triage, notification assessment and evidence preservation | Not evidenced |
| Clinical data boundary | No medical records/diagnoses in public intake; approved secure channel and provider responsibility if later needed | Public intake minimization evidenced; onward process pending |

Do not infer legal compliance from the existence of a checkbox or privacy page. Consent is one control, not a substitute for lawful-basis, transparency, retention, security, processor and transfer requirements.

## 6. Jurisdictional review required before launch

The business must identify and approve, at minimum:
- MMV's registered establishment and the entity contracting with patients/providers.
- Each country deliberately targeted by acquisition campaigns.
- The country where each provider/facility operates.
- Hosting, database, email, messaging, analytics and support-provider processing locations.
- Whether MMV acts as an information/coordination intermediary, marketing agent, referral intermediary, travel coordinator or another regulated role in each jurisdiction.

A qualified lawyer familiar with the relevant healthcare advertising, medical-tourism, consumer protection, privacy/data protection, referral-fee and cross-border rules must provide a written jurisdiction-by-jurisdiction assessment. Do not assume one country's approval covers the others.

## 7. Readiness gates

| Gate | Required completion evidence | State |
|---|---|---|
| G1 — Provider identity and credentials | Verified provider/facility documents and expiry tracking | Blocked |
| G2 — Clinical governance | Named clinical director, scope, escalation and aftercare protocol | Blocked |
| G3 — Commercial/legal contract | Signed provider agreement and reviewed compensation/consumer terms | Blocked |
| G4 — Claims approval | Exact claims supported and signed off by clinical, commercial and legal reviewers | Blocked |
| G5 — Privacy/legal foundation | Entity/controller, jurisdiction map, lawful basis, retention, processor and transfer records | Blocked |
| G6 — Operational readiness | Availability confirmation, response SLA, complaints, refunds and incident process | Blocked |
| G7 — Safe acquisition pilot | Owner-approved, non-coercive, consented pilot with human review and privacy-safe aggregate measurement | Not authorized |

**Launch decision:** hold provider-led patient acquisition, treatment-booking claims, provider rankings and referral-fee activity until G1–G6 are signed off. G7 requires separate owner approval after the earlier gates are complete.

## 8. Owner action register

1. Identify the intended first provider/facility and obtain its legal name, licence and credential evidence.
2. Appoint the accountable clinical reviewer and facility credentialing contact.
3. Identify MMV's registered legal entity and every intended patient/provider jurisdiction.
4. Commission a written legal/privacy review of the privacy notice, data flows, retention, processors, international transfers and referral model.
5. Complete the existing clinical claims register using primary evidence and named approvals.
6. Agree a written provider contract, service scope, availability process, aftercare and complaint/incident responsibility.
7. Only then approve a small, consented acquisition pilot with aggregate-only reporting.

## 9. Approval record

| Role | Name / organization | Decision | Evidence reference | Date |
|---|---|---|---|---|
| MMV business owner | | Pending | | |
| Provider legal representative | | Pending | | |
| Clinical director | | Pending | | |
| Facility compliance owner | | Pending | | |
| Privacy/legal counsel | | Pending | | |
| Commercial/finance reviewer | | Pending | | |

**Status note:** This register is an internal readiness assessment, not a legal opinion, clinical accreditation, provider verification or regulatory approval. Do not publish this internal assessment as a certification.
