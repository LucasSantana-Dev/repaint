# Design system references

Use this guide at Gate 2 when a screen needs a reference for a specific interaction or layout. Start with the project's own components, tokens, and `DESIGN.md`. For a system by product category, see [context-anchors.md](context-anchors.md) §I. Choose one primary reference for the task, then consult a second source only to settle a specific question. Carry the resulting behavior into the project's own visual language. A reference does not require installing its library.

## Choose by task

| Task | Decision to take from the reference | Official guide |
| --- | --- | --- |
| Public service forms | After an invalid submission, move focus to the error summary. Link each error to its field and show a matching message there. Keep the user's entries available for correction. | [GOV.UK error summary](https://design-system.service.gov.uk/components/error-summary/), [validation pattern](https://design-system.service.gov.uk/patterns/validation/) |
| Document uploads | Make file type and size requirements visible before selection and preserve a keyboard-operable file picker when adding drag and drop. | [USWDS file input](https://designsystem.digital.gov/components/file-input/) |
| Brazilian government forms | Follow local guidance for input labels, supporting text, and context-specific feedback. Check the version in use before applying component details. | [Design System gov.br input](https://www.gov.br/ds/components/input?tab=designer) |
| Dense enterprise tables | Use row selection for bulk operations. Show the bulk controls after selection and make their scope visible. | [IBM Carbon data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) |
| Merchant order or inventory lists | Choose the fields that identify each record on a narrow screen. Preserve labels when switching to a list presentation. | [Shopify Polaris table](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/table) |
| Primary navigation on Android | Shift from a bottom bar to a rail as the window widens. Check that destinations preserve their order and active state across both presentations. | [Material 3 desktop components](https://m3.material.io/foundations/desktop/components) |
| Adaptive navigation | Keep the current selection when a wide list-and-detail screen collapses to one pane. Verify how users return to the list. | [Android adaptive layouts](https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts) |
| Native Apple experiences | Plan for Dynamic Type, VoiceOver, and system accessibility settings. Verify the result on the target Apple platform. | [Apple Human Interface Guidelines accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Toolbars in creative apps | Group actions by task and move surplus commands into a menu when space runs out. Keep the main editing action visible. | [Adobe Spectrum action group](https://spectrum.adobe.com/web/rsp/components/action-group) |
| Nested workspaces and resources | Use a tree when parent-child relationships matter to navigation. Define expansion and selection as separate behaviors. | [Microsoft Fluent 2 tree](https://fluent2.microsoft.design/components/web/react/core/tree/usage) |
| Empty project and filtered results screens | Distinguish first use from no matches or a load failure. Give each state a next action the user can take. | [GitHub Primer empty states](https://primer.style/product/ui-patterns/empty-states/) |
| Modal behavior | Verify initial focus, focus containment, dismissal, and where focus returns. If the project uses Radix, check the behavior through the project's styled wrapper. | [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) |
| Token names and exchange | Name theme tokens by role and state. Use the DTCG format for interoperable token files and the project's own values for each theme. | [Atlassian design tokens](https://atlassian.design/foundations/tokens/design-tokens), [DTCG Format Module](https://www.designtokens.org/tr/2025.10/format/) |

## Apply the reference

Record the source, the behavior it informed, and how to verify it. For a support queue, Carbon can inform bulk selection. Test selecting two rows, applying one action, and clearing the selection. For a permit form, the GOV.UK error recovery pattern can inform focus and navigation after submission. Submit with two invalid fields. Check that focus moves to the summary, both links reach the affected fields, and valid entries survive.

Use [design-system-pipeline.md](design-system-pipeline.md) for token implementation. Domain and platform conventions may differ, so verify the chosen behavior with the project's content, input methods, and screen sizes.
