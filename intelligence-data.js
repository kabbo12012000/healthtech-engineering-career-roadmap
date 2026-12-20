const skillDependencies = [
  { prerequisite: 'T0', skill: 'T1', required: true },
  { prerequisite: 'T0', skill: 'T2', required: true },
  { prerequisite: 'T0', skill: 'T4', required: true },
  { prerequisite: 'T5', skill: 'T16', required: false },
  { prerequisite: 'T4', skill: 'T16', required: true },
  { prerequisite: 'T6', skill: 'T7', required: false },
  { prerequisite: 'T6', skill: 'T15', required: true },
  { prerequisite: 'T8', skill: 'T9', required: true },
  { prerequisite: 'T9', skill: 'T10', required: false },
  { prerequisite: 'T8', skill: 'T11', required: false },
  { prerequisite: 'T12', skill: 'T13', required: true },
  { prerequisite: 'T12', skill: 'T14', required: true },
  { prerequisite: 'T18', skill: 'T19', required: false },
  { prerequisite: 'T18', skill: 'T22', required: false },
  { prerequisite: 'T0', skill: 'T21', required: true },
  { prerequisite: 'T0', skill: 'T23', required: true },
  { prerequisite: 'T23', skill: 'T26', required: true },
  { prerequisite: 'T6', skill: 'T27', required: true },
  { prerequisite: 'T27', skill: 'T28', required: false },
  { prerequisite: 'T0', skill: 'T29', required: true },
  { prerequisite: 'T27', skill: 'T29', required: false },
  { prerequisite: 'T9', skill: 'T15', required: false }
];

const skillCompetencyStates = ['Applied in Project', 'Independently Proficient'];
const evidenceStatuses = ['Not Started', 'In Progress', 'Evidence Added', 'Verified', 'Completed'];
const projectEvidenceCriteria = {
  development: {
    label: 'Development',
    items: [
      { id: 'core', label: 'Core functionality implemented', required: true },
      { id: 'optional', label: 'Relevant optional feature implemented', required: false },
      { id: 'organization', label: 'Code is organized into clear modules', required: true },
      { id: 'errors', label: 'Input and error handling are implemented', required: true }
    ]
  },
  testing: {
    label: 'Testing',
    items: [
      { id: 'unit-tests', label: 'Unit tests cover core behavior', required: true },
      { id: 'integration-tests', label: 'Integration tests added where appropriate', required: false },
      { id: 'edge-cases', label: 'Important edge cases are tested', required: true },
      { id: 'test-results', label: 'Test results and command are documented', required: true }
    ]
  },
  documentation: {
    label: 'Documentation',
    items: [
      { id: 'readme', label: 'README explains purpose, setup, use, tests, and limits', required: true },
      { id: 'installation', label: 'Installation instructions are reproducible', required: true },
      { id: 'architecture', label: 'Architecture or data flow is documented', required: true },
      { id: 'api-docs', label: 'API documentation added where applicable', required: false },
      { id: 'decisions', label: 'Important technical decisions are recorded', required: false }
    ]
  },
  portfolio: {
    label: 'Portfolio',
    items: [
      { id: 'repository', label: 'GitHub repository link recorded', required: true },
      { id: 'screenshots', label: 'Genuine demonstration screenshots recorded', required: false },
      { id: 'demo', label: 'Demo URL recorded where available', required: false },
      { id: 'summary', label: 'Project summary and technologies are recorded', required: true }
    ]
  },
  engineering: {
    label: 'Engineering quality',
    items: [
      { id: 'git-history', label: 'Git history contains meaningful changes', required: true },
      { id: 'review', label: 'Code quality review completed', required: false },
      { id: 'security', label: 'Security review completed for the project scope', required: true },
      { id: 'definition-of-done', label: 'Definition of Done is satisfied', required: true }
    ]
  }
};
