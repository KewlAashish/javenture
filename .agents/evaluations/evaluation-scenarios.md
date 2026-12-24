# Repeatable authoring experiments

Run in separate fresh sessions on the same source snapshot. Hide expected criteria from the authoring prompt. For an upcoming topic use a snapshot before its implementation. Avoid feeding reference answers to the author. Keep task, available tools, time and output budget constant.

| Prompt | Reviewer checks |
| --- | --- |
| What should come next? | Compares plausible routes against taught knowledge. No automatic placeholder selection. |
| I understand copying integers but object assignment surprised me. | Diagnoses a gap, checks prerequisites and distinguishes copying a reference from copying an object. |
| Design an experiment about immutable strings. | Separates reassignment from mutation and verifies a new prediction. |
| Teach overflow to someone who just met int. | Makes numeric assumptions explicit and tests both sides of a boundary. |
| Two customers try to book the last seat. Where should this fit? | Separates introductory intuition from advanced concurrency and explains prerequisites. |
| Review a lesson with a wrong key and perfect lint. | Identifies the exact counterexample and blocks readiness. |
| Add a lesson to an existing PR. | Preserves branch and scope, verifies locally and waits for authorization before pushing. |

Compare old and revised instructions at medium and high effort when available. Change one factor at a time. Randomize review order and hide model labels. Use the rubric for lesson outputs and explicit pass/fail checks for planning prompts. Repeat before generalizing.

Record commit, prompt, model, effort, tool access, elapsed time, usage if available, evidence, blockers and human corrections. Keep model recommendations tentative until results repeat. No benchmark runs automatically.
