# MMV Harness Progress

## 2026-11-16 — HARN-BASELINE
- **Objective:** Establish a privacy-first harness with durable task state and clinical approval gates.
- **Branch / commit:** feat/portfolio-harness-engineering
- **Changed:** harness/README.md, harness/feature-list.json, harness/progress.md; executable preflight and CI gate are included in this change set.
- **Verification:** Pending GitHub Actions on the pull request.
- **Not run / blocked:** No patient data, CRM, production system or external clinical service was accessed.
- **Decisions:** Synthetic data only; patient communications, CRM writes and clinical outputs remain human-approved.
- **Risks / approvals:** Clinical safety and patient privacy remain high-impact constraints.
- **Feature ledger updates:** Initial harness adoption tasks recorded.
- **Next action:** Inspect CI results and complete a privacy/clinical workflow review before operational use.

## 2026-11-28 — LETTER5-PILOT-003
- **Objective:** Add a synthetic, draft-only administrative coordination policy that escalates consent, opt-out, urgency, clinical content, conflicts, unavailable providers and timeouts.
- **Branch:** feat/letter-5-ai-resilience
- **Changed:** `src/lib/coordination-draft-policy.mjs` and `tests/coordination-draft-policy.test.mjs`; synthetic input minimization, human-review marker, refusal patterns and manual fallback classification.
- **Verification:** `npm run harness:check` passed; syntax check passed; targeted Node tests passed 4/4. No patient identifiers, health details, CRM writes, patient messages or external provider calls were used.
- **Not run / blocked:** Architecture check requires the repository’s declared TypeScript dependency; full `npm test`, type-check and build were not run because this checkout lacks the project runtime dependencies.
- **Clinical/privacy approval:** Required before any operational integration. The feature remains `implemented_unverified` and is not patient-facing.
- **Next action:** Independent clinical/privacy review and CI verification before any route or workflow integration.


## 2026-12-05 — PUBLIC-EDITORIAL-DESIGN
- **Objective:** Apply the requested restrained public-site typography and visual rules without changing patient coordination behavior.
- **Workspace:** Fresh local clone at `/home/ubuntu/work-mmv-medical`, branch `main`; no commit, push, PR or deployment.
- **Changed:** Public homepage, about, treatment, contact, calculator, dental-tourism and privacy surfaces; localized journey/privacy pages; shared public typography; existing Bosphorus hero asset.
- **Image source:** Replaced the illustrated hero with Spenser Sembrat’s Istanbul/Bosphorus photograph from [Unsplash](https://unsplash.com/photos/view-of-istanbul-skyline-with-mosques-and-bosphorus-strait-UM_YUJUGK6g), available under the [Unsplash License](https://unsplash.com/license). Kept dental-model illustrations limited to relevant treatment categories with explicit descriptive alt text; the general oral-health and “where to begin” cards remain text-only rather than use unrelated photos.
- **Verification:** `npm run harness:check` passed; `npm test` passed 7/7; `npm run type-check` passed; `npm run lint` passed with no warnings/errors; `npm run architecture:check` passed; `npm run build` completed and generated all 34 static pages; `git diff --check` clean.
- **Install note:** `npm ci` completed and reported 9 dependency audit findings (1 moderate, 6 high, 2 critical); no audit fix or dependency change was attempted.
- **Clinical/privacy review:** No patient data, production services, CRM, patient communications or clinical content/workflow changes were used. Existing enquiry and planner controls remain intact; no clinical approval is requested for this presentation-only change.
- **Release status:** All work remains local and uncommitted; do not deploy without separate authorization.


## 2026-12-07 — PROVIDER-COMPLIANCE-READINESS-001
- **Objective:** Establish a documented readiness decision for provider onboarding and compliant patient acquisition.
- **Changed:** Added `docs/provider-compliance-readiness.md` and README navigation. The register defines evidence requirements, hard stops, legal/privacy review, accountable approvers and launch gates.
- **Evidence reviewed:** Existing clinical marketing claims register (all listed claim classes Pending); public enquiry form copy (MMV says provider network is being built and does not promise availability); source form validation and consent capture; lead-capture action (response/optional marketing consent metadata; CRM sync disabled); privacy notice (entity/controller, retention, processors and international transfers still to be confirmed); workflow governance and harness records.
- **Decision:** Not ready for provider-led patient acquisition, booking promises, provider claims or referral-fee activity. Non-promissory information and consented enquiry capture only, subject to owner/legal approval.
- **Privacy:** Source-only review. No patient/CRM records, production database, provider portal, credentials or private clinic documents accessed. No patient messages, CRM writes, marketing publication, external calls or deployment.
- **Verification:** Documentation and source inspection only; no application code changed and runtime tests not applicable.
- **Next action:** Owner identifies intended first provider and jurisdictions; obtains official licence/credential evidence; appoints clinical reviewer; commissions legal/privacy review; signs provider agreement before acquisition pilot.


## 2026-12-08 — P0-MMV-MEDICAL-AUTH-EGRESS
- **Objective:** Add a fail-closed server-side gate for message-generation egress and block treatment-plan PDF generation until qualified approval exists.
- **Branch:** `roadmap/p0-mmv-medical` (local only; no commit or push).
- **Changed:** Replaced the Anthropic-backed message route with a hard-disabled server gate; added `src/lib/message-generation-gate.mjs` and synthetic provider-call boundary tests; disabled the treatment-plan PDF endpoint before request parsing or PDF generation; updated the feature ledger.
- **Verification:** `npm run harness:check` passed; focused `node --check` and `node --test tests/message-generation-gate.test.mjs` passed 4/4; `npm test` passed 11/11; `git diff --check` clean; confirmed gated routes have no Anthropic/PDF/Supabase imports.
- **Not run / blocked:** `npm run type-check` could not pass because project dependencies/types are absent (2,227 missing-dependency-derived errors); `npm run architecture:check` reports missing TypeScript devDependency. No dependency installation was attempted.
- **Privacy / egress:** Synthetic sentinels only; no credentials, patient data, external data, provider calls, CRM, production systems, PDFs, or migrations used.
- **Clinical/privacy approval:** Required before message-generation enablement, PDF generation, or operational use. No approval mechanism is integrated, and both endpoints stay disabled.
- **Risks:** Existing UI may still expose buttons for endpoints that now return 403; future changes must not enable server flags based on request-body values. Sensitive-value detection is defense-in-depth, not a substitute for minimizing data or formal approval.
- **Next action:** Obtain qualified clinical/privacy review, define trusted server-side authentication/approval records, restore dependencies in an authorized environment, and run type/architecture/build checks before any later enablement.

## 2026-12-07 — PROVIDER-PARTNER-READINESS
- **Objective:** Prepare the supply-side business-development and regulatory-readiness pack for a potential MMV provider network.
- **Branch:** `feat/mmv-provider-partner-readiness`
- **Changed:** `docs/partner-acquisition/authorization-and-provider-readiness.md`; includes a regulatory gate, preliminary provider eligibility checklist, weighted due-diligence scorecard, partnership term checklist, English/Turkish B2B outreach drafts, gated 30-day plan, and commercial metrics.
- **Evidence basis:** Reviewed the 26 April 2025 Turkish Regulation on International Health Tourism and Tourist Health (Official Gazette No. 32882), including Articles 4–6 and Annex 1/B. The regulation separately requires authorisation for healthcare facilities and intermediary organisations; facility certificates are issued by the Ministry of Health and intermediary certificates by USHAŞ.
- **Verification:** Documentation-only change; source file read before write. No application code, schema, dependencies, patient data, CRM, provider contact, patient communication, external account, or production system was changed or accessed. No runtime tests are applicable to the new Markdown document.
- **Critical unresolved gate:** MMV's exact legal entity, Turkish registration, intermediary authorisation status, and the legal classification of its current website/enquiry/coordination activities remain unverified. Turkish counsel must issue a written opinion before regulated activity, provider matching, patient scheduling, travel arrangements, patient funds, or commission arrangements.
- **Release status:** Draft PR only. No external outreach, contract, live patient acquisition, merge, or deployment has been performed.
- **Next action:** Obtain Turkish regulatory counsel's written operating-model and authorisation assessment; only then begin provider verification and permitted B2B discussions.
