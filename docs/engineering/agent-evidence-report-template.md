# Agent decision and evidence report

## 1. Intent and outcome
- Original hypothesis / task brief:
- Actual problem addressed:
- Definition of done:
- Outcome: met / partially met / not met

## 2. Decisions and assumptions
| Decision or assumption | Alternatives considered | Rationale / evidence | Owner confirmation needed? |
|---|---|---|---|

## 3. Change inventory
- Commit SHA:
- Files changed and why:
- Data/API/schema/permission changes:
- User-visible behavior changed:

## 4. Verification evidence
| Check / command | Exit status | Artifact, log or screenshot | What it proves | What it does not prove |
|---|---:|---|---|---|

Include test names and environment. Distinguish unit, integration, E2E, property/invariant, differential, accessibility, and manual checks. Do not label a test E2E unless it exercised a real user journey against a running test instance.

## 5. Independent review
- Reviewer context was fresh and separate from authoring: yes / no
- Trusted REVIEW.md source (base commit SHA):
- Findings (severity, file/line, reproducible evidence):
- Disposition and rationale:

## 6. Blind spots and residual risk
- What the checks missed or could not test:
- Skipped checks and why:
- Remaining uncertainty / external dependencies:
- Rollback or recovery procedure:

## 7. Owner comprehension check
Answer without copying the implementation summary:
1. What is the most consequential behavior or invariant changed?
2. What is the most plausible failure mode not covered by the green checks?
3. What would you inspect first if this regressed in production?

## 8. Human decision record
- Product/security/privacy/financial/clinical/migration approval required:
- Decision and approver:
- Merge approval:
- Production release approval:

A report is not approval. A passing check proves only the assertions that were executed.


## Base-branch refresh rule
When the target branch advances, record the exact new base commit and re-run the trusted-policy, diff-hygiene, and project verification workflows before merging. A previously passing check against an older base does not validate the updated merge candidate.
