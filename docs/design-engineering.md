# MMV Medical — Design Engineering Contract

Follow the portfolio [Design Engineering Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/portfolio-design-engineering.md) and [shared design skill](https://github.com/yarednegatuassefa-coder/home/blob/main/skills/portfolio-design-engineering/SKILL.md). Reuse the existing Emil Kowalski design/motion guidance only when relevant.

## Product direction
A calm, accessible, multilingual healthcare-information and patient-coordination experience. Prioritize plain language, trust, predictable navigation, readable content, clear consent and non-coercive next steps. English/Arabic/French layouts must be checked for language direction, line wrapping, date/number formats and translation completeness.

## Critical interaction semantics
- Separate general information, enquiry, appointment coordination and clinically reviewed advice.
- Never imply diagnosis, treatment suitability, guaranteed outcomes or clinical urgency through visual hierarchy, badges, animation or copy.
- Explain what information is collected and why before requesting it.
- Keep consent, communication preferences and human follow-up status explicit.
- No patient/prospect identifiers, health details, passport data or private conversations in external agent context, screenshots, analytics or test fixtures.

## Evaluation
Measure task comprehension, consent clarity, accessible form completion/error rate, language-switch reliability, keyboard/screen-reader usability and public-page performance. Use synthetic scenarios and synthetic data only. Clinical, privacy, pricing, legal and patient-facing approvals remain with qualified humans.

## Tool selection
- Use **Hallmark** for public-site audit and landing-page work, with explicit preservation of clinical claims, enquiry wiring and consent content.
- Use **Impeccable** for accessibility, multilingual layout and responsive critique.
- Use **Dimensional Drawing** for complex enquiry/consent components when a precise implementation handoff is needed.
- Keep motion restrained; do not use GSAP or visual urgency patterns in patient coordination.
