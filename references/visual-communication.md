# Visual communication

Use this reference when the message, hierarchy, or expression is open, or when a visual effect needs verification. For a local adjustment, record one sentence connecting audience, intended reading, design choice, and a check. See the [research notes](../docs/research/ui-ux-foundations.md) for source methods and limitations.

## 1. Decide what the interface should communicate

Name the audience and situation, the message to understand, and the action or interpretation that should follow. Ground the proposal in specific material from the project, such as its language, archive, objects, or photographic practice. Predict what someone will encounter first and second. Keep their actual interpretation as a hypothesis until observed.

| Technique | Decision | Check and limit |
| --- | --- | --- |
| Denotation and connotation | Describe what a mark depicts and separately what it may suggest. A photo of hands repairing a kettle can convey practical hospitality at a neighborhood repair event. Name requirements in text. | Ask what the audience sees and what it suggests before explaining the concept. Color and image associations vary with context. |
| Signals and symbols | Give action and state consistent cues. Pair a closed-session label with an icon. Use an illustrated repair stamp where it expresses the event's identity. | Remove color to see whether state is still clear. Give the decorative mark a separate role from status and controls. |
| Visual rhetoric and imagery | Choose material that advances the message. An authentic repair photo can show what visitors bring and who helps. An illustration can explain a process or establish a tone. | Check provenance and whether the image supports the intended inference. Keep critical information accessible as text. |
| Grouping and figure-ground | Use spacing, alignment, common regions, and contrast to show relationships. Put the selected appointment and fees in one region. Keep unrelated help outside that region. | Check which controls appear to act on each item at narrow widths and with long content. A strong boundary can override proximity. |
| Emphasis and rhythm | Organize attention using scale, value, position, and repetition. Repeat comparable records for scanning and change emphasis when meaning changes. | Inspect the first two visual targets, heading order, and keyboard path. Distinguish a predicted scan from one observed with people. |
| Type and space | Use type roles, line breaks, measure, and space to establish relationships. Keep form instructions near their fields and give localized labels room. | Render real text with zoom and fallback fonts. Confirm that headings stay with their content and that controls remain visible. |
| Color | Assign colors by role. Ground expressive color in the project and its audience. Pair color-coded states with a label or another perceivable distinction. | Test contrast and states without reliance on color. Treat palette meaning as a hypothesis. |

Getty describes compositional vocabulary. Palmer isolated grouping in visual stimuli. Buchanan frames design as an argument. Jonauskaite et al. studied associations between color terms and emotion concepts. These sources inform choices to verify in context. [Getty principles of design](https://www.getty.edu/education/teachers/building_lessons/principles_design.pdf), [Palmer, 1992](https://doi.org/10.1016/0010-0285(92)90014-S), [Buchanan, 1985](https://doi.org/10.2307/1511524), [Jonauskaite et al., 2020](https://doi.org/10.1177/0956797620948810).

### Shape visual weight and distribution

Visual weight is how strongly an element draws attention relative to its neighbors. Size and typographic weight matter alongside dark or saturated mass, density of detail, position, isolation, and contrast with the background. A small isolated status chip can outweigh a large quiet heading. Predict a first read from the rendered composition. Treat familiar scanning shapes such as F or Z as possible observations in context. Content, language direction, screen size, and task can change the path.

| Decision | Practical check |
| --- | --- |
| Establish an axis | Align headings, labels, and comparable values to a consistent edge. Use a deliberate offset for a distinct role. Trace the alignment through successive sections and question accidental near-alignments. |
| Distribute mass and negative space | Balance a detailed image or dark block with a quieter area that supports another part of the message. Asymmetric balance can work when each side has a clear role and the whole composition feels coherent. Inspect the full view and a reduced-scale overview. Verify that a quiet area leaves room to read and that it does not push a required next step beyond reach. |
| Set grouping and vertical rhythm | Group related content by proximity first. Use a common region where membership or control scope needs a stronger boundary. Let the space between groups exceed the space within a group if both rely on proximity. Follow the rhythm across repeated content and wider section breaks. Check whether borders and spacing send the same grouping signal. |
| Build a typographic hierarchy | Assign roles to title, section heading, body, action, and metadata before picking sizes. Adjust relative size, glyph weight, line height, and spacing to help fast recognition. Test actual wording at the rendered size, especially similar glyphs, short labels, and wrapped lines. Check reading at zoom and with the fallback font. |
| Reflow the composition | Keep the source order meaningful and the focus sequence coherent as columns stack. Test the narrow layout with long and localized content and at 320 CSS pixels for non-excepted horizontal-language web content. Check that headings, cues, values, and actions stay associated, including in the keyboard and assistive technology paths. |

**Illustrative before and after.** A dense queue gives its dark illustration and three equally bold headings the most weight. The due-time label sits apart from its value. In the revision, move artwork to supporting content, align ticket titles and due times to consistent column edges, and use space to separate records. Keep the due time and its label together on mobile. Verify the same records in both renders and note the strongest two elements at desktop and narrow widths. Walk the queue by keyboard and check that the first actionable ticket and its deadline stay identifiable. To observe glance reading, briefly present each version and ask a participant to identify the next ticket. Track the answer separately from whether they can complete the ticket action.

Balance and hierarchy concern how signals are distributed. Cognitive load also depends on how much someone must remember, infer, compare, or decide. A visually quiet screen can still require careful comparison across tabs. Check the flow separately from the composition. Dobres et al. compared two typefaces and two sizes in a brief-glance task. Use it to motivate testing rendered typography in context. [Design psychology](design-psychology.md), [Dobres et al., 2015](https://pubs.lib.uiowa.edu/driving/article/id/28591/download/pdf/), [WCAG 2.2 meaningful sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html), [WCAG 2.2 reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

## 2. Use style to achieve an effect

### Minimalism

In art history, Minimalism names a movement whose geometric forms, repetition, and industrial materials made the objects and their arrangement central. The formal vocabulary can inform visual direction. In UI design, decide which elements the task needs and make those elements easy to distinguish at the point of use. [MoMA Minimalism](https://www.moma.org/collection/terms/minimalism).

Identify what competes with the message or task. Remove a competing treatment, repeated claim, or redundant container and recheck the remaining grouping and feedback. Keep requirements, labels, and recovery visible at the moment they matter. Use progressive disclosure for secondary details with a recognizable trigger. Dense information can still fit a restrained layout when alignment and type establish a clear structure.

Compare versions with the same content. Check whether the next action, prerequisites, and error recovery remain available on a narrow screen and by keyboard. Ask participants to find information or complete a task before discussing preference. Tuch et al. measured first impressions from brief screenshot exposure. Evaluate interaction separately. [Tuch et al., 2012](https://doi.org/10.1016/j.ijhcs.2012.06.003).

### Glassmorphism and layered materials

Translucency can carry visual identity or maintain context behind a floating control. If the layer contains reading, comparisons, or controls above an uncontrolled background, start from an opaque surface and add transparency only where those tasks remain supported. Use a fallback for browsers without the filter and for reduced transparency when supported. Apple describes behavior for its native materials. Check CSS implementations on their own. [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials).

1. Render the layer above the brightest, darkest, and busiest content it can cover. Include scroll positions, themes, hover, focus, selection, overlays, and error states that change foreground or background.
2. Evaluate the composited colors behind actual glyphs and meaningful edges at the most adverse background in the supported states. WCAG 2.2 AA requires at least 4.5:1 for normal text and 3:1 for large text, subject to criterion exceptions. Information needed to identify applicable controls, their states, or meaningful graphics generally needs 3:1 against adjacent colors. CSS token values alone cannot establish contrast over a variable backdrop.
3. Check keyboard focus, readable labels, and grouping with the effect on, without the filter, and with reduced transparency where supported. Inspect real devices if filtering may affect scrolling. If content behind the layer cannot be bounded, use an opaque surface behind text and controls. [WCAG 2.2 text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum), [WCAG 2.2 non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast).

### Other visual directions

- **Editorial composition** uses image scale, type contrast, and sequence to develop a message. Verify reading order on mobile and keep time-sensitive information easy to reach.
- **A uniform grid** helps comparison when items share fields. Check whether the most relevant option is clear and whether comparison survives reflow.
- **Expressive color or texture** can carry atmosphere and identity. Keep task indicators consistent and verify text over extreme backgrounds.
- **Motion** can clarify continuity or a change of state. Verify the still state, reduced-motion treatment, and task completion.

## 3. Compare and verify compositions

For a consequential or open direction, compare two compositions using the same real content. Change the reading order, grouping, or relationship between image and text. Keep the approved direction for routine edits and follow project approval requirements.

**Illustrative example.** A neighborhood repair event page has a date, location, eligibility details, a repair photo, and a registration action. A visitor needs to tell whether their item qualifies and reserve a place.

- **Schedule-led composition.** The date and location share a strong region. Eligible items and the action follow, with the photo providing context further down. This layout could serve visitors looking for the next session.
- **Item-led composition.** The first region groups eligible items and pairs them with an image of a typical repair. The next region gives the date, location, and action. This layout could serve first-time visitors deciding whether to come.

Predict the first reading and path to registration for each. Inspect the actual render. If testing with participants, give them an item, ask them to decide whether they can bring it, and watch how they find the event and try to register. Capture what they notice and where they hesitate before discussing the design intent. Consult a specific reference when a documented pattern addresses an open question. [UX research methods](ux-research.md).

## 4. Diagnose generic output with evidence

Hide the logo and change a decorative color. Check whether the content order, imagery, domain language, or interaction still says something specific about who the service is for and how it works. Conventional controls can remain familiar. For an issue, record the affected state, the cue or relationship that failed, the consequence, and the smallest correction that preserves the approved direction. Apply the same criteria to every style. Trace claims, testimonials, metrics, and logos to their sources and mark sample data visibly. [Anti-slop checks](anti-slop.md).

Compare an initial composition with one informed by references to see where borrowed structure begins to drive the result. An avatar ideation experiment observed greater fixation with an AI image generator under its test conditions. A generative UI benchmark documented rationales that did not match implementation. For every consequential rationale, identify the rendered feature, state, and check. Keep interpretations that have yet to be observed as hypotheses. [Wadinambiarachchi et al., 2024](https://arxiv.org/html/2403.11164v1), [Imteyaz et al., 2026](https://arxiv.org/html/2607.22928v1).
