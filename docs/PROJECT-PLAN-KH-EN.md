# Project Plan / ផែនការគម្រោង

## Project title / ចំណងជើង
**CI/CD for Automated Deployment with GitHub: A Case Study of DevOps Task Manager**  
**CI/CD សម្រាប់ការដាក់ឱ្យប្រើប្រាស់កម្មវិធីដោយស្វ័យប្រវត្តិតាមរយៈ GitHub៖ ករណីសិក្សា DevOps Task Manager**

## Abstract / សេចក្ដីសង្ខេប (draft)
This project develops a lightweight task-management web application and applies a GitHub-based CI/CD workflow to automate code validation, testing, building, and deployment. The proposed pipeline uses GitHub Actions, Node.js, ESLint, Vitest, and Vite, with GitHub Pages as the deployment target. Changes submitted through pull requests are checked before integration. Changes pushed to the main branch are deployed only after all quality checks pass. The project evaluates the workflow using execution status, test results, build outcome, and deployment availability. Final performance values and screenshots must be added after the workflow has actually been run.

គម្រោងនេះបង្កើតកម្មវិធីគ្រប់គ្រងកិច្ចការតាម Web និងអនុវត្ត CI/CD ដោយប្រើ GitHub ដើម្បីធ្វើស្វ័យប្រវត្តិកម្មលើការត្រួតពិនិត្យកូដ ការធ្វើតេស្ត ការបង្កើត Build និងការដាក់ឱ្យប្រើប្រាស់កម្មវិធី។ Pipeline ប្រើ GitHub Actions, Node.js, ESLint, Vitest និង Vite ហើយដាក់ឱ្យប្រើប្រាស់តាម GitHub Pages។ ការផ្លាស់ប្ដូរតាម Pull Request ត្រូវបានត្រួតពិនិត្យមុនពេលបញ្ចូលទៅ Branch ចម្បង។ ការដាក់ឱ្យប្រើប្រាស់ធ្វើឡើងក្រោយពេល Quality Checks ជោគជ័យ។ តម្លៃវាស់វែង និងរូបថតអេក្រង់ចុងក្រោយត្រូវបំពេញក្រោយពេលដំណើរការ Pipeline ពិតប្រាកដ។

## Chapter 1 — Introduction and Problem Analysis / ជំពូកទី១ — សេចក្ដីផ្ដើម និងការវិភាគបញ្ហា
### 1.1 Problem statement / បញ្ហាប្រឈម
Manual deployment can require repeated commands and human coordination. Inconsistent local environments may cause “works on my machine” problems. Manual testing can miss regressions, and an unverified change may reach users. The project addresses these risks by creating a repeatable automated validation and deployment process.

ការដាក់ឱ្យប្រើប្រាស់ដោយដៃអាចត្រូវការពាក្យបញ្ជាដដែលៗ និងការសម្របសម្រួលពីមនុស្ស។ បរិស្ថានអភិវឌ្ឍន៍មិនដូចគ្នាអាចបង្កបញ្ហា “works on my machine”។ ការធ្វើតេស្តដោយដៃអាចខកខានកំហុស ហើយកូដដែលមិនទាន់បានផ្ទៀងផ្ទាត់អាចត្រូវបានដាក់ឱ្យអ្នកប្រើប្រាស់ប្រើ។ គម្រោងនេះដោះស្រាយហានិភ័យទាំងនេះតាមរយៈដំណើរការត្រួតពិនិត្យ និងដាក់ឱ្យប្រើប្រាស់ដោយស្វ័យប្រវត្តិដែលអាចធ្វើឡើងម្ដងហើយម្ដងទៀត។

### 1.2 Objectives and scope / គោលបំណង និងវិសាលភាព
- Build a small React task manager.
- Manage source code using Git and GitHub branches and pull requests.
- Automate linting, testing, and production build using GitHub Actions.
- Deploy successful main-branch builds to GitHub Pages.
- Record real pipeline results and compare the manual and automated processes.

- បង្កើតកម្មវិធីគ្រប់គ្រងកិច្ចការតូចមួយដោយ React។
- គ្រប់គ្រង Source Code ដោយ Git និង GitHub Branches និង Pull Requests។
- ធ្វើស្វ័យប្រវត្តិកម្ម Lint, Test និង Production Build តាម GitHub Actions។
- ដាក់ឱ្យប្រើប្រាស់ Build ដែលជោគជ័យពី Main Branch តាម GitHub Pages។
- កត់ត្រាលទ្ធផល Pipeline ពិតប្រាកដ និងប្រៀបធៀបដំណើរការដោយដៃជាមួយដំណើរការស្វ័យប្រវត្តិ។

### 1.3 Infrastructure analysis / ការវិភាគហេដ្ឋារចនាសម្ព័ន្ធ
The development environment is a local Node.js environment. GitHub stores source code and pull-request history. GitHub-hosted runners execute the workflow in a clean Ubuntu environment. GitHub Pages serves the generated static `dist` files. This architecture is suitable for a static frontend and can be extended later with an API and managed hosting.

## Chapter 2 — Theory and technology selection / ជំពូកទី២ — ទ្រឹស្តី និងការជ្រើសរើសបច្ចេកវិទ្យា
### 2.1 DevOps and collaboration / DevOps និងការសហការ
DevOps encourages shared responsibility between development and operations, frequent integration, automation, feedback, and continuous improvement. Team members should use feature branches, meaningful commits, pull requests, and code review.

### 2.2 Git workflow and branching / Git Workflow និង Branching
Recommended branch pattern: `main`, `feature/<name>`, and `fix/<name>`. Use pull requests for review. Use `git rebase main` on a feature branch to replay local commits on the updated main history when appropriate. Resolve conflicts carefully, run tests, and push the updated branch. Do not force-push shared branches without team agreement.

### 2.3 CI/CD concepts / គោលការណ៍ CI/CD
Continuous Integration (CI) integrates and validates code frequently. Continuous Delivery keeps changes ready for release, usually with an approval step. Continuous Deployment automatically releases every change that passes the required checks. This project automates deployment from `main`; pull requests run checks without deployment.

### 2.4 Tool justification / មូលហេតុជ្រើសរើសឧបករណ៍
GitHub Actions is selected because the source repository and workflow configuration are hosted together. Jenkins is flexible but requires separate server administration. GitLab CI is a capable alternative but would require moving or mirroring the repository. Vite provides a static production build, Vitest and React Testing Library verify application behavior, and GitHub Pages hosts the static output.

## Chapter 3 — Architecture and pipeline / ជំពូកទី៣ — ស្ថាបត្យកម្ម និង CI/CD Pipeline
### 3.1 End-to-end flow / លំហូរចាប់ពីដើមដល់ចប់
`Developer → feature branch → Pull Request → GitHub Actions (lint/test/build) → review and merge → main branch → build artifact → GitHub Pages deployment`.

### 3.2 Git governance / ការគ្រប់គ្រង Git
Use branch naming conventions, Conventional Commit prefixes (`feat:`, `fix:`, `test:`, `docs:`, `ci:`), pull-request review, and branch protection on `main`. Require the quality workflow to pass before merging when repository settings permit.

### 3.3 Pipeline, error handling and security / Pipeline ការគ្រប់គ្រងកំហុស និងសុវត្ថិភាព
The workflow checks out source, installs the locked dependencies using `npm ci`, runs ESLint, executes Vitest, and builds the production files. Deployment depends on the quality job, so failed checks block release. The workflow uses minimal GitHub token permissions. This static app has no secret requirement; secrets must be introduced only if a future hosting provider needs credentials.

## Chapter 4 — Implementation and results / ជំពូកទី៤ — ការអនុវត្ត និងលទ្ធផល
### 4.1 Collaboration evidence / ភស្តុតាងការសហការ
Insert genuine screenshots of commits, contributors, pull requests, review comments, and GitHub Projects/Issues. Record each member's actual role and GitHub username.

### 4.2 Advanced Git / Git កម្រិតខ្ពស់
Demonstrate rebase on a feature branch and a controlled conflict-resolution exercise. Include terminal screenshots before and after resolution. Do not claim this evidence until the exercise has been performed.

### 4.3 CI/CD workflow / ដំណើរការ CI/CD
Show the actual `.github/workflows/ci-cd.yml`, a deliberately failing test run (Red X), the corrected successful run (Green Tick), and a successful deployment. The deploy job runs only after the quality job succeeds.

### 4.4 Results and evaluation / លទ្ធផល និងការវាយតម្លៃ
Complete this table from actual GitHub Actions runs:

| Metric | Manual baseline | CI/CD result | Evidence |
|---|---:|---:|---|
| Validation duration | [measure] | [measure] | Actions run timestamps |
| Test outcome | [record] | [record] | Test log |
| Build outcome | [record] | [record] | Build log |
| Deployment duration | [measure] | [measure] | Deployment log |
| Deployment availability | [verify] | [verify] | Live URL check |

Do not invent DORA metrics or performance improvements. Collect deployment frequency, lead time for changes, change failure rate, and time to restore service only when enough real project history exists.

## Chapter 5 — Conclusion and recommendations / ជំពូកទី៥ — សេចក្ដីសន្និដ្ឋាន និងអនុសាសន៍
The expected contribution is a repeatable workflow that catches common code-quality and test failures before deployment. Final conclusions must be based on the measured results. Future work may add monitoring, logging, security scanning, preview environments, and a rollback strategy.

## References / ឯកសារយោង
- GitHub Docs, “Understanding GitHub Actions”: https://docs.github.com/en/actions/about-github-actions
- GitHub Docs, “Deploying to GitHub Pages”: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Git documentation: https://git-scm.com/doc
- React documentation: https://react.dev/learn
- Vite documentation: https://vite.dev/guide/
- Vitest documentation: https://vitest.dev/guide/

## Appendix / ឧបសម្ព័ន្ធ
Attach the workflow YAML, relevant source files, test output, screenshots, repository URL, deployed URL, release tag, and team contribution records.
