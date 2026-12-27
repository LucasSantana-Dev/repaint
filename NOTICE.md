# NOTICE

repaint is licensed Apache-2.0. The review-mode files (`references/review.md`, `references/polish.md`, `references/motion.md`) re-express ideas from the sources below in this repo's own words. No text is copied and nothing is fetched at run time. Pins are recorded so a later reader can re-check a source.

## Sources with a recorded licence and commit

| Source | Licence | Pin | Used for |
| --- | --- | --- | --- |
| Jakub Krehel, make-interfaces-feel-better (github.com/jakubkrehel/make-interfaces-feel-better) | MIT | `10f53d8368fdb7c28c3116ce33dc337d29a3e034` | `references/polish.md`: concentric radius, layered shadow in place of depth borders, image outline, optical alignment, hit area, text wrapping, font smoothing, tabular numerals, icon stroke, sizing, states and RTL, `will-change` |
| Jakub Krehel, skills (github.com/jakubkrehel/skills) | MIT | `592aedc44d7d5b3e29740984252902f3e5402a1c` | review scope method in `references/review.md`: scope resolution, blast radius, removed-line leads, introduced / regression / pre-existing classification, incomplete-change checks, read-only rule |
| Emil Kowalski, skills, `emil-design-eng` (github.com/emilkowalski/skills) | MIT | `8191efe18fc813cc77854c0b7dc10960d18130fa` | `references/motion.md`: frequency, easing and duration reference, tooltip timing, toast and drawer durations, button content swap, `@starting-style` entries, spring settings, gesture rules |
| Vercel Labs, web-interface-guidelines (github.com/vercel-labs/web-interface-guidelines) | MIT | `434b7f91364665f2f733b310ec54809bf8f37937` (pinned in `references/web-interface-guidelines.md`) | the guidelines lint in Phase 4 |
| Impeccable by Paul Bakaus (github.com/pbakaus/impeccable) | Apache-2.0 | no commit recorded | checks re-expressed in `references/review.md`: nested cards, browser surfaces, target-size exceptions, text scaling, touch interaction, decorative depth. No detector or binary is used |
| Emil Kowalski, skills, `break-ui` (github.com/emilkowalski/skills) | MIT | `82d613b20ae1ef6e8c1951232d8f8edabf784f95` | `references/stress.md`: map the values, worst-case fixtures at the data boundary, failure signatures |
| Nutlope, hallmark (github.com/Nutlope/hallmark) | MIT | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | `scripts/check-render.mjs`: which checks to run (gates 34, 38, 49a, 54, 67, 71). Own code, nothing copied |

## Anti-slop reference sources

The [anti-slop reference](references/anti-slop.md) adapts selected techniques from the pinned sources below. It uses original explanations and examples.

| Source | Licence | Used for |
| --- | --- | --- |
| [Meng To, Audit AI Design Slop](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/ui/audit-ai-design-slop/SKILL.md) | MIT | Inspect redundant ornament, preserve purposeful design choices, and verify proof |
| [Paul Bakaus, Impeccable critique rubric](https://github.com/pbakaus/impeccable/blob/6e7765487e0753ba4ac7fd9cd8af6b6086e7d78a/skill/reference/critique-rubric.md) | Apache-2.0 | Look for information a user must recall or retrieve across screens |
| [Nutlope, Hallmark brand truth](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/references/brand-truth.md) | MIT | Verify the source of brand properties |
| [Peter Yang, No AI Slop](https://github.com/petergyang/no-ai-slop/blob/000650b156983f5159695b441477f4e63b25dc85/skills/no-ai-slop/SKILL.md) | MIT | Test whether copy could belong to any product, preserve voice, and avoid invented detail |
| [Hardik Pandya, Stop Slop](https://github.com/hardikpandya/stop-slop/blob/8da1f030185bdfe8471220585162991eaeb970e9/SKILL.md) | MIT | Remove copy that adds no useful information and replace vague claims with concrete language |

## Sources cited at principle level

- Grant Evans (x.com/gwevans6), a list of interface rules for application screens, shared as text and an image; the post itself could not be retrieved to verify it, and its usage figures are the author's own. Re-expressed in this repo's words, with our adjustments, as the `product-app` screen rules in `SKILL.md`. No licence is recorded.

- nexu-io/open-design: the review method (non-negotiable standards, escalation triggers, remedial order, tiered output) behind the former animation review skill, as cited by the retired `frontend-craft` NOTICE. Its licence is not recorded in this repository, so it is credited at principle level only and nothing was taken from its text.
- The former `ai-slop-audit`, `ui-audit` and `interface-review` skills of this catalogue, whose checks and report shape fed `references/review.md`. They are archived and no longer part of the catalogue.
- Carried over from the retired `frontend-craft` NOTICE, all principle level and not copied:
  - Vercel Labs agent-skills (web-design-guidelines, view-transitions, composition-patterns)
  - LottieFiles motion-design-skill (motion personality archetypes, Disney principles for UI)
  - mblode/agent-skills ui-animation (interruptibility)
  - Motion.dev (spring and GPU animation)
  - Emil Kowalski, Rauno Freiberg, Val Head (motion design philosophy)
  - leonxlnx/taste-skill (aesthetic presets: high-end visual design, minimalist UI, industrial brutalist UI)
  - Anthropic's frontend-design skill (Apache-2.0), premium-frontend-ui by Utkarsh Patrikar (github.com/utkarsh232005), tailwind-design-system (token and theming guidance)

Before taking any external text verbatim, check its licence. This skill keeps outside material at the idea level.
