# How Javenture gets published

[Live website](https://kewlaashish.github.io/javenture/) · [Workflow runs](https://github.com/KewlAashish/javenture/actions) · [Development guide](DEVELOPMENT.md)

**Open a pull request to check your work. Merge it into `main` to publish it.** A green pull request tells you the proposed change passed validation. To confirm it reached readers, check the separate deployment run and visit the website.

Imagine fixing a typo in the About page. Saving the file changes your local preview. Committing records a snapshot on your computer. Pushing your feature branch sends that snapshot to GitHub. Visitors still see the old text until the change reaches `main` and GitHub Pages publishes the new build.

## 1. What runs and when?

GitHub Actions follows instructions in YAML files called **workflows**. Each execution is a **run**. A run contains **jobs**, each running on a temporary computer called a **runner**. A job performs its **steps** in order.

| What you do | Javenture CI | Deploy Javenture |
| --- | --- | --- |
| Save, commit or run a local build | No | No |
| Push a feature branch before opening a PR | No | No |
| Open or reopen a PR targeting `main` | Validate | No |
| Push another commit to that open PR | Validate again | No |
| Comment, approve or close without merging | No | No |
| Merge the PR into `main` | No new PR check | Build, then deploy |
| Manually run Deploy Javenture on `main` | No | Build, then deploy |
| Manually select a different branch | No | Both jobs skip |

The PR filter looks at the **destination** branch. The deployment trigger watches **pushes to main**. Merging creates such a push. Branch protection enforces the PR route. A direct push that bypassed protection would also trigger deployment. Neither workflow filters by file path, so even a documentation-only PR follows this process.

## 2. What does the PR check actually test?

[ci.yml](../.github/workflows/ci.yml) defines one job, **Validate Application**. CI means continuous integration. GitHub checks whether the proposed change works with the target branch before you merge it.

| Step | What happens | What can go wrong |
| --- | --- | --- |
| Checkout repository | Copies the proposed project into a fresh Ubuntu runner. | A merge conflict can prevent the PR workflow from starting. |
| Setup Node.js | Selects Node 24 and caches npm downloads to speed up installs. | A missing lockfile can break cache setup. |
| Install dependencies | `npm ci` installs the versions recorded in `package-lock.json`. | If the lockfile disagrees with `package.json`, installation fails. |
| Lint application | `npm run lint` runs Oxlint to find suspicious code. | Calling a React Hook conditionally is configured as an error. |
| Build application | `npm run build` runs TypeScript checks and then creates the production site. | A type mismatch or missing import can stop the build. |

The [npm scripts](../package.json) define the commands. In `tsc -b && vite build`, the `&&` means Vite runs only if TypeScript succeeds. The [lint configuration](../.oxlintrc.json) also warns about certain non-component exports. A warning alone does not fail the current lint command.

**What green means today:** installation, linting, TypeScript and bundling succeeded. There are no automated unit, browser, accessibility, Java compilation or puzzle-answer tests in these workflows. A wrong answer key or broken mobile layout can pass. Check changed pages yourself.

The PR job has read-only repository access. A newer run for the same PR cancels the older one. Separate PRs can run independently. The required check to look for is **Javenture CI / Validate Application**.

## 3. What happens after merge?

[deploy.yml](../.github/workflows/deploy.yml) defines two jobs. Open [the first split-job run for PR #2](https://github.com/KewlAashish/javenture/actions/runs/51412105076) to compare the steps below with a real run.

### Job 1 — Build Application

1. Check out the exact commit that reached `main` on a fresh Ubuntu runner.
2. Set up Node 24, install dependencies with `npm ci`, lint and build again. This verifies the actual merged code. The temporary PR build is never published.
3. Vite writes the finished HTML, JavaScript, CSS and assets into `dist/`. The [Vite base path](../vite.config.ts) is `/javenture/` because the site lives under that URL. A wrong base can cause missing scripts and a blank page.
4. Configure GitHub Pages reads the repository’s Pages settings. The repository uses **Settings → Pages → Source → GitHub Actions**.
5. Upload production build packages `dist/` as a **workflow artifact** named `github-pages`. An artifact is a saved bundle of files that another job can use.

This job can read repository contents and Pages settings. It has no permission to publish. You never need to commit `dist/`.

### Job 2 — Deploy to Production

The two runners have separate filesystems. **`needs: build` controls when deployment starts. The artifact carries the files across.** If the build fails, deployment skips.

The deploy job runs only on `main`. It uses the `github-pages` environment and asks GitHub Pages to publish the artifact named `github-pages` from this run. The environment records where the site was deployed. The artifact holds what was deployed.

Only this job gets `pages: write` to publish and `id-token: write` to request a short-lived identity token. It does not install packages or rebuild the site. GitHub Pages serves the static files. No Node server runs in production.

Deployment runs share a concurrency group per branch. A new push leaves the active deployment running. GitHub can replace an older pending run with a newer one, so check the commit shown on the latest run.

## 4. Publish, verify or retry

**Normal release.** Follow the [development guide](DEVELOPMENT.md) and squash merge the PR. Open [Deploy Javenture](https://github.com/KewlAashish/javenture/actions/workflows/deploy.yml). Match the short commit ID to the merged commit on `main`. Check both jobs, open the live site and exercise the change.

**Publish current main again.** On the same workflow page choose **Run workflow → main → Run workflow**. This manual trigger is called `workflow_dispatch`. It builds the code on GitHub. Unpushed local edits stay on your computer.

**Retry a failed run.** Open that run and expand the first red step. Re-running it targets the original commit. Check whether a newer commit is already live before retrying an older deployment.

| Symptom | First action |
| --- | --- |
| PR check failed | Run the failed command locally. Fix it and push to the same PR branch. |
| Build failed and deploy skipped | Fix the first build error through a new PR. No new files were published by this run. |
| No artifact named `github-pages` | Check the upload log for a successful upload and matching name. If the artifact is available, retry the failed deploy job. If missing or expired, start a fresh run on `main` to rebuild it. |
| Deployment denied | Check the selected branch, Pages source, environment restrictions and deploy permissions before changing settings. |
| Both jobs green but page looks wrong | Check the commit ID, hard-refresh and inspect browser Network errors for missing assets under `/javenture/`. |

If a published change breaks the site, open the merged PR and use **Revert** if available. Review the resulting PR, let CI run and merge the fix. Avoid force-pushing shared history.

## Where to look next

[GitHub PR event triggers](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request) · [GitHub Pages deployment action](https://github.com/actions/deploy-pages) · [Vite on GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)
