---
name: javenture-content-quality
description: Plan, write, critique or revise Javenture Java lessons, chapters, modules, quizzes, simulations and debugging investigations. Use for learner explanations, experience design and assessment writing. Route placement to curriculum planning and audits to content review. For repository implementation also follow javenture-content-addition.
---

# Javenture content quality

Write an interactive textbook for people growing into Java backend engineers. The test of a lesson is whether a learner can explain and predict a **new** case without the answer in front of them.

## Know who is reading

- **First program.** Assume curiosity and reasoning ability. In Foundations a reader may never have used a terminal, edited a file or seen a compiler. Describe the action, where to take it and what they can observe. Treat punctuation, filenames, commands and tool output as things a person must learn to read.
- **Experienced programmer, new to Java.** Anticipate a reasonable habit carried over from another language or editor. When that habit changes the prediction, show the difference with the same small task. Name the implementation and settings when behavior depends on them.
- **Practising backend engineer.** Give the reader a reason to care about the mechanism. Choose a concrete decision, failure or trade-off they could encounter while building or operating software. Explain what evidence would change their diagnosis. Keep specialist details optional until the course teaches their prerequisites.

Use one coherent story. A beginner should understand the central explanation with every optional panel closed. An experienced reader should be able to go directly to a meaningful experiment or engineering question. In later chapters build on demonstrated earlier work and briefly recall the idea that matters. Never infer the audience's knowledge from the project owner's expertise.

## Start from the repository

Read `src/modules/index.ts`, the target module and chapter indexes, and the nearest published lessons. Inspect the preceding takeaway and following title. Use the robot lesson at `src/modules/java-foundations/getting-started/what-is-programming/` as a reference for learner agency and feedback. Vary the activity with the concept.

Use [curriculum planning](../javenture-curriculum-planning/SKILL.md) for unresolved placement, rough ideas, gaps or next steps. Respect approved scope. Unpublished entries are tentative.

Before drafting, write this brief in working notes or the requested plan. No extra file is necessary.

- **Starting point** - Which earlier task prepares the reader? What might a first-time programmer ask here? What might an experienced programmer assume incorrectly?
- **Prerequisites** - Walk the first example line by line, including symbols, controls and output. For each unfamiliar item, point to earlier instruction, explain it at first use, or give a plain-language role now and name where the details return. Teach every fact needed to make a core decision before asking for it. A prediction used to introduce a mystery can come first if the learner can investigate and retry.
- **Outcome** — “Given ___, the learner can ___ because ___.” Choose an observable verb such as trace, explain, diagnose, compare or repair.
- **Likely mistake** — What plausible wrong prediction would a thoughtful beginner make?
- **Experiment** — Which one change will separate that prediction from reality?
- **Evidence** — What unfamiliar example will show understanding? What will the next lesson build on?

## Classify before authoring

For a rough idea or “what next?”, own the classification. Read [Adding content](../../../docs/ADDING_CONTENT.md). Look for duplicate coverage and placeholders in the full registry before proposing new content. Choose the smallest sufficient change: edit, activity, optional deep dive, lesson, chapter or module. If prerequisites are missing, recommend a bridge or deferral.

Show the user the exact placement, existing content to reuse, reasoning, prerequisites, outcome, interaction and independent assessment. Distinguish a planned outline from a publishable unit. For a plan or review, stop there. For implementation ask for confirmation of the proposed scope before editing unless that specific proposal is already approved. Hand approved work to the addition workflow. Follow its separate PR approval step before any publication.

## Choose the right scope

| Unit | Design decision | Evidence of completion |
| --- | --- | --- |
| Module | Choose one practical capability. Sequence chapters by dependency and map them to a capstone. | The learner integrates several chapters in a realistic task with acceptance cases and a walkthrough. |
| Chapter | Ask one organizing question. Move from a worked example to guided practice and then independent work. | A small project or investigation makes the newest idea necessary and reuses earlier skills. |
| Lesson | Teach one main mental model. Keep the core path short enough for one sitting. Split independent outcomes. | The learner predicts, observes, explains and transfers the idea. |
| Activity | Tie one decision to one misconception. | Feedback explains what changed and gives a useful next move. |

A project can be a sequence of choices, code reviews or a local Java exercise. Keep the website free and static. The sidebar stops at lessons. Put quizzes, practice and optional depth inside the learning experience. A chapter investigation or module capstone can be its own lesson.

## Compose the lesson

1. **Start with a concrete situation.** Show a puzzling result, a broken feature or a small task. State what success looks like. Let a learner try something early.
2. **Build intuition.** Use familiar language, then introduce the technical name. Explain where an analogy stops working. Give a small input and the expected result. Define unfamiliar terms before relying on them.
3. **Show the mechanism.** Work through one example. Highlight the instruction, the state before it and the state after it. Distinguish source, output and explanation. For incomplete Java snippets say where they belong.
4. **Give control back.** Ask for a prediction, let the learner change one thing, then explain what happened. Include a recoverable mistake. Let them retry without reading the solution.
5. **Check transfer.** Change the input, situation or failure mode. Ask for reasoning. Avoid repeating a worked example with only the variable names changed.
6. **Close the loop.** Give a short takeaway the learner can apply tomorrow. Connect to the next registered lesson without promising unavailable functionality. Put advanced internals in optional deep dives.

Use short paragraphs, descriptive headings, plain English and precise verbs. Prefer “Which line moves the robot into the wall?” over “Let’s explore the fascinating world of debugging.” Remove empty praise, decorative jargon and unexplained acronyms. A beginner should be able to skip all optional material and still solve every core question.

## Explain why the rule matters

For each central idea, work through the questions below in your notes. Weave the useful answers into the lesson. Avoid a fixed list of headings or a quota of comparisons.

1. **Need.** What are we trying to do? Where would the obvious approach fail or become awkward?
2. **Mechanism.** What does this construct do? Who or what acts on it, what changes and what stays the same? Follow a small example far enough to explain the result.
3. **Experiment.** Change or remove one thing. What would the learner predict? Show the first observable difference, why it follows and how to recover. If the change makes no difference, explain why that is informative.
4. **Design choice.** Could another design solve the same problem? What would it gain or cost? Distinguish a Java rule from a convention, a tool default and an implementation detail. Explain a practical benefit without inventing historical intent or claiming the choice was inevitable.
5. **Limits and transfer.** Under what assumptions does the explanation hold? Where would it mislead? Give the learner fresh evidence and a decision that requires using the mechanism. Move specialist caveats into optional material unless they change a core answer.

For example, a definition of a statement terminator leaves open whether moving code to a new line also ends the statement. Rearrange the whitespace while keeping the punctuation, then remove only the terminator. Let the reader compare what the compiler accepts and what the program prints. Use the same reasoning pattern with a fresh example appropriate to each topic.

Before adding detail, identify the question it resolves. Prefer a short worked contrast over another paragraph of terminology. If an explanation depends on several future ideas, give the smallest accurate model now, state its boundary and defer the rest to the relevant lesson.

## Let the reader discover the need

For a central concept, hide its name and definition during planning. Could a reader explain why they would want this capability? Start with a concrete goal, a plausible attempt and the observable limit of that attempt. Let the reader predict, inspect evidence and revise their reasoning. Name the concept when it answers their question. Confirm the rule in plain language and test it in a different situation.

A story alone gives no evidence. Let the learner try a competing idea when it would reveal a real trade-off. Distinguish a design exercise from a historical claim. Supply syntax and arbitrary names directly. Never require a beginner to guess an unfamiliar command.

For each important command, show the starting files, exact invocation, actual output or explicit silence, and what changed or stayed unchanged. Explain unfamiliar arguments. When comparing flags, keep the input fixed. Give a reader a reason to inspect the result before revealing the conclusion. Label simulated, abbreviated and version-specific output.

## Write for someone sitting beside you

Read the explanation aloud. Begin with what the learner can see or try. Follow the question that observation naturally raises. Explain one unfamiliar idea at a time in everyday words before giving its technical name. If a direct sentence or a tiny example does the job, stop there.

Use a story only when its details affect the learner's decision. Avoid invented urgency, generic praise, repeated rhetorical questions and a compulsory production incident. Vary the pace. A short worked example can be enough. Offer a hint before revealing a solution. When the goal is writing code, give the learner room to write and revise their own version. Explain the boundary between a template checker and the language itself.

## Teach one unfamiliar step at a time

- **Work backwards from the hardest sentence.** Ask what the reader must already understand to explain it in their own words. Trace each dependency back to a familiar action. If the explanation of one new term introduces two more, demonstrate the action first. Even an optional section needs an understandable opening.
- **Pause at the first change.** Let the reader inspect the input, the tool doing the work and its result before adding another moving part. Keep intermediate states visible or easy to revisit. Ask what would happen on the next attempt. For example, before explaining a runtime optimization, show which work repeats and which result could be reused. Label invented costs and thresholds as teaching assumptions.
- **Compare equivalent responsibilities.** Hold the task, input and expected result constant. Trace one complete path first, then line up the others by job. Show what each command does, what it hides, what stays in memory and what survives on disk. Comparing an entire implementation with one compiler leaves the execution step unexplained. Close with a decision the difference affects.

## Design interactions that teach

Choose the smallest interaction that exposes the concept.

| Concept | Learner action | What they should see |
| --- | --- | --- |
| Sequence | Swap a turn and a move, then step | The same commands lead to different coordinates. |
| String references | Predict the effect of reassignment | Only the reassigned reference moves. The old text remains reachable through the alias. |
| Boundaries | Try values just below, at and above a cutoff | The exact comparison and resulting branch light up together. |
| Concurrency | Choose which thread reads or writes next | A specific interleaving loses an update. A replay shows the same trace. |
| Multi-file debugging | Follow a request from a log to a caller and implementation | The explanation names the evidence, root cause, smallest fix and regression case. |

For each activity specify the initial state, allowed actions, expected transitions, failure states, reset behavior and accessible text equivalent. Keep the goal and controls visible together. For timed demonstrations provide pause or step and replay. Avoid relying on movement, hover or color alone. Make the simulator easy to find from the introduction.

**Robot benchmark.** Start facing north. Ask whether turning right before moving changes the destination. Allow both sequences. On a blocked move, leave the robot at the last valid cell, identify the offending instruction and invite one edit. Reset keeps instructions. Clear removes them. A revealed solution is an optional escape hatch. Apply this level of specificity to future labs.

## Write diagnostic questions

- First solve the prompt independently. Record the decisive fact and the expected result. State assumptions such as starting state, Java version, imports, locale or input when they affect the answer.
- Give each wrong option a distinct reason to exist. Use actual mistakes such as off-by-one indexing, confusing identity with equality, or conflating compilation with execution. Keep options parallel and independently plausible.
- The current card accepts one correct option. Exactly one must be defensible. Avoid “all of the above”, trivia, hidden prerequisites and accidental clues from wording or length.
- A hint points to evidence or an operation. It should preserve the decision. Feedback for each option explains the consequence and a next step. Explain the correct choice through the rule that generalizes.
- Cover recognition, prediction and transfer where appropriate. Stop when each objective and likely misconception has evidence. Avoid quotas and redundant questions.
- For investigations, present observations before the diagnosis. Ask separately about cause, repair and prevention. Check that the evidence rules out competing answers.

## Design from the misconception

Start from the learner error before reading examples. Compare two candidate teaching approaches for a new concept. State what the chosen action makes observable and why the simpler alternative would be weaker. For a minor correction skip the comparison. Reuse components and sound principles. Do not copy a reference lesson’s plot, question and interaction as a package.

Build a short coverage table in the proposal and refresh it during review. Use one row per core outcome.

| Observable outcome | Prerequisite | Likely mistake | Where explained | Learner action and feedback | Independent transfer check |
| --- | --- | --- | --- | --- | --- |
| Fill from the actual task | Already taught or introduced here | Plausible wrong model | Specific passage | Action and consequence | Fresh case with expected reasoning |

Every core outcome needs evidence. One well-designed exercise can cover multiple outcomes. Optional material must be skippable. A question repeating the worked example is insufficient.

### Interaction levels

- L0 Read or observe.
- L1 Recognize a concept.
- L2 Predict a result before revealing it.
- L3 Manipulate a variable and see its consequence.
- L4 Experiment with alternatives, failures and recovery.
- L5 Diagnose an unfamiliar system from evidence.
- L6 Construct and test an original solution.

Choose the level that exposes the relevant mechanism. Include active reasoning in every lesson. Favor manipulation for observable behavior, investigation for chapter challenges and integrated creation for capstones when feasible. Never inflate complexity to chase a level. Describe the learning value and the recovery path.

## Review before calling content ready

Read once as a beginner, once as a Java engineer. For each outcome point to the explanation, interaction and independent evidence. Verify runnable Java and expected outputs against the intended JDK when available. Verify intentional failures at the right stage. Clearly label simulations, excerpts and version-dependent behavior. If a check cannot run, report the gap.

Block publication for a wrong answer, ambiguous key, untaught required concept, misleading simulation, unreachable activity or inaccessible essential feedback. Revise concrete issues before finishing. For a review-only request, return findings in learner-impact order with file, example and suggested fix. If there are no blockers, say what you checked and what remains unverified.

For the final audit use [content review](../javenture-content-review/SKILL.md). For implementation follow [the companion workflow](../javenture-content-addition/SKILL.md). When the teaching standard changes, update this file in the same PR.
