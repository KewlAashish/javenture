# Javenture contributor instructions

Javenture teaches Java through experiments, explanations and independent practice. Keep the React + TypeScript site static, free and accessible. No accounts, persistent progress, external execution services or secret keys. Preserve the navigation, visual identity, code typography and reduced-motion support.

## Route the request

Read the relevant repository skill even when the user does not name it.

| Intent | Start with | Stop point |
| --- | --- | --- |
| What next, a rough idea, a learner struggling, or a sequencing decision | [Curriculum planning](.agents/skills/javenture-curriculum-planning/SKILL.md) | Recommend placement and wait for scope approval. |
| Design a specific lesson, quiz or lab | [Content quality](.agents/skills/javenture-content-quality/SKILL.md) | Show objectives, approach and evidence. |
| Implement an approved addition or revision | [Content addition](.agents/skills/javenture-content-addition/SKILL.md) | Verify and run the reviewer before presenting a PR proposal. |
| Check a lesson or content PR | [Content review](.agents/skills/javenture-content-review/SKILL.md) | Report findings and unverified items. Keep review-only requests read-only. |

For unrelated engineering changes use [development](docs/DEVELOPMENT.md) and [deployment](docs/DEPLOYMENT.md). Avoid curriculum ceremony for unrelated work.

## Working agreement

- Inspect the current branch, working tree, indexes and adjacent published lessons. Planned placeholders are candidates. Preserve published URLs and user edits.
- For a new teaching decision, establish scope first. Approval of a specific proposal counts. Revisit only material changes. Stay within the approved unit. Approval to implement does not authorize publishing.
- For content changes show the diff summary, learning evidence, verification gaps, branch and proposed PR text. Wait for explicit authorization before pushing or opening/updating a PR. Do not merge without separate authorization. Never push directly to main.
- Use the review skill as a distinct pass. Identify self-review honestly. A fresh reviewer requires a separate session or explicitly requested delegation. No automation is implied by a skill file.
- [Author guide](docs/ADDING_CONTENT.md) contains prompts. [Rubric](.agents/evaluations/rubric.md) defines release criteria. Keep these instructions aligned when project conventions change.
