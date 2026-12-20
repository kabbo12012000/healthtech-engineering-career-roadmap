const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function loadCurriculum(context = vm.createContext({})) {
  vm.runInContext(read('data.js'), context);
  vm.runInContext(read('audit-data.js'), context);
  vm.runInContext(read('intelligence-data.js'), context);
  return { context, curriculum: vm.runInContext('curriculum', context) };
}

function loadApplication(storedProgress = null) {
  const values = new Map();
  if (storedProgress !== null) values.set('healthtech-roadmap-v1', storedProgress);
  const elements = new Map();
  const element = () => ({
    addEventListener() {},
    classList: { add() {}, remove() {}, toggle() {} },
    style: {},
    textContent: '',
    value: ''
  });
  const document = {
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, element());
      return elements.get(selector);
    },
    querySelectorAll() { return []; },
    addEventListener() {}
  };
  const context = vm.createContext({
    document,
    localStorage: {
      getItem: key => values.has(key) ? values.get(key) : null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key)
    },
    console: { error() {} },
    URL,
    location: { hash: '', reload() {} },
    setTimeout() { return 0; },
    clearTimeout() {}
  });
  context.window = context;
  const { curriculum } = loadCurriculum(context);
  vm.runInContext(read('app.js'), context);
  return { context, values, curriculum };
}

const plain = value => JSON.parse(JSON.stringify(value));

test('curriculum has complete core records and valid internal references', () => {
  const { curriculum } = loadCurriculum();
  const projectIds = new Set(curriculum.projects.map(project => project.id));
  const weekNumbers = new Set(curriculum.weeks.map(week => week.n));
  const technologyNames = new Set(curriculum.technologies.map(technology => technology.name));
  const unique = values => new Set(values).size === values.length;

  assert.equal(curriculum.weeks.length, 10);
  assert.equal(unique(curriculum.weeks.map(week => week.n)), true);
  assert.equal(unique(curriculum.projects.map(project => project.id)), true);
  assert.equal(unique(curriculum.technologies.map(technology => technology.id)), true);

  for (const week of curriculum.weeks) {
    for (const field of ['title', 'focus', 'prereq', 'objectives', 'topics', 'resources', 'exercises', 'deliverables', 'checks', 'interview', 'assessment']) {
      assert.ok(week[field] !== undefined, `week ${week.n} is missing ${field}`);
    }
    assert.equal(week.resourceEffort.length, week.resources.length);
    assert.equal(week.assessment.conceptual.length, 5);
    for (const [, url] of week.resources) assert.equal(new URL(url).protocol, 'https:');
  }

  for (const technology of curriculum.technologies) {
    assert.ok(weekNumbers.has(technology.week), `${technology.name} references a missing week`);
    const references = technology.project.match(/P\d+/g) || [];
    for (const project of references) assert.ok(projectIds.has(project), `${technology.name} references missing project ${project}`);
  }

  for (const project of curriculum.projects) {
    for (const dependency of project.deps.match(/\bP\d+\b/g) || []) {
      assert.ok(projectIds.has(dependency), `${project.id} references missing dependency ${dependency}`);
    }
  }

  for (const role of curriculum.roles) {
    assert.ok(role.mandatory.length > 0, `${role.name} needs at least one required skill`);
    for (const skill of [...role.mandatory, ...role.advantageous]) {
      assert.ok(technologyNames.has(skill), `${role.name} has unmapped skill ${skill}`);
    }
    for (const project of role.projects) assert.ok(projectIds.has(project), `${role.name} references missing project ${project}`);
  }

  const urls = [
    ...curriculum.resources.map(resource => resource[2]),
    ...curriculum.verifiedExamples.map(example => example.url)
  ];
  for (const url of urls) assert.equal(new URL(url).protocol, 'https:');
});

test('navigation links have matching view sections', () => {
  const html = read('index.html');
  const views = [...html.matchAll(/data-view="([^"]+)"/g)].map(match => match[1]);
  const sections = new Set([...html.matchAll(/id="view-([^"]+)"/g)].map(match => match[1]));
  assert.ok(views.length > 0);
  for (const view of views) assert.ok(sections.has(view), `navigation target ${view} has no view section`);
  assert.match(read('design.js'), /addEventListener\('hashchange'/);
});

test('weekly completion requires a deliverable and a passing score', () => {
  const { context } = loadApplication();
  vm.runInContext('S.scores[1] = 3; refreshGates()', context);
  assert.equal(vm.runInContext('S.checks["week-done-1"]', context), false);

  vm.runInContext('S.checks["w1-d0"] = true; refreshGates()', context);
  assert.equal(vm.runInContext('S.checks["week-done-1"]', context), true);

  vm.runInContext('S.scores[1] = 2; refreshGates()', context);
  assert.equal(vm.runInContext('S.checks["week-done-1"]', context), false);
});

test('technology status changes are validated and tracked', () => {
  const { curriculum } = loadCurriculum();
  const stub = { addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} }, style: {}, textContent: '' };
  const appContext = vm.createContext({
    document: { querySelector: () => stub, querySelectorAll: () => [], addEventListener() {} },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    console: { error() {} },
    location: { hash: '', reload() {} }
  });
  appContext.window = appContext;
  vm.runInContext(read('data.js'), appContext);
  vm.runInContext(read('audit-data.js'), appContext);
  vm.runInContext(read('intelligence-data.js'), appContext);
  vm.runInContext(read('app.js'), appContext);
  const id = curriculum.technologies[0].id;

  vm.runInContext(`updateTechnologyStatus(${JSON.stringify(id)}, 'Learning')`, appContext);
  assert.equal(vm.runInContext(`S.tech[${JSON.stringify(id)}]`, appContext), 'Learning');
  assert.equal(vm.runInContext('S.history.at(-1).type', appContext), 'status');
  assert.throws(() => vm.runInContext(`updateTechnologyStatus(${JSON.stringify(id)}, '<img>')`, appContext), /Unsupported learning status/);
});

test('local storage saves progress and leaves unreadable data untouched', () => {
  const { context, values } = loadApplication();
  vm.runInContext('progress = () => {}; S.checks["w1-e0"] = true; save()', context);
  assert.equal(JSON.parse(values.get('healthtech-roadmap-v1')).checks['w1-e0'], true);

  const sanitized = loadApplication(JSON.stringify({
    checks: { 'w1-e0': true, malformed: 'not a boolean' },
    tech: { T0: 'Learning', T1: '<img onerror=alert(1)>' }
  }));
  assert.equal(vm.runInContext('S.checks["w1-e0"]', sanitized.context), true);
  assert.equal(vm.runInContext('S.checks.malformed', sanitized.context), undefined);
  assert.equal(vm.runInContext('S.tech.T0', sanitized.context), 'Learning');
  assert.equal(vm.runInContext('S.tech.T1', sanitized.context), undefined);
  assert.equal(vm.runInContext('storageDataWasSanitized', sanitized.context), true);

  const corrupted = '{not json';
  const blocked = loadApplication(corrupted);
  assert.equal(vm.runInContext('save()', blocked.context), false);
  assert.equal(blocked.values.get('healthtech-roadmap-v1'), corrupted);
});

test('local recovery preserves valid week-tagged history when one new record is malformed', () => {
  const { context } = loadApplication(JSON.stringify({
    activity: [
      { at: '2026-01-02T03:04:05.000Z', week: 1, type: 'task-completed', ref: 'w1-o0', label: 'Objective', detail: 'Marked complete.' },
      { at: '2026-01-02T03:04:05.000Z', week: 1, type: 'project-progress', ref: 'P1:core', label: 'Project', detail: 'Updated a project evidence item.' },
      { at: 'invalid', week: 1, type: 'task-completed', ref: 'bad', label: 'Bad', detail: 'Malformed.' }
    ],
    reviews: {
      '1': { learned: 'Typed Python', difficult: '', built: '', improve: '' },
      '11': { learned: 'Invalid week', difficult: '', built: '', improve: '' }
    }
  }));
  assert.equal(vm.runInContext('S.activity.length', context), 2);
  assert.equal(vm.runInContext('S.activity[0].label', context), 'Objective');
  assert.equal(vm.runInContext('S.activity[1].type', context), 'evidence');
  assert.equal(vm.runInContext('S.reviews["1"].learned', context), 'Typed Python');
  assert.equal(vm.runInContext('S.reviews["11"]', context), undefined);
  assert.equal(vm.runInContext('storageDataWasSanitized', context), true);
});

test('backup export is versioned and imports validate before returning progress', () => {
  const { context, curriculum } = loadApplication();
  const id = curriculum.technologies[0].id;
  vm.runInContext(`S.tech[${JSON.stringify(id)}] = 'Completed'`, context);
  const backup = plain(vm.runInContext('createProgressBackup()', context));
  assert.equal(backup.schemaVersion, 4);
  assert.equal(backup.format, 'healthtech-roadmap-progress');
  assert.equal(backup.progress.tech[id], 'Completed');

  const imported = plain(vm.runInContext(`validateProgressBackup(${JSON.stringify(backup)})`, context));
  assert.equal(imported.tech[id], 'Completed');
  assert.deepEqual(imported.roleWeights, { required: 70, advantageous: 20, projects: 10 });

  const legacy = plain(vm.runInContext(`validateProgressBackup(${JSON.stringify({ checks: { 'w1-e0': true }, tech: { [id]: 'Learning' } })})`, context));
  assert.equal(legacy.checks['w1-e0'], true);
  assert.deepEqual(legacy.notes, {});

  const versionTwo = {
    schemaVersion: 2,
    progress: {
      checks: {},
      tech: { [id]: 'Needs Revision' },
      notes: { [`tech:${id}`]: 'Review this topic' },
      history: []
    }
  };
  const migrated = plain(vm.runInContext(`validateProgressBackup(${JSON.stringify(versionTwo)})`, context));
  assert.equal(migrated.tech[id], 'Needs Revision');
  assert.equal(migrated.notes[`tech:${id}`], 'Review this topic');
  assert.deepEqual(migrated.roleWeights, { required: 70, advantageous: 20, projects: 10 });
  assert.deepEqual(migrated.activity, []);
  assert.deepEqual(migrated.reviews, {});

  const invalid = { ...backup, progress: { ...backup.progress, tech: { [id]: '<img>' } } };
  assert.throws(() => vm.runInContext(`validateProgressBackup(${JSON.stringify(invalid)})`, context), /technology section contains invalid data/);
});

test('weekly activity is curriculum-week tagged, bounded, and deduplicated', () => {
  const { context } = loadApplication();
  vm.runInContext(`recordWeeklyActivity('task-completed','w1-o0','Objective','Marked complete.')`, context);
  vm.runInContext(`recordWeeklyActivity('task-completed','w1-o0','Objective','Marked complete.')`, context);
  assert.equal(vm.runInContext('S.activity.length', context), 1);
  assert.equal(vm.runInContext('S.activity[0].week', context), 1);
  assert.equal(vm.runInContext('S.activity[0].type', context), 'task-completed');
  vm.runInContext('for(let i=0;i<305;i++)recordWeeklyActivity("revisited","item-"+i,"Item","Opened to revisit.")', context);
  assert.equal(vm.runInContext('S.activity.length', context), 300);
});

test('skill dependency graph rejects missing references and circular paths', () => {
  const { context } = loadApplication();
  const valid = vm.runInContext('dependencyGraphReport()', context);
  assert.equal(valid.valid, true);
  const missing = vm.runInContext(`dependencyGraphReport(curriculum.technologies,[{prerequisite:'T0',skill:'missing',required:true}])`, context);
  assert.equal(missing.valid, false);
  assert.match(missing.errors.join(' '), /Unknown skill reference/);
  const circular = vm.runInContext(`dependencyGraphReport(curriculum.technologies,[{prerequisite:'T0',skill:'T1',required:true},{prerequisite:'T1',skill:'T0',required:false}])`, context);
  assert.equal(circular.valid, false);
  assert.match(circular.errors.join(' '), /Circular skill dependency/);
});

test('required skill prerequisites block readiness while recommended edges do not', () => {
  const { context } = loadApplication();
  vm.runInContext(`S.tech.T0='Learning'`, context);
  const blocked = vm.runInContext(`skillDependencyReadiness('T1')`, context);
  assert.equal(blocked.ready, false);
  assert.equal(blocked.blocked.length, 1);
  const ready = vm.runInContext(`skillDependencyReadiness('T22',[{prerequisite:'T18',skill:'T22',required:false}])`, context);
  assert.equal(ready.ready, true);
  assert.equal(ready.recommended.length, 1);
});

test('project evidence validates safe URLs and calculates transparent category counts', () => {
  const { context } = loadApplication();
  const normalized = vm.runInContext(`normalizeProjectEvidence({status:'Evidence Added',summary:'Working prototype',links:{github:'https://github.com/example/project'},criteria:{core:true,'unit-tests':true,repository:true}})`, context);
  assert.equal(normalized.links.github, 'https://github.com/example/project');
  const counts = plain(vm.runInContext(`calculateEvidenceReadiness(${JSON.stringify(normalized)})`, context));
  assert.deepEqual(counts.find(item => item.key === 'development'), {
    key: 'development', label: 'Development', evidenced: 1, total: 3, optionalEvidence: 0
  });
  assert.throws(() => vm.runInContext(`normalizeProjectEvidence({links:{github:'javascript:alert(1)'}})`, context), /invalid URL/);
  assert.throws(() => vm.runInContext(`normalizeProjectEvidence({status:'Verified'})`, context), /must be recorded/);
});

test('project verification requires confirmation and completion requires all required evidence', () => {
  const { context } = loadApplication();
  vm.runInContext(`S.projectEvidence.P1=normalizeProjectEvidence({criteria:{core:true}})`, context);
  assert.throws(() => vm.runInContext(`updateProjectEvidenceStatus('P1','Verified')`, context), /Explicit confirmation/);
  vm.runInContext(`updateProjectEvidenceStatus('P1','Verified',true)`, context);
  assert.throws(() => vm.runInContext(`updateProjectEvidenceStatus('P1','Completed')`, context), /All required/);
  vm.runInContext(`S.projectEvidence.P1=normalizeProjectEvidence({status:'Verified',criteria:{core:true,organization:true,errors:true,'unit-tests':true,'edge-cases':true,'test-results':true,readme:true,installation:true,architecture:true,repository:true,summary:true,'git-history':true,security:true,'definition-of-done':true}})`, context);
  vm.runInContext(`updateProjectEvidenceStatus('P1','Completed')`, context);
  assert.equal(vm.runInContext(`S.projectEvidence.P1.status`, context), 'Completed');
});

test('removing required evidence from a completed project requires confirmation and downgrades safely', () => {
  const { context } = loadApplication();
  const requiredId = vm.runInContext(`Object.values(projectEvidenceCriteria).flatMap(group=>group.items.filter(item=>item.required))[0].id`, context);
  const criteria = plain(vm.runInContext(`Object.fromEntries(evidenceCriterionIds().map(id=>[id,true]))`, context));
  vm.runInContext(`S.projectEvidence.P1=normalizeProjectEvidence({status:'Completed',summary:'Reviewed implementation',criteria:${JSON.stringify(criteria)}})`, context);

  assert.throws(() => vm.runInContext(`updateProjectEvidenceCriterion('P1',${JSON.stringify(requiredId)},false)`, context), /Confirmation is required/);
  assert.equal(vm.runInContext(`S.projectEvidence.P1.criteria[${JSON.stringify(requiredId)}]`, context), true);
  const update = plain(vm.runInContext(`updateProjectEvidenceCriterion('P1',${JSON.stringify(requiredId)},false,true)`, context));
  assert.equal(update.statusChanged, true);
  assert.equal(update.previousStatus, 'Completed');
  assert.equal(update.record.status, 'Verified');
  assert.equal(update.record.criteria[requiredId], false);
});

test('version-four backups round-trip reflections, activity, competency, and project evidence', () => {
  const { context } = loadApplication();
  vm.runInContext(`S.reviews['1']={learned:'Typed Python',difficult:'Fixtures',built:'CLI',improve:'Test edge cases',updatedAt:'2026-01-02T03:04:05.000Z'}`, context);
  vm.runInContext(`S.competency.T0='Independently Proficient'`, context);
  vm.runInContext(`S.projectEvidence.P1=normalizeProjectEvidence({status:'Evidence Added',summary:'CLI prototype',links:{github:'https://github.com/example/cli'},criteria:{core:true}})`, context);
  vm.runInContext(`recordWeeklyActivity('task-completed','w1-o0','Objective','Marked complete.')`, context);
  const backup = plain(vm.runInContext('createProgressBackup()', context));
  const imported = plain(vm.runInContext(`validateProgressBackup(${JSON.stringify(backup)})`, context));
  assert.equal(imported.reviews['1'].learned, 'Typed Python');
  assert.equal(imported.activity.length, 1);
  assert.equal(imported.competency.T0, 'Independently Proficient');
  assert.equal(imported.projectEvidence.P1.status, 'Evidence Added');
  const invalid = { ...backup, progress: { ...backup.progress, projectEvidence: { P1: { status: 'Verified' } } } };
  assert.throws(() => vm.runInContext(`validateProgressBackup(${JSON.stringify(invalid)})`, context), /must be recorded/);
});
