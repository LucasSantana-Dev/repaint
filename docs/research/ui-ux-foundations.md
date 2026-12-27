# Research behind the Repaint UI and UX workflow

## Scope and verdict

This report compares Repaint at `d3e4375` on 2026-12-27 with public research, technical standards, and examples from design skills. It distinguishes experimental observations, design theory, requirements, and proposed Repaint practices.

Use the audience, context, task, and intended interpretation to drive the design. Match research effort to the uncertainty and consequences of the decision. Connect the design rationale to the rendered interface and report the evidence actually obtained. The research supports these workflow changes as hypotheses for Repaint. Their effect on the skill has yet to be measured.

## Three findings

1. **Compose for a message and an action.** Phase 0 previously extracted palette, type, and layout from example products. Gate 2 already distinguished interaction conventions from visual identity, but still required a named pattern and proposed alternative anchors when direction was open. Several evaluations awarded credit for naming brands. A stronger test checks whether the composition communicates something specific about the actual task and audience. Compare two arrangements of the same content when direction or hierarchy is consequential and open. Preserve the project's components, terminology, and owner approval. Consult an example to settle a specific question or when the brief requests it. See `git show d3e4375:SKILL.md` at lines 56-69 and 86-98, and `git show d3e4375:evals/evals.json` at lines 6-59.
2. **Design for attention, memory, and recovery.** The earlier psychology guide inferred a seven-item navigation limit from decision-time experiments and applied a memory-capacity estimate as a layout recipe. Track the actual demands of the task. Distinguish visual weight, where the design directs attention, from cognitive demands, what the person has to remember, infer, compare, or recover. An uncluttered renewal form can still impose extra work when users must recall a membership number from another screen. Keep the relevant information available and test whether the person can resume the task after an interruption. See `git show d3e4375:references/context-anchors.md` at lines 369-396.
3. **Inspect the result in context.** The earlier audit combined style bans with a test based on what an engineer at a named company might think. Instead, connect each finding to the affected message, task, or observable state. A minimal style can fail by hiding the active filter. A translucent layer can work when it communicates depth and remains legible during scroll. Confirm the design explanation in the actual render, including keyboard focus and recovery states. Label intended emotion and predicted attention as hypotheses until observed. See `git show d3e4375:SKILL.md` at lines 201-227.

## Evidence by design decision

### Visual communication and composition

| Primary source | Method and limit | Application in Repaint |
| --- | --- | --- |
| [Getty Museum Education, Principles of Design, 2011](https://www.getty.edu/education/teachers/building_lessons/principles_design.pdf) | Art education defines concepts such as emphasis, movement, balance, proportion and rhythm. It provides vocabulary for formal analysis. | Sketch where attention should go first, where supporting information sits, and which action follows. Use relative size, alignment, density, contrast and empty space to express those relationships. Check on narrow and wide renders and against reading order. |
| [Stephen Palmer, Common Region, 1992](https://doi.org/10.1016/0010-0285(92)90014-S) | Perceptual displays show that shared boundaries can dominate proximity and other visual cues. The displays differ from a working interface. | A shared border or background can imply that fields belong to the same section. Verify that the grouping matches their semantic and functional relationship after reflow. |
| [Richard Buchanan, Declaration by Design, 1985](https://doi.org/10.2307/1511524) | A theory of design as argument connects reasoning, character and emotion. It offers an interpretive framework. | Art can make a service recognizable or communicate its character. Tie an editorial composition or image to a project source and ask participants what it communicates in their own words. |
| [Domicele Jonauskaite et al., Color-Emotion Associations, 2020](https://doi.org/10.1177/0956797620948810) | A study of 4,598 people in 30 countries found both shared and geographically or linguistically associated patterns in reported pairings of color terms and emotion concepts. It did not manipulate product colors to induce emotion. | Treat symbolic associations as hypotheses about this audience. Support status colors with words or shape. |
| [Jonathan Dobres et al., The Incredible Shrinking Letter, 2015](https://pubs.lib.uiowa.edu/driving/article/id/28591/download/pdf/) | Short-exposure tests compared two typefaces and two rendered sizes in a glance-reading task. The results depend on the typefaces, display, and task studied. | Compare likely confusions and wrap points using real labels, rendered sizes, and realistic viewing conditions. |
| [Ruth Rosenholtz et al., CHI 2005](https://web.mit.edu/rruth/www/Papers/RosenholtzEtAlCHI2005Clutter.pdf) | A model using feature variation including color and luminance contrast was compared with clutter rankings for maps. Perceived clutter and task performance are separate quantities. | Identify competing emphases and test whether removing them clarifies the signal. |
| [Quanlong Zheng et al., ECCV 2018](https://www.ecva.net/papers/eccv_2018/papers_ECCV/papers/Quanlong_Zheng_Task-driven_Webpage_Saliency_ECCV_2018_paper.pdf) | Models where people look on web pages as a function of their task. Fixation data track visual attention and leave comprehension open. | Evaluate distribution for the specific task and ask users to explain the message independently of where they looked. |

## Cognitive demands and decision-making

| Source | Evidence and application |
| --- | --- |
| [Nelson Cowan, 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/) | Reviews working memory capacity under conditions that limit rehearsal and recoding. Effective chunks depend on familiarity and task structure. Count the information users must carry between steps and keep what matters visible. Avoid inferring menu limits from memory limits. |
| [Paul Chandler and John Sweller, 1992](https://doi.org/10.1111/j.2044-8279.1992.tb01017.x) | Two instructional experiments examined the effects of separating sources of related information. Apply the idea as a hypothesis. Put a requirement beside the field it governs and check for fewer context switches. |
| [Sandra Hart and Lowell Staveland, 1988](https://doi.org/10.1016/S0166-4115(08)62386-9) | NASA Task Load Index measures multiple dimensions of subjective workload. Count errors and unnecessary actions separately from what users report about effort and frustration. |
| [Don Norman, 2008](https://jnd.org/design-as-communication/) | An essay frames the interface as a way of communicating how the system works. Ask what users expect after a choice and what in the design supports that expectation. |
| [Erik Altmann and J. Gregory Trafton, 2004](https://gregtrafton.com/papers/task_interruption.pdf) | A simulation with 96 university students varied access to task cues before interruption and found delays when resuming. Preserve in-progress state and test whether users pick up at the correct step after interruption. |
| [Benjamin Scheibehenne et al., 2010](https://doi.org/10.1086/651235) | A meta-analysis of 63 conditions from 50 experiments found an average effect of choice overload near zero with substantial variation. Check the effect of option grouping and comparison aids in context before reducing choices. |
| [Alexandre Tuch et al., 2012](https://doi.org/10.1016/j.chb.2012.03.024) | An 80-person shop experiment found usability affected post-use aesthetic ratings. The study did not find the reverse effect on perceived usability in that setting. Measure performance and impressions separately. |
| [Yunfeng Zhang, Q. Vera Liao and Rachel Bellamy, 2020](https://arxiv.org/pdf/2001.02114) | Two experiments in AI-assisted decision-making show why reliance calibration and final decision accuracy merit separate measures. Present uncertainty and test how people act on it. |
| [Midas Nouwens et al., 2020](https://arxiv.org/pdf/2001.02479) | A consent experiment with 40 participants found that removing the initial opt-out raised acceptance by 22 to 23 percentage points. Provide a visible decline and a reversible choice. Acceptance alone gives weak evidence of preference. |

## Research and evaluation

| Source | Evidence and application |
| --- | --- |
| [UK Government Digital Service, 2016](https://www.gov.uk/service-manual/user-research/user-research-in-discovery) | Practice guide for finding who uses a service and how they complete the task today. Start from available project evidence. A one-line hypothesis can suffice for a small reversible change. Use a research plan when the uncertainty can change the solution. |
| [UK Government Digital Service, 2017](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) | Practice guide for observing current or likely users in realistic scenarios. Give a neutral task, record first action, errors, assistance and completion. Label results as inspection when there are no participants. |
| [Duncan Stephen, University of Edinburgh, 2019](https://blogs.ed.ac.uk/website-communications/using-tree-tests-to-refine-an-information-architecture/) | A tree-testing case study exposed findability problems and showed how a missing option can leave intent unclear. Use the method to evaluate labels and hierarchy, then confirm in the full flow. |
| [Kerry Rodden, Hilary Hutchinson and Xin Fu, 2010](https://doi.org/10.1145/1753326.1753687) | The HEART framework connects goals, signals and metrics using large web-product examples. If the goal is independent recovery, count task completion without assistance and report the denominator and conditions. |

## Style quality and generated convergence

| Source | Evidence and application |
| --- | --- |
| [Alexandre Tuch et al., 2012](https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/) | Participants rated briefly exposed website screenshots. Lower complexity and higher typicality tended to favor first impressions under the tested conditions. Preserve useful cues and test comprehension and interaction separately from first-impression ratings. |
| [Apple, WWDC 2025](https://developer.apple.com/videos/play/wwdc2025/219/) | A platform demonstration explains dynamic native material. For web translucency, check each composed background and scroll position, focus, a reduction preference where supported, and the opaque fallback. |
| [W3C, WCAG 2.2 Recommendation, 2024](https://www.w3.org/TR/WCAG22/) | SC 1.4.3 calls for 4.5:1 for normal text and 3:1 for large text subject to its exceptions. SC 1.4.11 calls for 3:1 for relevant non-text information including required UI state cues. Evaluate contrast in the rendered state against the actual backdrop. |
| [Samangi Wadinambiarachchi et al., CHI 2024](https://arxiv.org/html/2403.11164v1) | A 60-person avatar ideation experiment found more fixation on an initial example when using an image generator. Transfer to UI is uncertain. Sketch alternatives from the content and intended reading before looking at whole-page models. |
| [Donghoon Shin et al., 2026 preprint](https://arxiv.org/html/2603.13036v1) | A sociotechnical analysis identifies possible homogenization harms without estimating their rate. Inspect whether structure, emphasis and language communicate something specific to the audience and task. |
| [Kashif Imteyaz et al., 2026 preprint](https://arxiv.org/html/2607.22928v1) | A benchmark inspected 120 interfaces from five tools across 24 tasks. On average more than a quarter of user-facing rationales lacked implementation. The study did not observe how people interpreted those interfaces. Inspect the actual states and behavior supporting each design explanation. |

## Comparison with public skills

These entries compare documented workflows. They provide operational examples for Repaint to try.

| Skill and reviewed version | Technique to evaluate |
| --- | --- |
| [Anthropic User Research](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/user-research/SKILL.md) and [Research Synthesis](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/research-synthesis/SKILL.md), 2026-12-18 | Structure interviews and trace themes to observations. Choose the method and participant coverage by the question. Include observations that challenge each theme. |
| [Anthropic Canvas Design](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/canvas-design/SKILL.md) and [Frontend Design](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md), 2026-12-22 | Use the subject matter to develop a coherent visual idea. Compare it on actual project content under realistic constraints. |
| [NextLevelBuilder UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/6232af2d96dd32274d7fbbac67c3ae3f3fffc71d/.claude/skills/ui-ux-pro-max/SKILL.md), 2026-12-27 | Consult targeted references by interaction or implementation problem while preserving the project's tokens and components. |
| [Anti-slop sources recorded in NOTICE](../../NOTICE.md) | Use evidence-based critique, redundancy checks and claim provenance to evaluate patterns by their consequences for the actual audience and task. |

## How the findings fit together

- **Familiar interaction and distinctive expression can coexist.** Preserve conventions where they help people recognize a control. Use visual composition to express character and establish order. Compare two arrangements of the same content when the direction is unsettled and the hierarchy matters. An installed system or a reference requested in the brief can inform the work from the beginning.
- **Simple appearance and lower effort are separate hypotheses.** Removing a redundant accent can clarify the hierarchy. Removing a selected count or a recovery cue can add memory or inference work. Identify the burden and check that people can still read the state, compare options, and finish.
- **Expression and accessibility can be tested together.** Translucency or a strong editorial image can carry meaning. Check the relevant physical and technical states, then observe audience interpretation when it matters. Inspect the final interface for the actual decision the rationale describes.
- **Depth should follow uncertainty and consequences.** A one-line hypothesis with a verification method fits routine work. A consequential unknown merits a method that can answer it. Walkthroughs predict likely friction. Participant behavior shows what happened within the scenario tested.

## What could change these decisions

Compare Repaint revisions on common briefs with the same inputs, model settings, and time budget. Use a common rubric for the old and revised versions, because the evaluation criteria changed. Count task and rationale failures in rendered outputs as well as the quality of the proposal. Sample more than one generation and inspect variance across tasks and models. The added evaluations state behaviors to test. Their outcome remains unknown until they run.

For a new direction, show the same content in two genuinely different compositions when hierarchy could change the result. Ask people in the target audience to describe the message and choose a first action before guiding them. Record misreading, wrong turns, recovery, and preference separately. If the proposed focus sends people to the wrong action, revise the composition or the brief. If comparison adds no actionable evidence, streamline it for similar work.

For a translucent control, inspect the range of backgrounds, fallback modes, zoom and scroll. One failed state can falsify the legibility claim. For a recovery or choice flow, compare wrong turns, correct actions and results, then ask how participants understood the state. Treat patterns from other tasks and populations as hypotheses until tested in the project.
