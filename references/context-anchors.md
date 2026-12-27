# Context, conventions and design references

Use this library for a specific design decision. Begin with evidence from the project and the intended task. The products and numeric values below are illustrative examples. Confirm dated details in the primary source when they affect the work.

## A. Context and task conventions

Choose the context that matches the surface. Consider each suggested feature against the actual scope, workflow and evidence. Consult a product example to understand a convention or implementation detail, then express the decision with the project's own system and content.

### E-commerce product detail (DTC / retail), register `marketing`/`ecommerce`
- **Product examples:** Warby Parker (editorial product discipline, the brand's edge is its product/features; the *web* lesson is presentation restraint), Nike (scroll-revealed product story), Aesop (quiet, typography-led, calm motion). *(Glossier was the classic pairing but its current direction is unconfirmed for 2026, verify before anchoring to it.)*
- **Illustrative tokens:** ground from the Gate 1 source, else a tinted neutral (not dark dev-tool); serif or characterful sans for product name + clean sans for price/CTA; 24-32px section gaps, 80-120px between major blocks; *intentionally varied* card spacing, not uniform 16px radius everywhere.
- **Patterns to consider:** gallery with zoom; variant selectors (shade/size) with live preview; price + add-to-cart above the fold; reviews/social proof *before* the CTA; real product photography, never AI-smooth stock.
- **Potential pitfalls:** uniform 16px radius on everything; stock "diverse team" photos; vague copy ("elevate your routine"); purple→blue gradient; missing a real product image.

### Fintech / banking dashboard, register `product-app` (fintech)
- **Product examples:** Revolut, Monzo, Cash App, Robinhood (data-viz), YNAB (category color-coding).
- **Illustrative tokens:** dark-first; semantic status colors (green=up, red=down, amber=warn) applied *consistently*; tight internal spacing (8-16px) with 24px+ between sections; mono for figures/balances; **no gradients inside data viz** (kills clarity).
- **Patterns to consider:** balance summary; account cards; transactions list; one clear chart; a primary money action (transfer/pay). Trust signals near sensitive data.
- **Potential pitfalls:** inconsistent accent meaning; circular-progress overload; decorative gradient charts; system-default font pairing; gamification bolted on without purpose.

### Healthcare / patient portal, register `product-app` (healthcare)
- **Product examples:** Teladoc (one-tap telehealth), b.well, Sidekick/Reframe (calm chronic-care).
- **Illustrative tokens:** a palette that supports reading and gives alerts distinct treatments; large type + generous whitespace; WCAG AA+ contrast and **44px touch targets** mandatory; visible trust signals (lock, privacy, certification) near data entry.
- **Patterns to consider:** appointments; medications; lab/results; message-your-doctor; progressive disclosure (show only what's relevant); smart defaults / pre-filled values.
- **Potential pitfalls:** generic "doctor in white coat" imagery; hedging copy; missing trust badges; unexplained medical jargon; anxiety-inducing reds; cramped density.

### Editorial / long-form article, register `marketing` (editorial)
- **Product examples:** Substack (serif body + author-controlled branding), The Verge (custom type + real imagery), ProPublica (Tiempos, institutional rigor), classic magazine features. *(Medium shifted to a system serif ~2024-25, so it is no longer the custom-serif exemplar, keep Lyon/Tiempos/GT Sectra as the type benchmark, not Medium's own stack.)*
- **Illustrative tokens:** **serif body** (Tiempos, Lyon, GT Sectra, Editorial New, Spectral, Cormorant) at **1.5-1.65 line-height**, measure **~60-75 chars (650-800px)**; sans only for UI/metadata; 80-120px side margins; paragraph spacing ~1.5-2× line-height; **no cards/boxes around prose**.
- **Patterns to consider:** headline + byline + read-time; hero image; pull-quotes; section breaks; related-stories footer (not a competing sidebar).
- **Potential pitfalls:** system serif (Georgia) with no personality; cards around text; AI-smooth article illustrations; "The Ultimate Guide to…" headings; filler ("In today's world").

### Mobile app home screen, register `product-app` (mobile)
- **Product examples:** Spotify (adaptive shelves), Apple Music, Telegram (gesture system), Apple Maps (context modes).
- **Illustrative tokens:** **bottom-centric navigation** (thumb reach); 8px internal padding, 16-24px section gaps; single driving accent; dark-first; design at the stated width (e.g. 390px), don't ship a desktop layout shrunk.
- **Patterns to consider:** bottom tab bar OR bottom sheet; primary stat/CTA in thumb zone; recent/list section; touch targets ≥44px; pull-to-refresh / gesture affordances where natural.
- **Potential pitfalls:** top-heavy nav forcing thumb stretch; uniform 8px everywhere; generic shelf labels ("Recommended"); oversized stock illustration; desktop-shrunk layout.

### B2B analytics dashboard / enterprise admin, register `product-app` (b2b-data-dense)
- **Product examples:** Tableau (presentation-grade viz), Looker (semantic metrics), Carbon (enterprise grid).
- **Illustrative tokens:** dark-first; resizable card grid (4-12 col); **semantic data colors, no decorative gradients**; mono for metrics; sticky filter/date header; chart margins on the 4px grid; "updated Xs ago" real-time cue.
- **Patterns to consider:** date-range picker; collapsible filters; drill-down; export (CSV/PDF); density that respects importance (lead metric larger).
- **Potential pitfalls:** placeholder chart icons / fake data; generic metric names ("KPI", "Performance"); decorative gradients; no drill-down; no freshness indicator.

### Auth (sign-up/login) + error/404, register `product-app` (utility) / `utility`
- **Product examples:** Vercel (high-contrast minimal), Stripe (explicit errors), Clerk (passkey/social-first).
- **Illustrative tokens:** purposeful heading ("Sign in to continue to Acme", not "Login"); 24px between fields, 32px between sections; full-width CTA on mobile, 48px targets; single semantic accent.
- **Patterns to consider:** email-first; password visibility toggle; inline (not modal) errors with *specific* text ("Incorrect email or password"); social/passkey ordered by audience **in DOM order** (consumer → social buttons first; **B2B → the email/SSO block first**, social below the divider); on 404: branded illustration + clear "Go home" + search/related links.
- **Potential pitfalls:** "Something went wrong" / generic errors; placeholder-as-label; stock illustration on the 404; tiny targets; oversized desktop fields.

### Marketing event / product-launch, register `saas-landing` / `marketing`
- **Product examples:** Stripe ("Financial infrastructure for the internet", 5-word clarity), Vercel launch pages, Linear.
- **Illustrative tokens:** display headline 40-80px; one accent on a committed light or dark hero; 80-120px section padding; real product screenshots/video over mockups.
- **Patterns to consider:** hero (headline + sub + CTA + product visual); features 3-4 col; trust signals (named logos, G2/specific metrics); pricing/comparison if relevant; founder voice.
- **Potential pitfalls:** "Build the future of work"/"Scale without limits"; stock office photo; rounded-corner-everything; purple→blue gradient; no named/measurable proof.

### AI / LLM chat & agent interface, register `product-app` (ai-chat)
- **Product examples:** ChatGPT (streaming thread + left-rail history), Claude.ai (centered ~768px measure, side artifact panel), Perplexity (citation-forward, numbered inline sources), Raycast AI (compact, OS-native density), v0 (prompt → live code + preview).
- **Illustrative tokens:** a calm reading surface with a distinct action indicator; semantic status (error/success/warn/info); full-width message containers on a subtle ground, *not* chat bubbles everywhere; mono (JetBrains Mono) for code; body 16px / 1.6; a committed sans, not Inter-by-default; radius varied by role (don't paint 16px on everything).
- **Patterns to consider:** streaming output (token-by-token) with a **stop** control; a growing multiline composer (Cmd/Ctrl+Enter to send); a per-message action row (copy, edit, regenerate); markdown with syntax-highlighted, copy-able code blocks; citations as numbered footnotes / inline links (Perplexity); left-rail conversation history grouped by date (Today / Yesterday / 7d+); a model picker if multi-model; explicit error recovery (stop, retry, visible failure).
- **Potential pitfalls:** purple→blue gradient; the generic **"centered input + sparkle icon + 'How can I help you today?'"** template dropped into an unrelated domain; chat-bubble UI forced everywhere; no streaming affordance (waits for the full response, feels broken); visible markdown artifacts mid-stream (half-open code fences); uniform 16px radius; Inter/system-by-default; vague "Ask anything" over specific capability language.

### Command palette / action launcher, register `product-app` (utility)
- **Product examples:** Superhuman (centered modal, monospaced commands, icon per row, toggle), Linear (Cmd+K convention, fuzzy + context-aware filtering), VS Code / Figma (the power-user baseline users now expect).
- **Illustrative tokens:** inherit the app theme; subtle backdrop (app bg + opacity, not a heavy black scrim); selected row uses the app accent; **no gradients**; a monospaced or tight UI face for commands (JetBrains / IBM Plex Mono); rows 40-48px (touch ≥44px); centered modal 500-700px desktop, near-full-width mobile.
- **Patterns to consider:** Cmd+K trigger (same shortcut toggles open/closed); fuzzy search with typo tolerance, not exact-match; an icon per command; context-aware filtering (hide commands unavailable in the current state/role); action-focused titles (Create…, Find…, Export…) with aliases for discoverability; displayed keyboard shortcuts; an overflow hint (more below the fold); focus restoration on close.
- **Potential pitfalls:** a bare text-only list with no icons or hierarchy; the default system font (loses the "powerful tool" signal); no shortcuts shown; a corner dropdown instead of a centered modal; exact-match-only search; generic category names ("Features", "Tools") instead of verbs.

---

## B. Aesthetic directions for art-direction mode

A direction may change look and composition. Navigation and core interaction keep category conventions: name the pattern. Deviating takes a user-facing reason, an owner choice or `DESIGN.md`.

When the brief is creative/open ("surprise me", "bold", brand-expression), pick ONE of these named
directions instead of inventing a vibe. Each carries real typefaces + a color stance.

Each direction below ships **execution specs**, not just a name, type scale, tracking, leading, a color triplet, and the one signature move, so it is concrete enough to build without further clarification. (A direction named without these is "nominally specific but operationally vague", the gap that makes art-direction output read generic.)

**Scope guard:** §B is for **art-direction mode / open creative briefs only.** When a `DESIGN.md`, a shadcn `components.json`, or an established design system already owns the tokens (Phase 2 / Gate 3), it **overrides every direction below**, never pull these typefaces or color triplets into a product surface that already has a token system. Adopt the registry; don't art-direct over it.

1. **Warm editorial serif**, refined, cinematic.
   - *Type:* Editorial New / Tiempos / GT Sectra / Lyon, display; a quiet humanist sans or the same serif for body.
   - *Scale:* display `clamp(2.5rem, 6vw, 5.5rem)` · tracking `-0.02em` · leading `1.05`; body leading `1.6`.
   - *Color:* from the Gate 1 source; with no artifacts, derive ground, ink and one deep accent from the domain theme. Cream with terracotta only when the client's identity carries it.
   - *Signature:* oversized drop-cap or full-bleed editorial photography with luxurious margins.
   - *Use:* luxury, heritage, long-form.
2. **Swiss / neo-grotesque**, rational, grid-native, trustworthy.
   - *Type:* Neue Montreal / GT America / Söhne.
   - *Scale:* display `clamp(2rem, 4.5vw, 4rem)` · tracking `-0.01em` · leading `1.1`; strict 12-col grid.
   - *Color:* bg `#FAFAF8` · fg `#0A0A0A` · one restrained accent (klein `#0047FF` or signal red `#E5322D`).
   - *Signature:* visible baseline grid + hairline rules; asymmetric Müller-Brockmann layout.
   - *Use:* systematic tech, modern corporate.
3. **Soft-organic / biophilic**, calm, wellness, grounded.
   - *Type:* Neue Gstaad / Palma display + a humanist body (Aktiv Grotesk, Mier).
   - *Scale:* display `clamp(2.25rem, 5vw, 4.5rem)` · tracking `-0.01em` · leading `1.15`; large radii `16-28px`.
   - *Color:* bg mushroom `#EDE7DC` · fg clay `#3D3528` · accent moss `#6B7A55` (softened blue `#7E96A8` secondary). Only when the client's identity carries it.
   - *Signature:* organic blob shapes, soft `24px` radii, generous whitespace, no hard edges.
   - *Use:* health, eco, meditative.
4. **Brutalist / neo-brutalist**, raw, confrontational, honest.
   - *Type:* Monument Extended / Neue Haas Grotesk display + a mono (JetBrains Mono, VT323) for data.
   - *Scale:* display `clamp(4rem, 10vw, 15rem)` · tracking `-0.03em…-0.06em` · leading `0.85-0.95`; mono `10-14px` tracking `0.05-0.1em`.
   - *Color:* light bg `#F4F4F0` / fg `#050505` / accent `#E61919`; dark bg `#0A0A0A` / fg `#EAEAEA` / accent `#E61919`.
   - *Signature:* **zero radius, zero gradient, zero soft shadow**, 1-2px solid borders only; `[ LABEL ]` ASCII framing, CRT scanlines / halftone, `REV 2.6`-style strings.
   - *Use:* provocative indie/tech.
5. **Typographic maximalism / kinetic**, type as hero.
   - *Type:* Neue York / GT Flexa (variable-weight).
   - *Scale:* display `clamp(3rem, 12vw, 12rem)` · tracking `-0.04em` · leading `0.9`; animate the variable weight axis.
   - *Color:* base `#0D0D0D` + saturated accents trapped inside glyphs (`#FF3D2E`, `#3D5AFE`, `#FFE600`).
   - *Signature:* type overlaps and bleeds off-canvas; weight shifts on scroll; color lives *inside* the letters.
   - *Use:* music, entertainment, expressive campaigns.
6. **Retro-futurist / material 3D**, tactile, exuberant, Y2K-revived.
   - *Type:* bold display (Clash Display, Monument) + tactile glass/metal surfaces with *real* texture.
   - *Scale:* display `clamp(2.5rem, 7vw, 6rem)` · tracking `-0.02em`.
   - *Color:* deep base `#10131A` + chrome/iridescent accents (`#A8B5FF`, `#FF9CEE`), grain, not CGI sheen.
   - *Signature:* beveled glass/chrome surfaces; inner-glow built from noise, not blur.
   - *Use:* consumer delight, gaming.
7. **Imperfect-by-design**, anti-sterile, crafted, human.
   - *Type:* hand-drawn / display with character + mono body; grain/riso texture.
   - *Scale:* display `clamp(2.5rem, 6vw, 5rem)` · slightly irregular tracking · leading `1.2`.
   - *Color:* bg wheat `#E9DCC4` · fg espresso `#2A211A` · accent caramel `#B5793D` (sage `#8A9678` secondary). Only when the client's identity carries it.
   - *Signature:* riso/grain overlay, slight element rotation, visible registration offset, deliberate imperfection.
   - *Use:* indie/DTC, editorial identity.
8. **Deconstructed / specimen**, intellectual, curatorial, "pinned specimen".
   - *Type:* experimental lettersets; oversized specimen numerals beside fine captions.
   - *Scale:* mixed, numerals `clamp(4rem, 9vw, 11rem)` against `12px` captions; tracking varies by role.
   - *Color:* B&W `#0A0A0A` / `#FFFFFF` + one accent `#FF4D00`.
   - *Signature:* pinned-specimen layout, numbered annotations, hairline crop marks, asymmetric negative space.
   - *Use:* gallery, academic, catalogues.

9. **Cyber / technical**, console-inspired typography and operational clarity.
   - *Type* JetBrains Mono for display and telemetry, IBM Plex Sans for body. Use installed faces or system monospace and sans-serif fallbacks.
   - *Scale* Display `clamp(2rem, 5vw, 4rem)`, tracking `-0.03em`, leading `1.05`. Body `1rem`, tracking `0`, leading `1.5`. Telemetry `0.8125rem`, tracking `0.06em`, leading `1.4`.
   - *Color* Background `#080A0F`, foreground `#D6E1E8`, accent `#39FF88` for the primary action or an actionable signal. Use background ink on a filled accent control.
   - *Signature* Use one console strip with a bracketed status label and aligned real values pulled from the task. Keep the status legible in text.
   - *Use* Open briefs for developer tools, operational monitoring and technical explainers.
10. **Cinematic pacing**, full-bleed imagery and chapter-based reading.
    - *Type* Instrument Serif for display, Inter for body. Use installed faces or Georgia and system sans-serif fallbacks.
    - *Scale* Display `clamp(2.75rem, 7vw, 7rem)`, tracking `-0.025em`, leading `0.98`. Body `clamp(1rem, 1.3vw, 1.125rem)`, tracking `0`, leading `1.55`. Chapter labels `0.75rem`, tracking `0.12em`, leading `1.4`.
    - *Color* Background `#111013`, foreground `#F5EFE4`, accent `#DEAB75` for chapter markers or the primary action. Put copy on an opaque background wherever the shot cannot support the required contrast.
    - *Signature* Introduce each chapter with one edge-to-edge shot followed by a short caption. If motion is used, cross-fade the images over `480ms` and use an instant cut with reduced motion. Keep reading and scrolling under user control (see §L).
    - *Use* Product films, exhibition narratives and brand launches.

Foundries to draw from (named, current): **Pangram Pangram, Grilli Type, Klim, Commercial Type, ABC Dinamo.** Free routes: Bricolage Grotesque, Spectral, Cormorant, IBM Plex, JetBrains Mono.

---

## C. 2026 token defaults (when the project has none)

These example values can help calibrate a new scale. Test it with real content, screen sizes and input methods. An installed system supplies its own scale.

- **Spacing:** 8px grid for layout, 4px sub-grid for internal padding. Steps 4/8/12/16/24/32/48/80/120.
- **Type scale:** 16px base, modular ratio ~1.25; line-height snapped to the 4px grid (e.g. 14/20, 16/24). Editorial body 1.5-1.65.
- **Heading rhythm** (applies to every surface, also when a DESIGN.md owns the tokens; recurring failure across projects):
  - *Tracking by size:* body and anything under 20px: `0`. 20 to 32px: `0` to `-0.01em`. 32 to 64px: `-0.01em` to `-0.02em`. Only display above 64px goes past `-0.02em`. The §B values are for the display size only; step them back toward `0` for h2/h3.
  - *Word gap check:* letter-spacing also shrinks the space. Effective word gap = the face's space advance + tracking; keep it at or above `0.22em` on headings. Narrow-space faces fail fast: Manrope's space is `0.20em`, so any negative tracking on it needs `word-spacing` (`0.04` to `0.06em`) or no tracking. Read the space width from the font (`hmtx` of U+0020 / unitsPerEm) before locking tracking. Heavy weights (700+) look tighter still: one step less tracking than the table.
  - *Leading:* display `1.05` to `1.15`, h1/h2 `1.15` to `1.25`, h3 and titles `1.3` to `1.4`; any heading that wraps on mobile gets at least `1.15`. `text-wrap: balance` on headings, `pretty` on subtitles; subtitle measure `60` to `70ch`.
  - *Proximity (Gestalt):* eyebrow→title `4` to `8px`; title→subtitle `8` to `12px` (about a quarter of the title size); heading group→its content `16` to `24px`; section→section at least 2× the heading→content gap (`48` to `64px` on a page, `32px` inside a panel). Each gap must be smaller than the one outside it.
  - *No restating:* a top bar that repeats the page `<h1>` right above it is a duplicate title; show one. `truncate` on a heading clips descenders unless leading is at least `1.25`.
- **Radius:** semantic XS/S/M/L/XL/Full = 2/4/8/12/16-24/9999. Assign per component; don't paint one radius on everything.
- **Elevation:** ≤5 levels; modern depth = two-part shadow (sharp key + soft ambient), or color-contrast elevation (Carbon). Avoid the default `0 4px 6px rgba(0,0,0,.1)`.
- **Color naming:** semantic tokens (`bg-surface`, `text-muted`, `border`, `accent`), one name → per-theme value. Dark mode is a first-class context, not a `dark:` afterthought; step surfaces +5-8% luminance.
- **Accessibility:** WCAG 2.2 AA generally requires 4.5:1 for normal text, 3:1 for large text and required non-text cues, and a 24 CSS px target size subject to exceptions. Aim for 44 CSS px on touch and a visible focus indicator.
- **Color:** choose roles and emphasis from the message, contrast needs, and available identity sources. Compare accent treatments with the same content before locking a new palette.

---

## D. Slop inspection prompts

Use each cue to investigate a consequence. For the audit method and evidence requirements, follow [Phase 4](../SKILL.md) and [anti-slop.md](anti-slop.md).

- Repeated tile layouts can obscure which actions or facts matter. Compare the grouping with the relationships in the content.
- Eyebrows, dividers, dot indicators, or motion can signal structure and state. Check whether every instance adds useful meaning. Treat the layout script's heuristic warnings as prompts for inspection.
- Translucent surfaces can communicate depth. Inspect text, icons, focus and boundaries against the actual backgrounds, including scroll states and opaque fallbacks.
- Display type, shadows and gradients can suit a concept. Check reading at size and zoom, meaningful contrast, and whether emphasis follows what the reader needs.
- Review ornamental metrics, photo credits, testimonials and version labels against real sources. Label demonstration content clearly.
- Check generic calls to action in context. A useful label communicates an action or destination and fits under text scaling.
- Compare content density at narrow widths. Clear, readable headings and labels matter more than a fixed line count.
- For image-led design, compare whether imagery helps tell the actual story or merely fills space. Preserve approved art and verify safe cropping and text contrast.

---

## E. Typeface examples by role

- **Display (tech):** Neue Montreal, GT America, Bricolage Grotesque.
- **Display (editorial/luxury):** Editorial New, Tiempos, GT Sectra, Playfair Display.
- **Body (reading):** Tiempos/Lyon/Spectral/Cormorant (serif); Source Sans 3, Söhne (sans).
- **Body (calm / wellness):** Neue Gstaad, humanist sans, soft apertures; health, eco, meditative surfaces.
- **Functional UI:** IBM Plex Sans, Source Sans 3.
- **Functional and editorial choices:** Inter, Geist and Fraunces can be suitable when they match the hierarchy, tone and language coverage. Test with the content and type sizes the design uses.
- **Fixed-width needs:** JetBrains Mono, GT America Mono and Söhne Mono are options for code, aligned metrics and expressive short labels. Check readability before using bitmap faces or monospace for sustained reading.

---

## F. Interaction & experience patterns (elite UX)

§A-§E are how it *looks*; this is how it *behaves*. These back **Gate 5** and the **experience audit**. The bar is set by products whose *experience* is the draw, Linear, Stripe, Raycast, Superhuman, Figma, Gmail. The recurring failure: the model makes it look right and leaves the interaction hollow, so this is where to spend effort.

**Honest feedback & perceived performance.** Users judge speed by feedback, not milliseconds. Latency budget:
- **<100ms** feels instant, hover/press/focus, optimistic toggles; no spinner.
- **100-400ms** (Doherty threshold) stays "responsive", short calls, validation.
- **400ms-1s** show a **skeleton** (layout known) or a spinner (brief action); progress visible by ~800ms.
- **1-10s** explicit progress (`Uploading… 3 min left`) + cancel.
- **>10s** step progress + estimate + pause/resume.
- **Optimistic UI**, render the action immediately (the like turns red), roll back with a message on failure. **Skeletons feel ~30-50% faster than spinners** for content; reserve spinners for brief actions. *Stripe skeletons; Twitter optimistic like; Figma `Saving…` → `Saved`.*

**Keyboard-first & efficiency.** Everything operable by keyboard: `Tab`/`Shift+Tab` in a logical order, `Enter`/`Space` activate, `Esc` closes/cancels; visible focus (Gate 3 numbers, not restated here); never `<div onClick>`. A power surface (≥10 actions) earns a `Cmd+K` palette with fuzzy, typo-tolerant search. Surface shortcuts in tooltips/help. No drag-only interaction, give it a keyboard equivalent. *Linear (`Cmd+K`, `J/K`), Raycast, Superhuman.*

**Error prevention & forgiving input.** Smart defaults (today's date, the signed-in name); input masks; validate **on blur or submit, not on every keystroke** (real-time only for password strength / async availability, shown as progress, not error); autosave/draft for anything long (`Saving…` → `Saved`). **Destructive actions get confirm *or* undo**, confirm with the safe option focused and the verb named ("Delete invoice forever"), or a live undo toast (Gmail's 5s undo-send). *GitHub type-to-confirm delete; Figma deep undo + version history.*

**Wired states, not mocked states.** Gate 4's 8 states must be reached by *real code paths*, not just styled: the disabled button is actually unclickable, the loading state actually shows on submit, the error state actually renders the server message. Pair every state with a non-color signal (icon/opacity/text), never color alone.

**Recognition over recall.** Progressive disclosure, essentials first, advanced behind "More"; multi-step only with a visible step indicator + back/forward + saved draft; one obvious primary action per screen (secondary de-emphasized, tertiary in a menu); inline help on focus, not a separate `?`.

**Experience anti-patterns (the interaction slop catalog)**, the behavioural "AI made that", backing the experience audit. Each with the elite alternative:
- **Blocking full-page spinner as the default load** *(critical)* → a skeleton matching the layout, or optimistic UI with a pending marker on the affected row only.
- **Keyboard trap** *(critical)* → a modal traps focus *intentionally*, `Esc` closes, focus returns to the trigger; dropdowns/widgets always have a keyboard exit.
- **Destructive action with no confirm and no undo** *(critical)* → confirm (safe option focused, verb named) or a live undo toast.
- **Silent submit/click** *(critical)* → disable + spinner on the control, or an optimistic update; prevents the double-submit.
- **Validation on every keystroke** → validate on blur/submit; real-time only as non-error progress.
- **Dead-end empty/error state** → answer *what happened, why, what next* with a CTA; treat empty states as onboarding.
- **Hover-only affordance** → `:focus`/`:active` match `:hover`; nothing important hidden behind hover on touch.
- **`<div onClick>` / placeholder-as-label / `outline:none`** → semantic `<button>`/`<a>`; a real `<label>`; a visible focus replacement.
- **Disabled button with no reason** → say why inline ("Complete all required fields"), or keep it enabled and validate on click.
- **Motion ignoring `prefers-reduced-motion`** → gate animation/parallax behind the media query; nothing auto-plays unstoppably.
- **Toast-only reporting of a critical error** → modal/persistent banner for critical; toast only for low-stakes background events.

**AI-generated experience tells** (look fine, behave hollow): `onClick` handlers that do nothing · states styled in CSS but no path reaches them · `<div>`/`<span>` click targets with no `onKeyDown`/`role`/`tabindex` · missing `aria-label` on icon-only buttons · generic labels ("Submit"/"OK") · no loading flag in the submit handler · `console.error` instead of a user-facing error · placeholder used as the label.

---

## G. Microcopy by interaction type

High-stakes text is the cheapest UX win and the model's most generic output. Be specific, human, and actionable, name the problem *and* the next step. This is a frame, not a phrasebook.

| Interaction | Pattern | Example |
|---|---|---|
| Form-field error | name the field + the fix, inline | "Project name is required." |
| API / submit / conflict error | what failed + recovery, persists until acted on | "That slug is taken. Try another, or open the existing project." |
| Loading (blocking) | name the work + progress, not a bare spinner | "Uploading report.pdf, 3s left" |
| Loading (non-blocking) | transient, on the affected element | `Saving…` → `Saved` |
| Empty state | reassure + value + a next action | "No items starred yet. Star anything to find it fast, or browse the library." |
| Confirm (destructive) | name the exact action + named buttons | "Delete this conversation?" · `Cancel` / `Delete` |
| Success (transient) | confirm + offer undo where it applies | "Invite sent. Undo." |
| Disabled control | say *why*, near the control | "Add a card to continue." |

Voice matches the register: supportive (Slack, Mailchimp), professional (Stripe, Linear), terse (Raycast). **Never:** "Something went wrong" · "Invalid input" · "Error #5892" · "Submit" · "No data" · "Are you sure?".

**Pre-ship copy self-audit.** Re-read every visible string (headlines, eyebrows, buttons, body, captions, alt text, errors) before calling it done. Flag and rewrite: grammatically broken lines, unclear referents, forced/cute AI-wordplay, or copy that reads like the model performing thoughtfulness, plain and functional beats clever-but-wrong.

**One copy register per page.** Don't mix technical-mono, editorial prose, and marketing punch in the same composition unless the brand voice explicitly calls for the mix.

---

## H. Accessibility & SEO

**One semantic-HTML foundation serves both.** What a screen reader reads is what a crawler reads, landmark regions, a logical heading hierarchy, real labels, and meaningful alt text make a page navigable for assistive tech *and* parseable for search. Accessibility applies to **every register**; SEO applies to **public surfaces** (saas-landing, marketing, docs, e-commerce, editorial) and is **N/A for product-app / personal-portfolio** (post-login / private, crawlers don't and shouldn't reach them; internal a11y still applies). Backs **Gate 6** and the **a11y/SEO audit**. (Contrast/focus/touch live in Gate 3; keyboard, focus management, and reduced-motion in Gate 4/5, not repeated here.)

### Accessibility, the structural / semantic layer (every register)
- **Landmarks**, `<header>`, `<nav>`, exactly one `<main>` (the unique content), `<footer>`; `<article>`/`<section>` for grouping. Real elements over `<div>` soup. **Native HTML before ARIA**, ARIA fills a gap native HTML can't express; it is not a default.
- **Headings**, exactly one `<h1>` (the page's purpose), then `<h2>` → `<h3>` with no level skips; descriptive, not "Section 1".
- **Forms**, every control has a real `<label>` (via `for`/`id` or wrapping), visible, never placeholder-as-label; errors set `aria-invalid="true"` + `aria-describedby` pointing to a persistent, specific message.
- **Form contrast**, inputs, placeholder text, focus rings, helper text, and error text each independently pass WCAG AA against the section background; a light placeholder on a near-white form, or helper text grayer than 4.5:1, fails even when the field's own label passes.
- **Images**, content images carry concise, descriptive `alt` (a chart's *insight*: `alt="Revenue up 23% YoY"`, not "Chart"); decorative images use `alt=""` (present but empty), never omitted.
- **Custom widgets**, expose **name / role / value** (`role`, `aria-label`/`aria-labelledby`, and state via `aria-checked` / `aria-expanded` / `aria-selected` / `aria-valuenow`); document the interaction model in `DESIGN.md`.
- **Live updates**, async/optimistic changes ("Saving…" → "Saved", a new message, a refreshed metric) live in an `aria-live="polite"` region (present at load, content swaps inside it); `assertive` only for time-critical alerts.
- **Page basics**, `lang` on `<html>` (BCP-47, e.g. `lang="en"`); a **skip-to-main** link as the first focusable element (visible on focus, never `display:none`) on nav-heavy pages; no positive `tabindex` (use `0`/`-1` + DOM order).

### SEO, public registers only
- **Head**, a unique, descriptive `<title>` (~50-60 chars, purpose-forward, not "Untitled"); a unique `<meta name="description">` (~120-160 chars, plain language + soft CTA); a **self-referential, absolute** `<link rel="canonical">` (resolves `?utm=`/sort/filter variants; no canonical chains).
- **Social**, Open Graph (`og:title`, `og:description`, `og:image` [absolute URL, ~1200×630, static], `og:url`, `og:type`) + Twitter (`twitter:card="summary_large_image"`), all in the server-rendered HTML.
- **Structure**, the shared `<h1>` + heading hierarchy + landmarks; **descriptive link text** (the destination, never "click here" / "read more"); `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- **Crawlable**, title / H1 / body present in the **server-rendered** HTML (SSR/SSG), not client-JS-only; nothing critical hidden via `display:none` / `opacity:0`.
- **Never**, a `<meta name="keywords">` tag (dead since ~2009; a spam signal), keyword-stuffed titles/copy/anchors, doorway/thin pages, or canonical chains.

### JSON-LD structured data by context
| Context | schema.org type |
|---|---|
| SaaS / product landing | `Product` + `Offer` (per tier) + `Organization` (combine via `@graph`) |
| Blog / editorial / article | `Article` / `BlogPosting` (headline, datePublished, author) |
| Docs, FAQ / help | `FAQPage` (Q&A pairs) |
| Docs, multi-page reference | `BreadcrumbList` (matches the real path) |
| E-commerce product | `Product` + `Offer` + `AggregateRating` (omit ratings if none exist) |
| Any site identity | `Organization` (name, logo, contactPoint, sameAs) |

### Core Web Vitals (a ranking factor, keep it light, not a perf budget)
Targets (2026): **LCP ≤2.0s · INP ≤200ms · CLS <0.1**, on real-user data (Search Console CrUX), mobile + desktop. SEO's job is to *meet* the thresholds (reserve image space to avoid CLS, keep handlers <200ms, don't render-block the LCP element); per-asset optimization is a separate discipline, don't spec it here.

### Verify
- **axe-core / axe DevTools / WAVE**, WCAG 2.2 issues (headings, landmarks, labels, alt, name/role/value).
- **Lighthouse SEO** (mobile + desktop), title, meta, crawlable links, viewport.
- **Rich Results Test / schema validator**, the JSON-LD parses and matches its type.
- **OG/Twitter preview** (opengraph.xyz, platform debuggers), the card renders (image not broken, text not truncated).

---

## I. Design systems & the patterns big companies define

Gate 2 draws on familiar product patterns. This section maps established systems to contexts and summarizes shared conventions. For official component and pattern documentation by task, see [design-systems.md](design-systems.md).

### The systems, anchor to the one that fits the context
| System | Company | Anchor it for | Signature it defined |
|---|---|---|---|
| Material 3 | Google | consumer, Android, multi-platform | dynamic color, density modes, color-role semantics |
| Human Interface Guidelines | Apple | iOS / macOS / visionOS native apps | clarity · deference · depth; platform-native controls, SF Symbols |
| Carbon | IBM | enterprise, data-dense B2B, compliance | role-based semantic color, grid-native, multi-theme |
| Polaris | Shopify | commerce admin, merchant tooling | merchant-first language, framework-agnostic web components |
| Fluent 2 | Microsoft | MS ecosystem, enterprise cross-platform | two-part elevation, semantic alias tokens, density |
| Ant Design | Ant Group | high-density B2B data tables (React) | 24-column grid, detailed data table APIs |
| Lightning (SLDS 2) | Salesforce | Salesforce / enterprise multi-tenant | AI-ready tokens, framework-agnostic CSS |
| Spectrum | Adobe | design tooling, premium-polish apps | expressive motion, accessible-contrast tokens |
| Primer | GitHub | developer tools, code platforms | mono-friendly, Octicons, table/code-display |
| Atlassian | Atlassian | team-collaboration / workflow software | token elevation, productivity density |
| Base Web | Uber | large multi-brand systems | Overrides API (customise without forking) |
| Radix | - | a headless foundation for a custom system | unstyled primitives + ARIA / keyboard built in |
| shadcn/ui | Vercel ecosystem | Next.js + Tailwind, copy-paste source | Radix + Tailwind + semantic tokens in your repo |
| Mantine | - | batteries-included React | 120+ components/hooks, WCAG color system |

### Anchor vs. adopt vs. build (extends Phase 2)
**Adopt is the default whenever a system is present**, inventing a palette *beside* an existing system is the single most common production regression. Only anchor-or-build when there is no system to adopt.
- **Adopt wholesale** when the project already uses an established library (MUI/Material, Ant, Polaris, Mantine, Carbon-React, Fluent-React, shadcn/Radix): use its tokens, primitives, theming, **never a parallel palette** (the #1 Gate-3 → production drift).
- **Use a reference** for a concrete need such as selection behavior or form recovery. Adapt its structure and interaction to the project's primitives and retain the project's identity and token names.
- **Build custom** only for art-direction or a true one-off, then use the token discipline below and consult §C for starting values if needed.

### Cross-cutting patterns the industry standardized (apply where they fit)
- **Multi-tier tokens**, primitive (raw `blue-600`) → semantic (`color-primary`) → component (`button-bg`). One semantic change ripples everywhere; this is what makes theming work.
- **Tokens-as-code**, W3C **DTCG** JSON (stable since Oct 2025), version-controlled, transformed to CSS vars / Tailwind / Figma (Style Dictionary, Tokens Studio). ~74% of mature systems ship tokens as the primary deliverable.
- **4 / 8px grid** + a 4px sub-grid for internal spacing (no stray 2/6px offsets).
- **Command palette**, `Cmd+K`, fuzzy, context-aware (see §A command-palette row).
- **Density modes**, compact (data, mouse) · normal · cozy (touch, 48px targets); responsive.
- **Dark mode first-class**, semantic overrides and an elevation scale verified against the dark substrate.
- **Motion tokens**, duration (120/200/320ms) + named easing; prevents animation overload.
- **Two-part elevation**, combine surface tone and shadow where both help distinguish layers. See the recipes below.
- **`:focus-visible`** baseline (Gate 3 numbers) · **container queries**, components respond to their container, not just the viewport (baseline 2026).

### Material 3 seed color and semantic roles

Use the existing Material theme if its role values are already locked. For a new theme or an authorized seed change, convert the approved sRGB seed to HCT and generate both schemes from that seed. Material Color Utilities derives low-chroma neutral palettes for surfaces and a primary palette for actions. HCT tone ranges from 0 (black) to 100 (white). Record the seed, generator version, scheme variant and contrast level so the same role values can serve every surface. [Material Color Utilities scheme guide](https://github.com/material-foundation/material-color-utilities/blob/main/dev_guide/creating_color_scheme.md)

| Semantic role | Tonal Spot 2021 palette | Light tone | Dark tone | Use |
|---|---|---:|---:|---|
| `surface` | Neutral | 98 | 6 | Canvas |
| `on-surface` | Neutral | 10 | 90 | Text and icons on surfaces |
| `surface-container-low` | Neutral | 96 | 10 | Subtle layer, such as a raised card |
| `surface-container` | Neutral | 94 | 12 | Standard container |
| `surface-container-high` | Neutral | 92 | 17 | Higher layer, such as an open menu |
| `primary` | Primary | 40 | 80 | Primary action fill |
| `on-primary` | Primary | 100 | 20 | Text and icons on the action fill |

These are nominal tones at standard contrast. Resolve the roles from the project's scheme because contrast settings, variants and spec versions may change them. This build-time example uses the JavaScript API tested with `@material/material-color-utilities` 0.3.0. Call it with `false` for light and `true` for dark. [Material Color Utilities 2021 role definitions](https://github.com/material-foundation/material-color-utilities/blob/main/typescript/dynamiccolor/color_spec_2021.ts)

```js
import { Hct, SchemeTonalSpot, argbFromHex, hexFromArgb } from "@material/material-color-utilities";

function resolveRoles(seedHex, isDark) {
  const scheme = new SchemeTonalSpot(Hct.fromInt(argbFromHex(seedHex)), isDark, 0);
  return {
    "surface": hexFromArgb(scheme.surface),
    "on-surface": hexFromArgb(scheme.onSurface),
    "surface-container-low": hexFromArgb(scheme.surfaceContainerLow),
    "surface-container": hexFromArgb(scheme.surfaceContainer),
    "surface-container-high": hexFromArgb(scheme.surfaceContainerHigh),
    "primary": hexFromArgb(scheme.primary),
    "on-primary": hexFromArgb(scheme.onPrimary),
  };
}
```

An exported light and dark token map from Material Theme Builder also works with plain CSS. Import the generated values once into existing shared role bindings such as `--md-sys-color-surface`, `--md-sys-color-on-surface` and `--md-sys-color-primary`. Check rendered foreground/background pairs in both themes, including interactive states. [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/)

### Two-part elevation

Reuse the project's elevation roles first. For a Material component with a tonal container role, pair that role with the corresponding platform shadow. For a custom layer on the flat surface role, use the following starting values for shadow and tint. Use the theme's shadow and tint colors. [Material Web elevation](https://github.com/material-components/material-web/blob/main/docs/components/elevation.md) · [Material Android surface roles and overlay migration](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md#using-surface-colors)

| Layer | Light CSS shadow and opacity | Light tint | Dark CSS shadow and opacity | Dark tint |
|---|---|---:|---|---:|
| Canvas | `none` | 0% | `none` | 0% |
| Raised card | `0 1px 3px` at 14% | 5% | `0 2px 6px` at 26% | 8% |
| Floating menu | `0 4px 12px` at 20% | 8% | `0 6px 18px` at 32% | 12% |

For a light raised card, use `box-shadow: 0 1px 3px color-mix(in srgb, var(--md-sys-color-shadow) 14%, transparent)` and `background-color: color-mix(in srgb, var(--md-sys-color-surface) 95%, var(--md-sys-color-surface-tint, var(--md-sys-color-primary)))`. Apply the dark row in dark mode, with 92% surface and 8% tint. Set the overlay to 0% when using a resolved `surface-container-*` role. Use an existing outline role if an important boundary needs more separation, and check text contrast against the resulting background.

### shadcn dark-mode variable override

When `components.json` exists, inspect `tailwind.css`, `tailwind.cssVariables` and the current theme selector. With CSS variables enabled, merge the relevant declarations into the existing `.dark` block in the configured stylesheet. The `--ds-*` aliases below represent existing locked dark roles. Match them to the actual theme source before pasting. When `DESIGN.md` supplies a value, place that value in the shared role once. If the stylesheet already defines the corresponding shadcn variables, use those bindings in the new surface. [shadcn components.json](https://ui.shadcn.com/docs/components-json) · [shadcn theming](https://ui.shadcn.com/docs/theming)

```css
.dark {
  --background: var(--ds-surface);
  --foreground: var(--ds-on-surface);
  --card: var(--ds-surface-raised);
  --card-foreground: var(--ds-on-surface-raised, var(--ds-on-surface));
  --popover: var(--ds-surface-floating, var(--ds-surface-raised));
  --popover-foreground: var(--ds-on-surface-floating, var(--card-foreground));
  --primary: var(--ds-action);
  --primary-foreground: var(--ds-on-action);
  --border: var(--ds-border);
  --input: var(--ds-input-border, var(--ds-border));
  --ring: var(--ds-focus-ring);
}
```

Keep the remaining theme bindings, including `--muted`, `--accent` and `--destructive`. With Tailwind v4 `@theme inline` and `var(--background)` consumption, supply full CSS colors such as the project's `oklch(...)` values. With `hsl(var(--background))` consumption, keep the token values as HSL channels. If CSS variables are disabled, reuse the configured dark utilities. Verify `bg-background text-foreground`, `bg-card text-card-foreground` and `bg-primary text-primary-foreground` in both themes.

### Transfer tokens between surfaces

In the handoff, name surface A, the source file and token names, and the consumers on surface B. Reuse A's bindings. If `DESIGN.md` gives values without CSS names, declare those exact values in one shared token file and show the declarations A and B consume. Map them to existing names where available. Resolve each `var()` from the stylesheet loaded by B and confirm its computed value in both themes. Apply the same check to spacing, radius and type.

A's `app/globals.css` might define `--ds-surface-raised` as a full CSS color for each theme. On B, `bg-card` resolves to `--card` and then to `--ds-surface-raised` in dark mode. In light mode, it resolves to the existing `:root` binding. Confirm both computed backgrounds match A.

---

## J. Psychology of interface design (ethical) + dark-pattern bans

Use a psychological mechanism when it helps explain a problem the audience has in context. [Design psychology](design-psychology.md) covers attention, mental models, memory, trust calibration, emotion and autonomy. Choose one mechanism and make a testable prediction. Record what the interface demonstrates and what remains uncertain until observed with the audience.

For example, if a two-step transfer expects the user to remember the fee, show the amount and fee together at confirmation. Inspect both states and use a neutral task to see whether participants can explain what they will pay. For a cultural exhibit, compare whether composition makes the story interpretable in context. Ask the audience what they understood without supplying the intended answer.

Visual preference and usability can diverge. Brief screenshot exposures measure first impressions under study conditions. Browser inspection measures the UI under specific conditions. Task observations and participant reports provide different evidence. See [visual communication](visual-communication.md) for the research on first impressions.

### Dark patterns, banned (psychology used against the user)
| Pattern | Tell | Do instead |
|---|---|---|
| Confirmshaming | a guilt-y decline ("No thanks, I hate saving money") | neutral options ("Not now") |
| Forced continuity | silent auto-charge after a trial | explicit opt-in + a reminder before the charge |
| Roach motel | one-click signup, buried cancel | exit as easy as entry |
| Fake urgency | a countdown that resets on reload | only real, stated deadlines |
| Hidden costs | fees revealed only at the last step | show the full total upfront |
| Disguised ads | sponsored content styled as organic | label it "Sponsored" |
| Preselected opt-ins | pre-ticked add-ons / marketing | default unchecked; the user opts in |
| Misdirection / nagging | the user's goal hidden; dismissals ignored | make the intended action prominent; honor "not now" |
| Trick questions | double-negatives that confuse consent | plain, direct language |

---

## K. Compile-clean contract (guaranteed-runnable output)

The output must *run on the first try*, not merely look right, the discipline behind Claude Artifacts (single-file, import-allowlist, no build step) and v0's autofixer (it exists to fix the import/icon/type class post-generation). Lint against this **before** browser-verify (Gate 7), fix every violation, then render.

**Detect the mode first:**
- **Self-contained**, a single artifact, no build step, a preview sandbox: everything inlines; only the preloaded allowlist is importable; the entry component must render with zero required props.
- **Project-scaffold**, the surface lands in an existing app with a bundler: the "allowlist" is *whatever is in `package.json`*; never import a dependency that isn't declared there.

**Import allowlist**
- *Self-contained:* `react` / `react-dom`, and only well-known sandbox/CDN-preloaded libs, `lucide-react` (icons), `recharts` / `d3` (charts), `framer-motion` (motion), `clsx`/`classnames`, `date-fns`, `lodash`. Tailwind via the play CDN or inline styles. Nothing else.
- *Project-scaffold:* only packages already in `package.json`. If a needed lib is absent, either add it explicitly (and say so in the report) or implement without it, never emit a bare import to an undeclared package.
- Icons come from the project's `iconLibrary` (shadcn) or the allowlisted icon set, **never emoji as UI icons**, never an icon import that isn't installed.

**Forbidden patterns (instant fix before verify)**
| Pattern | Why it breaks | Fix |
|---|---|---|
| Import of a non-allowlisted / undeclared package | module-not-found at build | use an allowlisted lib or add the dep explicitly |
| A *named* import the package doesn't export (e.g. a `lucide-react` icon that isn't real) | named-export error, the #1 thing v0's autofixer catches | verify the symbol exists before using it |
| `<link rel=stylesheet>` / `<script src>` to an external URL (self-contained) | blocked in sandbox | inline the styles/script |
| Top-level `fetch`/XHR/WebSocket at module load (sandbox) | network blocked / crash on mount | gate behind an effect or handler; mock the data |
| `localStorage`/`sessionStorage` in a sandboxed artifact | unavailable in the sandbox | use React state |
| Default export with required props | the preview entry renders with none | default the props or make the entry prop-free |
| `class=` in JSX, unclosed/mismatched tags | compile error | `className`; close every tag |
| Apostrophe inside a single-quoted JS/TS string | string terminates early | Phase-3 string rule, double-quote/template the whole value, never touch the apostrophe |
| Undeclared identifier · conditional hook · missing return | TS/JSX won't compile | declare it; hooks at top level; return JSX |

**Pre-verify lint (the builder runs this, then browser-verifies)**
1. Every `import` → allowlisted or in `package.json`? Each *named* symbol real?
2. Grep the diff for the forbidden patterns above.
3. Self-contained: the entry component default-exports and renders with zero props.
4. *Then* run the dev server / browser-verify, the lint kills the import/compile class cheaply; the browser is for runtime + visual.

---

## L. Motion craft (orchestration, beyond the §C duration/ease tokens)

§C gives *atomic* motion (one element's duration + ease). This is the *craft* layer, orchestrated, scroll-aware, performant, for art-direction and any motion-heavy brief. Tokens are the foundation; this is what separates "nice transitions" from production choreography. (Pointer: Gate 5 motion-safety + art-direction mode.)

**Scroll-driven choreography**
- Bind animation progress to scroll only with intent: `scrub` ties scroll% → animation%; *pin* to extend a section's range; trigger relative to the viewport (start when the element is ~80% up).
- Batch entrance: stagger multiple elements *as a group* when they enter the viewport, not each on its own trigger.
- Discrete (play once on enter) vs continuous (scrub with a little lag-smoothing). **Never scroll-jack**, don't fight the user's scroll momentum.

**Timeline orchestration**
- Sequence with **named labels and relative positions** (`"intro"`, `"intro+=0.2"`, `"<"` = with previous, `">"` = after), not magic-number delays.
- Nest timelines for reuse; let duration/ease defaults inherit downward. Prefer one timeline over many chained `.delay()`s.

**Stagger recipes**
- 50-120ms between items for 3-6 elements; **>200ms reads scattered**. Combine with an ease for a cascade; reverse the order for a last-to-first feel.

**Performance guardrails**
- Animate **`transform` + `opacity` only** (`x`/`y`/`scale`/`rotate`). **Never animate** `width`/`height`/`top`/`left`/`margin`/`padding`, that thrashes layout.
- `will-change: transform` only *while* animating; remove it after. High-frequency followers (cursor): batch with a `quickTo`-style setter, not per-frame React state.

**Motivated motion (the reasoning gate)**
- Before adding any animation, name what it communicates in one sentence: hierarchy (draws attention to the right thing), storytelling (reveals content in a sequence that matches a narrative), feedback (acknowledges a user action), or state transition (shows something changed). "It looked cool" isn't an answer, animating everything because the library is available is a tell, not craft. Can't name the reason → drop the animation.

**Motion-slop tells (instant fix)**
- **Oversaturation**, >3 simultaneous motion types on one element (scale + rotate + skew + …).
- **Timing misalignment**, a stagger that doesn't divide evenly into the duration (reads jittery).
- **Layout thrashing**, animating `width` instead of `scaleX`.
- **Weak reduced-motion**, `prefers-reduced-motion` must *disable* the motion (or swap to a fade), not merely "reduce" it.
- **Decorative scroll rails / progress bars** that clash with the register or overflow heading text.

**Native platform motion (2025-2026, minimal JS)**
- Scroll-driven CSS: `animation-timeline: view()` (reveal-on-scroll) or `scroll()` (scrub), with `animation-range: entry 0% cover 35%`. GPU-cheap, zero library. Gate behind `@supports (animation-timeline: view())`; else IntersectionObserver.
- View Transitions: `document.startViewTransition(cb)` + `view-transition-name` for shared-element morphs; cross-document `@view-transition { navigation: auto }` gives app-like nav on a plain MPA. High signal, hard to copy.
- Enter from first paint: `@starting-style` + `transition-behavior: allow-discrete`; `interpolate-size: allow-keywords` unlocks `height: auto` transitions.

**Smoothing (the "expensive" tell)**
- Never assign a target directly: lerp toward it each frame (`v += (target - v) * 0.15`) for cursor and parallax followers. Lenis for inertial scroll, feeding its progress to scroll-triggers. Smooth-scroll (inertia) is not scroll-jacking (fighting momentum): the first is fine, the second stays banned above.

**Motion personality (pick one per project)**
- Playful / Premium / Corporate / Energetic. Set spring + duration character to match: Premium reads heavier (`{stiffness:120,damping:22}`), Energetic snappier (`{400,35}`). Consistency across the page is the tell.

**Layered motion budget**
- primary (the action) / secondary (supporting) / ambient (background drift). Budget each separately; ambient stays compositor-only (`transform`/`opacity`), never per-frame JS.

**Interruptibility**
- Rapid or gesture-driven motion (toasts, toggles, drags) must retarget from current state, never restart from zero. Use CSS transitions or springs, not keyframes that replay from 0.

**Motion a11y + performance budget (extends Gate 5 / §H)**
- WCAG 2.3.3 Animation-from-Interactions (AAA): interaction-triggered motion must be disableable unless essential; document essential vs decorative.
- Vestibular safety: parallax, zoom, and spin can cause dizziness or nausea; respect the OS reduce-motion setting (natural scroll is exempt).
- INP budget: interactions land in <=200ms (good), >500ms is poor. 60fps = 16.67ms per frame; animate composited props only; measure with DevTools Performance + the Long Animation Frames API.

**Named easing (beyond the §C tokens)**
- ease-out-quart `cubic-bezier(.25,1,.5,1)` for default UI enter; ease-out-expo `(.16,1,.3,1)` for dramatic reveals; a stepped `linear(...)` curve for spring feel. Motion.dev (the Framer Motion successor) for 120fps React springs.

---

## M. Reference-hunt site directory (Gate 2 live lookup)

Optional sources for a specific visual or interaction question. Use the task and hypothesis to choose what to investigate.

**General and curated galleries**
- [curated.design](http://curated.design/), web design
- [godly.website](http://godly.website/), full sites
- [minimal.gallery](http://minimal.gallery/), minimal/quiet register
- [catalog.cool](http://catalog.cool/)
- [inspora.design](http://inspora.design/)
- [webpo.space](http://webpo.space/)
- [mindsparklemag.com](http://mindsparklemag.com/)
- [behance.net](http://behance.net/), broad creative/visual work, not web-specific

**Landing pages / SaaS**
- [landing.love](http://landing.love/)
- [purelanding.page](http://purelanding.page/)
- [saaslandingpage.com](http://saaslandingpage.com/)
- [saaspo.com](http://saaspo.com/), SaaS websites
- [saasframe.io](http://saasframe.io/)
- [lad-book.com](http://lad-book.com/), land-book, landing-page inspiration

**Components / patterns**, for a specific piece, not a whole page
- [navbar.gallery](http://navbar.gallery/)
- [cta.gallery](http://cta.gallery/)
- [bentogrids.com](http://bentogrids.com/)
- [ogimage.gallery](http://ogimage.gallery/), OG/share images
- [component.gallery](http://component.gallery/), design systems, cross-company pattern comparison

**Motion**
- [appmotion.design](http://appmotion.design/)
- [60fps.design](http://60fps.design/)
- [animejs.com](http://animejs.com/), animation library, not a gallery

**Mobile**
- [mobbin.com](http://mobbin.com/), mobile + web app screen flows

**Brand / identity**
- [rebrand.gallery](http://rebrand.gallery/)
- [dieline.com](http://dieline.com/), packaging design

**Type**
- [uncut.wtf](http://uncut.wtf/), fonts

**Icons**
- [hugeicons.com](http://hugeicons.com/)

**Portfolio**
- [prettyfolio.com](http://prettyfolio.com/)

**Email**
- [reallygoodemails.com](http://reallygoodemails.com/)

**Imagery / stock**
- [lummi.ai](http://lummi.ai/), AI-friendly stock photography

**UX flows / maps**
- [uxmaps.co](http://uxmaps.co/)

**AI-agent-specific**
- [styles.refero.design](http://styles.refero.design/), high-quality DESIGN.md examples written for AI agents; read for token-spec/register-doc format, not visual inspiration
- [vibeindex.dev](http://vibeindex.dev/), directory of vibe-coding tools

**Component libraries (buildable, not just reference)**
- [ui.aceternity.com](http://ui.aceternity.com/), React component library for landing pages

**Misc tools**
- [designmd-store.com](http://designmd-store.com/), templates
- [dynapictures.com](http://dynapictures.com/), dynamic image generation
- [iloveenhance.com](http://iloveenhance.com/), AI image enhance
- cosmos, visual bookmarking/moodboard tool (verify current domain before citing)

Note the observation and the role it can play in the brief. Study layout, motion or type as a technique and reproduce its effect with the project's content and visual language.

---

## N. Redesign mode (preserve vs. overhaul vs. greenfield)

Misclassifying redesign mode is the biggest source of bad redesign output, detect it before Phase 0.

- **Greenfield**, no existing site, or a full overhaul is explicitly approved. No preservation constraints.
- **Preserve**, modernize without breaking the brand. Audit first, extract brand tokens, evolve gradually.
- **Overhaul**, new visual language on existing content. Treat visuals as greenfield; preserve content/IA.

If ambiguous, ask once: *"Should this preserve the existing brand, or start visually from scratch?"*

**Audit before touching (preserve/overhaul):** document brand tokens (accent colors, type stack, logo, radii), IA (nav, conversion paths), content blocks (what's doing work vs. filler), patterns to keep (signature interactions, copy voice) vs. retire (slop tells, dead links, perf traps), and the SEO baseline (ranking pages, meta, structured data, OG cards, **SEO migration is the #1 redesign risk**, see §H).

**Preservation rules (preserve mode):** don't change IA/slugs/nav labels/form field names unless asked, it breaks SEO, analytics, autofill, and muscle memory; extract and keep the existing brand color rather than reflexively applying §C/§D palette rules; don't rewrite copy voice unless asked, visual modernization ≠ content rewrite; don't regress existing accessibility wins.

**Modernization levers, in priority order (stop when the brief is satisfied):** 1) typography refresh (biggest lift, lowest risk) → 2) spacing/rhythm → 3) color recalibration (desaturate, unify neutrals, keep the brand accent) → 4) motion layer (§L) → 5) hero/key-section recomposition → 6) full block replacement (only when unsalvageable).

**Targeted evolution vs. full redesign:** IA/content/SEO sound → targeted evolution (levers 1-4), most of the value at a fraction of the risk. Visual debt is structural (broken IA, no system, broken mobile) → full redesign with strict content preservation. Brand itself is changing → greenfield.

---

## O. Composition studies

Use these mechanisms to sketch an alternative when message or hierarchy is open. Adapt the exercise with the project's own content.

- For a community exhibition, compare a single photograph with a caption against several smaller artifacts arranged by chronology. Look for the reading each sequence invites and test whether place and date remain easy to find.
- For a crowded operations view, compare alignment and negative space against subtle group backgrounds. Inspect whether labels stay associated with their controls and urgent states still stand out.
- For a media control layer, compare an opaque surface with translucent treatment over the same imagery. Confirm which depth cue matters, then test contrast and the opaque fallback.

Document the visual mechanism, the expected interpretation, and the evidence you can collect. [Visual communication](visual-communication.md) offers methods for preparing and comparing the studies.

---

## Sources (condensed)
Dribbble/Mobbin/SaaS-gallery context research, Figma Community + design-system docs (Material 3,
Polaris, Carbon, Fluent 2, Ant, Primer, Mantine, Radix/shadcn), and foundry/editorial trend writeups
(Pangram Pangram, Grilli Type, Klim, Commercial Type; Adobe/Fontfabric/It's Nice That 2026 trend
reports; NN/g neobrutalism). Full URL list in the research run logs. Token specifics for named
products are approximate unless confirmed in that product's own design docs.

2026-06-23 refresh drew on the AI-UI anti-pattern writeups (BSWEN AI-UX anti-patterns; Muzli "why every
AI app looks the same"), AI-chat anatomy guides (Setproduct, thefrontkit), Superhuman's command-palette
notes, Fontfabric's 2026 typography trends + Vercel's Geist Pixel release, the bento-in-2026 critiques,
and primary design docs (Linear design-refresh notes, Aesop, ProPublica typography, Material 3 / m3.material.io).

§F/§G (interaction & experience, 2026-06-23) draw on NN/g's 10 usability heuristics + button-states research,
the Doherty threshold / optimistic-UI + skeleton-vs-spinner writeups (LogRocket, Pencil&Paper), WCAG 2.2
(2.1.2 no-keyboard-trap, 2.5.5 target size, prefers-reduced-motion), the "AI-generated UI is inaccessible by
default" catalogue (Frontend Masters), and destructive-action / empty-state / form-validation-timing pattern
guides (Smashing, Eleken, a11yblog). Exemplar interactions (Linear, Stripe, Raycast, Superhuman, Figma, Gmail)
are illustrative; confirm specifics against each product.

§H (accessibility & SEO, 2026-06-23) draws on the WCAG 2.2 spec + WebAIM checklist (1.1.1 non-text content,
1.3.1 info & relationships, 2.4.1 bypass blocks, 3.3.1 error identification, 4.1.2 name/role/value, 4.1.3
status messages), MDN ARIA live-regions, the semantic-HTML-for-accessible-SEO writeups, Google Search Central
(Core Web Vitals, LCP ≤2.0s as of 2026, mobile-first indexing), schema.org / Rich Results, and the
meta-keywords-are-dead + canonical-best-practice guides. SEO is register-gated to public surfaces.

§I (design systems, 2026-06-23) draws on the primary docs of each system (m3.material.io, Apple HIG,
carbondesignsystem.com, Shopify Polaris, fluent2.microsoft.design, Ant Design, Salesforce SLDS 2, Adobe
Spectrum, GitHub Primer, Atlassian, Uber Base Web, Radix, shadcn/ui, Mantine) and the W3C Design Tokens
Community Group (DTCG first stable spec, Oct 2025) plus the multi-tier-token / density / container-query
writeups. See [design psychology](design-psychology.md) and [visual communication](visual-communication.md) for primary sources and the scope of the findings used in §J.

§M (reference-hunt site directory) is an operator-curated link list, added 2026-08-13 verbatim from a
personal bookmark set, not independently re-verified per site. Confirm a site still resolves before citing
it as a source in a real anchor decision.
