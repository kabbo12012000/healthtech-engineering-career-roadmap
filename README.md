# HealthTech Engineering Career Roadmap

A static, browser-based dashboard for a 10-week healthcare technology and IT career preparation plan. It brings the weekly learning plan, technology tracker, project implementation plans, role mappings, portfolio review, and resource library into one responsive workspace.

## Objectives

- Turn the existing curriculum into an actionable, evidence-led study plan.
- Connect skills and prerequisites to projects and general job-role mappings.
- Track personal learning progress privately in the browser.
- Make the complete website and its learning content portable and easy to host.

## Features

- Ten weekly plans with learning objectives, prerequisites, exercises, deliverables, assessments, and linked resources.
- Eight project plans with implementation phases, testing and documentation checklists, and completion criteria.
- Technology proficiency guidance, status tracking, job-readiness self-assessment, and portfolio rubrics.
- Eight target role profiles with required/advantageous skills, prerequisite gaps, and linked exercise/project evidence; existing role mappings remain available.
- Editable, transparent role-readiness weights, plus tracked portfolio and application checklists.
- Technical interview practice grouped across Python, SQL, backend, Linux, FHIR, DICOM, PyTorch, Docker, and healthcare IT.
- A separate local German learning milestone tracker that does not count as a technical skill.
- Five technology learning statuses, including “Needs Revision,” with a focused revision queue.
- Private notes for technologies, weekly objectives, exercises, and projects.
- Explicit objective checkboxes, pending assessment reminders, and a recent bounded learning history.
- Recovery guidance for unfinished objectives from earlier weeks; unfinished work is never auto-completed.
- Keyboard-accessible search suggestions across weeks, technologies, projects and milestones, role skills, and resources, with direct navigation to matches.
- A task-first dashboard with the current week, next recommended action, prerequisite gate status, and next incomplete project milestone.
- Technology filtering and sorting, visible weekly workflow stages, and project dependency status.
- Responsive layout, light/dark appearance, task deferral, and skip/revisit controls.
- Version 3 JSON progress export, validated import with confirmation, and migration from version 1 and 2 backups.
- Static GitHub Pages deployment through GitHub Actions. No app dependencies, server, account, analytics, or paid service are required.

## Technology

- Semantic HTML
- CSS (responsive layout and light/dark themes)
- Vanilla JavaScript
- Browser `localStorage` for progress
- GitHub Actions and GitHub Pages for free static hosting

There is no package manager manifest, dependency installation, transpilation, or production build step.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml       # Build artifact and deploy on pushes to main
├── .gitignore
├── README.md
├── index.html               # Application shell and relative asset references
├── styles.css               # Dashboard styling and responsive breakpoints
├── app.js                   # Progress storage, interactions, and JSON backups
├── design.js                # Workspace views, dashboard metrics, and navigation
├── data.js                  # Weekly curriculum, projects, roles, and resources
├── audit-data.js            # Project detail, assessments, proficiency, and rubrics
└── tests/
    └── roadmap.test.js      # Curriculum, progress, backup, and navigation checks
```

All required curriculum is stored in the repository. Resource and reference URLs are external links; they need internet access and may change. The dashboard does not fetch curriculum from a remote service.

## Install and run locally

No dependencies need to be installed. Clone or download the repository, then either open `index.html` in a modern browser or serve the folder locally:

```bash
python -m http.server 8000
```

Visit <http://localhost:8000>. A static server is recommended because browser behavior for local files can vary.

## Build

There is no separate build command for this plain HTML/CSS/JavaScript project. The GitHub Actions workflow copies the six site files into `_site/` and publishes that static artifact.

To check the JavaScript syntax locally when Node.js is available:

```bash
node --check app.js
node --check data.js
node --check audit-data.js
node --check design.js
node --test
```

The deployment workflow runs these checks before uploading the Pages artifact. This validates curriculum references, completion gates, progress persistence and backups, and navigation targets; it is not a full cross-browser or end-to-end UI suite.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. This is a one-time repository setting.
3. The included `.github/workflows/deploy.yml` validates pull requests targeting `main`; pushes to `main` run validation and deployment. It can also be started manually from **Actions**.
4. Wait for the deployment workflow to finish, then open the Pages URL shown in the workflow or Pages settings.

The site uses relative asset URLs, so it works from a repository subpath without knowing the repository name in advance. A project site URL has this form:

```text
https://GITHUB_USERNAME.github.io/REPOSITORY_NAME/
```

GitHub Pages is static hosting; it does not provide a private database or synchronize browser progress across devices.

## Progress persistence and backups

- Checklists, objective completion, interview prompts, technology statuses, notes, self-assessment scores, portfolio ratings and evidence notes, learning history, role weights, German milestones, skipped/deferred tasks, theme, and the expanded week are saved in this browser's `localStorage`.
- A week is complete only after at least one project deliverable is checked and its self-assessment meets the curriculum's passing threshold. Opening a week or checking objectives alone does not pass its completion gate.
- Nothing is sent to GitHub or another server. Clearing browser data or changing browsers/devices can remove or hide that local progress.
- Role evidence indicators use editable weights for required skills, advantageous skills, and completed project evidence. The default is 70/20/10; the three values must total 100. These indicators are not hiring probabilities.
- Exported JSON uses `schemaVersion: 3` and includes notes, up to 50 recent activity events, role weights, and language milestones. Version 1 and 2 backups remain importable; newly introduced fields start at their defaults.
- Use the export/import controls in Settings to save or select a JSON backup. The app validates the format, supported fields, notes, history, language milestones, role weights, and progress values before showing a replacement confirmation. Invalid, unsupported, or unreadable files leave existing progress unchanged.
- Malformed local progress entries are skipped with a warning. If the stored JSON itself cannot be read, it is left untouched and saving stays blocked until a valid backup is imported or local progress is explicitly reset. Browser storage write failures are reported instead of being presented as successful saves.
- Keep exported files somewhere private if they contain personal notes. Do not commit them to the repository.

## Known limitations

- Progress is local to one browser profile and is not synchronized or backed up automatically.
- GitHub Pages cannot host a private backend or database for this app.
- External resources and vacancy examples may become unavailable or outdated. Verify requirements with the linked source; role scores are self-assessments, not hiring predictions.
- This is an educational roadmap. Use synthetic data for healthcare projects; the AI project is a research/educational prototype, not a clinical system.
- The site has no bundler or separate production build. Automated checks cover core data and progress behavior; browser layout and cross-browser behavior still need manual verification.

## Future development

- Add curriculum editing guidance or lightweight data validation scripts.
- Improve accessibility checks and document a repeatable release checklist.
- Add optional printable learning plans without introducing backend services or remote progress storage.
