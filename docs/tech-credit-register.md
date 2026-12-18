# Project Tech Credit Register

This register records material work deliberately deferred because a future model, agent or tool may make it materially cheaper or better. The portfolio standard is authoritative: [Tech Credit Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/tech-credit.md).

A deferral is not approved merely because a capability is difficult or unfinished. Record the minimum useful work delivered now, the cost of waiting, a fallback, and an evidence-based reassessment trigger. Never use this register to defer security, financial correctness, safety, legal obligations or essential customer learning.

## Current decision — no approved Tech Credit deferral

As of 2026-12-18, no capability is approved for deferral on the theory that a future model will make it cheaper. The major AI-related restrictions below are clinical, privacy and regulatory approval gates—not opportunities to wait for a better model. Do not reclassify them as Tech Credit.

## Build-now / approval-gated boundaries

- Preserve fail-closed message-generation and treatment-plan PDF endpoints. The 2026-12-08 progress entry P0-MMV-MEDICAL-AUTH-EGRESS records synthetic tests passing (4/4 focused; 11/11 full tests), while type-check and architecture checks remain blocked by missing dependencies. Do not enable provider calls or PDF generation until qualified clinical/privacy review, trusted server-side authorization and the required approvals exist.
- Resolve the legal operating-model and authorisation assessment before regulated activity, provider matching, patient scheduling, travel arrangements, patient funds, referral commissions or live patient acquisition. The provider-readiness register says MMV's exact legal entity, Turkish registration and intermediary authorisation status remain unverified.
- Never defer consent, clinical review, privacy, patient safety, human approval, secure patient coordination or essential audit evidence.

## Entry template

- **ID / date:**
- **Capability deferred and scope boundary:**
- **Why it is safe to defer:**
- **Expected model/tool improvement and the specific work it simplifies:**
- **Thin slice delivered now:**
- **Dependencies and essential data to capture now:**
- **Cost of waiting:** revenue / customers / learning / reliability / security / compliance / maintenance
- **Risk rating and fallback:**
- **Owner:**
- **Reassessment date or measurable trigger:**
- **Decision:** defer / build now / thin-slice / cancel
- **Evidence and assumptions:**

## Reassessment

Record actual model/tool performance on a representative task, quality, autonomy, human verification burden, failure recovery and total cost. Re-decide: build now, continue with fresh evidence and a new date, thin-slice, or cancel. Do not roll forward without new evidence.
