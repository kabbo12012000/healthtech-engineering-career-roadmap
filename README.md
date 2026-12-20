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
- Search, responsive layout, light/dark appearance, task deferral, and skip/revisit controls.
- Versioned JSON progress export and validated import with confirmation before replacing saved progress.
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
├── app.js                   # Rendering, interaction, progress, and backups
├── data.js                  # Weekly curriculum, projects, roles, and resources
└── audit-data.js            # Project detail, assessments, proficiency, and rubrics
```

All required curriculum is stored in the repository. Resource and reference URLs are external links; they need internet access and may change. The dashboard does not fetch curriculum from a remote service.

## Install and run locally

No dependencies need to be installed. Clone or download the repository, then either open `index.html` in a modern browser or serve the folder locally:

```bash
python -m http.server 8000
```

Visit <http://localhost:8000>. A static server is recommended because browser behavior for local files can vary.

## Build

There is no separate build command for this plain HTML/CSS/JavaScript project. The GitHub Actions workflow copies the five site files into `_site/` and publishes that static artifact.

To check the JavaScript syntax locally when Node.js is available:

```bash
node --check app.js
node --check data.js
node --check audit-data.js
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. The included `.github/workflows/deploy.yml` enables GitHub Pages through its deployment token, runs on pushes to `main`, and can also be started manually from **Actions**.
3. If repository or organization policy prevents automatic enablement, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Wait for the deployment workflow to finish, then open the Pages URL shown in the workflow or Pages settings.

The site uses relative asset URLs, so it works from a repository subpath without knowing the repository name in advance. A project site URL has this form:

```text
https://GITHUB_USERNAME.github.io/REPOSITORY_NAME/
```

GitHub Pages is static hosting; it does not provide a private database or synchronize browser progress across devices.

## Progress persistence and backups

- Checklists, interview prompts, technology statuses, self-assessment scores, portfolio ratings and notes, skipped/deferred tasks, theme, and the expanded week are saved in this browser's `localStorage`.
- Nothing is sent to GitHub or another server. Clearing browser data or changing browsers/devices can remove or hide that local progress.
- Use the download icon to export a JSON backup. Exports include a `schemaVersion` so future formats can be distinguished.
- Use the upload icon to select a JSON backup. The app validates its format and values before showing a replacement confirmation. Invalid, unsupported, or unreadable files leave existing progress unchanged.
- Keep exported files somewhere private if they contain personal notes. Do not commit them to the repository.

## Known limitations

- Progress is local to one browser profile and is not synchronized or backed up automatically.
- GitHub Pages cannot host a private backend or database for this app.
- External resources and vacancy examples may become unavailable or outdated. Verify requirements with the linked source; role scores are self-assessments, not hiring predictions.
- This is an educational roadmap. Use synthetic data for healthcare projects; the AI project is a research/educational prototype, not a clinical system.
- The site has no automated test suite or build system; validate changes in a browser before release.

## Future development

- Add focused automated browser tests for core navigation, progress, and backup workflows.
- Add curriculum editing guidance or lightweight data validation scripts.
- Improve accessibility checks and document a repeatable release checklist.
- Add optional printable learning plans without introducing backend services or remote progress storage.
