# Starter libraries

Checked 2026-12-25. Pick a base before writing UI, only for a new React surface. A project that already has a component library keeps it.

A base you just added is not an established design system, even once `components.json` exists. Gate 1 still runs, and its colour, type and radius replace the kit's default variables before any screen is built.

## Internal panel (tables, filters, forms)

Start from **shadcn/ui** (CLI 4.24.1, MIT). Identity goes in CSS variables, and the component source lives in the project.

- Badge and toggle group stayed rounded or segmented after `--radius` changed. Check them in the screenshot.
- The select popup marks the rest of the page `aria-hidden`, and axe reports it while the popup is open.

## List with detail, dense data app

shadcn/ui as above. **Astryx** (`@astryxdesign/core` 0.7.35, MIT, React 19, beta) only if the team wants a full system without Tailwind and accepts about 2.7 times the first load.

- Its `SegmentedControl` truncated all five labels at 375 px ("T...", "A..."). Use a `Selector` on narrow screens.
- The segmented track and its unselected labels stayed neutral grey with the accent, surface and text tokens set. The focus ring did follow the accent.
- `astryx init` writes into `AGENTS.md` or `CLAUDE.md`. Do not run it in a real repository unasked.

## Public page

These starters were tested on an internal panel only. Take structure from Gate 2 and identity from Gate 1, not from a component kit's default page.

## Not the default: BoardUI (free tier 0.5.13, MIT per npm)

- Table header text failed contrast out of the box (2.41:1).
- Filled inputs, gradient primary button and pill tabs survived the identity tokens.
- Status pills were five separate tab stops.
- Its CLI ships telemetry and `init` writes agent rules. The test copied the public registry files and never ran the CLI.

## Measured on one screen (list, filters, detail; empty, loading, error)

| | Astryx | shadcn/ui | BoardUI |
|---|---|---|---|
| First load, JS + CSS gzip | 370 KB | 135 KB | 193 KB |
| axe, page states at 375 and 1440 px | 0 | 0 | contrast (serious) |
| axe, sector select open (serious only) | 0 | hidden focus | contrast |
| Inner elements under 24 px tall at 375 px | 20 px (field, selects) | none | 20 px (field) |
| Tab presses to first row | 4 | 4 | 8 |

One prototype per base, with one author: treat small gaps as noise. All three needed layout work of their own.

The height row is what the script measured: the inner element. The visible box around it is taller (32 px Astryx, 36 px BoardUI).

## Effect pieces (one spot at most, never a base)

| Source | License found | Note |
|---|---|---|
| transitions.dev | own license | free use in products, no redistribution as a library; Pro is paid |
| beUI (`starc007/ui-components`) | MIT | |
| affectUI (`flohoeller/affectui`) | MIT | |
| ObsidianUI (`Atharvsinh-codez/ObsidianUI`) | MIT | |
| Bencho (`bencho.dev/licence`) | free blocks MIT | Pro blocks: own license, one person, no redistribution |
| OriginKit (`originkit.dev/docs/licensing`) | own license | products allowed; templates and starter kits need a partnership |
| Aceternity (`ui.aceternity.com/licence`) | own license | text covers purchased items; free components not stated |
| ReverseUI | not verified | no terms page found; do not use |

Re-read the license before shipping a piece: these change, and a paid tier can differ from the free one.

## Reference sources by screen type

Links opened 2026-12-25. Borrow structure and behaviour, never the look.

| Screen | Source |
|---|---|
| Internal panel, dense data | [Cloudscape](https://cloudscape.design), [Blueprint](https://blueprintjs.com), [Carbon](https://carbondesignsystem.com), [PatternFly](https://www.patternfly.org) |
| Form, public service | [GOV.UK](https://design-system.service.gov.uk), [USWDS](https://designsystem.digital.gov) |
| Shop admin | [Polaris](https://shopify.dev/docs/api/polaris) (the React library is deprecated) |
| Empty state | [Empty States](https://emptystat.es) |
| Error 404 | [404s](https://404s.design) |
| Multi-step flow | [Page Flows](https://pageflows.com), [Nicely Done](https://nicelydone.club) |
| Page checklist, interaction pattern | [Checklist Design](https://www.checklist.design), [UX Patterns for Devs](https://uxpatterns.dev) |
| Choosing a chart | [From Data to Viz](https://www.data-to-viz.com) |

Picked from [awesome-design-stack](https://github.com/fluyeporlaweb/awesome-design-stack) (CC0).
