# Extreme data

The happy-path screenshot hides the layout bugs that real data finds. Run this in Phase 4 on every
surface that renders values it does not write itself (names, titles, lists, counts, money, dates).

## Steps

1. **Map the values.** For each rendered field: source, type, limit, optional or not.
2. **Build fixtures at the data boundary**, never by editing the component. Prefer response
   interception or a mock; seed only a disposable local database, never a shared or remote one. Remove
   the fixtures before the `git diff --stat` check unless they are kept as tests. Use values the source
   can really produce, in the product's language.

| Case | Data |
| --- | --- |
| worst | the longest plausible name and title, one long unbreakable word, a URL or path, long body text, the longest category label, huge and negative numbers |
| empty | each optional field blank |
| zero | an empty list |
| one | a single item (singular copy, code that assumes more) |
| many | 1000 items or the real ceiling |

3. **Render** each case at 320px and at the widest target.

## Failures

| Signature | Usual fix |
| --- | --- |
| page scrolls sideways | `min-width: 0` on flex and grid children, `overflow-wrap: anywhere` |
| label runs over its neighbour | let it wrap (`minmax(0, Npx)` column, `overflow-wrap: anywhere`); stack label and value at 320px |
| one long value stretches every card | `line-clamp` or truncate with the full value reachable |
| blank row, or a link with no name | fallback text, or reject the record where it is produced |
| crash or blank screen at zero or one | guard the access and show an empty state |
| "1 items" | `Intl.PluralRules` |

Overflow, overlap, a blank screen, a control with no name or a console error blocks; the other
signatures are major. A case the source cannot produce (zero rows in a static
catalog) is reported as fragile and does not block. Do not ship a demo-data toggle in the product.

Method adapted from `break-ui` by Emil Kowalski (see [NOTICE.md](../NOTICE.md)).
