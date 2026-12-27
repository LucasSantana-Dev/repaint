# Anti-slop checks for interface design and copy

Use this reference when building or reviewing a UI with repeated ornament, missing decision context, or copy that could belong to any product. Apply the existing [Phase 4](../SKILL.md#slop-audit-mandatory) audits and the [review calibration](review.md#6-calibration-intentional-is-not-slop). These checks supply additional evidence for the existing severity and verdict rules.

## Compare the rendered interface with the task

| Check | What to inspect | Smallest useful change |
| --- | --- | --- |
| Competing decoration | Find two treatments with the same job. A tinted panel, a colored outline, and a glow might all highlight one callout. Check that each layer conveys a distinct grouping, state, or brand choice. | Remove redundant layers. Keep the border if it marks the selected item, and confirm selection is still clear on the rendered page. |
| Repeated section structure | Ask what question each section answers in the order a user encounters it. An icon grid covering the same capabilities as the hero and the next three panels is a candidate for consolidation. | Keep the clearest explanation. Use the space for a screenshot, example, or comparison only if a user needs it to decide. |
| Missing decision context | Follow a task across screens. Notice what someone must remember, recalculate, or retrieve from another tab before they can act. | Bring the required facts into the decision. A billing confirmation can show the selected plan, total, and renewal date from the actual checkout state. Keep deliberate summaries that prevent mistakes. |

For construction, name the role a proposed section or treatment will serve before adding it. For review, cite the location, the role it duplicates or fails to serve, and the consequence. Keep choices supported by the brief, approved direction, or existing design system.

## Verify claims and edit copy against the product

- Trace public claims to approved material. Check statistics, customer logos, named quotes, awards, and activity indicators. A precise number needs a source just as a superlative does. When approval or provenance is unknown, mark the claim as unverified in a review. In a build, omit unverified proof and use genuine product capabilities or an approved example where useful.
- Keep sample data visibly identifiable. A prototype can show a sample order queue with a nearby label such as “Demo orders.” Review the production view for fixture values or illustrative statuses presented as real activity.
- Test whether a sentence could move unchanged to an unrelated product. Replace a portable claim with an observable function or remove it when surrounding content does the work. For an order queue that supports filtering, “Filter orders by fulfillment status” gives the reader a concrete action. Preserve established terms, the approved voice, and intentional humor.
- Compare nearby labels, headings, and descriptions as a group. A heading such as “Delivery settings” already orients the reader. Keep the explanatory line if it states a real constraint, such as the order cutoff, and trim it if it repeats the heading.
- Verify brand details against a project source or approved documentation when the audit relies on them. Record the source for type, color, or marks cited as intentional.

Use [the review report](review.md#10-output) to distinguish observed defects from patterns that may be intentional. Group repetitions by cause. Report untested states as unknown, and leave changes to the appropriate build or edit request.
