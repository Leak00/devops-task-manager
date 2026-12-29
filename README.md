# DevOps Task Manager — CI/CD with GitHub Actions

A small React task-management application used to demonstrate Git workflow, automated quality checks, and continuous deployment to GitHub Pages.

## Features
- Add, complete, filter, and delete tasks
- Live task counts
- Input validation
- Responsive layout

## Technology
React, Vite, JavaScript, CSS, Vitest, React Testing Library, ESLint, GitHub Actions, GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Validate locally

```bash
npm run lint
npm test
npm run build
```

## Before first deployment
1. Create a GitHub repository (recommended name: `devops-task-manager`).
2. In `vite.config.js`, replace `/REPOSITORY_NAME/` with `/<your-exact-repository-name>/`. Keep `/` for a custom domain or user site repository.
3. Run `npm install` once to create `package-lock.json`, then commit both `package.json` and `package-lock.json`. GitHub Actions uses `npm ci`, which requires the lockfile.
4. Push the project to the `main` branch.
5. In GitHub repository Settings → Pages → Build and deployment, select **GitHub Actions**.
6. Check Actions. Deployment starts only after the quality job succeeds.

## CI/CD pipeline
`push to main / pull request → checkout → Node setup → npm ci → ESLint → Vitest → Vite build → upload artifact → deploy to GitHub Pages`.

Pull requests run quality checks but do not publish a deployment. A failing lint, test, or build step blocks deployment because the deploy job depends on the quality job.

## Security
The workflow grants only the permissions needed for reading repository contents and publishing Pages. Do not commit passwords, access tokens, or private keys. This static demonstration app does not require a deployment secret.

## Evidence to collect (do not fabricate)
- Commit history and contributors graph
- Pull request with review comments
- Branch protection settings
- Successful workflow run (green check)
- Deliberately failing test run (red X), followed by a corrected green run
- GitHub Pages deployed URL
- Release tag `v1.0.0` and `CHANGELOG.md`

## Team contribution
Use separate feature branches and real commits for each member. Do not create artificial commits or claim work that was not performed.
