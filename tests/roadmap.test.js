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

test('backup export is versioned and imports validate before returning progress', () => {
  const { context, curriculum } = loadApplication();
  const id = curriculum.technologies[0].id;
  vm.runInContext(`S.tech[${JSON.stringify(id)}] = 'Completed'`, context);
  const backup = plain(vm.runInContext('createProgressBackup()', context));
  assert.equal(backup.schemaVersion, 3);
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

  const invalid = { ...backup, progress: { ...backup.progress, tech: { [id]: '<img>' } } };
  assert.throws(() => vm.runInContext(`validateProgressBackup(${JSON.stringify(invalid)})`, context), /technology section contains invalid data/);
});
