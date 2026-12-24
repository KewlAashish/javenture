# Adding content to Javenture

**Start with the idea. Codex recommends where it belongs. You decide what to build and whether to open a pull request (PR).** You can start without knowing the chapter name, folder structure or React component.

## Start here

Open Codex in the Javenture repository with the two skills present on your branch. Paste this and replace the last line.

```text
Use $javenture-content-quality to classify this idea against the current
curriculum. Find the smallest useful addition, show me where it fits,
and explain why. Stop before editing files.
Idea: I want learners to see why changing one String variable can leave another unchanged.
```

A **skill** is a set of instructions Codex reads while working. The [quality skill](../.agents/skills/javenture-content-quality/SKILL.md) handles placement and teaching. The [addition skill](../.agents/skills/javenture-content-addition/SKILL.md) uses that standard to implement and verify the change. Invoke them explicitly for a predictable workflow. GitHub does not run these instructions as CI checks.

## Who decides how big the addition is?

Codex reads the module and chapter indexes, including unpublished entries. It compares the learner outcome with nearby content and recommends the smallest scope that teaches it well. You can approve, narrow or redirect that proposal.

| If the learner needs… | Choose | Example |
| --- | --- | --- |
| A clearer explanation of the same idea | Edit an existing lesson | Clarify that turning changes direction without moving the robot. |
| Another attempt at an existing skill | Activity inside the lesson | Predict where the robot ends after swapping two commands. |
| Optional detail beyond the core goal | Deep dive | Explain how a processor can overlap instructions. |
| One new, independently testable idea | Lesson | Trace what happens when one String reference is reassigned. |
| Several related ideas that build to one task | Chapter | Teach indexing, extraction and comparison before a username challenge. |
| A distinct practical capability spanning chapters | Module | Model a booking system using classes, encapsulation and interfaces. |

**Check for an existing home first.** A disabled placeholder is a reserved spot. Use it instead of creating a duplicate. A complex simulation can still be one activity. A capstone can be one lesson. A missing prerequisite may mean the right decision is to plan now and publish later.

The [module registry](../src/modules/index.ts) gives the order. Each module lists chapters. Each chapter lists lessons. The sidebar stops at lessons. Quizzes, experiments and deeper explanations live inside them.

## What a good proposal looks like

Suppose you ask, “Can we show why two Java Strings that look the same sometimes fail a comparison?”

- **Placement** — Java Foundations → Working with Strings → Comparing strings. Check the live chapter for an existing equivalent first.
- **Scope** — One lesson if equality is new. If already covered, add a debugging activity there.
- **Outcome** — Given two distinct String objects containing the same text, predict both comparisons and explain which one checks text.
- **Prerequisites** — Values, references and basic String creation. If object identity is unfamiliar, introduce it visually before asking about it.
- **Activity** — Show two labels pointing to one object. Switch to separate objects with identical text. Ask the learner to predict what changes for `==` and `.equals()`.
- **Evidence** — Diagnose a username comparison that succeeds with a shared literal but fails for equivalent text read from input.
- **Decision** — Approve the proposed lesson, narrow it to an exercise, or keep it as a plan?

This is a sample proposal. The current repository determines the actual next lesson.

## The two decisions you control

1. **Before implementation.** Codex shows the classification, exact placement, prerequisites, learning goal, exercise and scope. Approve that specific plan before files change. For planning only, stop here.
2. **Before opening a PR.** After implementation, Codex shows the diff summary, checks, gaps, destination branch and proposed PR title and description. Review the result. Explicitly approve opening the PR or request changes. If the branch already has a PR, review before pushing an update to it.

Approval to build does not grant approval to publish. A local commit saves a snapshot. A push sends commits to GitHub. Opening a PR asks to merge them. Merging into main triggers deployment. These checkpoints are authoring instructions, not GitHub permission settings. Keep the merge decision separate.

## Copy-ready starter prompts

### I have no topic in mind

```text
Use $javenture-content-quality. Inspect the actual curriculum, including
disabled entries. Recommend the next addition a complete beginner is
ready for. Explain what they already know, what they should learn next
and one interaction that proves it. Proposal only.
```

### I have a rough idea

```text
Use $javenture-content-quality. My idea is to let learners control two
threads booking the last cinema seat. Decide whether this belongs in
an existing lesson, a new lesson, a chapter or a module. Check for
duplicates and missing prerequisites. Show your recommendation first.
```

### I want to improve something that already exists

```text
Use $javenture-content-quality to review What is programming? as a
first-time learner. Find the most confusing moment and propose one
small change. Keep the current design. Do not edit yet.
```

### I want to plan a larger topic

```text
Use $javenture-content-quality to plan collections and generics.
Check whether a suitable module already exists. Propose a chapter
sequence, prerequisite map, practical outcome and final investigation.
Describe the first publishable lesson. Outline only.
```

### I approve the proposal and want working code

```text
I approve the placement and scope above. Use $javenture-content-addition
to implement only that proposal. Follow the quality standard, verify
the interaction and show the changes, checks and proposed PR text.
Keep changes local until I review them.
```

In a new chat, paste the approved proposal in place of “above”. Include the target branch if work has already started.

### I reviewed the implementation

```text
I approve the reviewed changes. Commit only those files, push the
feature branch and open the proposed PR against main. If a PR already
exists for this branch, update it instead. Return its link. Do not merge.
```

If GitHub access is unavailable, ask for the exact Git commands and PR text. Follow [development norms](DEVELOPMENT.md) and [deployment instructions](DEPLOYMENT.md) for the repository workflow.
