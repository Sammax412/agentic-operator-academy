// Generates stub lesson files for every subunit in CURRICULUM.md.
// Existing files are never overwritten — written lessons always win.
// Run: node scripts/seed-content.mjs

import fs from 'node:fs';
import path from 'node:path';

const PHASES = {
  0: 'The Cockpit',
  1: 'The Operator',
  2: 'The Force Multiplier',
  3: 'The Builder-Consultant',
};

// [module, moduleTitle, phase, dir, [subunit titles] | 'project', projectTitle?]
const MAP = [
  ['M0', 'Orientation', 0, 'm00-orientation', ['How this curriculum works']],
  ['M1', 'Terminal survival', 0, 'm01-terminal', [
    'The shell mental model',
    'Files, paths, and navigation',
    'Just enough sysadmin',
  ]],
  ['M2', 'Git & GitHub from zero', 0, 'm02-git-github', [
    'Why version control exists',
    'Repo, commit, branch, merge',
    'GitHub — remotes, push/pull, README culture',
    'Git as your undo button',
  ]],
  ['M3', 'Claude Code core', 0, 'm03-claude-code-core', [
    'The harness surface',
    'What an agent is',
    'CLAUDE.md & project memory',
    'Plan mode & permission modes',
    'Context management',
    'Models & economics',
    'Sessions, resume, and history',
  ]],
  ['P0', 'Build this platform', 0, 'p0-platform', 'project'],
  ['P-R', 'PE Research Agent (sprint, due Jul 31)', 0, 'pr-research-agent', 'project'],
  ['M4', 'Spec-writing & decomposition', 1, 'm04-spec-writing', [
    'The one-shot spec',
    'Decomposition',
    'Steering',
  ]],
  ['M5', "Reading code you didn't write", 1, 'm05-reading-code', [
    'Anatomy of a project',
    'Reading functions & classes',
    'Reading a diff',
    'Code smells for reviewers',
  ]],
  ['M6', 'Verification — make the agent prove it', 1, 'm06-verification', [
    'The verification mindset',
    'Tests without writing tests',
    'End-to-end checks',
  ]],
  ['M7', 'Debugging loops', 1, 'm07-debugging', [
    'Errors as evidence',
    'When the agent spins',
  ]],
  ['M8', 'Git workflows with agents', 1, 'm08-git-workflows', [
    'Branch-per-feature',
    'Recovering from bad agent work',
  ]],
  ['P1', 'Chinese vocab OCR flashcards', 1, 'p1-flashcards', 'project'],
  ['M9', 'MCP servers', 2, 'm09-mcp', [
    'What MCP is',
    'Choosing & configuring servers',
  ]],
  ['M10', 'Skills & slash commands', 2, 'm10-skills', [
    'Packaging expertise',
    'Build your own',
  ]],
  ['M11', 'Subagents & parallel work', 2, 'm11-subagents', [
    'Why your chats "call agents on their own"',
    'Delegation patterns',
    'When parallelism hurts',
  ]],
  ['M12', 'Hooks, headless & automation', 2, 'm12-automation', [
    'Hooks',
    'Headless mode',
    'Auto-ingest pipeline',
  ]],
  ['M13', 'Agentic theory deep-dive', 2, 'm13-agentic-theory', [
    'Failure modes',
    'Evals & reliability',
    'The economics of agents',
  ]],
  ['P2', 'Internship path analyzer', 2, 'p2-path-analyzer', 'project'],
  ['M14', 'Web app anatomy & deployment', 3, 'm14-deployment', [
    'Frontend / backend / database',
    'Shipping',
    'Secrets & safety',
  ]],
  ['M15', 'GitHub Actions & cloud agents', 3, 'm15-github-actions', [
    'CI basics',
    '@claude on GitHub',
  ]],
  ['M16', 'Claude API & Agent SDK', 3, 'm16-api-sdk', [
    'API fundamentals',
    'Build a mini-agent',
  ]],
  ['M17', 'Multi-agent orchestration', 3, 'm17-orchestration', [
    'Pipelines & fan-out',
    'Overnight operations',
    'Capstone orchestration',
  ]],
  ['M18', 'The consulting portfolio', 3, 'm18-portfolio', [
    'Case-study storytelling',
    'Interview narrative',
  ]],
  ['P3', 'Asana-lite (capstone)', 3, 'p3-asana-lite', 'project'],
];

const root = path.join(process.cwd(), 'content');
let created = 0, skipped = 0;

for (const [mod, modTitle, phase, dir, subunits] of MAP) {
  const dirPath = path.join(root, dir);
  fs.mkdirSync(dirPath, { recursive: true });

  const isProject = subunits === 'project';
  const items = isProject
    ? [{ slug: mod.toLowerCase().replace('.', '-'), title: modTitle, order: 1, file: 'project.md' }]
    : subunits.map((title, i) => {
        const num = mod.slice(1); // "M3" -> "3"
        return { slug: `${num}-${i + 1}`, title: `${num}.${i + 1} ${title}`, order: i + 1, file: `${num}.${i + 1}.md` };
      });

  for (const item of items) {
    const filePath = path.join(dirPath, item.file);
    if (fs.existsSync(filePath)) { skipped++; continue; }
    const fm = [
      '---',
      `slug: "${item.slug}"`,
      `title: "${item.title.replace(/"/g, '\\"')}"`,
      `phase: ${phase}`,
      `phaseTitle: "${PHASES[phase]}"`,
      `module: "${mod}"`,
      `moduleTitle: "${modTitle.replace(/"/g, '\\"')}"`,
      `order: ${item.order}`,
      `kind: "${isProject ? 'project' : 'lesson'}"`,
      'stub: true',
      '---',
      '',
      `# ${item.title}`,
      '',
      '_This lesson is on the roadmap but not yet written. See CURRICULUM.md for its scope._',
      '',
    ].join('\n');
    fs.writeFileSync(filePath, fm);
    created++;
  }
}

console.log(`seed-content: ${created} created, ${skipped} skipped (already exist)`);
