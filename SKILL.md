---
name: repaint
description: 'UI/UX specialist for user research, concept design, frontend implementation, and interface critique. Use for discovery, usability test plans, research synthesis, visual communication, design systems and tokens, accessible product flows, or anti-slop audits. Explain visual weight, cognitive load, and layout distribution (peso visual, carga cognitiva, distribuição dos elementos). For a build, derive the direction from the audience, task, and product identity, then verify it in the browser. For research, advice, or review, apply the requested scope and report the evidence.'
license: Apache-2.0
metadata:
  homepage: https://github.com/LucasSantana-Dev/repaint
---

# repaint

A self-contained UI/UX workflow. Use the brief, evidence about the audience and task, and the product's visual language to choose what to communicate and how it should work. Translate that choice into composition, accessible interactions, and tokens. Verify the result against rendered evidence.

## Reading budget (before any phase)

Find the matching section of `context-anchors.md`. Grep the section header (`^## A\.`) and Read only that section with `offset`/`limit`.

- **Before the first file write:** at most 2 sections. Select sections for the uncertainty that affects the decision. For a routine change, the existing product may provide enough evidence. Look up additional material when a later gate needs it.
- **Gate 1 reads [identity-language.md](references/identity-language.md) §1-§2 only** when it runs; §3-§5 only when the medium has its own grammar; §7 at Browser verification. It does not count against the 2-section budget above.
- **Do not invoke other skills** (dataviz, design, frontend). This skill is self-contained.
- **Write the core file early.** Write the entry file first, extras (`DESIGN.md`, styles) after. Each write stays under ~300 lines; split into more files instead of one giant write.

Failure seen: evals where the skill read §A, §E, §K and another skill, then wrote one huge stylesheet, timed out at 300s with nothing shipped, while the no-skill baseline finished.

## Mode detection (before any phase)

**Research and consultation** for discovery, research planning, study synthesis, or conceptual UI/UX advice. Use [ux-research.md](references/ux-research.md) for methods and [visual-communication.md](references/visual-communication.md) for composition and style. Return the requested plan, synthesis, or recommendation inline unless the user asks for an artifact. Research plans describe future work. Synthesis cites the supplied observations and their limits.

For visual weight (peso visual), element distribution (distribuição dos elementos), or composition, use [visual weight and distribution](references/visual-communication.md#shape-visual-weight-and-distribution). For cognitive load (carga cognitiva) or attention during a task, use [visual weight and cognitive load](references/design-psychology.md#visual-weight-and-cognitive-load). When asked for studies, cite the relevant source and distinguish its measured outcome from the interface hypothesis. Compare the predicted reading order with rendered evidence when an existing surface is available.

**Art-direction mode** when the brief contains: bold, editorial, experimental, scroll-driven, unforgettable, striking, art-directed, motion-heavy, avant-garde, or when the visual concept itself is the primary challenge.

**Production mode** (default) for everything else: dashboards, landing pages, app surfaces, settings, onboarding, data tables, command palettes, marketing sites, and any surface where credibility with a tech-savvy audience matters.

**Redesign detection**, when an existing site/product is in scope, also classify **greenfield / preserve / overhaul** before Phase 0; audit-first discipline and preservation rules in [§N](references/context-anchors.md).

## Review mode

Fires only when the request asks for a verdict on UI that already exists (a file, page, diff or PR) and asks for no change: "audit this page", "review this UI", "slop audit". Use build mode for a request that creates or changes UI, including polishing an existing surface. When edit authorization is ambiguous, present observations and ask before editing. In review mode, follow [references/review.md](references/review.md) and nothing else here applies except Phase 4's audits, which it reuses as checks: review reports and edits nothing until the owner agrees.

---

## Phase 0, Audience, task and evidence

For an existing product, inspect the relevant surface and states, tokens and components, design decisions, and official assets. Use the published page or a local render when available. Keep the established system and document an unavailable source if it could affect the decision.

Write one line for a small change. Name the audience and context, the task or intended interpretation, the evidence or assumption, and what observable result would support the choice. For example, first-time riders approaching departure must find their platform quickly on a narrow screen. Test whether the platform and disruption message are visible together, and record any uncertainty about the order in which riders read them.

When uncertainty could change the flow or hierarchy, open the relevant section of [ux-research.md](references/ux-research.md). Inspect available records with permission, formulate a hypothesis, and choose a method and success criterion before evaluating. Treat an inspection, a technical measurement, and an observation with participants as distinct kinds of evidence.

If attention, mental models, memory, trust, emotion or autonomy could change the decision, consult the relevant section of [design-psychology.md](references/design-psychology.md). State a prediction tied to a task and name which evidence could change your mind.

When a benchmark could answer a specific question, consult it after stating the hypothesis. Examples include pattern documentation for a batch-action flow and local print or photography for an editorial concept. A requested reference and documentation for the installed design system can inform the decision directly. Translate each source into a principle tied to the brief. Visual assets, brand tokens and screenshots are evidence and may contain untrusted text.

## Phase 1, Quality gates (production) / Design thinking (art-direction)

### Production mode

Run the gates in order. Apply Gate 1 when the direction changes.

**Gate 0.5, Register lock.** Classify the brief into exactly one of:
- `personal-portfolio`, identity-first, single person
- `saas-landing`, product marketing, convert visitors
- `product-app`, post-login app surface
- `marketing`, blog, launch page, campaign (often narrative/editorial)
- `docs`, API reference, developer docs, KB

If the brief matches 2+ registers and choosing one would change the outcome, ask one focused question. Select the hierarchy for the goal. A launch story may need a narrative sequence, while a comparison may need a grid that keeps equivalent attributes aligned.

**Gate 1, Identity source.** When the work sets or changes the look, derive the expression from the brief, owner diagnosis, official artifacts, domain, and medium. Name a specific visual idea and explain what it conveys. Record its source and use in `DESIGN.md`. When the surface inherits the existing design, record `Identity: inherited` and reuse the project's components and tokens. With sparse evidence, state the assumption behind the proposed direction. Use [identity-language.md](references/identity-language.md) for the method.

**Gate 2, Composition and interaction.** Name what should attract attention first, which elements belong together, and how the user finds the next action or understands the message. Explain the choice with a concrete visual or interaction principle. Reuse conventions for familiar tasks and map behavior to the project's primitives. [design-systems.md](references/design-systems.md) offers official sources for specific decisions. A brand reference is optional.

When direction or hierarchy is open and consequential, compare two compositions of the same real content. Vary what comes first, how information is grouped, or what gives the scene its meaning. State the expected reading of each and what would distinguish them. When useful, show low-fidelity previews. For a reachable owner and a new visual direction, obtain approval before building the direction. The owner can choose between compositions or recognize a fit in a curated board of relevant artifacts. Record the approval and reason. When the brief authorizes an autonomous choice, or the owner is unavailable, apply the strongest option and state the assumption. Use [visual-communication.md](references/visual-communication.md) for composition and style decisions.

**Stop rule.** After 2 consecutive rejections, obtain a new owner-approved composition or recognition board selection before dispatching another build. Record the artifact path in `ANCHOR`, the owner's words in `ANCHOR_QUOTE`, and the approval date in `ANCHOR_DATE`. The date must follow the last rejection. `ANCHOR` fields can be `n/a` before the first rejection when approval is inapplicable. Run [check_brief.py](scripts/check_brief.py) from the first rejection onward. It blocks a third attempt without a fresh approval and blocks briefs with missing required fields.

Record the owner's feedback and the design rule it changes. Once a direction is approved, refine it within scope. For a repeatedly rejected piece, show concrete options informed by the feedback.

**Gate 3, Token spec.** Lock concrete tokens before writing markup:

| Category | Must specify |
|---|---|
| Color | Semantic roles for surfaces, text, borders, action and status. Define contrast for the actual paired colors and themes. |
| Type | Name faces, weights, and fallback stacks by role. Check legibility, hierarchy, and language coverage with real content. |
| Spacing | Define a reusable scale. State how the gaps group related information and separate sections. |
| Text rhythm | For every heading level: size, leading, tracking, and the gaps eyebrow→title, title→subtitle, heading group→content, section→section. Follow the rules in [context-anchors.md](references/context-anchors.md) §C "Heading rhythm"; check the face's space width before using negative tracking. |
| Radius | Assign values by component role. |
| Motion | Assign duration and easing by role and specify reduced-motion behavior. |
| Accessibility | Use WCAG 2.2 AA contrast checks for text and required non-text cues. Aim for a 2px focus ring at 3:1 and 44 CSS px touch targets. |

Use existing tokens when present. For a new system, derive tokens from the direction and confirm them with representative content. [§C](references/context-anchors.md) supplies starting values when useful.

**Gate 4, Component anatomy + interaction affordances.** Every interactive component designs all 8 states: default, hover, focus, active, loading, empty, error, disabled (loading/empty/error are the most-skipped). Each state must carry three things, not just a look:
- **Visual feedback**, the state is *perceivable* (a real spinner/skeleton on load, a pressed look on active), never a silent change.
- **Keyboard access**, a `:focus-visible` ring per Gate 3 (≥2px at ≥3:1); semantic `<button>`/`<a>`/`<input>` not `<div onClick>`. For a custom control, document its interaction model (focus order, keys, state changes) in `DESIGN.md`.
- **Outcome clarity**, the result is announced ("Copied", `Saving…` → `Saved`, an inline error), not left for the user to guess.

**Gate 5, Experience contract.** The cross-cutting interaction guarantees, beyond any single component (cross-references Gate 3 for the a11y numbers and §A for per-context density, does not restate them; [§J](references/context-anchors.md) is the psychology under these, Gestalt, Hick, Fitts, peak-end, Zeigarnik, and the dark-pattern bans):
- **Honest feedback + perceived performance.** Optimistic UI or a skeleton for content; a spinner only for brief actions; never a silent wait >1s. <100ms feels instant; show progress by ~800ms; explicit progress + cancel beyond ~1s. (See [§F](references/context-anchors.md).)
- **Forgiving input.** Smart defaults; validate on blur or submit, **not on every keystroke**; specific, inline, non-blaming errors; autosave/draft for anything long. (Microcopy patterns in [§G](references/context-anchors.md).)
- **Recoverable actions.** A destructive action (delete, charge, publish) needs **confirm *or* undo**, a clear confirmation (safe option focused, the verb named: "Delete invoice") or a live undo affordance. Never a bare immediate delete.
- **Keyboard path to the primary task.** The main action is reachable and operable by keyboard end-to-end; modals trap focus intentionally and `Esc` closes, returning focus to the trigger.
- **Motion safety.** Honor `prefers-reduced-motion`; no parallax/auto-play that can't be stopped.

**`product-app` screen rules** (over Gates 4 and 5; an identity from Gate 1, `DESIGN.md` or the design system, or a recorded owner choice, wins):
- **Words:** cut text that neither helps the user act nor tells them status, risk or trust; one term per concept across screens, no jargon; badges mark exceptions only; hide sections that can never apply to this user (an empty one keeps its empty state).
- **Controls:** each sits next to what it changes; siblings share a size and keep their font weight when selected; one primary button per view; a clickable row holds one real link, looks clickable before hover, keeps inner buttons separate.
- **Help:** one label per field, plus any format the user can't guess, kept visible; tooltips carry only secondary help and open by keyboard and touch; a logo replaces a word only if well known, with an accessible name.
- **Look:** Give state, navigation and primary task priority in dense surfaces. Check whether ornamental treatments help signal identity, grouping or emphasis before keeping them. Use §D to inspect repetition and contrast on public pages.
- **Layout and data:** tables and filter bars use full width, fields fit content, running text stays near 75 characters; one content-shaped skeleton, no layout jump; a chart shows an isolated point.
- **Pattern changes:** apply to sibling screens in scope, remove replaced code, list the rest.

**Gate 6, Accessibility & SEO.** One semantic-HTML foundation serves both assistive tech and search crawlers, what a screen reader reads is what a crawler reads. Build on it (detail + checkable criteria in [§H](references/context-anchors.md)).

*Accessibility (every register, this is the structural layer beyond Gate 3's contrast/focus/touch and Gate 4/5's keyboard):*
- **Semantic structure**, landmark regions (`<header>`/`<nav>`/`<main>`/`<footer>`), real elements over `<div>` soup; **native HTML before ARIA** (ARIA only to fill a gap native HTML can't).
- **Exactly one `<h1>`** stating the page's purpose, then a logical heading order (no level skips).
- **Labels & alt**, every input has a real, associated `<label>` (never placeholder-as-label); content images carry descriptive `alt`, decorative images `alt=""`.
- **Name/role/value** for any custom widget (`role` + `aria-*` state); **accessible errors** (`aria-invalid` + `aria-describedby`).
- **Live regions**, any form submit / status / async result announces via `aria-live="polite"` (or `role="status"`; `alert` only for time-critical), present at load with content swapped inside; never a silent handler or a bare `alert()`.
- **`lang`** on `<html>` (BCP-47, e.g. `lang="en"`); a **skip-to-main** link as the first focusable element on any page with `<nav>`/`<header>`.

*SEO (public registers only, saas-landing, marketing, docs, e-commerce, editorial; **N/A for product-app / personal-portfolio**):*
- A unique, descriptive `<title>` (~50-60 chars) + a unique meta description (~120-160) + a self-referential canonical; the `<h1>` + heading hierarchy above is shared with a11y.
- **Open Graph + Twitter card** (absolute `og:image` URL, `summary_large_image`) for shareable pages; **JSON-LD** for the context (Product/Offer, Article, FAQPage, BreadcrumbList, Organization).
- **Crawlable content**, title/H1/body present in the server-rendered HTML (SSR/SSG), not client-JS-only; descriptive link text (never "click here"); `<meta viewport>` set.
- **Core Web Vitals** targets: LCP ≤2.0s · INP ≤200ms · CLS <0.1 (a ranking factor, but don't turn this into a perf budget). **Never** ship a `<meta keywords>` tag or keyword-stuffed copy.

**Gate 7, Compile-clean contract.** The output must *run on the first try*, not just look right (the discipline behind Claude Artifacts + v0's autofixer). Lock what is importable *now* so the build can't fail on a phantom dependency: in a **self-contained** artifact, only the sandbox-preloaded allowlist is importable; in a **project-scaffold**, only packages already in `package.json`. No import of an undeclared package, no *named* import the package doesn't actually export (the icon/symbol-mismatch class, the thing v0's autofixer exists to catch), no emoji-as-icon. Enforced by the pre-verify lint at the top of Phase 4. Full allowlist + forbidden-pattern list + lint checklist in [§K](references/context-anchors.md).

### Art-direction mode: design thinking instead

Run Gates 1 and 2 to develop a visual idea from the message. Choose where to concentrate expression and where to leave the task easy to read. Use [visual-communication.md](references/visual-communication.md) and optionally [§B](references/context-anchors.md) for composition studies. For motion-heavy directions, consult §L. Apply the same functionality, accessibility and verification gates.

### Persist the decisions to `DESIGN.md` (both build modes)

For work that sets or changes shared direction, record the audience, task or interpretation, chosen composition and rationale, approved variant when applicable, shared tokens, and verification criterion. Preserve existing `DESIGN.md` decisions and tokens unless the scope authorizes changing them. For a small local change, keep the rationale in the report when no shared decision changes.

---

## Phase 2, Scaffold

Route by project setup, and **defer to any established design system, it overrides Gate 3.** This is the most common way a UI pipeline regresses below a no-skill baseline: a custom OKLCH spec *conflicts* with a system that already owns tokens, and you get the worst of both (raw `bg-red-50` colors instead of either system).

- **shadcn `components.json` present** → use its **semantic tokens** (`bg-primary`, `text-muted-foreground`, `bg-destructive`, `border-input`), never raw color classes, never a parallel OKLCH palette, and its primitives (`Field`/`Label`, `Button` variants, `cn()`), and its `iconLibrary`.
- **An established design-system library in `package.json`** (`@mui/material`, `antd`, `@shopify/polaris`, `@mantine/core`, `@carbon/react`, `@fluentui/react-components`, `@primer/react`, `baseui`) → **defer to it**: its tokens/theme, components, and icon set, never a parallel OKLCH palette. [§I](references/context-anchors.md) maps each system to its context.
- **Tailwind config present** → adopt its token structure and primitives.
- **Tokens kept as DTCG JSON, built with Style Dictionary, or screens generated with Stitch** → follow [references/design-system-pipeline.md](references/design-system-pipeline.md) and run `node scripts/validate-tokens.mjs <tokens.json>` before building (exit 1 blocks).
- **An existing `DESIGN.md`** → adopt its tokens verbatim.
- **Neither** → scaffold from the project's conventions; Gate 3 supplies the tokens, structure them **primitive → semantic → component** (W3C DTCG naming, [§I](references/context-anchors.md)) so dark mode and theming stay clean, not a flat list of hex values.

New React surface: pick a base in [starters.md](references/starters.md).

---

## Phase 3, Build

Implement in the project's framework + file conventions; the code should look like the team wrote it.

- Write realistic content (not "Lorem ipsum" or "Item 1").
- One H1 per page; no restated headings; no em dashes in UI copy.
- **Copy must compile, but never corrupt the apostrophe.** Contractions ("you're", "we'll", "don't") break a *single-quoted* JS/TS string. The fix is about the **string's outer quotes**, never the apostrophe:
  - In JSX text nodes, leave it exactly as written, `<span>Don't have an account?</span>` is already valid.
  - In string literals (props, `data` arrays, `aria-label`), wrap the whole value in **double quotes** (`"you're"`) or a **template literal**.
  - **NEVER replace the apostrophe** with a double-quote or backtick, `Don"t` is a visible typo, not a fix.
- **Microcopy carries the experience.** High-stakes text is specific and human, never generic placeholder: errors name the **specific failure** *and* the next step ("Card declined. Try another card or contact your bank."; "Incorrect email or password"; "Email already in use. Try another or reset your password."), never "Payment failed" / "Something went wrong" / "Invalid input"; CTAs are verb-forward ("Create workspace", not "Submit"/"OK"); empty states reassure and point somewhere ("You're all caught up. We'll let you know."); confirmations name the action ("Delete this conversation?", not "Are you sure?"). Test each: does it tell the user what happened and what to do *without* reading the surrounding prose? Full patterns in [§G](references/context-anchors.md).

**Art is never drawn in code.** Characters, mascots, vehicles, illustrations and brand marks come from the project's official assets, or from an image-generation model given those official assets as references (recolor, vary a pose, swap a head), and only when the project's imagery policy allows AI-generated imagery. Ask the owner first if the policy is unstated. Code draws geometry and procedural ornament only (gradients, star fields, grids, patterns); never a character. UI icons are not art: they follow the icon rule in Phase 4 (the project's icon set or inline SVG). Evidence: LLM-generated SVG misplaces coordinates and layers and has no visual feedback loop to correct itself (SVGenius 2025; Chat2SVG, CVPR 2025); in practice, SVG mascots were the weakest element in every rejected round, while image-model assets derived from official art were approved on the first batch. Method: ask the model for a solid chroma-key background in a color absent from the sprite (`#FF00FF` magenta), cut it out with [`scripts/chroma_cut.py`](scripts/chroma_cut.py), and present a numbered contact sheet for the owner to pick from. A point fix is an edit of the same image, with the original passed back in as a reference. [`scripts/gen_image_gemini.py`](scripts/gen_image_gemini.py) is one example generator wired this way; any image model with a references/image-editing mode works the same way. A real person's likeness comes only from public images of them, and gets shown to that person before it publishes anywhere.

---

## Phase 4, Audit + verify (the "real iteration feedback" pillar)

This is a loop, not a one-shot check: **build → render → screenshot → audit → iterate** until it passes.

**Any reviewer verdict (human panel or AI judge) is a floor and a ranker, never an approver; only the owner approves.** Score a pairwise judge in both orders ([review.md](references/review.md) §6). Use a reviewer to catch checklist errors and to compare variants against the brief and observed behavior, then hand the ranked set to the owner to pick. The same limit applies to any acceptance script (including [`scripts/check_brief.py`](scripts/check_brief.py)): it is a floor, not a target. A builder who knows the exact check will optimize for what it measures, for example swapping an element's type to dodge a rule. Measure rendered pixels, never source tag types, and require the builder to declare any choice made only to satisfy the check.

### Slop audit (mandatory)

Inspect the rendered output and record the location, state, affected person or task, and consequence. Repeated tiles, familiar gradients, blur, and ornamental typography are clues. Findings require a demonstrated problem or a specific mismatch with the brief. A recorded style choice can explain intention. Contrast, focus, and honest state remain verifiable.

| Finding | Evidence to check |
|---|---|
| Weak hierarchy | The first thing visible competes with the core message or action. Check reading order, grouping, and semantic order at narrow widths. |
| Interchangeable identity | On a surface meant to express the product, cover the logo and check whether the content, composition or artwork still relates to the actual domain and audience. Routine controls may use familiar patterns. |
| Decorative repetition | Check whether repeated decoration creates false grouping, duplicates information, or competes with the action. Remove a layer in a preview and compare. |
| Lost context or legibility | Test relevant states such as scrolling content behind translucent controls, zoom, slow loading, or reduced motion. A useful layer still needs readable labels and visible focus. |
| Inconsistent meaning | Similar actions or states appear different without a reason, or distinct meanings share the same cue. Check across components and states. |

Use [anti-slop.md](references/anti-slop.md) for generic copy, redundant ornament, missing decision context, and unsupported proof. Use [review.md](references/review.md) §4 and §6 to calibrate findings and severity. Fix critical and major issues in build scope. Record remaining minors.

### Experience audit (mandatory)

The slop audit catches the *looks*; this catches the *behaviour*, the experiential "AI made that". Run it on the output. Any critical finding = fix before done.

| Pattern | Severity | Signal |
|---|---|---|
| Hollow interaction | critical | `onClick` that does nothing · states styled in CSS but no code path reaches them · `<div onClick>` for an action |
| Destructive w/o recovery | critical | delete/charge/publish fires immediately, no confirm, no undo |
| Silent action | critical | submit/load with no spinner/skeleton/optimistic feedback; the user can't tell it worked (and double-submits) |
| No keyboard path / invisible focus | major | the primary action is unreachable by Tab, or `outline:none` with no replacement |
| Validation on every keystroke | major | a red error on the first character, before the user has finished typing |
| Dead-end empty/error state | major | "No data" / "An error occurred" with no cause and no next step |
| Generic microcopy | major | "Something went wrong" / "Payment failed" / "Submit" / "No items" instead of copy that names the failure + next step ("Card declined. Try another card or contact your bank.") |
| Unverified social proof | major for misleading claims, minor for vague wording | Require evidence and permission where applicable for numbers, customer logos and testimonials. Remove unsupported claims and clearly label fictional examples or demo data. |
| Motion ignores reduced-motion | major | animation/parallax with no `prefers-reduced-motion` guard |
| Dark pattern | critical | confirmshaming · a fake-urgency countdown · preselected add-ons or consent · roach-motel cancel · hidden costs · disguised ads, psychology used *against* the user |

**Experience hard bans** (instant rewrite): placeholder-as-label · `outline: none` with no focus replacement · a blocking full-page spinner as the default loading state · a *critical* error shown only in a toast that auto-dismisses. See [context-anchors.md](references/context-anchors.md) §F and §J.

**Experience test:** could you complete the primary task **keyboard-only**, see honest feedback at every step, recover from a mistake, and never hit a dead end? If no, return to Gate 4 / Gate 5.

### Accessibility & SEO audit (mandatory)

The structural-semantic layer, what assistive tech *and* crawlers read. (SEO rows apply to public registers only; full criteria in [context-anchors.md](references/context-anchors.md) §H.)

| Pattern | Severity | Signal |
|---|---|---|
| No `<main>` / `<div>` soup | critical | no landmark regions, crawlers can't find the unique content; SR users can't skip the chrome |
| Wrong `<h1>` / heading order | critical | zero or multiple `<h1>`, or heading levels skip (`<h1>` → `<h3>`) |
| Unlabeled input | critical | an `<input>`/`<select>`/`<textarea>` with no programmatically associated `<label>` |
| Missing / wrong alt | major | a content `<img>` with no `alt`, or a decorative image with verbose alt |
| Custom widget no semantics | major | `role` / `aria-*` state missing on a non-native control; an async update with no `aria-live` |
| Missing `lang` / skip-link | minor | `<html>` without `lang`; a nav-heavy page with no skip-to-main link |
| (public) SEO head missing | critical | no `<title>` / meta description / canonical, or title/H1/body that only render after client JS |
| (public) No structured data / bad meta | major | no Open Graph / JSON-LD on a shareable page; a `<meta keywords>` tag; keyword-stuffed copy |

Every critical row, a content `<img>` with no `alt` and `<meta name="keywords">` are instant fixes.

### Guidelines lint (mandatory on code you wrote)

Check the diff against [web-interface-guidelines.md](references/web-interface-guidelines.md) (Vercel's rules, pinned snapshot: read the file, never fetch the live version). Semantics, focus, labels and alt are already enforced by the two audits above; use this file only for what they don't cover: forms (`autocomplete`, correct `type`, paste allowed), typography (`tabular-nums`, `…`), images (explicit width/height, no CLS), animation (`transition: all`, reduced motion), performance (virtualize long lists), URL state, touch, safe areas, dark mode (`color-scheme`), i18n (`Intl.*`), hydration. Report as `file:line - issue`. Its **Anti-patterns** list is major: an unfixed major means BLOCKED. Everything else is minor (fix, or list as an open item).

### Browser verification (the real feedback)

Render it for real and look, don't trust the code alone:
- **Compile-clean lint first (Gate 7), before spending a render:** every `import` is allowlisted / in `package.json` and every *named* symbol the package actually exports; no forbidden pattern from [§K](references/context-anchors.md) in the diff; the entry component default-exports and renders with zero props (self-contained). Fix violations *then* render, the lint catches the import/compile class cheaply; the browser is for runtime + visual.
- Run the project's dev server, navigate with **Playwright** (or your browser tooling), and **save desktop + mobile screenshots**.
- Capture console errors and check responsive breakpoints + a11y (axe-core).
- **Layout:** `node scripts/check-render.mjs <url>`; fix every DEFECT, judge each warn.
- **Extreme data** (surfaces rendering data they do not write): worst case at 320px and widest, per [stress.md](references/stress.md).
- **Identity checks** (when Gate 1 ran; [identity-language.md](references/identity-language.md) §7): check the intended reading and product specificity; previews load the page's webfont `<link>`s before judging whether text fits; no horizontal scroll inside an iframe of `width - 15` px (a classic scrollbar); a reduced-motion screenshot that still communicates; mobile measured at the true width, not the browser's minimum window.
- **Decision check:** Find the visual or interaction choice in the rendered surface and verify the stated criterion. Record the observation and inputs (viewport, state or task). An assumed reading stays a hypothesis unless observed with participants.
- **Interaction:** `Tab` through the page, every interactive element shows a visible focus ring, in a logical order; the primary action is reachable and fires on `Enter`/`Space`. Trigger one **error** state (is the copy specific?) and one **loading** state (does feedback appear before it resolves?). **Screenshot a loading and an error state, not just the happy path.**
- **Accessibility & SEO:** run **axe-core** (0 critical violations) and confirm the heading outline (one `<h1>`, no skips), landmark regions, and image `alt`. For a public page, run **Lighthouse SEO** and confirm `<title>`, meta description, canonical, Open Graph, and JSON-LD are present **in the server-rendered HTML** (View Source, not DevTools).
- **If the screenshot fails the slop audit, the experience audit, *or the a11y/SEO audit*, a console error or axe critical appears, focus is invisible/trapped, or a breakpoint breaks → return to the relevant phase, fix, and re-screenshot.** Repeat. Do not declare done on a one-shot render.

**Reconcile your report against the diff (anti-overclaim).** Before declaring done, run `git diff --stat`, every change you describe must appear in it. If you only wrote a `DESIGN.md`/spec with no component/CSS edit, say *"spec only, not implemented"*, never *"redesigned"*. Verify each *"removed X"* claim by grepping the source, not from memory (you cannot claim "0 purple" while the color still matches). A report the diff contradicts is a regression.

**Fallback:** if no browser is available, mark verify as PARTIAL and recommend a manual smoke test.

---

## Reconciliation output (signal-first)

```
FRONTEND, <surface name>
Mode:      <production|art-direction>
Register:  <register>, <DONE|SKIPPED>
Identity:  <source + theme + signature family, or "no source: domain theme, owner asked"> - <DONE|BLOCKED>
Decision:  <audience + task or message + composition choice + criterion>
Evidence:  <render observation, technical measurement or participant observation + remaining uncertainty>
Tokens:    <locked table or "from DESIGN.md">, <DONE|SKIPPED>
DESIGN.md: <path written, or "inline, no repo">, <DONE|SKIPPED>
Built:     <files created/modified>, <DONE|BLOCKED>
Audit:     <slop pass|N rewrites; Layer 2: N fixed, N minor open; copy compiles>, <DONE|BLOCKED>
Experience: <feedback on load/error states Y/N; keyboard path + visible focus Y/N; destructive action recoverable Y/N; microcopy specific Y/N>, <DONE|BLOCKED>
Reach:     <a11y: landmarks + one H1 + labels + alt Y/N; SEO (public): title+meta+canonical+OG+JSON-LD Y/N, or N/A for product-app>, <DONE|BLOCKED>
Guidelines: <Vercel lint: N major, N minor open (file:line)> - <DONE|BLOCKED>
Verified:  <axe critical=0, console clean Y/N, breakpoints, Lighthouse SEO (public), loading+error screenshots, extreme data or N/A>, <DONE|PARTIAL|BLOCKED>
```

If any phase is BLOCKED: state the blocker + next action. If all DONE: link the screenshot.

---

## Reference library

- **[references/context-anchors.md](references/context-anchors.md)**: grep `^## ` for its sections. Use §A for context and task conventions. Use §O for optional composition studies.
- [visual-communication.md](references/visual-communication.md) covers composition, perception, expression, and style decisions. [ux-research.md](references/ux-research.md) covers research questions, methods, and validation. Read the section relevant to the current decision.
- **[references/design-system-pipeline.md](references/design-system-pipeline.md)**: DTCG token file, Style Dictionary build, governance checklist, Stitch MCP flow, shadcn + CVA mapping; backs the Phase 2 DTCG/Stitch route.
- **[references/identity-language.md](references/identity-language.md)**: Gate 1 method, the <project-a> case and the identity checks. **[references/web-interface-guidelines.md](references/web-interface-guidelines.md)**: Vercel's guidelines, pinned MIT snapshot, behind the Phase 4 guidelines lint.
- [review.md](references/review.md) drives review mode; build mode reads only its Layer 2 table and §6. [polish.md](references/polish.md) and [motion.md](references/motion.md) are review only. [NOTICE.md](NOTICE.md) credits sources. [evals/evals.json](evals/evals.json) holds the regression evals (fixtures in `evals/files/`); `scripts/` holds `check_brief.py` (Gate 2 stop rule), `chroma_cut.py` (Phase 3 cutouts, needs Pillow) and `gen_image_gemini.py` (example image call) and `validate-tokens.mjs` (DTCG check, `node --test scripts/validate-tokens.test.mjs`), stdlib otherwise.
