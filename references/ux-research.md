# UX research and evaluation

Open this guide for discovery, information architecture, interaction risks, or an explicit research request. For a change that is easy to reverse, state who is doing what, the uncertainty that matters, and how you will check it. Develop a research plan when an assumption could materially change the design. For research-only requests, deliver the requested analysis, plan, or synthesis and keep the interface read-only.

## 1. Frame the uncertainty

Identify the people, task, environment, barrier, available evidence, and decision that depends on the answer. Look at the current flow, authorized support data, analytics, or prior research where available. Record each source's date, audience, and limits. Use the project's terms. Document the existing design system and conventions. Consult external patterns for specific questions once the task is clear. [GOV.UK discovery](https://www.gov.uk/service-manual/user-research/user-research-in-discovery).

Write a short baseline task flow from entry to success. At each meaningful decision, name what the person needs to know, the available action, what the system returns, and how to recover. Cover the relevant permission, empty, loading, failure, and partial-completion states. Use production constraints and prototype fidelity that match the question. A textual navigation tree can test labels. An interactive prototype is needed to observe whether participants can recover from an error.

## 2. Pick a method for the decision

| Uncertainty | Method | Observable result and limit |
| --- | --- | --- |
| Which problem occurs and in what context? | Review current artifacts or authorized support data, then use interviews or contextual observation if needed. Ask about a recent episode and its workarounds. | Recent behavior and consequences are stronger than an opinion about a proposed feature. Support tickets and interviews can miss people who left or never reported the problem. |
| How should people find a category or destination? | Use a card sort to explore vocabulary and groupings. Use a text-only tree test with neutral findability tasks to assess a proposed hierarchy. | Record first branch, final destination, backtracking, and explanations. A text tree cannot evaluate visual layout, prompts, or full navigation. Check that plausible destinations are represented. |
| Can a novice understand and operate a flow? | Without participants, use a cognitive walkthrough. At each step check whether the goal is apparent, the next action is visible, its cue matches the goal, and feedback confirms progress. | Record specific cues, states, or transitions that could cause trouble. This is an inspection result. |
| Can participants complete a task and recover? | Moderate a session using a realistic prototype or authorized environment. Start with a situation and goal in the participant's words. Let them act before probing. | Capture completion, errors, recovery, first choices, and assistance. Record assisted and independent completion separately. Observation applies to the tasks and people studied. |
| What does a visual direction communicate? | Present alternatives with the same content when possible. Before explaining intent, ask what the participant understands, what they would do, and what gives that impression. Rotate presentation order if comparing concepts. | A paraphrase or observed action gives evidence about the intended reading. Record preference separately from comprehension or task success. |
| How much has an outcome changed? | Define a metric and comparison before collecting data. Use instrumentation or comparable sessions with a suitable sample and time window. | Report the baseline, denominator, context, exclusions, and uncertainty. Treat observed associations as such if the design cannot isolate causes. |

Edinburgh's tree-testing case shows the value of checking explanations as well as navigation paths. Wharton et al. describe an inspection method. GOV.UK provides guidance for moderated research with users. [University of Edinburgh tree testing](https://blogs.ed.ac.uk/website-communications/using-tree-tests-to-refine-an-information-architecture/), [Cognitive Walkthrough](https://www.colorado.edu/ics/sites/default/files/attached-files/93-07.pdf), [GOV.UK moderated testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing).

## 3. Collect and interpret only the evidence you have

Use participants who can speak to the context of the decision, including people with relevant access needs and experience levels. Run small formative rounds to find and retest issues. Choose an appropriate sample and analysis if estimating a population result. Define eligibility, tasks, and any stopping criteria before sessions where practical. Ask neutral questions. Record when a prompt or hint influenced behavior.

Get permission for contact, recording, analytics, and reuse as applicable. Explain the purpose and use, minimize personal data, and use realistic sample materials when testing could expose sensitive or live information. Keep raw notes restricted. Anonymize examples and quotes where appropriate. For a proposed study, list missing access and consent in the plan.

Label each conclusion by the evidence supporting it.

- **Hypothesis.** A reading or behavior you predict. State what would support or contradict it.
- **Inspection.** A finding from the rendered flow, keyboard path, heuristic review, code, accessibility check, or documented walkthrough. Name the configuration, state, and observed result. A synthetic run belongs here when it exercises the interface.
- **Participant observation.** Behavior or interpretation elicited from real participants. Record the audience, tasks, method, denominator where relevant, and limits. Use anonymized references to notes. A proposed session has no observations yet.

Group repeated observations by task and plausible cause. Keep contrary cases visible. Where one group completes a task and another fails, check for differences in device, prior experience, language, or task interpretation before choosing an explanation. Prioritize by effect on the task, frequency where known, and recoverability. Choose a correction or a follow-up method that would distinguish plausible explanations. Record untested states and excluded audiences as gaps in the evidence.

## 4. Define measurable outcomes

Start with an outcome, then choose a signal and a metric. For an application form, the outcome may be that people recover from an ordinary validation error. A signal is correcting the field and submitting without help. A metric is the number of independently completed recovery attempts divided by eligible initiated attempts, with the task, time window, exclusions, and participant context recorded. Keep a guardrail for incorrect submissions. Record time only where conditions and interpretation are comparable. [Rodden et al., HEART, 2010](https://doi.org/10.1145/1753326.1753687).

**Illustrative example.** A permit applicant receives a validation error after entering a contact address. The design hypothesis is that an error summary with keyboard focus, links to invalid fields, and preserved valid entries will support recovery. Inspect a submitted fixture with one invalid field and verify focus, corresponding messages, edits, and the next submission by keyboard. With participants, ask them to complete a plausible permit submission, observe whether they recover without help, and note any mistaken submissions. Report inspected behavior and the proposed participant protocol separately when only the fixture is available. [Official error-summary pattern](https://design-system.service.gov.uk/components/error-summary/).

Return the decision, evidence, unresolved uncertainty, and next verification. For the sources and trade-offs behind these methods, see the [research notes](../docs/research/ui-ux-foundations.md).
