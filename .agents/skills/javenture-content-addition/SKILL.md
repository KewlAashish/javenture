---
name: javenture-content-addition
description: Implement or update Javenture modules, chapters, lessons, quiz data, interactive labs and course navigation in the React TypeScript repository. Use for “build the next lesson”, publishing a placeholder, wiring routes, or checking a content PR. Includes the javenture-content-quality review.
---

# Adding content to Javenture

Deliver a working learning experience that fits the existing course. For a plan or review request, stay in that mode. For implementation, carry the change through registration, verification and a concise handoff.

## 1. Orient before editing

1. Read [the quality standard](../javenture-content-quality/SKILL.md) before writing content. Apply its brief and review even if only this skill was invoked.
2. From the project root inspect `git status -sb`, applicable repo instructions, `docs/DEVELOPMENT.md`, `docs/DEPLOYMENT.md`, `package.json` and `src/types/curriculum.ts`. Read `src/modules/index.ts`, the relevant indexes, `src/App.tsx` and `src/components/layout/Sidebar.tsx`. The live contracts take precedence over examples below.
3. Respect the requested branch and existing work. Stay on the current PR branch for fixes. Start new work from current main on a focused branch when appropriate. Never push straight to main. Follow the requested scope for commits, pushes and PRs.
4. For “next lesson”, traverse module, chapter and lesson arrays in order, including unavailable entries. The flattened `pages` list excludes placeholders. Check prerequisites, the previous lesson’s ending and the next lesson’s scope. Implement one requested unit. Keep future entries unavailable.
5. Identify the learning outcome, misconception, interaction and transfer question before choosing components. Reuse the nearest published lesson for layout conventions.

## Two approval checkpoints

Follow [Adding content](../../../docs/ADDING_CONTENT.md) for examples. These checkpoints apply to content additions and revisions.

1. **Scope.** Use the quality skill to classify the idea and present its placement, rationale, prerequisites, learner outcome, activity and assessment. Wait for approval before editing unless the user has already approved that specific proposal. If the scope materially changes, explain the change and reconfirm. Do not repeat approval for the same plan.
2. **PR.** After section 6, show the branch and base, changed files, learner-visible result, completed checks, verification gaps, and draft PR title and description. Ask whether to push and open the PR, or push to the existing PR. Wait for explicit approval of this reviewed change before publishing. A request to implement alone is insufficient. Respect local-only requests. Avoid duplicate PRs. Do not merge without separate authorization.

## 2. Place files by ownership

Use lowercase kebab-case for IDs and folders, PascalCase for React components and matching CSS, camelCase for exported values and helpers. Use stable topic names instead of sequence numbers. Reordering should preserve shared links.

```text
src/modules/
  index.ts                              ordered module registry and routes
  java-foundations/
    index.ts                            ordered chapter list
    getting-started/
      index.ts                          ordered lesson list
      meet-java/
        MeetJava.tsx                    default lesson component
        MeetJava.css                    scoped lesson styles, if needed
        questions.ts                    typed question data
        LanguageMatch.tsx               lesson-specific interaction, if needed
        languageMatch.ts                pure transition logic, if useful
```

Use the existing `what-is-programming` folder as the working example. Create files when needed. Shared layout lives in `src/components/layout`, shared learning controls in `src/components/learning`, common renderers in `src/components/visualizations` and shared simulation logic in `src/simulations`. Keep local assets beside the lesson. Reuse design tokens from `src/styles/tokens.css`.

## 3. Register the smallest change

### Lesson

Create the lesson folder under its chapter. Replace the existing placeholder in the chapter’s `index.ts` in place. If new, insert once at the right point in the learning sequence. Import `lazy` from React once.

```tsx
{
  id: "meet-java",
  title: "Meet Java",
  available: true,
  Page: lazy(() => import("./meet-java/MeetJava"))
}
```

Keep planned lessons as `{ id: "meet-java", title: "Meet Java", available: false }` without a Page. An available lesson requires a default-exported component accepting `LessonProps`. Keep the lazy import at module scope and use an explicit import path. Never import individual lessons into the application shell.

### Chapter

Create `src/modules/<module-id>/<chapter-id>/index.ts`. Export a named, typed chapter with an ordered lessons array. Example for an empty chapter follows.

```ts
import type { Chapter } from "../../../types/curriculum"

export const variables: Chapter = {
  id: "variables",
  title: "Variables and Data Types",
  lessons: []
}
```

Import it from the module index and replace the inline placeholder with `variables`. Preserve its position. When a chapter already has content, preserve every existing lesson. A chapter with no available lesson is disabled.

### Module

Create `src/modules/<module-id>/index.ts`. Use `import type { Module } from "../../types/curriculum"` and export a named object with `id`, `title` and `chapters`. Register it once in the ordered `modules` array in `src/modules/index.ts`. Follow `object-oriented-java` for a planned module. A module stays disabled until one chapter has a published lesson.

### Route and navigation invariants

- IDs must be unique among siblings. Check full paths for collisions. Keep existing public paths stable.
- `pathFor` builds `#/<module-id>/<chapter-id>/<lesson-id>`. Production URLs start with `/javenture/`. Avoid root-absolute asset paths that break this base.
- `pages` supplies the selected component and numbering. Sidebar labels and breadcrumb text come from the registry. No lesson-specific conditionals in `App.tsx` or `Sidebar.tsx`.
- Check the previous lesson’s hardcoded “Coming next” footer. Replace a stale teaser with a working link when the target is live. Use `pathFor` or existing shared navigation. Keep a genuinely unavailable destination as plain text. If extracting navigation, distinguish the next published page from the next planned lesson.
- Check the browser tab title. The original `index.html` names the first lesson. Use a shared route-aware title if the app still shows that title for every page. Keep this logic generic.

## 4. Compose the lesson

The following example shows wiring at the folder depth above. Fill in the substantive explanation, activity and practice before enabling it.

```tsx
import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import DeepDive from "../../../../components/learning/DeepDive"
import { questions } from "./questions"

export default function MeetJava(props: LessonProps) {
  return (
    <article className="meet-java">
      <LessonHeader
        {...props}
        introduction="Java is a programming language."
        description="Separate the language from the applications people build with it."
        duration={8}
      />
      <div className="lesson-content">
        {/* Teach the concept and add the interactive example here. */}
        {questions.map((question, index) => (
          <QuestionCard key={question.id} question={question} number={index + 1} />
        ))}
        <DeepDive title="Can one app use more than one language?">
          <p>A browser interface can use JavaScript while its server uses Java.</p>
        </DeepDive>
      </div>
    </article>
  )
}
```

**Check CSS ownership before reusing classes.** The first lesson currently owns generic styles such as `.lesson-content`, `.lesson-section` and `.deep-dive`. A lazy-loaded page can appear correct after visiting lesson one yet lack styles on direct entry. Move genuinely shared rules into a shared stylesheet imported once from the application entry point. Keep the robot shortcut, receipt and lesson-specific rules local. Scope new selectors under the lesson root. Test both pages after extraction.

Preserve the forest sidebar, DM Sans reading hierarchy, code font and landscape motion. Use meaningful animation, keyboard controls, visible focus, text feedback and reduced-motion styles. Keep essential actions available without hover. Do not add accounts, persistent progress, analytics, a Java execution service or paid infrastructure.

## 5. Model questions and interactions

Example `questions.ts` matching the current single-select contract.

```ts
import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [{
  id: "meet-java-language-vs-task",
  title: "Two different applications",
  description: "A ticket kiosk and a weather app are written in Java. Which fact follows?",
  hint: "Separate what the team wrote in from what the program does.",
  correctOptionId: "b",
  options: [
    { id: "a", text: "They perform the same task.",
      explanation: "Selling tickets and showing forecasts are different tasks." },
    { id: "b", text: "They use the same programming language.",
      explanation: "Java can express instructions for both tasks." },
    { id: "c", text: "They must run on the same device.",
      explanation: "The language alone does not identify the device." }
  ]
}]
```

Check unique question IDs per lesson, unique option IDs per question, one matching key and exactly one defensible answer. TypeScript cannot prove the answer is correct. Reuse `QuestionCard` for single-select. If the task genuinely requires multiple answers, define a distinct typed contract and renderer without breaking existing data.

For simulation work, separate pure state transitions from React rendering. Specify input, initial state, success, error, reset and replay. Clean up timers on pause, unmount and route change. Use local state. Show meaningful error recovery and equivalent text for visual state. Identify simulated traces honestly. Avoid adding global state, dependencies or abstractions for hypothetical future lessons.

## 6. Verify and hand off

1. Reapply the quality review. Cross-check every answer independently. Run safe, self-contained Java examples locally when the JDK is available. Compare expected and actual outputs including whitespace. Review intentional failures separately.
2. Run `npm run lint` and `npm run build` from the repository root. Use `npm ci` for a clean setup when needed. Inspect build output for lazy loading. Use existing tests if present. CI currently checks installation, linting, TypeScript and bundling. It does not establish teaching accuracy.
3. Run `npm run preview`. Paste the exact lesson route into a fresh browser tab before opening the first lesson. Refresh, navigate back and forward, verify numbering, active sidebar item, disabled entries, title, prior lesson and next links. Check narrow mobile and desktop widths.
4. Exercise a wrong answer, hint, retry, correct answer and explanation. Try lab success, invalid action, reset and replay. Navigate away during playback. Check keyboard-only use, reduced motion and console errors. For an outline-only addition verify it stays disabled and does not change the first published route.
5. Review `git status --short` and `git diff --check`. Keep unrelated edits out. Report changed paths, route, what the learner can now do, checks run, failures or unverified items, and the next registered topic. Do not claim browser checks from a successful build.
6. Follow the repository PR process. When registration, contracts or authoring conventions change, update this skill in the same change. Maintain educational standards in the companion skill rather than duplicating them here.
