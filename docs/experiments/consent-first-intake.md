# Experiment: Consent-First Multilingual Enquiry Journey

Status: prototype / preview validation
Owner: MMV portfolio owner
Review: 30 days after any separately approved production release
Kill / close date: 30 days after production release; close as keep, iterate, or kill with evidence

## Product question

Does a clearer, non-clinical enquiry form in English, French, and Arabic help prospective users complete an initial coordination request with less confusion, while preserving informed consent and avoiding collection of unnecessary health information?

## Hypothesis

A language-matched form with plain-language coordination topics, a clear privacy notice, and separate optional marketing consent will improve task completion and comprehension compared with the existing treatment/budget/free-text intake.

This is a hypothesis, not a claim of increased conversion. No production baseline is currently available.

## Stage 1 — cheap validation before release

Use synthetic scenarios only. Do not recruit people by accessing patient records or contact lists.

- Test 5 participants per language where feasible (English, French, Arabic); this is a qualitative usability sample, not a statistically powered experiment.
- Ask each participant to complete a synthetic enquiry and explain what consent they are granting.
- Record task outcome and observed friction only. Do not record names, phone numbers, health details, screen recordings, or free-form personal information.
- Arabic review must include RTL layout and legibility.
- Acceptance: at least 4 of 5 participants in each tested language complete the task without moderator help, and no participant misunderstands the required response consent or optional marketing choice.
- Any critical consent/privacy misunderstanding blocks release regardless of completion rate.

## Stage 2 — post-release observation

Only after the separate production release approval and live privacy/cookie review:

- Establish a baseline before comparing any redesign or variant.
- Prefer aggregate counts of form starts, valid consented submissions, validation failures, and duplicate submissions.
- Do not collect form values, identifiers, health data, cookies, session replay, or cross-site tracking for this experiment.
- Use analytics only if its data flow, lawful basis, consent behavior, retention, and processor terms have been reviewed and approved.
- If no privacy-approved form-start event exists, do not invent a conversion rate. Use aggregate server-side submission outcomes and qualitative feedback instead.
- Do not run an A/B test unless traffic and sample size support a meaningful comparison.

## Metrics and guardrails

Primary qualitative metric: independently completed synthetic enquiry tasks / participants attempting the task, segmented by locale.

Secondary observations:
- time to understand the form and privacy choices;
- validation or submission failure rate;
- language/RTL defects;
- user understanding of what MMV does and does not promise.

Guardrails:
- response consent is required and recorded;
- marketing consent is optional and unchecked by default;
- no clinical, diagnosis, treatment, pricing, provider availability, or booking promises;
- no public free-text or sensitive-health collection;
- no CRM transfer, outbound message, or automated patient response;
- no patient data in logs, analytics, tests, or agent prompts.

## Decision at review date

- **Keep:** acceptance criteria pass and no guardrail breach.
- **Iterate:** task completion or comprehension misses threshold; fix the highest-impact issue and retest.
- **Kill/revert:** critical consent/privacy failure, unsupported claim, or repeated usability failure after one focused iteration.
- **Inconclusive:** insufficient real traffic. Close the experiment as inconclusive; do not claim uplift or keep adding instrumentation without approval.

Record the evidence, decision, and next action in the Home portfolio scorecard.
