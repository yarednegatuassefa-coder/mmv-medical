# C++ 3D Styles — MMV Medical Integration

## Purpose and routing

Use [Peter Gostev's C++ 3D Styles library](https://github.com/petergpt/cpp-3d-styles) only when the requested deliverable is an explicitly requested brand film, service explainer, procedural 3D scene or code-generated video. The library contains 630 reusable style recipes with example films and C++ source.

Before use, read the upstream `AGENTS.md` and `skills/code-to-video-cpp/SKILL.md`, then consult the portfolio [C++ visual production standard](https://github.com/yarednegatuassefa-coder/home/blob/feat/portfolio-cpp-visual-engine-standard/standards/portfolio-code-driven-visual-production.md) and [integration guide](https://github.com/yarednegatuassefa-coder/home/blob/feat/portfolio-cpp-visual-engine-standard/integrations/code-to-video-cpp/README.md).

This library is not a default tool for patient-facing UI, clinical diagrams, treatment illustrations, logos, medical records or ordinary website imagery. Clinical diagrams and treatment visuals require appropriate evidence and qualified review.

## MMV-specific constraints

- Keep MMV's identity, repository, data, credentials and deployment separate from PALMA and Cloud L.
- Never include patient identifiers, health details, medical records, private communications, photographs or other sensitive data in prompts, source examples, renders, evaluation fixtures or external tools. Use synthetic scenarios only.
- Do not fabricate clinicians, credentials, clinic facilities, licences, equipment, treatment steps, outcomes, success rates, testimonials, prices, savings or treatment timelines.
- Do not imply diagnosis, suitability, guaranteed outcomes, clinical superiority, urgency or treatment certainty through narration, imagery, animation or visual metaphors.
- Any clinical or treatment-related claim must follow the existing clinical-marketing claims approval register and receive the required qualified clinical and compliance review before publication.
- Multilingual versions must preserve the approved meaning; translation must not broaden clinical claims or omit material limitations.
- Rendering is offline/build-time; deliver optimized static media. No patient/client device should run a C++ renderer.
- No patient-data access, external model/service use, paid service, dependency installation, publication, CRM write, production change or deployment is authorized by this guide.

## Production sequence

1. Define audience, purpose, intended placement, language(s), claims and deliverable.
2. Establish the exact approved source for every clinical, commercial and provider statement before storyboarding.
3. Inspect a small shortlist from the 630-style library; do not download the full archive by default.
4. Recommend up to three styles and obtain direction approval. Prefer restrained, clear motion over persuasive or sensational effects.
5. Adapt the C++ source using synthetic content only. Do not use photorealistic fabricated clinicians or facilities in a way that could be mistaken for real MMV staff or premises.
6. Render a short, low-resolution proof first; test the hardest motion/material beat.
7. Obtain clinical, compliance and brand review as applicable; check captions, translations, accessibility, mobile playback and file size.
8. Hand off editable source, reproducible build instructions, final media, licence notes, evidence and explicit approval state.

## Licensing and verification

The upstream repository states that its code, style recipes, skill and viewer are MIT-0 licensed, while original films and soundtracks have separate MIT licensing; third-party assets may have different terms. Verify each asset's exact licence before redistribution. Never report clinical approval, rendering or QA success unless it has actually occurred.
