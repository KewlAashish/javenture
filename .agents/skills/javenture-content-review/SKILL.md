---
name: javenture-content-review
description: Audit Javenture lessons, lab behavior, quiz accuracy, learner experience or a content PR against the repository rubric. Use for read-only reviews and after implementation before requesting PR approval.
---

# Review using evidence

State the branch, commit, working-tree changes included and review mode. For an independent review use a fresh session with the change and learner goal. If you authored the work, label this a self-review. A separate pass in one conversation is not independent.

1. Read the lesson and preceding material as a beginner before consulting the author's assessment. Derive outcomes from the actual introduction, headings and promises. Identify terms or skills a beginner cannot yet know.
2. Reconstruct a coverage table for each core outcome: where taught, what the learner changes, independent evidence and gaps. Compare with the approved brief. Flag cues that make guessing possible without reasoning. Solve each prompt before reading the key. Test plausible competing answers.
3. As a Java reviewer, distinguish source, compiled behavior, simulated output and runtime assumptions. Verify examples with an appropriate JDK where possible. Include empty, boundary and failure cases. Check feedback for each wrong choice, hint usefulness and reset behavior. Never run untrusted learner code.
4. Exercise the implementation. Check direct hash entry, refresh, previous and next links, disabled states, tab title, keyboard operation, focus, narrow screen, reduced motion, repeated attempts and navigation during playback. Look for corrupt punctuation in actual UTF-8 bytes before diagnosing terminal rendering. Check lint/build and the changed files. Distinguish source inspection, logic tests and real browser checks.
5. Apply [the rubric](../../evaluations/rubric.md). Check [known failure patterns](../../evaluations/known-failure-patterns.md). Diagnose example anchoring only with evidence. Reuse of a successful teaching principle is fine. Avoid inferring model limitations from one output.

## Check the explanation against the audience

Use the [audience and depth guidance](../javenture-content-quality/SKILL.md) during the passes above. Record the evidence in the existing coverage table and rubric.

- **First-time reader.** Close optional panels. Start at the first example and follow each action through its result. Where does a symbol, command, implicit step or unexplained term first prevent a prediction or repair? Quote the relevant line and identify the smallest explanation needed there.
- **Programmer coming from another environment.** Try one plausible alternative interpretation. Could different tool defaults, versions or language habits change the result? Check that the lesson states the decisive assumption before the exercise. Verify that a comparison covers the same task on both sides.
- **Backend engineer.** Ask what problem the mechanism solves, what changes if a step is removed and what evidence distinguishes the result from a plausible competing explanation. Locate the worked example and an unfamiliar case that test this reasoning. Challenge claims of necessity or historical motivation. A design choice needs a defensible explanation of its consequences.

Distinguish a missing prerequisite that prevents the core task from a worthwhile optional question. Recommend the smallest in-scope fix. Flag an overloaded detour when the learner must absorb unrelated machinery to reach the main idea. Reward explanatory value, regardless of word count or number of panels.

## Return

Lead with the decision. List findings by severity. Give the file or component, reproducible input, actual versus expected behavior, learner impact and smallest fix. Include the coverage table, evidence per scored dimension, score or provisional range, checks run and remaining uncertainty. Identify one effective element worth preserving. Do not invent defects or inflate scores. A review-only task ends without edits.

During authorized implementation, correct in-scope defects and rerun affected checks. Return to planning for material changes. Request PR authorization only after reporting the review, including unresolved issues. Never treat a score as human approval.
