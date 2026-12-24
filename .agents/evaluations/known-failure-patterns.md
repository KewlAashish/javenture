# Recurring pitfalls

| Symptom | Probe | Repair |
| --- | --- | --- |
| An agent copies a worked example into the next lesson | Compare scenario, learner action and assessment with examples in the skills. | Derive a fresh interaction from the misconception. Keep shared UI conventions. |
| A checkbox exercise rewards keyword matching | Can you answer just by matching the goal text to the labels? | Add a counterfactual or reverse task with an unfamiliar input. |
| A second objective appears only in prose | Compare the introduction and takeaways against separate transfer tasks. | Add a meaningful check or make the detail optional. |
| Feedback describes a state that never occurred | Try every plausible partial selection. | Name what the user chose and the first consequence that disagrees with the goal. |
| Corrupt punctuation survives lint | Inspect UTF-8 source and browser text. Distinguish actual replacement characters from terminal display issues. | Correct the source or display encoding and recheck. |
| Styles only work after visiting an earlier page | Open the deep link in a fresh tab with no earlier lesson loaded. | Move truly shared CSS to the common entry point. |
| Simulation promises more than it models | Try missing dependencies, newer versions, empty input and reset. | State the model’s limits, constrain inputs or extend the model with tests. |
| A placeholder dictates sequencing | Ask what evidence would favor another topic. | Compare alternatives against actual learning gaps. |

Add patterns only after observing a concrete failure. Record the symptom, a quick reproducer and the smallest correction.
