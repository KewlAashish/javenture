---
name: javenture-content-review
description: Audit Javenture lessons, lab behavior, quiz accuracy, learner experience or a content PR against the repository rubric. Use for read-only reviews and after implementation before requesting PR approval.
---

# Review using evidence

State the branch, commit, working-tree changes included and review mode. For an independent review use a fresh session with the change and learner goal. If you authored the work, label this a self-review. A separate pass in one conversation is not independent.

1. Do the first-reading pass below before consulting the author's assessment or quiz keys. Derive outcomes from the actual introduction, headings and promises.
2. Reconstruct a coverage table for each core outcome: where taught, what the learner changes, independent evidence and gaps. Compare with the approved brief. Flag cues that make guessing possible without reasoning. Solve each prompt before reading the key. Test plausible competing answers.
3. As a Java reviewer, distinguish source, compiled behavior, simulated output and runtime assumptions. Verify examples with an appropriate JDK where possible. Include empty, boundary and failure cases. Check feedback for each wrong choice, hint usefulness and reset behavior. Never run untrusted learner code.
4. Exercise the implementation. Check direct hash entry, refresh, previous and next links, disabled states, tab title, keyboard operation, focus, narrow screen, reduced motion, repeated attempts and navigation during playback. Look for corrupt punctuation in actual UTF-8 bytes before diagnosing terminal rendering. Check lint/build and the changed files. Distinguish source inspection, logic tests and real browser checks.
5. Apply [the rubric](../../evaluations/rubric.md). Check [known failure patterns](../../evaluations/known-failure-patterns.md). Diagnose example anchoring only with evidence. Reuse of a successful teaching principle is fine. Avoid inferring model limitations from one output.

## First-reading pass

For a new lesson or substantial rewrite, seek a fresh reviewer with only the learner goal, lesson and preceding material. Use a separate session or explicitly authorized delegation under [the repository agreement](../../../AGENTS.md). If unavailable, perform the pass yourself and report independent review as pending. Continue the remaining checks.

1. Close optional panels. At each decision, finish “I expect ___ because ___” using only what a reader has seen so far. An opening mystery may remain unresolved until the experiment. Check that the reader can explain it afterwards.
2. Locate the earliest unsupported step. Quote the phrase or control, name the missing idea and suggest one concrete change. If several terms arrive together, try showing one intermediate result before naming the next tool. Repeat this check at the start of each new deep dive using only its stated prerequisites.
3. For comparisons, follow the same input to the same outcome on every path. Check that each row answers the same question. A tool that hides a step can make it appear absent. Can the reader tell the difference?

Report the first stumbling point or a successful prediction with its supporting passage. Distinguish a simulated first reading from feedback by an actual learner.

## Read for a human voice

Read a difficult passage aloud as a first-time learner. Which question would you ask next? Identify where the explanation answers it or skips a step. Cut story details that do not change the decision and replace unexplained terminology with a concrete example. For coding objectives, check that learners can construct, test and repair a solution without first seeing the answer. Test valid alternatives against the stated exercise constraints.

## Test the discovery path

Temporarily cover the solution. Record the first point where the learner can infer the missing capability, the evidence available at that point, and a plausible wrong prediction. Check whether a retry distinguishes that prediction from the correct one. Flag decorative stories, answers given away before a decision, and guesses that require untaught syntax.

Trace each important command from its starting state through the displayed output to its effect on files and the running process. Verify silent success, errors, repeated actions and reset where applicable. A paraphrase of output alone is insufficient. Check that a fresh task requires the reader to interpret evidence.

## Check the explanation against the audience

Use the [audience and depth guidance](../javenture-content-quality/SKILL.md) during the passes above. Record the evidence in the existing coverage table and rubric.

- **Programmer coming from another environment.** Try one plausible alternative interpretation. Could different tool defaults, versions or language habits change the result? Check that the lesson states the decisive assumption before the exercise.
- **Backend engineer.** Ask what problem the mechanism solves, what changes if a step is removed and what evidence distinguishes the result from a plausible competing explanation. Locate the worked example and an unfamiliar case that test this reasoning. Challenge claims of necessity or historical motivation. A design choice needs a defensible explanation of its consequences.

Distinguish a missing prerequisite that prevents the core task from a worthwhile optional question. Recommend the smallest in-scope fix. Flag an overloaded detour when the learner must absorb unrelated machinery to reach the main idea. Reward explanatory value, regardless of word count or number of panels.

## Return

Lead with the decision. List findings by severity. Give the file or component, reproducible input, actual versus expected behavior, learner impact and smallest fix. Include the coverage table, evidence per scored dimension, score or provisional range, checks run and remaining uncertainty. Identify one effective element worth preserving. Do not invent defects or inflate scores. A review-only task ends without edits.

During authorized implementation, correct in-scope defects and rerun affected checks. Return to planning for material changes. Request PR authorization only after reporting the review, including unresolved issues. Never treat a score as human approval.
