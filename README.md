# repaint

Repaint is a self-contained UI/UX skill for research, visual direction, frontend implementation, and critique. It turns an audience's task or a project's message into a design decision and a way to check it.

## Install

```bash
npx skills add LucasSantana-Dev/repaint
```

That installs the skill and its bundled resources in your agent's skills directory (`.claude/skills/` or `.agents/skills/`). Then ask your agent to build, redesign, or "make X look less AI-made", and the skill auto-applies. Update later with `npx skills update`.

Or clone manually:

```bash
git clone https://github.com/LucasSantana-Dev/repaint ~/.claude/skills/repaint
```

## Use Repaint

- **Research.** “Plan a usability study for people renewing a permit on a phone.” Specify the risky assumptions, choose a method, and define evidence to collect. Repaint also synthesizes existing observations and states their limits.
- **Consultation.** “Avalie o peso visual e a carga cognitiva deste checkout. A distribuição dos elementos ajuda a conferir a compra?” Repaint identifies competing emphasis and context that users may have to remember. It connects the finding to research and checks whether the total and next action remain visible at mobile widths.
- **Visual direction.** “Design an exhibit page that conveys how this archive grew. Compare two ways to order the same material.” Repaint uses composition and the project's identity to propose different readings. Benchmarks can inform particular decisions.
- **Build.** “Make selected tickets easy to assign in bulk using our existing design system.” Repaint designs the states, implements the flow with the local tokens and components, and checks the rendered result and interaction.
- **Review.** “Audit this glass navigation bar as photos scroll beneath it.” Repaint looks for concrete symptoms such as poor contrast or loss of focus visibility and reports findings without editing.

For a small adjustment, the workflow needs a short decision and a relevant check. For a new visual direction, it can compare compositions made from the same content and let the owner choose. For a high-uncertainty task, the workflow can plan discovery or testing with participants. Verification reports what was rendered, measured, or observed and where uncertainty remains.

Read the [UI/UX research report](docs/research/ui-ux-foundations.md) for primary sources, their limitations, and the rationale behind the workflow.

## Reference library

- [Visual communication](references/visual-communication.md) covers composition, perception, interpretation, style, and ways to avoid design convergence.
- [UX research](references/ux-research.md) covers discovery, information architecture, research methods, synthesis, and usability criteria.
- [Design psychology](references/design-psychology.md) covers attention, mental models, memory, trust, emotion and autonomy through testable design questions.
- [Anti-slop checks](references/anti-slop.md) cover repeated decoration, generic copy, unsupported claims, and context needed at the point of decision.
- [Design systems](references/design-systems.md) links to official guidance on specific interactions and components.
- [Identity](references/identity-language.md) and [context conventions](references/context-anchors.md) cover brand sources, practical design decisions, and examples.
- [Review](references/review.md) covers evidence, severity and read-only verdicts. [NOTICE](NOTICE.md) credits sources.

The [skill](SKILL.md) defines the workflow. [Scripts](scripts/) check rendered layouts, token files and approvals following repeated rejections. The [evals](evals/) describe expected behavior across research, concept, implementation and critique.

## Run the local checks

Use Node.js 22+ and Chrome for the layout checker. Set `CHROME` to the executable path if Chrome is installed outside its default location.

```bash
node scripts/check-render.mjs http://localhost:3000
node scripts/validate-tokens.mjs path/to/tokens.json
node --test scripts/*.test.mjs
```

## License

Apache-2.0 (see [LICENSE](LICENSE)). The `references/` library is deliberately open and forkable. Extend it.
