const DESIGN_VIEWS = {
  overview: 'Dashboard',
  weeks: 'Weekly roadmap',
  skills: 'Technology tracker',
  projects: 'Project roadmap',
  resources: 'Learning resources',
  readiness: 'Job readiness',
  portfolio: 'Portfolio review',
  analytics: 'Progress & analytics',
  settings: 'Settings'
};

const DESIGN_PREP_ITEMS = [
  'Prepare a five-minute software project walkthrough.',
  'Explain an AI research project, evaluation and limitations.',
  'Review Python, SQL, HTTP, testing, FHIR and Linux fundamentals.',
  'Prepare STAR examples for collaboration, debugging and learning.',
  'Prepare questions about supervision, data access and team workflow.',
  'Check current official Austrian student employment requirements.'
];

const READINESS_INTERVIEW_GROUPS = [
  ['Python', ['How would you structure a small Python package for maintainability?', 'When would you use a dataclass or composition?', 'How do you test malformed input and make errors actionable?']],
  ['SQL', ['How do primary keys, foreign keys, and constraints protect data?', 'When can an index help, and what does it cost?', 'How do transactions and parameterized queries reduce common data errors?']],
  ['Backend development', ['How do you choose HTTP methods and status codes for an API?', 'How do request validation and response schemas help an API boundary?', 'How would you test authentication, error paths, and database behavior?']],
  ['Linux', ['How would you investigate a process that exits unexpectedly?', 'How do pipes, exit codes, and logs help debug a script?', 'What precautions do you take when using SSH keys on a shared system?']],
  ['FHIR', ['What is a FHIR resource and how do references connect resources?', 'Why must an implementation state its FHIR version and supported scope?', 'How would you test a limited mapping without claiming full conformance?']],
  ['DICOM', ['What are the Study, Series, and Instance levels?', 'Why is removing a patient name not sufficient to establish de-identification?', 'How would you safely handle missing tags and avoid logging identifying metadata?']],
  ['PyTorch', ['Why use model.eval() and inference_mode() for inference?', 'How do you ensure serving preprocessing matches model evaluation?', 'What do a model score and confidence value not establish?']],
  ['Docker', ['What is the difference between an image and a container?', 'When would you use a volume, and how should local data be reset safely?', 'How would you debug a service that starts and then exits?']],
  ['Healthcare IT', ['What is the difference between an EHR/HIS, PACS, and RIS at a workflow level?', 'How would you minimize data and restrict access in a learning prototype?', 'How do you explain interoperability limitations to a non-technical stakeholder?']]
];
const READINESS_PORTFOLIO_ITEMS = [
  ['portfolio-repository', 'Publish the project repository with a clear, reviewable history.'],
  ['portfolio-readme', 'Write a README with purpose, setup, usage, tests, and limitations.'],
  ['portfolio-documentation', 'Document data contracts, decisions, and known constraints.'],
  ['portfolio-architecture', 'Add an architecture or data-flow diagram that matches the implementation.'],
  ['portfolio-tests', 'Include runnable tests and report what they cover.'],
  ['portfolio-deployment', 'Document a reproducible deployment or local run path and its boundaries.'],
  ['portfolio-screenshots', 'Capture genuine demonstration screenshots or state why none are needed.']
];
const READINESS_APPLICATION_ITEMS = [
  ['application-cv', 'Prepare a concise CV with evidence-backed claims.'],
  ['application-github', 'Curate the GitHub profile and pin relevant, runnable repositories.'],
  ['application-linkedin', 'Review the LinkedIn profile for consistency with the CV and portfolio.'],
  ['application-interview', 'Practice technical questions and a project walkthrough.'],
  ['application-documents', 'Prepare role-specific application documents and check the posting instructions.']
];
const READINESS_LANGUAGE_ITEMS = [
  ['german-a1-foundation', 'A1 · Introduce yourself and describe basic personal or study details.'],
  ['german-a1-daily', 'A1 · Handle simple everyday exchanges and ask for repetition or clarification.'],
  ['german-a2-workplace', 'A2 · Follow routine messages and discuss familiar study or workplace logistics.'],
  ['german-b1-professional', 'B1 goal · Explain a familiar task or project and discuss a straightforward issue.']
];

const DESIGN_ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M5 4.5h14v16H6.5A2.5 2.5 0 0 1 4 18V6a1.5 1.5 0 0 1 1-1.5z"/><path d="M4.5 17.5A2.5 2.5 0 0 1 7 15h12M8 8h7M8 11h7"/>',
  folder: '<path d="M4 7h6l2 2h8v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 7V5a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M4 20V4M4 20h17M8 16v-5M13 16V7M18 16v-8"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z"/>',
  link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 19.2l1.7-1.7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.2.9-1.2 2.1-1.5-.6a8 8 0 0 1-1.5.9l-.2 1.6h-2.5l-.2-1.6a8 8 0 0 1-1.5-.9l-1.5.6-1.2-2.1 1.2-.9a7 7 0 0 1 0-1.8l-1.2-.9 1.2-2.1 1.5.6a8 8 0 0 1 1.5-.9l.2-1.6h2.5l.2 1.6a8 8 0 0 1 1.5.9l1.5-.6 1.2 2.1-1.2.9a7 7 0 0 1 0 1.8z" transform="translate(-1 -1) scale(.96)"/>'
};

const designSvg = (name, className = 'icon') => `<svg class="${className}" aria-hidden="true" viewBox="0 0 24 24">${DESIGN_ICONS[name] || DESIGN_ICONS.spark}</svg>`;
const designBadge = (label, className = '') => `<span class="tag ${className}">${esc(label)}</span>`;
const designHeader = (eyebrow, title, description, meta = '') => `
  <div class="page-heading">
    <div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>
    ${meta ? `<span class="page-meta">${meta}</span>` : ''}
  </div>`;
const designSectionHeader = (title, description = '', action = '') => `
  <div class="section-heading"><div><h2>${title}</h2>${description ? `<p>${description}</p>` : ''}</div>${action}</div>`;
const completedCheck = (group, id) => Boolean(S[group] && S[group][id]);
const designTask = (group, id, label) => cb(group, id, label);
const technologyByName = name => curriculum.technologies.find(item => item.name === name);
let designSkillCategoryOrder = [];
let designSkillGroups = new Map();
let designSearchItems = [];
let designSearchActiveIndex = -1;
const designNoteTimers = new Map();
const designProjectKeys = project => [
  ...project.phases.map((_, index) => `${project.id}-phase-${index}`),
  ...project.testing.map((_, index) => `${project.id}-test-${index}`),
  ...project.docs.map((_, index) => `${project.id}-doc-${index}`),
  ...project.repo.map((_, index) => `${project.id}-repo-${index}`)
];
const designWeekKeys = week => [
  ...week.objectives.map((_, index) => `w${week.n}-o${index}`),
  ...week.exercises.map((_, index) => `w${week.n}-e${index}`),
  ...week.deliverables.map((_, index) => `w${week.n}-d${index}`),
  `w${week.n}-challenge`
];
const designNoteField = (key, label) => {
  const value = typeof S.notes[key] === 'string' ? S.notes[key] : '';
  return `<label class="learning-note"><span>${esc(label)}</span><textarea data-note="${esc(key)}" maxlength="2000" rows="2" placeholder="Add a private note (saved in this browser)">${esc(value)}</textarea><small data-note-status="${esc(key)}" aria-live="polite">${value ? 'Saved locally' : ''}</small></label>`;
};

function designMetrics() {
  refreshGates();
  const weeks = curriculum.weeks;
  const completedWeeks = weeks.filter(week => S.checks[`week-done-${week.n}`]).length;
  const currentWeek = weeks.find(week => !S.checks[`week-done-${week.n}`]) || weeks[weeks.length - 1];
  const weekHours = weeks.reduce((total, week) => total + week.hours, 0);
  const remainingHours = weeks.filter(week => !S.checks[`week-done-${week.n}`]).reduce((total, week) => total + week.hours, 0);
  const weekCheckIds = weeks.flatMap(week => designWeekKeys(week));
  const interviewIds = weeks.flatMap(week => week.interview.map((_, index) => `w${week.n}-i${index}`));
  const projectKeys = curriculum.projects.flatMap(project => designProjectKeys(project));
  const checkIds = [...weekCheckIds, ...projectKeys];
  const prepIds = DESIGN_PREP_ITEMS.map((_, index) => `prep${index}`);
  const rubricCount = curriculum.finalPortfolio.reduce((total, item) => total + item.criteria.length, 0);
  const checkedTasks = checkIds.filter(id => completedCheck('checks', id)).length;
  const preparedPrompts = [...interviewIds, ...prepIds].filter(id => completedCheck('interview', id)).length;
  const completedTechnologies = curriculum.technologies.filter(item => S.tech[item.id] === 'Completed').length;
  const passedAssessments = weeks.filter(week => Number(S.scores[week.n] || 0) >= week.assessment.passScore).length;
  const reviewedCriteria = Object.entries(S.rubric).filter(([key, value]) => !key.startsWith('note-') && typeof value === 'number' && value > 0).length;
  const completedItems = checkedTasks + preparedPrompts + completedTechnologies + passedAssessments + reviewedCriteria;
  const totalItems = checkIds.length + interviewIds.length + prepIds.length + curriculum.technologies.length + weeks.length + rubricCount;
  const projectStates = curriculum.projects.map(project => {
    const keys = designProjectKeys(project);
    const completed = keys.filter(key => completedCheck('checks', key)).length;
    return { project, keys, completed, total: keys.length, done: keys.length > 0 && completed === keys.length };
  });
  const skillCounts = Object.fromEntries(['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed'].map(status => [
    status,
    curriculum.technologies.filter(item => (S.tech[item.id] || 'Not Started') === status).length
  ]));
  return {
    weeks, completedWeeks, currentWeek, weekHours, remainingHours,
    percentage: totalItems ? Math.round((completedItems / totalItems) * 100) : 0,
    completedItems, totalItems, checkedTasks, preparedPrompts, completedTechnologies,
    passedAssessments, reviewedCriteria, rubricCount, projectStates, skillCounts,
    completedProjects: projectStates.filter(state => state.done).length,
    currentWeekTaskIds: designWeekKeys(currentWeek),
    currentWeekTasksDone: designWeekKeys(currentWeek).filter(id => completedCheck('checks', id)).length
  };
}

function displayTechnologyCategory(item) {
  if (['DICOM & pydicom', 'PACS & RIS'].includes(item.name)) return 'Medical Imaging';
  if (item.category === 'Core engineering') return 'Python & Software Engineering';
  if (item.category === 'Backend') return 'Backend Development';
  if (item.category === 'Data') return 'Databases & SQL';
  if (item.category === 'Infrastructure' || item.category === 'Deployment') return 'Linux & DevOps';
  if (item.category === 'Healthcare') return 'Healthcare Interoperability';
  if (item.category === 'AI engineering') return 'Medical AI & Deep Learning';
  if (item.category === 'Research infrastructure') return 'Research Infrastructure';
  return item.category;
}

function designWeekStatus(week, metrics) {
  if (S.checks[`week-done-${week.n}`]) return 'complete';
  const delayed = Object.entries(S.deferred).some(([id, due]) =>
    Number(due) <= week.n && !completedCheck('checks', id) && Number(S.taskWeeks[id] || week.n) <= week.n
  );
  if (delayed) return 'delayed';
  if (week.n === metrics.currentWeek.n) return 'current';
  if (week.n > 1 && !S.checks[`week-done-${week.n - 1}`]) return 'blocked';
  return 'upcoming';
}

function designWeekPrerequisite(week) {
  if (week.n === 1) return { text: week.prereq, label: 'Background knowledge · self-check', state: 'assumed' };
  const previous = week.n - 1;
  const complete = Boolean(S.checks[`week-done-${previous}`]);
  return {
    text: `Week ${previous} completion gate`,
    label: complete ? `Week ${previous} passed` : `Week ${previous} not passed`,
    state: complete ? 'complete' : 'blocked'
  };
}

function designProjectDependencies(project, projectStates) {
  const ids = [...new Set(project.deps.match(/\bP\d+\b/g) || [])];
  return ids.map(id => projectStates.find(state => state.project.id === id)).filter(Boolean);
}

function designSkillEvidence(name) {
  const technology = technologyByName(name);
  if (!technology) return null;
  const week = curriculum.weeks.find(item => item.n === technology.week);
  const skillIndex = Math.max(0, week?.tech.indexOf(name) || 0);
  const exercise = week?.exercises[skillIndex % Math.max(week.exercises.length, 1)];
  const projectId = technology.project.match(/P\d+/)?.[0];
  const project = curriculum.projects.find(item => item.id === projectId) ||
    curriculum.projects.find(item => item.tech.some(skill => skill === name));
  return { technology, week, exercise, project, milestone: project?.phases[0] };
}

function designNextProjectMilestone(state) {
  if (!state) return null;
  const project = state.project;
  const groups = [
    ['phases', project.phases, index => `${project.id}-phase-${index}`],
    ['testing', project.testing, index => `${project.id}-test-${index}`],
    ['documentation', project.docs, index => `${project.id}-doc-${index}`],
    ['deliverables', project.repo, index => `${project.id}-repo-${index}`]
  ];
  for (const [stage, items, keyFor] of groups) {
    const index = items.findIndex((_, itemIndex) => !completedCheck('checks', keyFor(itemIndex)));
    if (index >= 0) return { stage, text: items[index], key: keyFor(index) };
  }
  return null;
}

function designNextWeekAction(week) {
  const objective = week.objectives.findIndex((_, index) => !completedCheck('checks', `w${week.n}-o${index}`));
  if (objective >= 0) return { stage: 'Learn', text: week.objectives[objective], phase: 'learn' };
  const exercise = week.exercises.findIndex((_, index) => !completedCheck('checks', `w${week.n}-e${index}`));
  if (exercise >= 0) return { stage: 'Practice', text: week.exercises[exercise], phase: 'practice' };
  if (!completedCheck('checks', `w${week.n}-challenge`)) {
    return { stage: 'Practice', text: 'Attempt the week mini challenge and record your result.', phase: 'challenge' };
  }
  const interview = week.interview.findIndex((_, index) => !completedCheck('interview', `w${week.n}-i${index}`));
  if (interview >= 0) return { stage: 'Review', text: week.interview[interview], phase: 'review' };
  const deliverable = week.deliverables.findIndex((_, index) => !completedCheck('checks', `w${week.n}-d${index}`));
  if (deliverable >= 0) return { stage: 'Complete', text: week.deliverables[deliverable], phase: 'deliverables' };
  if (Number(S.scores[week.n] || 0) < week.assessment.passScore) {
    return { stage: 'Complete', text: `Record your self-assessment (minimum ${week.assessment.passScore}/5).`, phase: 'complete' };
  }
  return { stage: 'Review', text: 'Review the week and prepare to continue.', phase: 'review' };
}

function projectSearchItems() {
  return curriculum.projects.flatMap(project => [
    { type: 'project', id: project.id, label: project.name, detail: `${project.id} · Project roadmap`, searchable: `${project.name} ${project.objective} ${project.purpose} ${project.tech.join(' ')} ${project.phases.join(' ')} ${project.milestones.join(' ')}` },
    ...project.milestones.map((milestone, index) => ({ type: 'project', id: project.id, label: milestone, detail: `${project.id} · ${project.name} · milestone`, searchable: milestone }))
  ]);
}

function designProjectStatus(state) {
  if (state.done) return 'Complete';
  if (state.completed) return 'In progress';
  return 'Not started';
}

function linkedProjectWeeks(project) {
  return [...new Set((project.weeks.match(/\d+/g) || []).map(Number))]
    .filter(number => number >= 1 && number <= curriculum.weeks.length)
    .sort((a, b) => a - b);
}

function projectRoles(projectId) {
  return curriculum.roles.filter(role => role.projects.includes(projectId)).map(role => role.name);
}

function roleAssessment(role, projectStates) {
  const weights = S.roleWeights || { required: 70, advantageous: 20, projects: 10 };
  const mandatory = role.mandatory.map(name => ({ name, technology: technologyByName(name) }));
  const advantageous = role.advantageous.map(name => ({ name, technology: technologyByName(name) }));
  const mandatoryCompleted = mandatory.filter(item => item.technology && S.tech[item.technology.id] === 'Completed').length;
  const advantageousCompleted = advantageous.filter(item => item.technology && S.tech[item.technology.id] === 'Completed').length;
  const evidenceProjects = role.projects.map(id => projectStates.find(item => item.project.id === id)).filter(Boolean);
  const projectsCompleted = evidenceProjects.filter(item => item.done).length;
  const score = Math.round(
    (mandatory.length ? mandatoryCompleted / mandatory.length * weights.required : 0) +
    (advantageous.length ? advantageousCompleted / advantageous.length * weights.advantageous : 0) +
    (evidenceProjects.length ? projectsCompleted / evidenceProjects.length * weights.projects : 0)
  );
  const gaps = mandatory.filter(item => item.technology && S.tech[item.technology.id] !== 'Completed');
  const prerequisiteGaps = [...new Map(gaps
    .map(item => item.technology)
    .filter(item => item && item.week > 1 && !S.checks[`week-done-${item.week - 1}`])
    .map(item => [item.week - 1, item.week - 1])).values()];
  const nextProject = evidenceProjects.find(item => !item.done);
  const projectPrerequisites = [...new Map(evidenceProjects
    .filter(item => !item.done)
    .flatMap(item => designProjectDependencies(item.project, projectStates))
    .filter(item => !item.done)
    .map(item => [item.project.id, item])).values()];
  const unmappedSkills = [...mandatory, ...advantageous].filter(item => !item.technology);
  return { mandatory, advantageous, mandatoryCompleted, advantageousCompleted, evidenceProjects, projectsCompleted, score, gaps, prerequisiteGaps, projectPrerequisites, unmappedSkills, nextProject, weights };
}

function designReadinessCheck(group, id, label) {
  const checked = Boolean(S[group]?.[id]);
  return `<label class="readiness-check"><input type="checkbox" data-g="${group}" data-id="${id}" ${checked ? 'checked' : ''}><span>${esc(label)}</span></label>`;
}

function designRoleSkillRows(items, kind) {
  return items.map(item => {
    const evidence = designSkillEvidence(item.name);
    const status = item.technology ? S.tech[item.technology.id] || 'Not Started' : 'Unmapped';
    return `<li class="role-skill-row">
      <div class="role-skill-name"><b>${esc(item.name)}</b>${designBadge(kind, kind === 'Required' ? 'status-current' : 'status-upcoming')}</div>
      <small>${esc(status)}</small>
      ${evidence ? `<p>Practice: Week ${evidence.week.n} · ${esc(evidence.exercise || evidence.week.title)}</p><p>Project: ${esc(evidence.project?.id || 'Choose a relevant project')}${evidence.milestone ? ` · ${esc(evidence.milestone)}` : ''}</p>
        <div class="role-evidence-actions"><button type="button" class="text-btn" data-open-technology="${esc(item.technology.id)}">Skill tracker</button><button type="button" class="text-btn" data-open-week="${evidence.week.n}" data-open-phase="practice">Week ${evidence.week.n} exercise</button>${evidence.project ? `<button type="button" class="text-btn" data-open-project="${esc(evidence.project.id)}">Project ${esc(evidence.project.id)}</button>` : ''}</div>` : '<p>No technology mapping exists yet; edit this role mapping in audit-data.js.</p>'}
    </li>`;
  }).join('');
}

function designRoleCard(role, projectStates) {
  const assessment = roleAssessment(role, projectStates);
  const incompleteProjects = assessment.evidenceProjects.filter(item => !item.done);
  const nextAction = assessment.gaps[0]
    ? `Advance ${assessment.gaps[0].name} in the technology tracker.`
    : assessment.nextProject
      ? `Continue ${assessment.nextProject.project.name} and complete its required checklist.`
      : 'Review your evidence against a current role description.';
  return `<article class="readiness-card panel" data-role="${esc(role.name)}">
    <div class="role-card-top"><div class="eyebrow">${role.target ? 'TARGET ROLE' : 'ADDITIONAL ROLE PROFILE'}</div><h3>${esc(role.name)}</h3></div>
    <div class="readiness-progress"><span>Evidence indicator · not an employment probability</span><b>${assessment.score}%</b></div>
    <div class="progress-track"><i style="width:${assessment.score}%"></i></div>
    <p class="role-score-breakdown">Required ${assessment.mandatoryCompleted}/${assessment.mandatory.length} · Advantageous ${assessment.advantageousCompleted}/${assessment.advantageous.length} · Projects ${assessment.projectsCompleted}/${assessment.evidenceProjects.length}</p>
    <div class="detail-block"><h4>Skill-to-role map and evidence</h4>
      <details class="role-skill-details"><summary>Required skills (${assessment.mandatory.length})</summary><ul class="role-skill-list">${designRoleSkillRows(assessment.mandatory, 'Required')}</ul></details>
      <details class="role-skill-details"><summary>Advantageous skills (${assessment.advantageous.length})</summary><ul class="role-skill-list">${designRoleSkillRows(assessment.advantageous, 'Advantageous')}</ul></details>
    </div>
    <div class="role-gap-list"><b>Current gaps</b>
      ${assessment.gaps.length ? `<p>Required skills not marked Completed: ${assessment.gaps.map(item => esc(item.name)).join(', ')}.</p>` : '<p>All mapped required skills are marked Completed.</p>'}
      ${assessment.prerequisiteGaps.length ? `<p>Incomplete learning prerequisites: ${assessment.prerequisiteGaps.map(week => `Week ${week}`).join(', ')}.</p>` : ''}
      ${assessment.projectPrerequisites.length ? `<p>Incomplete project prerequisites: ${assessment.projectPrerequisites.map(item => `<button type="button" class="text-btn" data-open-project="${esc(item.project.id)}">${esc(item.project.id)} · ${esc(designProjectStatus(item))}</button>`).join(' · ')}</p>` : ''}
      ${incompleteProjects.length ? `<p>Project evidence still in progress: ${incompleteProjects.map(item => `<button type="button" class="text-btn" data-open-project="${esc(item.project.id)}">${esc(item.project.id)} · ${item.completed}/${item.total}</button>`).join(' · ')}</p>` : '<p>All mapped project checklists are complete.</p>'}
      ${assessment.unmappedSkills.length ? `<p>Unmapped skills: ${assessment.unmappedSkills.map(item => esc(item.name)).join(', ')}.</p>` : ''}
    </div>
    <p><b>Suggested next step:</b> ${esc(nextAction)}</p>
    <p class="sub">${esc(role.evidence || 'General skills hypothesis. Compare against the actual vacancy before applying.')}</p>
  </article>`;
}

window.overview = function overview() {
  const metrics = designMetrics();
  const current = metrics.currentWeek;
  const roadmapComplete = metrics.completedWeeks === metrics.weeks.length;
  const prerequisite = designWeekPrerequisite(current);
  const checked = metrics.currentWeekTasksDone;
  const taskTotal = metrics.currentWeekTaskIds.length;
  const weekPercent = taskTotal ? Math.round(checked / taskTotal * 100) : 0;
  const nextProjectState = metrics.projectStates
    .filter(state => !state.done)
    .sort((a, b) => {
      const aWeek = linkedProjectWeeks(a.project)[0] || 99;
      const bWeek = linkedProjectWeeks(b.project)[0] || 99;
      const aPriority = aWeek <= current.n ? 0 : 1;
      const bPriority = bWeek <= current.n ? 0 : 1;
      return aPriority - bPriority || aWeek - bWeek;
    })[0];
  const project = nextProjectState && nextProjectState.project;
  const projectMilestone = designNextProjectMilestone(nextProjectState);
  const projectWeeks = project ? linkedProjectWeeks(project) : [];
  const projectStudyHours = projectWeeks.reduce((total, number) => total + (curriculum.weeks.find(week => week.n === number)?.hours || 0), 0);
  const projectDependencies = project ? designProjectDependencies(project, metrics.projectStates) : [];
  const incompleteDependencies = projectDependencies.filter(state => !state.done);
  const overdueTasks = Object.entries(S.deferred).filter(([id, due]) =>
    Number(due) <= current.n && !completedCheck('checks', id)
  );
  const overdueObjectives = curriculum.weeks.filter(week => week.n < current.n).flatMap(week =>
    week.objectives.flatMap((text, index) => {
      const id = `w${week.n}-o${index}`;
      return completedCheck('checks', id) ? [] : [{ id, week: week.n, text }];
    })
  );
  const skippedTasks = Object.entries(S.skipped);
  const statusLabels = ['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed'];
  const revisionTopics = curriculum.technologies.filter(item => S.tech[item.id] === 'Needs Revision');
  const completedTopics = curriculum.technologies.filter(item => S.tech[item.id] === 'Completed');
  const pendingAssessments = curriculum.weeks.filter(week => Number(S.scores[week.n] || 0) < week.assessment.passScore);
  let action;
  let actionTarget;
  if (!roadmapComplete) {
    action = designNextWeekAction(current);
    actionTarget = { type: 'week', id: current.n };
  } else if (nextProjectState && incompleteDependencies.length) {
    const dependency = incompleteDependencies[0].project;
    action = { stage: 'Unblock project', text: `Complete ${dependency.id} · ${dependency.name} before ${project.name}.` };
    actionTarget = { type: 'project', id: dependency.id };
  } else if (nextProjectState) {
    action = { stage: 'Project milestone', text: projectMilestone?.text || nextProjectState.project.name, phase: projectMilestone?.stage || 'phases' };
    actionTarget = { type: 'project', id: nextProjectState.project.id };
  } else if (metrics.reviewedCriteria < metrics.rubricCount) {
    action = { stage: 'Portfolio review', text: 'Review your evidence and rate the next portfolio criterion.' };
    actionTarget = { type: 'view', id: 'portfolio' };
  } else {
    action = { stage: 'Job readiness', text: 'Compare your evidence with a current role description.' };
    actionTarget = { type: 'view', id: 'readiness' };
  }
  const actionButton = actionTarget.type === 'week'
    ? `<button type="button" class="primary-btn" data-open-week="${actionTarget.id}" data-open-phase="${action.phase}">${({ Learn: 'Continue learning', Practice: 'Start practice', Review: 'Start review', Complete: 'Open completion criteria' })[action.stage] || 'Open this week'}${designSvg('arrow')}</button>`
    : actionTarget.type === 'project'
      ? `<button type="button" class="primary-btn" data-open-project="${actionTarget.id}">Open project plan${designSvg('arrow')}</button>`
      : `<button type="button" class="primary-btn" data-goto="${actionTarget.id}">Open ${actionTarget.id === 'portfolio' ? 'portfolio review' : 'job readiness'}${designSvg('arrow')}</button>`;
  $('#view-overview').innerHTML = `
    ${designHeader('PERSONAL LEARNING WORKSPACE', 'Your engineering roadmap', 'A practical path through healthcare technology, research software, and AI engineering.', `${metrics.weekHours} HOUR PLAN`)}
    <div class="dashboard-grid">
      <article class="panel continue-card">
        <div class="continue-top">
          <div><div class="eyebrow">${roadmapComplete ? 'ALL WEEKLY GATES PASSED' : `CURRENT LEARNING WEEK · WEEK ${current.n}`}</div><h2>${roadmapComplete ? 'Weekly roadmap complete' : current.title}</h2></div>
          ${designBadge(roadmapComplete ? 'complete' : designWeekStatus(current, metrics).replace('-', ' '), `status-${roadmapComplete ? 'complete' : designWeekStatus(current, metrics)}`)}
        </div>
        <p class="objective">${roadmapComplete ? 'Your weekly learning plan is complete. Continue with project evidence and portfolio review.' : current.focus}</p>
        <div class="tag-row continue-metadata">${current.tech.map(name => designBadge(name)).join('')}</div>
        <div class="continue-footer">
          <div class="next-action"><div class="eyebrow">NEXT RECOMMENDED ACTION · ${esc(action.stage)}</div><p>${esc(action.text)}</p></div>
          ${!roadmapComplete ? `          <div class="week-progress-line"><div class="progress-track"><i style="width:${weekPercent}%"></i></div><small>${checked}/${taskTotal} learning items</small></div>` : ''}
          ${actionButton}
        </div>
        ${!roadmapComplete ? `<div class="prerequisite-callout ${prerequisite.state}"><b>Prerequisite</b><span>${esc(prerequisite.text)}</span>${designBadge(prerequisite.label, `status-${prerequisite.state}`)}</div>` : ''}
      </article>
      <article class="panel project-preview">
      ${project ? `
        <div class="eyebrow">UPCOMING PROJECT · ${project.id}</div>
        <h3>${project.name}</h3>
        <p>${esc(project.objective || project.purpose)}</p>
        <div class="tag-row">${project.tech.slice(0, 5).map(name => designBadge(name)).join('')}</div>
        ${projectDependencies.length ? `<div class="dashboard-dependencies"><b>${incompleteDependencies.length ? 'Incomplete prerequisites' : 'Prerequisites complete'}</b><div class="tag-row">${projectDependencies.map(state => `<button type="button" class="tag dependency-button ${state.done ? 'status-complete' : state.completed ? 'status-in-progress' : 'status-blocked'}" data-open-project="${state.project.id}" aria-label="Open prerequisite ${state.project.id}, ${designProjectStatus(state)}">${state.project.id} · ${designProjectStatus(state)}</button>`).join('')}</div></div>` : `<p class="sub">No project prerequisites listed.</p>`}
        <div class="upcoming-milestone"><span class="eyebrow">NEXT PROJECT MILESTONE · ${esc(projectMilestone?.stage || 'complete')}</span><p>${esc(projectMilestone?.text || 'All required project checklist items are complete.')}</p></div>
        <div class="preview-bottom"><span class="sub">${designProjectStatus(nextProjectState)} · linked weeks ${projectWeeks.join(', ') || 'not scheduled'}</span><button type="button" class="text-btn" data-open-project="${project.id}">View plan ${designSvg('arrow')}</button></div>
        <p class="hours-note">Linked curriculum estimate: ${projectStudyHours} hours across its listed weeks; not a project-only estimate.</p>
      ` : `<div class="eyebrow">PROJECT ROADMAP</div><h3>All project checklists complete</h3><p>Review your portfolio evidence or revisit an implementation plan.</p><button class="text-btn" type="button" data-goto="portfolio">Open portfolio ${designSvg('arrow')}</button>`}
      </article>
      <div class="stats dashboard-stats" aria-label="Roadmap summary">
        <article class="stat"><div class="stat-head">Overall progress<span class="stat-icon">${designSvg('chart')}</span></div><strong>${metrics.percentage}%</strong><small>${metrics.completedItems} of ${metrics.totalItems} tracked items</small></article>
        <article class="stat"><div class="stat-head">Weeks passed<span class="stat-icon">${designSvg('check')}</span></div><strong>${metrics.completedWeeks}<small> / ${metrics.weeks.length}</small></strong><small>Deliverable and assessment gate</small></article>
      </div>
      <article class="panel skill-overview">
        <div class="panel-head"><div><h2>Skill development</h2><p>Status reflects learning activity, not professional proficiency.</p></div><button class="text-btn" type="button" data-goto="skills">Skill matrix ${designSvg('arrow')}</button></div>
        <div class="skill-overview-list">${statusLabels.map(status => {
          const count = metrics.skillCounts[status];
          const percent = curriculum.technologies.length ? Math.round(count / curriculum.technologies.length * 100) : 0;
          const className = status.toLowerCase().replace(' ', '-');
          return `<div class="skill-overview-row"><span>${status}</span><div class="meter ${className}"><i style="width:${percent}%"></i></div><b>${count}</b></div>`;
        }).join('')}</div>
      </article>
      <article class="panel">
        <div class="panel-head"><div><h2>Roadmap timeline</h2><p>Move through weeks in sequence; open a week for its full plan.</p></div><button type="button" class="text-btn" data-goto="weeks">All weeks ${designSvg('arrow')}</button></div>
        <div class="week-timeline-preview">${metrics.weeks.slice(0, 5).map(week => {
          const status = designWeekStatus(week, metrics);
          return `<div class="week-item ${status} ${status === 'complete' ? 'complete' : ''}"><span class="week-no">${status === 'complete' ? designSvg('check') : String(week.n).padStart(2, '0')}</span><div><b>${week.title}</b><small>${week.focus}</small></div><span class="week-meta">${week.hours}h</span></div>`;
        }).join('')}</div>
      </article>
    </div>
    ${designSectionHeader('Recovery queue', 'Deferred work and skipped topics remain available to revisit.')}
    <div class="panel recovery">${overdueObjectives.length ? `<p class="sub">Recovery sequence: start with the earliest overdue objective, complete one related exercise, then return to the current week. Nothing is completed automatically.</p>${overdueObjectives.slice(0, 3).map(item => `<div class="recovery-row"><span><b>Week ${item.week} · ${esc(item.text)}</b><small>Unfinished learning objective</small></span><button class="text-btn" type="button" data-revisit="${item.id}">Revisit objective ${designSvg('arrow')}</button></div>`) .join('')}` : ''}${overdueTasks.length ? overdueTasks.map(([id, due]) => `<div class="recovery-row"><span><b>${esc(S.taskLabels[id] || id)}</b><small>Moved to week ${due} · due</small></span><button class="text-btn" type="button" data-revisit="${esc(id)}">Revisit task ${designSvg('arrow')}</button></div>`).join('') : !overdueObjectives.length ? '<p class="sub">No overdue objectives or deferred tasks.</p>' : ''}
      ${skippedTasks.length ? `<details><summary>Skipped topics (${skippedTasks.length})</summary>${skippedTasks.map(([id, reason]) => `<div class="recovery-row"><span><b>${esc(S.taskLabels[id] || id)}</b><small>Reason: ${esc(reason)}</small></span><button class="text-btn" type="button" data-unskip="${esc(id)}">Revisit</button></div>`).join('')}</details>` : ''}
    </div>
    ${designSectionHeader('Review & learning history', 'Use revision markers to bring a topic back into your study plan; recent activity stays only in this browser.')}
    <div class="review-grid">
      <article class="panel review-card"><h3>Needs revision · ${revisionTopics.length}</h3>${revisionTopics.length ? `<ul>${revisionTopics.slice(0, 6).map(item => `<li><button type="button" class="text-btn" data-open-technology="${esc(item.id)}">${esc(item.name)}</button></li>`).join('')}</ul>` : '<p class="sub">No technologies marked for revision.</p>'}</article>
      <article class="panel review-card"><h3>Completed topics · ${completedTopics.length}</h3>${completedTopics.length ? `<ul>${completedTopics.slice(0, 5).map(item => `<li><button type="button" class="text-btn" data-open-technology="${esc(item.id)}">${esc(item.name)}</button></li>`).join('')}</ul>` : '<p class="sub">No topics marked completed yet.</p>'}</article>
      <article class="panel review-card"><h3>Pending assessments · ${pendingAssessments.length}</h3>${pendingAssessments.length ? `<ul>${pendingAssessments.slice(0, 5).map(week => `<li><button type="button" class="text-btn" data-open-week="${week.n}" data-open-phase="complete">Week ${week.n} · ${esc(week.title)} (${Number(S.scores[week.n] || 0)}/${week.assessment.passScore} needed)</button></li>`).join('')}</ul>` : '<p class="sub">All weekly assessments meet their passing threshold.</p>'}</article>
      <article class="panel review-card"><h3>Recent learning history</h3>${S.history.length ? `<ul class="history-list">${S.history.slice(-5).reverse().map(event => `<li><b>${esc(event.label)}</b><span>${esc(event.detail)}</span><small>${new Date(event.at).toLocaleString()}</small></li>`).join('')}</ul>` : '<p class="sub">Milestones, status changes, and assessment updates will appear here.</p>'}</article>
    </div>
    ${designSectionHeader('Career direction', 'Role mappings are self-assessment guides, not hiring predictions.', '<button class="text-btn" type="button" data-goto="readiness">Review roles ' + designSvg('arrow') + '</button>')}
    <p class="sub">${esc(curriculum.marketContext)}</p>`;
};

window.weeks = function weeks() {
  const metrics = designMetrics();
  $('#view-weeks').innerHTML = `
    ${designHeader('LEARNING PLAN', 'Weekly roadmap', 'A structured 10-week timeline. Each week includes objectives, prerequisites, technology scope, practice, deliverables, and assessment.', `${metrics.weekHours} PLANNED HOURS`)}
    <div class="week-grid">${curriculum.weeks.map(week => {
      const status = designWeekStatus(week, metrics);
      const keys = designWeekKeys(week);
      const done = keys.filter(id => completedCheck('checks', id)).length;
      const prerequisite = designWeekPrerequisite(week);
      const isOpen = S.open ? Number(S.open) === week.n : week.n === metrics.currentWeek.n;
      const statusText = ({ complete: 'Completed', current: 'Current week', delayed: 'Delayed tasks', blocked: 'Prerequisite pending', upcoming: 'Upcoming' })[status];
      return `<article class="week-card ${status} ${isOpen ? 'open' : ''}" id="week-${week.n}">
        <button class="week-summary" type="button" aria-expanded="${isOpen}" aria-controls="week-detail-${week.n}">
          <span class="week-no">${status === 'complete' ? designSvg('check') : String(week.n).padStart(2, '0')}</span>
          <span><b>Week ${week.n} · ${week.title}</b><small>${week.focus}</small></span>
          <span class="week-state">${designBadge(statusText, `status-${status}`)}<span class="week-meta">${week.hours}h</span></span>
          <span class="chevron" aria-hidden="true">${designSvg('chevron')}</span>
        </button>
        <div class="week-detail" id="week-detail-${week.n}">
          <div class="tag-row">${designBadge(week.level, week.level.toLowerCase())}${designBadge(`${done} / ${keys.length} learning items`)}</div>
          <nav class="week-phase-nav" aria-label="Week ${week.n} workflow stages">
            <a href="#week-${week.n}-learn" data-week-anchor>Learn</a><a href="#week-${week.n}-practice" data-week-anchor>Practice · ${week.exercises.filter((_, index) => completedCheck('checks', `w${week.n}-e${index}`)).length}/${week.exercises.length}</a><a href="#week-${week.n}-review" data-week-anchor>Review · ${week.interview.filter((_, index) => completedCheck('interview', `w${week.n}-i${index}`)).length}/${week.interview.length}</a><a href="#week-${week.n}-complete" data-week-anchor>Complete</a>
          </nav>
          <div class="week-overview">
            <div><span>Prerequisite status</span><b>${designBadge(prerequisite.label, `status-${prerequisite.state}`)}${week.n > 1 && prerequisite.state !== 'complete' ? `<button type="button" class="prerequisite-link" data-open-week="${week.n - 1}" data-open-phase="complete">Review Week ${week.n - 1}</button>` : ''}</b></div>
            <div><span>Project connection</span><b>${week.project}</b></div>
            <div><span>Prerequisite detail</span><b>${prerequisite.text}</b></div>
            <div><span>Completion gate</span><b>Deliverable + score ${week.assessment.passScore}/5</b></div>
          </div>
          <p class="sub">${week.workloadNote}</p>
          <div class="detail-block" id="week-${week.n}-learn"><h4>Learning objectives</h4><p class="sub">Mark each objective only after you can explain or demonstrate it. Objectives do not bypass the weekly deliverable and assessment gate.</p>${week.objectives.map((item, index) => `${designTask('checks', `w${week.n}-o${index}`, item)}${designNoteField(`week:${week.n}:objective:${index}`, `Note on objective ${index + 1}`)}`).join('')}</div>
          <div class="detail-block"><h4>Technology scope and topics</h4><div class="tag-row">${week.tech.map(name => designBadge(name)).join('')}</div><ul>${week.topics.map(item => `<li>${item}</li>`).join('')}</ul></div>
          <div class="detail-block"><h4>Learning resources</h4>${week.resourceEffort.map((resource, index) => `<p><a href="${week.resources[index][1]}" target="_blank" rel="noopener">${resource.name} ${designSvg('arrow')}</a><span class="hours-note"> · ~${resource.minutes} min · ${resource.kind}</span></p>`).join('')}</div>
          <div class="detail-block" id="week-${week.n}-practice"><h4>Practical exercises</h4>${week.exercises.map((item, index) => `${designTask('checks', `w${week.n}-e${index}`, item)}${designNoteField(`week:${week.n}:exercise:${index}`, `Note on exercise ${index + 1}`)}`).join('')}</div>
          <div class="detail-block" id="week-${week.n}-deliverables"><h4>Project deliverables</h4>${week.deliverables.map((item, index) => designTask('checks', `w${week.n}-d${index}`, item)).join('')}</div>
          <div class="detail-block"><h4>Completion criteria</h4><ul>${week.checks.map(item => `<li>${item}</li>`).join('')}</ul></div>
          <div class="detail-block" id="week-${week.n}-review"><h4>Concept check</h4><ol>${week.assessment.conceptual.map(item => `<li>${item}</li>`).join('')}</ol><p class="hours-note">Answer from memory, then verify using the linked official documentation.</p></div>
          <div class="detail-block" id="week-${week.n}-challenge"><h4>Mini challenge</h4><p>${week.assessment.challenge}</p>${designTask('checks', `w${week.n}-challenge`, 'Challenge attempted and result recorded')}</div>
          <div class="detail-block" id="week-${week.n}-complete"><h4>Self-assessment</h4><p class="sub">A score of ${week.assessment.passScore}/5 plus at least one checked project deliverable is required for this week to pass.</p><select data-score="${week.n}" aria-label="Week ${week.n} self-assessment score"><option value="0">Choose score</option>${week.assessment.scoreScale.map((label, index) => `<option value="${index + 1}" ${Number(S.scores[week.n]) === index + 1 ? 'selected' : ''}>${label}</option>`).join('')}</select><p class="gate-status">${S.checks[`week-done-${week.n}`] ? 'Completion gate passed.' : 'Gate not yet passed.'}</p></div>
          <div class="detail-block"><h4>Interview practice</h4>${week.interview.map((item, index) => designTask('interview', `w${week.n}-i${index}`, item)).join('')}</div>
          <div class="week-actions"><span class="sub">Week ${week.n} of ${curriculum.weeks.length}</span><button class="text-btn" type="button" data-goto="projects">Open project roadmap ${designSvg('arrow')}</button></div>
        </div>
      </article>`;
    }).join('')}</div>`;
};

window.projects = function projects() {
  const metrics = designMetrics();
  $('#view-projects').innerHTML = `
    ${designHeader('BUILD EVIDENCE', 'Project roadmap', 'Engineering initiatives connected to the learning plan. Expand a project for its architecture, milestones, implementation phases, and definition of done.', `${curriculum.projects.length} PROJECTS`)}
    ${designSectionHeader('Implementation sequence', 'Follow the prerequisite chain. Optional features remain optional.')}
    <div class="project-grid">${metrics.projectStates.map(state => {
      const project = state.project;
      const status = designProjectStatus(state);
      const linkedWeeks = linkedProjectWeeks(project);
      const linkedHours = linkedWeeks.reduce((total, number) => total + (curriculum.weeks.find(week => week.n === number)?.hours || 0), 0);
      const roles = projectRoles(project.id);
      const dependencies = designProjectDependencies(project, metrics.projectStates);
      const nextMilestone = designNextProjectMilestone(state);
      const percent = state.total ? Math.round(state.completed / state.total * 100) : 0;
      return `<article class="project-card panel" id="project-${project.id}">
        <div class="project-top"><div class="project-title-block"><span class="project-id">${project.id} · W${project.weeks}</span><h3>${project.name}</h3></div>${designBadge(status, `status-${status.toLowerCase().replace(' ', '-')}`)}</div>
        <p class="project-objective"><b>Objective:</b> ${project.objective || project.purpose}</p>
        <p><b>Problem:</b> ${project.problem}</p>
        <div class="tag-row">${project.tech.map(name => designBadge(name)).join('')}</div>
        <div class="project-meta"><b>Prerequisites</b><span>${project.deps}</span><b>Linked weeks</b><span>${linkedWeeks.map(number => `W${number}`).join(', ')} · ${linkedHours} curriculum hours*</span></div>
        ${dependencies.length ? `<div class="project-dependencies"><b>Project prerequisites</b><div class="tag-row">${dependencies.map(dependency => `<button type="button" class="tag dependency-button ${dependency.done ? 'status-complete' : dependency.completed ? 'status-in-progress' : 'status-blocked'}" data-open-project="${dependency.project.id}" aria-label="Open prerequisite ${dependency.project.id}, ${designProjectStatus(dependency)}">${dependency.project.id} · ${designProjectStatus(dependency)}</button>`).join('')}</div>${dependencies.some(dependency => !dependency.done) ? '<small class="dependency-warning">Complete the linked project checklist before relying on this dependency.</small>' : ''}</div>` : ''}
        <div class="project-progress"><div class="project-progress-head"><span>Required checklist</span><b>${state.completed}/${state.total}</b></div><div class="progress-track"><i style="width:${percent}%"></i></div></div>
        <div class="upcoming-milestone"><span class="eyebrow">${nextMilestone ? `NEXT REQUIRED MILESTONE · ${nextMilestone.stage}` : 'PROJECT COMPLETE'}</span><p>${esc(nextMilestone?.text || 'All required checklist items are complete.')}</p></div>
        <details class="project-details"><summary>Open implementation plan</summary><div class="project-details-content">
          <div class="detail-block"><h4>Real-world problem</h4><p class="sub">${project.problem}</p></div>
          <div class="detail-block"><h4>System architecture</h4><p class="sub">${project.systemArchitecture} ${project.architecture}</p></div>
          <div class="detail-block"><h4>Recommended repository layout</h4><code class="folder-tree">${project.folder}</code></div>
          <div class="detail-block"><h4>Original project milestones</h4><ol>${project.milestones.map(item => `<li>${item}</li>`).join('')}</ol></div>
          <div class="detail-block"><h4>Expected outcome</h4><p class="sub">${project.output}</p></div>
          <div class="detail-block"><h4>Implementation phases</h4><div class="project-phases">${project.phases.map((item, index) => designTask('checks', `${project.id}-phase-${index}`, item)).join('')}</div></div>
          <div class="detail-block"><h4>Core features</h4><ul>${project.features.map(item => `<li>${item}</li>`).join('')}</ul></div>
          <div class="detail-block"><h4>Optional features</h4><ul>${project.optional.map(item => `<li>${item}</li>`).join('')}</ul></div>
          <div class="detail-block"><h4>Testing requirements</h4>${project.testing.map((item, index) => designTask('checks', `${project.id}-test-${index}`, item)).join('')}</div>
          <div class="detail-block"><h4>Documentation requirements</h4>${project.docs.map((item, index) => designTask('checks', `${project.id}-doc-${index}`, item)).join('')}</div>
          <div class="detail-block"><h4>Expected deliverables</h4>${project.repo.map((item, index) => designTask('checks', `${project.id}-repo-${index}`, item)).join('')}</div>
          <div class="detail-block"><h4>Related roles</h4><div class="project-relations">${roles.map(name => designBadge(name)).join('')}</div></div>
          <div class="detail-block"><h4>Deployment and Definition of Done</h4><p class="sub">${project.deployment}</p><p class="sub">${project.done}</p></div>
          <div class="detail-block"><h4>Common mistakes</h4><ul>${project.commonMistakes.map(item => `<li>${item}</li>`).join('')}</ul></div>
          ${designNoteField(`project:${project.id}`, 'Project notes')}
          <p class="hours-note">*Linked hours are the full curriculum estimates for those weeks, not a project-only time estimate.</p>
        </div></details>
      </article>`;
    }).join('')}</div>`;
};

window.skills = function skills() {
  const categories = [...new Set(curriculum.technologies.map(displayTechnologyCategory))];
  const orderedCategories = [
    'Python & Software Engineering', 'Backend Development', 'Databases & SQL', 'Linux & DevOps',
    'Healthcare Interoperability', 'Medical Imaging', 'Medical AI & Deep Learning', 'Research Infrastructure'
  ].filter(category => categories.includes(category));
  designSkillCategoryOrder = orderedCategories;
  const statusClass = status => `status-${status.toLowerCase().replace(' ', '-')}`;
  const rows = orderedCategories.map(category => `
    <tr class="group-row" data-group="${esc(category)}"><td colspan="6">${category}</td></tr>
    ${curriculum.technologies.filter(item => displayTechnologyCategory(item) === category).map(item => {
      const status = LEARNING_STATUSES.includes(S.tech[item.id]) ? S.tech[item.id] : 'Not Started';
      const week = curriculum.weeks.find(entry => entry.n === item.week);
      const prerequisite = designWeekPrerequisite(week);
      return `<tr data-tech-row="${item.id}" data-cat="${category}" data-priority="${item.priority}" data-status="${esc(status)}" data-week="${item.week}" data-order="${curriculum.technologies.indexOf(item)}" data-search="${esc(`${item.name} ${category} ${item.project} ${week?.prereq || ''}`.toLowerCase())}">
        <td><details><summary>${item.name}</summary><ul class="depth-list">${item.depth.map(level => `<li>${level}</li>`).join('')}</ul><div class="skill-prerequisite"><b>Weekly prerequisite</b><p>${esc(week.prereq)}</p>${designBadge(prerequisite.label, `status-${prerequisite.state}`)}</div>${designNoteField(`tech:${item.id}`, `${item.name} learning notes`)}</details><small class="skill-meta">${item.project === 'All' ? 'Cross-project' : `Project ${item.project}`}</small></td>
        <td>${category}</td>
        <td>${designBadge(item.priority, item.priority.toLowerCase())}</td>
        <td>Week ${item.week}</td>
        <td>${item.project}</td>
        <td><select data-tech="${item.id}" aria-label="${item.name} learning status">${['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed'].map(value => `<option ${status === value ? 'selected' : ''}>${value}</option>`).join('')}</select><small class="skill-meta skill-status ${statusClass(status)}">${status}</small></td>
      </tr>`;
    }).join('')}`).join('');
  $('#view-skills').innerHTML = `
    ${designHeader('SKILL INVENTORY', 'Technology tracker', 'Update your learning status as you build evidence. “Completed” means you have completed your learning plan for that skill; it is not a professional proficiency claim.', `${curriculum.technologies.length} TECHNOLOGIES`)}
    <div class="section-heading"><div><h2>Skill matrix</h2><p>Prerequisites come from the linked weekly plan; expand a technology for its proficiency guidance.</p></div></div>
    <div class="filters">
      <input class="skill-search" type="search" id="skillSearch" placeholder="Filter technologies…" aria-label="Filter technologies">
      <select id="skillCat" aria-label="Filter by category"><option value="">All categories</option>${orderedCategories.map(category => `<option>${category}</option>`).join('')}</select>
      <select id="skillPriority" aria-label="Filter by importance"><option value="">All importance levels</option>${['Essential', 'Recommended', 'Optional'].map(value => `<option>${value}</option>`).join('')}</select>
      <select id="skillStatus" aria-label="Filter by learning status"><option value="">All learning statuses</option>${['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed'].map(value => `<option>${value}</option>`).join('')}</select>
      <select id="skillSort" aria-label="Sort technologies"><option value="category">Recommended order</option><option value="name">Name A–Z</option><option value="priority">Importance</option><option value="week">Learning week</option><option value="status">Learning status</option></select>
      <span class="filter-count" id="skillResults" role="status" aria-live="polite"></span>
    </div>
    <div class="table-wrap" style="margin-top:11px"><table class="skill-table"><thead><tr><th>Technology</th><th>Category</th><th>Importance</th><th>Week</th><th>Project</th><th>Learning status</th></tr></thead><tbody>${rows}<tr id="skillEmpty" class="empty-state-row" hidden><td colspan="6">No technologies match these filters. Clear search or choose a broader filter.</td></tr></tbody></table></div>`;
  designSkillGroups = new Map([...$('#view-skills tbody').querySelectorAll('.group-row')].map(group => [group.dataset.group, group]));
  window.filter();
};

window.filter = function filter() {
  if (!$('#view-skills tbody')) return;
  const category = $('#skillCat')?.value || '';
  const priority = $('#skillPriority')?.value || '';
  const status = $('#skillStatus')?.value || '';
  const query = ($('#skillSearch')?.value || '').trim().toLowerCase();
  const rows = [...$('#view-skills tbody').querySelectorAll('tr[data-cat]')];
  rows.forEach(row => {
    row.hidden = Boolean(
      (category && row.dataset.cat !== category) ||
      (priority && row.dataset.priority !== priority) ||
      (status && row.dataset.status !== status) ||
      (query && !row.dataset.search.includes(query))
    );
  });
  const sortBy = $('#skillSort')?.value || 'category';
  const body = $('#view-skills tbody');
  const empty = $('#skillEmpty');
  const visibleRows = rows.filter(row => !row.hidden);
  const priorityOrder = { Essential: 0, Recommended: 1, Optional: 2 };
  const statusOrder = { 'Not Started': 0, Learning: 1, Practiced: 2, 'Needs Revision': 3, Completed: 4 };
  const compareText = (a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' });
  const comparators = {
    name: (a, b) => compareText(a.querySelector('summary').textContent, b.querySelector('summary').textContent),
    priority: (a, b) => priorityOrder[a.dataset.priority] - priorityOrder[b.dataset.priority] || compareText(a.querySelector('summary').textContent, b.querySelector('summary').textContent),
    week: (a, b) => Number(a.dataset.week) - Number(b.dataset.week) || compareText(a.querySelector('summary').textContent, b.querySelector('summary').textContent),
    status: (a, b) => statusOrder[a.dataset.status] - statusOrder[b.dataset.status] || compareText(a.querySelector('summary').textContent, b.querySelector('summary').textContent)
  };
  if (sortBy === 'category') {
    const orderedRows = designSkillCategoryOrder.flatMap(category => {
      const group = designSkillGroups.get(category);
      const groupRows = rows.filter(row => row.dataset.cat === category);
      const hasVisibleRows = groupRows.some(row => !row.hidden);
      group.hidden = !hasVisibleRows;
      return [group, ...groupRows];
    });
    body.replaceChildren(...orderedRows, empty);
  } else {
    body.replaceChildren(...rows.sort(comparators[sortBy]), empty);
  }
  empty.hidden = visibleRows.length > 0;
  $('#skillResults').textContent = `${visibleRows.length} of ${curriculum.technologies.length} technologies`;
};

window.readiness = function readiness() {
  const metrics = designMetrics();
  const weights = S.roleWeights;
  const roleOrder = ['Student Python Developer', 'Junior Backend Developer', 'AI/ML Developer', 'Research Assistant', 'Research Software Assistant', 'Healthcare IT / eHealth', 'Clinical Data and Interoperability', 'AI Infrastructure / HPC Support'];
  const targetRoles = curriculum.roles.filter(role => role.target).sort((a, b) => roleOrder.indexOf(a.name) - roleOrder.indexOf(b.name));
  const additionalRoles = curriculum.roles.filter(role => !role.target);
  const projectStates = metrics.projectStates;
  const portfolioDone = READINESS_PORTFOLIO_ITEMS.filter(([id]) => S.checks[id]).length;
  const applicationDone = READINESS_APPLICATION_ITEMS.filter(([id]) => S.checks[id]).length;
  const interviewTotal = READINESS_INTERVIEW_GROUPS.reduce((total, [, questions]) => total + questions.length, 0);
  const interviewDone = READINESS_INTERVIEW_GROUPS.reduce((total, [category, questions]) =>
    total + questions.filter((_, index) => S.interview[`job-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index}`]).length, 0);
  const languageDone = READINESS_LANGUAGE_ITEMS.filter(([id]) => S.language[id]).length;
  const renderWeight = (key, label) => `<label class="weight-field"><span>${label}</span><input type="number" min="0" max="100" step="1" value="${weights[key]}" data-role-weight="${key}" aria-label="${label} weight"></label>`;
  const renderLanguageItem = ([id, label]) => `<label class="readiness-check"><input type="checkbox" data-language="${id}" ${S.language[id] ? 'checked' : ''}><span>${esc(label)}</span></label>`;
  $('#view-readiness').innerHTML = `
    ${designHeader('CAREER WORKSPACE · AUSTRIA', 'Job readiness', 'Build a role-specific evidence plan from your current skills, project work, application materials, and language goals.', '8 TARGET ROLE PROFILES')}
    <div class="readiness-notice panel"><b>Use this as a preparation aid, not a hiring prediction.</b><span>Role skills below are general industry hypotheses, not employer requirements. Compare them with each live vacancy. Only dated source snapshots are linked here; they do not represent current openings or requirements for other employers.</span></div>
    ${designSectionHeader('Target roles', 'Open a skill group to see the mapping, current status, and concrete practice/project evidence for each skill.')}
    <div class="readiness-grid">${targetRoles.map(role => designRoleCard(role, projectStates)).join('')}</div>
    ${additionalRoles.length ? `<details class="additional-roles panel"><summary>Other existing role mappings (${additionalRoles.length})</summary><div class="readiness-grid">${additionalRoles.map(role => designRoleCard(role, projectStates)).join('')}</div></details>` : ''}
    <article class="panel readiness-weight-panel">
      <div><h2>Readiness calculation</h2><p>Evidence indicator = completed required skills × required weight + completed advantageous skills × advantageous weight + completed mapped projects × project weight. Each category is normalized by its mapped item count. Only technology status “Completed” counts; a project counts when its required checklist is complete.</p></div>
      <div class="weight-fields">${renderWeight('required', 'Required skills')}${renderWeight('advantageous', 'Advantageous skills')}${renderWeight('projects', 'Project evidence')}</div>
      <div class="weight-actions"><small id="readinessWeightStatus">Weights must be whole-number percentages that add to 100. Current weights: ${weights.required}/${weights.advantageous}/${weights.projects}.</small><button class="secondary-btn" type="button" data-action="save-role-weights">Apply weights</button></div>
    </article>
    ${designSectionHeader('Portfolio evidence checklist', 'Track whether each portfolio element is actually present in a repository or demonstration.', `${portfolioDone}/${READINESS_PORTFOLIO_ITEMS.length} READY`)}
    <article class="panel readiness-checklist">${READINESS_PORTFOLIO_ITEMS.map(([id, label]) => designReadinessCheck('checks', id, label)).join('')}</article>
    ${designSectionHeader('Application readiness', 'A practical submission checklist. Check the current vacancy’s instructions before sending documents.', `${applicationDone}/${READINESS_APPLICATION_ITEMS.length} READY`)}
    <article class="panel readiness-checklist">${READINESS_APPLICATION_ITEMS.map(([id, label]) => designReadinessCheck('checks', id, label)).join('')}</article>
    ${designSectionHeader('Technical interview practice', 'Questions are grouped by topic. Mark a prompt after you have practiced an answer, ideally with project evidence.', `${interviewDone}/${interviewTotal} PRACTICED`)}
    <div class="interview-groups">${READINESS_INTERVIEW_GROUPS.map(([category, questions]) => {
      const key = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const done = questions.filter((_, index) => S.interview[`job-${key}-${index}`]).length;
      return `<details class="panel interview-group"><summary><span>${esc(category)}</span><small>${done}/${questions.length} practiced</small></summary><div class="interview-question-list">${questions.map((question, index) => designReadinessCheck('interview', `job-${key}-${index}`, question)).join('')}</div></details>`;
    }).join('')}</div>
    ${designSectionHeader('German language milestones', 'A separate self-tracked learning path; these checkboxes are not technical skills or an official CEFR assessment.', `${languageDone}/${READINESS_LANGUAGE_ITEMS.length} DONE`)}
    <article class="panel readiness-checklist language-checklist">${READINESS_LANGUAGE_ITEMS.map(renderLanguageItem).join('')}<p class="sub">Use the actual posting to confirm language expectations. The roadmap does not assume that German level alone qualifies or disqualifies an applicant.</p></article>
    <details class="market-snapshots panel"><summary>Existing Austrian employer source snapshots</summary><p class="sub">These links are dated examples already present in the curriculum. Recheck the original source; a snapshot is not a current vacancy feed or a general employer requirement.</p><div class="resources-grid market-examples">${curriculum.verifiedExamples.map(example => `<a class="resource-card panel" href="${esc(example.url)}" target="_blank" rel="noopener"><span><b>${esc(example.label)}</b><small>${esc(example.checked)} · ${esc(example.source)}. ${esc(example.requirements)}</small></span>${designSvg('arrow')}</a>`).join('')}</div></details>
    <p class="panel market-note">${esc(curriculum.marketContext)}</p>`;
};

window.portfolio = function portfolio() {
  const allCriteria = curriculum.finalPortfolio.flatMap((project, projectIndex) =>
    project.criteria.map((_, criterionIndex) => Number(S.rubric[`${projectIndex}-${criterionIndex}`] || 0))
  );
  const reviewed = allCriteria.filter(value => value > 0);
  const mean = reviewed.length ? (reviewed.reduce((sum, value) => sum + value, 0) / reviewed.length).toFixed(1) : '—';
  $('#view-portfolio').innerHTML = `
    ${designHeader('FINAL TECHNICAL REVIEW', 'Portfolio review', 'Use the rubric to review evidence in released repositories. Ratings are for reflection and do not predict hiring outcomes.', `${reviewed.length} / ${allCriteria.length} REVIEWED`)}
    <article class="panel portfolio-summary"><div class="settings-row"><div><h2>Portfolio evidence score</h2><p>Mean of reviewed criteria · 1 (needs work) to 5 (strong evidence)</p></div><strong class="mono">${mean} / 5</strong></div><div class="progress-track"><i style="width:${reviewed.length ? Number(mean) * 20 : 0}%"></i></div></article>
    <div class="project-grid">${curriculum.finalPortfolio.map((project, projectIndex) => {
      const values = project.criteria.map((_, index) => Number(S.rubric[`${projectIndex}-${index}`] || 0));
      const completed = values.filter(Boolean);
      const average = completed.length ? (completed.reduce((sum, value) => sum + value, 0) / completed.length).toFixed(1) : '—';
      return `<article class="project-card panel">
        <div class="eyebrow">${project.project}</div><h3>${project.name}</h3>
        <p class="sub">Review repository evidence and record a next improvement for each criterion.</p>
        ${project.criteria.map((criterion, index) => `<label class="rubric-row"><span>${criterion}</span><select data-rubric="${projectIndex}-${index}" aria-label="${project.name}: ${criterion}"><option value="0">Not reviewed</option>${[1, 2, 3, 4, 5].map(value => `<option value="${value}" ${values[index] === value ? 'selected' : ''}>${value} / 5</option>`).join('')}</select></label>`).join('')}
        <div class="readiness-progress"><span>${completed.length} / ${values.length} criteria · reviewed mean</span><b>${average} / 5</b></div>
        <div class="progress-track"><i style="width:${completed.length ? Number(average) * 20 : 0}%"></i></div>
        <label class="rubric-row"><span>Evidence link / next improvement</span><input class="evidence-input" data-evidence="${projectIndex}" value="${esc(S.rubric[`note-${projectIndex}`] || '')}" placeholder="Repository link or action item"></label>
      </article>`;
    }).join('')}</div>`;
};

window.resources = function resources() {
  $('#view-resources').innerHTML = `
    ${designHeader('REFERENCE LIBRARY', 'Learning resources', 'Official documentation and learning links from the curriculum. Links open in a new tab; access may require an internet connection.', `${curriculum.resources.length} CORE LINKS`)}
    ${designSectionHeader('Core references', 'Start with the listed documentation; follow week-specific resources as needed.')}
    <div class="resources-grid">${curriculum.resources.map((item, index) => `<a class="resource-card panel" data-resource-index="core-${index}" href="${item[2]}" target="_blank" rel="noopener"><span><b>${item[0]}</b><small>${item[1]} · official/free resource</small></span>${designSvg('arrow')}</a>`).join('')}</div>
    ${designSectionHeader('Week-specific resources', 'Resources are grouped by their associated study week.')}
    <div class="resources-grid">${curriculum.weeks.flatMap(week => week.resources.map((item, index) => `<a class="resource-card panel" data-resource-index="week-${week.n}-${index}" href="${item[1]}" target="_blank" rel="noopener"><span><b>Week ${week.n} · ${item[0]}</b><small>${week.title}</small></span>${designSvg('arrow')}</a>`)).join('')}</div>`;
};

window.analytics = function analytics() {
  const metrics = designMetrics();
  const totalSkills = curriculum.technologies.length || 1;
  const skillStatuses = ['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed'];
  const statusRows = skillStatuses.map(status => {
    const count = metrics.skillCounts[status];
    return `<div class="analytics-row"><span>${status}</span><div class="meter ${status.toLowerCase().replace(' ', '-')}"><i style="width:${Math.round(count / totalSkills * 100)}%"></i></div><b>${count}</b></div>`;
  }).join('');
  const completedProjects = metrics.projectStates.filter(state => state.done).length;
  $('#view-analytics').innerHTML = `
    ${designHeader('LEARNING SIGNALS', 'Progress & analytics', 'A measurable snapshot of completed learning tasks, assessment gates, skill statuses, and project checklist progress.')}
    <div class="stats">
      <article class="stat"><div class="stat-head">Tracked progress<span class="stat-icon">${designSvg('chart')}</span></div><strong>${metrics.percentage}%</strong><small>${metrics.completedItems} / ${metrics.totalItems} items</small></article>
      <article class="stat"><div class="stat-head">Weeks passed<span class="stat-icon">${designSvg('check')}</span></div><strong>${metrics.completedWeeks}<small> / ${metrics.weeks.length}</small></strong><small>Delivery + score gates</small></article>
      <article class="stat"><div class="stat-head">Learning hours remaining<span class="stat-icon">${designSvg('clock')}</span></div><strong>${metrics.remainingHours}<small> hrs</small></strong><small>Full estimate for incomplete weeks</small></article>
      <article class="stat"><div class="stat-head">Projects completed<span class="stat-icon">${designSvg('folder')}</span></div><strong>${completedProjects}<small> / ${curriculum.projects.length}</small></strong><small>Required items checked</small></article>
      <article class="stat"><div class="stat-head">Portfolio criteria<span class="stat-icon">${designSvg('target')}</span></div><strong>${metrics.reviewedCriteria}<small> / ${metrics.rubricCount}</small></strong><small>Criteria rated 1–5</small></article>
    </div>
    <div class="analytics-grid">
      <article class="panel analytics-panel"><h2>Technology status</h2><p>Learning activity only; not a job proficiency assessment.</p><div class="analytics-list">${statusRows}</div></article>
      <article class="panel analytics-panel"><h2>Weekly completion</h2><p>A week passes with at least one checked deliverable and a self-assessment score of ${curriculum.weeks[0].assessment.passScore}/5 or higher.</p><div class="analytics-list">${metrics.weeks.map(week => {
        const status = designWeekStatus(week, metrics);
        const percentage = S.checks[`week-done-${week.n}`] ? 100 : Math.round(designWeekKeys(week).filter(id => completedCheck('checks', id)).length / designWeekKeys(week).length * 100);
        return `<div class="analytics-week"><span class="week-no">${S.checks[`week-done-${week.n}`] ? designSvg('check') : String(week.n).padStart(2, '0')}</span><div><b>Week ${week.n} · ${week.title}</b><small>${status === 'complete' ? 'Completion gate passed' : `${percentage}% practice items checked`}</small></div><span class="week-meta">${week.hours}h</span></div>`;
      }).join('')}</div></article>
      <article class="panel analytics-panel"><h2>Project evidence</h2><p>A project is complete when its required phases, tests, documentation, and repository deliverables are checked.</p><div class="analytics-list">${metrics.projectStates.map(state => {
        const percentage = state.total ? Math.round(state.completed / state.total * 100) : 0;
        return `<div class="analytics-row"><span>${state.project.id} · ${state.project.name}</span><div class="meter"><i style="width:${percentage}%"></i></div><b>${state.completed}/${state.total}</b></div>`;
      }).join('')}</div></article>
      <article class="panel analytics-panel"><h2>Assessment &amp; portfolio review</h2><p>Self-assessment counts as passed at the curriculum’s stated threshold. Portfolio criteria count once rated.</p><div class="analytics-list"><div class="analytics-row"><span>Passed weekly assessments</span><div class="meter"><i style="width:${Math.round(metrics.passedAssessments / metrics.weeks.length * 100)}%"></i></div><b>${metrics.passedAssessments}/${metrics.weeks.length}</b></div><div class="analytics-row"><span>Reviewed portfolio criteria</span><div class="meter"><i style="width:${Math.round(metrics.reviewedCriteria / (metrics.rubricCount || 1) * 100)}%"></i></div><b>${metrics.reviewedCriteria}/${metrics.rubricCount}</b></div><div class="analytics-row"><span>Interview prompts practiced</span><div class="meter"><i style="width:${Math.round(metrics.preparedPrompts / (DESIGN_PREP_ITEMS.length + metrics.weeks.reduce((sum, week) => sum + week.interview.length, 0)) * 100)}%"></i></div><b>${metrics.preparedPrompts}/${DESIGN_PREP_ITEMS.length + metrics.weeks.reduce((sum, week) => sum + week.interview.length, 0)}</b></div></div></article>
    </div>`;
};

window.settings = function settings() {
  const dark = document.body.classList.contains('dark');
  $('#view-settings').innerHTML = `
    ${designHeader('WORKSPACE PREFERENCES', 'Settings', 'Manage the local appearance and backup of your learning workspace.')}
    <div class="settings-grid">
      <article class="panel settings-card"><div class="settings-row"><div><h2>Appearance</h2><p>Choose a light or dark workspace. Your preference is saved locally in this browser.</p></div><button class="secondary-btn" type="button" data-action="theme">${dark ? 'Switch to light' : 'Switch to dark'}</button></div></article>
      <article class="panel settings-card"><h2>Progress backup</h2><p>Export a versioned JSON file to move your progress to another browser. Importing a backup validates it and asks before replacing saved progress.</p><div class="settings-actions"><button class="secondary-btn" type="button" data-action="export">${designSvg('arrow')} Export progress JSON</button><button class="secondary-btn" type="button" data-action="import">${designSvg('book')} Import progress JSON</button></div></article>
      <div class="privacy-note">${designSvg('target')}<span>Progress stays in this browser’s local storage unless you explicitly export it. GitHub Pages does not sync or store your personal progress. Keep exported notes private.</span></div>
      <article class="panel settings-card"><div class="settings-row"><div><h2>Reset local progress</h2><p>This permanently clears the progress saved in the current browser profile. Export a backup first if you may want it later.</p></div><button class="danger-btn" type="button" data-action="reset">Reset progress</button></div></article>
    </div>`;
};

window.progress = function progress() {
  const metrics = designMetrics();
  $('#sidePercent').textContent = `${metrics.percentage}%`;
  $('#sideBar').style.width = `${metrics.percentage}%`;
  $('#sideDone').textContent = `${metrics.completedWeeks} of ${metrics.weeks.length} weeks completed`;
  $('#topProgressText').textContent = `${metrics.percentage}%`;
  $('#topProgressBar').style.width = `${metrics.percentage}%`;
  $('#topWeek').textContent = `Week ${metrics.currentWeek.n}`;
};

window.all = function all() {
  overview(); weeks(); projects(); skills(); resources(); readiness(); portfolio(); analytics(); settings(); progress();
};

window.view = function view(name) {
  if (!Object.prototype.hasOwnProperty.call(DESIGN_VIEWS, name)) name = 'overview';
  const routeChanged = document.querySelector('.view.active')?.id !== `view-${name}`;
  document.querySelectorAll('.view').forEach(section => section.classList.toggle('active', section.id === `view-${name}`));
  document.querySelectorAll('[data-view]').forEach(link => {
    const active = link.dataset.view === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('#crumbCurrent').textContent = DESIGN_VIEWS[name];
  document.title = `${DESIGN_VIEWS[name]} — HealthTech Engineering`;
  if (location.hash !== `#${name}`) location.hash = name;
  $('#sidebar').classList.remove('show');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  if (routeChanged) window.scrollTo(0, 0);
  if (routeChanged && name === 'analytics') analytics();
  if (routeChanged && name === 'settings') settings();
};

function designIndexSearchItems() {
  const weeks = curriculum.weeks.map(week => ({
    type: 'week',
    id: week.n,
    label: `Week ${week.n} · ${week.title}`,
    detail: week.focus,
    searchable: [week.title, week.focus, week.project, ...week.tech, ...week.objectives, ...week.deliverables].join(' ')
  }));
  const technologies = curriculum.technologies.map(item => ({
    type: 'technology',
    id: item.id,
    label: item.name,
    detail: `${displayTechnologyCategory(item)} · Week ${item.week}`,
    searchable: `${item.name} ${item.category} ${displayTechnologyCategory(item)} ${item.project} ${item.depth.join(' ')}`
  }));
  const roles = curriculum.roles.map(role => ({
    type: 'role',
    id: role.name,
    label: role.name,
    detail: 'Job readiness · role requirements',
    searchable: [role.name, role.ready, ...(role.skills || []), ...(role.projects || []), ...(role.mandatory || []), ...(role.advantageous || []), ...(role.responsibilities || [])].join(' ')
  }));
  const resources = [
    ...curriculum.resources.map((item, index) => ({
      type: 'resource',
      id: `core-${index}`,
      label: item[0],
      detail: `${item[1]} · Core resource`,
      searchable: item.join(' ')
    })),
    ...curriculum.weeks.flatMap(week => week.resources.map((item, index) => ({
      type: 'resource',
      id: `week-${week.n}-${index}`,
      label: item[0],
      detail: `Week ${week.n} · ${week.title}`,
      searchable: `${item[0]} ${week.title} ${week.focus}`
    })))
  ];
  return [...weeks, ...projectSearchItems(), ...technologies, ...roles, ...resources];
}

function designCloseSearch(collapse = false) {
  const input = $('#globalSearch');
  const results = $('#searchResults');
  results.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
  designSearchActiveIndex = -1;
  designSearchItems.currentResults = [];
  if (collapse) {
    input.blur();
  }
}

function designRenderSearch(query) {
  const panel = $('#searchResults');
  const input = $('#globalSearch');
  const clear = $('#clearSearch');
  const trimmed = query.trim();
  clear.hidden = !trimmed;
  if (!trimmed) {
    designCloseSearch();
    return;
  }
  const terms = trimmed.toLocaleLowerCase().split(/\s+/);
  const matches = designSearchItems.map((item, index) => ({ item, index, search: `${item.label} ${item.detail} ${item.searchable}`.toLocaleLowerCase() }))
    .filter(result => terms.every(term => result.search.includes(term)))
    .map(result => ({
      ...result,
      score: result.item.label.toLocaleLowerCase().startsWith(trimmed.toLocaleLowerCase()) ? 0
        : result.item.label.toLocaleLowerCase().includes(trimmed.toLocaleLowerCase()) ? 1 : 2
    }))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, 8);
  designSearchItems.currentResults = matches.map(result => result.item);
  designSearchActiveIndex = -1;
  panel.innerHTML = matches.length
    ? matches.map((result, index) => `<div id="search-option-${index}" class="search-option" role="option" aria-selected="false" tabindex="-1" data-search-result="${index}"><span class="search-result-type">${esc(result.item.type)}</span><span class="search-result-copy"><b>${esc(result.item.label)}</b><small>${esc(result.item.detail)}</small></span>${designSvg('arrow')}</div>`).join('')
    : '<div class="search-empty" role="status">No roadmap results. Try a week, skill, project, role, or resource.</div>';
  panel.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  input.removeAttribute('aria-activedescendant');
}

window.updateRoadmapSearch = designRenderSearch;

document.addEventListener('focusout', event => {
  if (event.target instanceof Element && event.target.matches('#globalSearch')) {
    setTimeout(() => {
      if (!$('.search-wrap').contains(document.activeElement)) designCloseSearch(true);
    }, 0);
  }
});

function designOpenSearchResult(item) {
  if (!item) return;
  designCloseSearch(true);
  $('#globalSearch').value = item.label;
  $('#clearSearch').hidden = false;
  if (item.type === 'week') {
    S.open = item.id;
    save();
    weeks();
    view('weeks');
    requestAnimationFrame(() => document.getElementById(`week-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  } else if (item.type === 'project') {
    projects();
    view('projects');
    requestAnimationFrame(() => {
      const card = document.getElementById(`project-${item.id}`);
      if (!card) return;
      card.querySelector('details').open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  } else if (item.type === 'technology') {
    skills();
    $('#skillSearch').value = item.label;
    window.filter();
    view('skills');
    requestAnimationFrame(() => [...document.querySelectorAll('[data-tech-row]')].find(row => row.dataset.techRow === item.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  } else if (item.type === 'role') {
    readiness();
    view('readiness');
    requestAnimationFrame(() => [...document.querySelectorAll('[data-role]')].find(card => card.dataset.role === item.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  } else if (item.type === 'resource') {
    resources();
    view('resources');
    requestAnimationFrame(() => [...document.querySelectorAll('[data-resource-index]')].find(card => card.dataset.resourceIndex === item.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  }
}

designSearchItems = designIndexSearchItems();

window.addEventListener('hashchange', () => {
  const route = location.hash.slice(1);
  window.view(Object.prototype.hasOwnProperty.call(DESIGN_VIEWS, route) ? route : 'overview');
});

document.addEventListener('input', event => {
  if (event.target.matches('#skillSearch')) window.filter();
  if (event.target.matches('[data-note]')) {
    const field = event.target;
    const key = field.dataset.note;
    clearTimeout(designNoteTimers.get(key));
    const status = field.closest('.learning-note')?.querySelector('[data-note-status]');
    if (status) status.textContent = 'Saving…';
    designNoteTimers.set(key, setTimeout(() => designSaveNote(field), 300));
  }
});

function designSaveNote(field) {
  const key = field.dataset.note;
  clearTimeout(designNoteTimers.get(key));
  designNoteTimers.delete(key);
  S.notes[key] = field.value.slice(0, 2000);
  const saved = save();
  const status = field.closest('.learning-note')?.querySelector('[data-note-status]');
  if (status) status.textContent = saved ? 'Saved locally' : 'Save failed; export your progress before leaving';
}

document.addEventListener('focusout', event => {
  if (event.target instanceof Element && event.target.matches('[data-note]')) designSaveNote(event.target);
});

document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (!target.closest('.search-wrap') && !$('#searchResults').hidden) designCloseSearch(true);
  const weekAnchor = target.closest('[data-week-anchor]');
  if (weekAnchor) {
    event.preventDefault();
    document.getElementById(weekAnchor.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const searchResult = target.closest('[data-search-result]');
  if (searchResult) {
    designOpenSearchResult(designSearchItems.currentResults?.[Number(searchResult.dataset.searchResult)]);
    return;
  }
  if (target.closest('#clearSearch')) {
    $('#globalSearch').value = '';
    designRenderSearch('');
    $('#globalSearch').focus();
    return;
  }
  const openWeek = target.closest('[data-open-week]');
  if (openWeek) {
    event.preventDefault();
    const number = Number(openWeek.dataset.openWeek);
    if (Number.isInteger(number) && curriculum.weeks.some(week => week.n === number)) {
      S.open = number;
      save();
      weeks();
      view('weeks');
      requestAnimationFrame(() => {
        const phase = openWeek.dataset.openPhase || 'learn';
        const phaseTarget = document.getElementById(`week-${number}-${phase}`);
        (phaseTarget || document.getElementById(`week-${number}`))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    return;
  }
  const openProject = target.closest('[data-open-project]');
  if (openProject) {
    event.preventDefault();
    projects();
    view('projects');
    requestAnimationFrame(() => {
      const card = document.getElementById(`project-${openProject.dataset.openProject}`);
      if (!card) return;
      const details = card.querySelector('details');
      if (details) details.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    return;
  }
  const openTechnology = target.closest('[data-open-technology]');
  if (openTechnology) {
    event.preventDefault();
    const technology = curriculum.technologies.find(item => item.id === openTechnology.dataset.openTechnology);
    if (!technology) return;
    skills();
    $('#skillSearch').value = technology.name;
    window.filter();
    view('skills');
    requestAnimationFrame(() => {
      const row = [...document.querySelectorAll('[data-tech-row]')].find(item => item.dataset.techRow === technology.id);
      if (!row) return;
      row.querySelector('details').open = true;
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    return;
  }
  const saveWeights = target.closest('[data-action="save-role-weights"]');
  if (saveWeights) {
    const weights = Object.fromEntries([...document.querySelectorAll('[data-role-weight]')].map(input => [input.dataset.roleWeight, Number(input.value)]));
    const values = Object.values(weights);
    if (values.length !== 3 || values.some(value => !Number.isInteger(value) || value < 0 || value > 100) || values.reduce((total, value) => total + value, 0) !== 100) {
      $('#readinessWeightStatus').textContent = 'Enter whole-number percentages from 0 to 100 that add up to exactly 100.';
      return;
    }
    S.roleWeights = weights;
    save();
    readiness();
    toast('Readiness weights saved');
    return;
  }
  if (target.closest('#sidebarBackdrop')) {
    $('#sidebar').classList.remove('show');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }
  if (target.closest('#menuToggle')) {
    setTimeout(() => $('#menuToggle').setAttribute('aria-expanded', String($('#sidebar').classList.contains('show'))), 0);
  }
  if (target.closest('.week-summary')) {
    const summary = target.closest('.week-summary');
    setTimeout(() => summary.setAttribute('aria-expanded', String(summary.closest('.week-card').classList.contains('open'))), 0);
  }
  if (target.closest('#themeToggle') && $('#view-settings').classList.contains('active')) settings();
  const action = target.closest('[data-action]')?.dataset.action;
  if (action === 'export') $('#exportBtn').click();
  if (action === 'import') $('#importBtn').click();
  if (action === 'theme') $('#themeToggle').click();
  if (action === 'reset') $('#resetBtn').click();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') $('#menuToggle').setAttribute('aria-expanded', 'false');
  if (event.target instanceof Element && event.target.matches('#globalSearch')) {
    const results = designSearchItems.currentResults || [];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!results.length) return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      designSearchActiveIndex = (designSearchActiveIndex + direction + results.length) % results.length;
      $('#globalSearch').setAttribute('aria-activedescendant', `search-option-${designSearchActiveIndex}`);
      $('#searchResults').querySelectorAll('[data-search-result]').forEach((option, index) => {
        option.setAttribute('aria-selected', String(index === designSearchActiveIndex));
      });
      return;
    }
    if (event.key === 'Enter' && designSearchActiveIndex >= 0) {
      event.preventDefault();
      designOpenSearchResult(results[designSearchActiveIndex]);
      return;
    }
    if (event.key === 'Escape') designCloseSearch(true);
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'j') {
    event.preventDefault();
    $('#themeToggle').click();
  }
});

window.all();
document.body.classList.toggle('dark', S.theme === 'dark');
window.view(DESIGN_VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'overview');
