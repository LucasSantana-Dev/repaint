# repaint

> The anti-slop frontend skill: research, tokens, a reference library, and a live browser feedback loop.

Build production-grade frontend UI that doesn't read as "AI-made". It is a **self-contained** skill for agentic coding tools (Claude Code, and any agent that supports [`npx skills`](https://github.com/vercel-labs/skills)).

It depends on **no other skills and no agents**. Everything ships in this repo: the pipeline (`SKILL.md`), a curated reference library (`references/`), scripts for layout, tokens, and the owner-anchor workflow (`scripts/`), and 41 evals (`evals/`).

## Install

```bash
npx skills add LucasSantana-Dev/repaint
```

That installs the skill and its bundled resources in your agent's skills directory (`.claude/skills/` or `.agents/skills/`). Then ask your agent to build, redesign, or "make X look less AI-made", and the skill auto-applies. Update later with `npx skills update`.

Or clone manually:

```bash
git clone https://github.com/LucasSantana-Dev/repaint ~/.claude/skills/repaint
```

## What it does

The build workflow has six pillars.

| Pillar | What it means |
|---|---|
| **Scraping** | Research *real, current* references for the brief with your web search. |
| **Tokens** | Commit a concrete token system (OKLCH color + distinctive type) before any markup. |
| **References** | A curated library: named anchors per context, 8 art-direction directions, 2026 token defaults, a slop catalog, type-by-role, experience patterns, microcopy, an accessibility & SEO checklist, the industry-standard design systems (Material 3, Apple HIG, Carbon, Polaris, Fluent, Ant, shadcn…), and the psychology of interface design (with dark patterns banned). |
| **Experience** | Design the interaction as well as the pixels: honest feedback + perceived performance, forgiving input, recoverable actions, a real keyboard path. Enforced by Gate 4, Gate 5, and the experience audit. |
| **Reach** | Accessible to every user *and* findable by search: one semantic-HTML foundation (landmarks, one H1 + heading order, real labels, alt) serves screen readers and crawlers. Enforced by Gate 6 + the a11y/SEO audit (SEO register-gated to public surfaces). |
| **Real iteration feedback** | Build → render → screenshot → slop-audit + experience-audit + a11y/SEO audit → iterate, against live browser output instead of a one-shot guess. |

The leverage (eval-verified) is in the six places a capable model gets wrong unaided: cliché on creative briefs, register-appropriate restraint, distinctive typography, compile-clean durable output, hollow/AI-generated interaction (handlers that do nothing, silent submits, no keyboard path, generic error copy), and inaccessible-by-default / SEO-blind markup (div soup, no landmarks/labels/alt, no title/meta/structured data).

Review mode gives a read-only verdict on an existing page, file, diff, or PR. Ask your agent to audit a page or review the UI.

## What's in the box

- **`SKILL.md`**: the 5-phase pipeline (research → gates/tokens → scaffold → build → slop-audit + experience-audit + a11y/SEO audit + browser-verify loop), with eight Phase-1 gates including Gate 1 (identity source, from the client's own world), Gate 4 (component anatomy + interaction affordances), Gate 5 (experience contract), and Gate 6 (accessibility & SEO).
- **`references/context-anchors.md`**: named anchors + tokens + per-context slop tells (e-commerce, fintech, healthcare, editorial, mobile, b2b dashboards, auth, AI-chat, command palette); 8 named art-direction directions; 2026 token defaults; an extended slop catalog; type-by-role; **§F interaction & experience patterns** (+ the experience anti-pattern catalog and latency thresholds); **§G microcopy by interaction type**; **§H accessibility & SEO** (the shared semantic foundation, a11y checklist, register-gated SEO checklist, JSON-LD by context, verify tooling); **§I design systems & cross-cutting patterns** (Material 3, Apple HIG, Carbon, Polaris, Fluent, Ant, Lightning, Spectrum, Primer, Atlassian, Base Web, Radix, shadcn, Mantine; multi-tier tokens/DTCG, density, dark-first, motion tokens, two-part elevation, container queries); **§J psychology of interface design** (Gestalt, Hick, Fitts, Miller, Jakob, Tesler, peak-end, Zeigarnik, ethical persuasion) + dark-pattern bans.
- **`evals/evals.json`** contains 41 cases covering all five registers, plus checks for interaction, accessibility, SEO, identity, review mode, and token workflows. Fixtures live in `evals/files/` and the cases run with `agent-skills-eval`.
- **`references/identity-language.md`**: Gate 1, identity from the client's own world (owner's diagnosis, official artifacts, the medium's grammar, a theme plus one genre reference for form), the signature family, the rejection-to-rule loop and identity checks for browser verification. The industry anchor governs structure only.
- **`references/web-interface-guidelines.md`**: pinned snapshot of Vercel's Web Interface Guidelines (MIT) for the Phase 4 guidelines lint.
- The [anti-slop guide](references/anti-slop.md) covers evidence for claims, specific UI copy, and visual cleanup that preserves the chosen direction. Source credits are in [NOTICE.md](NOTICE.md).
- The [design systems guide](references/design-systems.md) points to official patterns by task and shows how to apply them with the project's existing components and tokens.
- **Review references** cover review scope, visual polish, and motion.
- **Build references** cover DTCG tokens, Style Dictionary, Stitch, starter layouts, and browser checks with extreme data.
- **`scripts/`** includes the layout checker, DTCG token validator, owner-anchor stop-rule checker, chroma-key cutout (requires Pillow), and an image-model example.

## Run the local checks

Use Node.js 22+ and Chrome for the layout checker. Set `CHROME` to the executable path if Chrome is installed outside its default location.

```bash
node scripts/check-render.mjs http://localhost:3000
node scripts/validate-tokens.mjs path/to/tokens.json
node --test scripts/*.test.mjs
```

## License

Apache-2.0 (see [LICENSE](LICENSE)). The `references/` library is deliberately open and forkable. Extend it.
