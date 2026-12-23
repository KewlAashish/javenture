# Developing Javenture

[Repository](https://github.com/KewlAashish/javenture) · [Pull requests](https://github.com/KewlAashish/javenture/pulls) · [CI and deployment guide](DEPLOYMENT.md)

**One focused change, one short-lived branch, one pull request into `main`.** Everyone follows this process, including the owner. A branch lets you work independently. A pull request (PR) lets people review the difference before it goes live.

## 1. Set up once

Install Git and Node.js 24 with npm. Use a terminal such as PowerShell. If you already have the project, open its folder and skip cloning.

**Maintainer with write access** — Clone the shared repository.

```powershell
git clone https://github.com/KewlAashish/javenture.git
cd javenture
```

**External contributor** — Click **Fork** on GitHub to create your own copy. Replace YOUR_USERNAME below with your GitHub username.

```powershell
git clone https://github.com/YOUR_USERNAME/javenture.git
cd javenture
git remote add upstream https://github.com/KewlAashish/javenture.git
```

Run `git remote -v` to check the addresses. `origin` is where you cloned from and where you push your branch. For fork contributors, `upstream` points to the original repository.

## 2. Start each change from current main

Run `git status` first. If it shows unfinished work, save it on its own branch before switching. Run the following commands from the folder containing `package.json`.

```powershell
git switch main
git pull --ff-only origin main
```

**Using a fork?** Substitute `git pull --ff-only upstream main` for the pull command above. The `--ff-only` option stops if your local history has diverged. If that happens, inspect your local commits before proceeding.

Create a branch and start the app. This example changes the About page.

```powershell
git switch -c feature/about-page
npm ci
npm run dev
```

Open the local URL Vite prints, including `/javenture/`. Save edits to see updates. Use a second terminal for Git commands or press Ctrl+C to stop the server. Run `npm ci` on first setup and whenever the lockfile changes. It replaces installed dependencies.

## 3. Keep the change easy to review

- Use descriptive branch names such as `feature/strings-quiz`, `fix/mobile-menu`, `docs/deployment-guide` or `ci/build-checks`. These are conventions, not automated checks.
- Keep unrelated formatting, refactors and dependency upgrades in separate PRs.
- Keep Javenture frontend-only and free to use. Avoid accounts, per-user tracking and paid dependencies. Anything shipped to the browser is public. Never put credentials or private data in code, examples or screenshots.
- For lessons, use concepts already taught. Check Java examples, answer keys and explanations manually. Explain why distractors are wrong. Label simulated output clearly.
- When adding a package, use `npm install package-name` with the real name. Review and commit both dependency files. Leave `node_modules/`, `dist/` and local settings out of Git.
- If a workflow changes, update the [deployment guide](DEPLOYMENT.md) in the same PR.

## 4. Check your work before pushing

```powershell
npm run lint
npm run build
npm run preview
```

Run each command separately and fix any errors. Preview serves the last production build. Rebuild after editing to see newer changes. For UI changes, check desktop and narrow screens, keyboard navigation, links and browser console errors. For a quiz, try both correct and incorrect answers. For a documentation change, review the rendered Markdown and links.

## 5. Commit and push your branch

Replace the example file and message with your own. Repeat `git add` for any other intended files. Review the staged changes before committing.

```powershell
git status
git add src/App.tsx
git diff --staged
git commit -m "feat: Add the Javenture About page"
git push -u origin feature/about-page
```

`git add` selects changes. `git commit` saves them locally. `git push` sends them to GitHub. The first push uses `-u` to remember the remote branch. Future pushes on that branch need only `git push`.

## 6. Open and review the PR

Choose **Compare & pull request** on GitHub. Confirm the base is **KewlAashish/javenture → main** and the source is your feature branch. Review **Files changed** for accidental edits.

Use a short title such as **feat: Add the Javenture About page**. A useful PR description answers three questions.

- **Why?** What problem does this solve for a learner or maintainer?
- **What changed?** Mention relevant files or behavior and include screenshots for visual changes.
- **How was it checked?** List commands you actually ran, browser checks and anything still unverified.

Wait for **Javenture CI / Validate Application**. It checks installation, lint, TypeScript and the Vite build. It does not publish the site. If a check fails, inspect the first failed step, fix it locally, commit and push to the same branch. GitHub updates the existing PR and reruns validation.

If GitHub says your branch is behind, use **Update branch** when available. Resolve conflicts carefully and review the resulting changes. Address review comments and resolve completed conversations.

## 7. Merge and clean up

The maintainer reviews the final diff, verifies required checks and uses **Squash and merge**. This combines the branch’s commits into one commit on `main`. The solo-maintainer policy allows zero required approvals so the owner can merge their own PR. Outside contributors submit PRs through forks. Keep write access limited to trusted maintainers.

Direct pushes and force pushes to `main` are outside the project process. GitHub enforces merge restrictions through [repository rulesets](https://github.com/KewlAashish/javenture/settings/rules), separately from the workflow files.

After merge, the maintainer checks both production jobs and verifies the [live site](https://kewlaashish.github.io/javenture/). See [deployment troubleshooting](DEPLOYMENT.md) if either fails.

Return to `main` and synchronize. Fork users again substitute `upstream` in the pull command.

```powershell
git switch main
git pull --ff-only origin main
git fetch --prune
git status
```

Pruning removes stale references to deleted remote branches. Your local feature branch may remain after a squash merge. It is safe to leave it in place. Start the next change from updated `main`.
