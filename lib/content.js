import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

// Walks content/, parses every lesson's frontmatter, and returns the curriculum
// ordered as phases → modules → subunits. The markdown files are the single
// source of truth: adding a lesson = adding a file.
export function loadCurriculum() {
  const phases = new Map();

  for (const moduleDir of fs.readdirSync(CONTENT_DIR).sort()) {
    const dirPath = path.join(CONTENT_DIR, moduleDir);
    if (!fs.statSync(dirPath).isDirectory()) continue;

    for (const file of fs.readdirSync(dirPath).sort()) {
      if (!file.endsWith('.md')) continue;
      const raw = fs.readFileSync(path.join(dirPath, file), 'utf8');
      const { data } = matter(raw);
      const lesson = normalize(data, moduleDir, file);

      if (!phases.has(lesson.phase)) {
        phases.set(lesson.phase, { phase: lesson.phase, phaseTitle: lesson.phaseTitle, modules: new Map() });
      }
      const phase = phases.get(lesson.phase);
      if (!phase.modules.has(lesson.module)) {
        phase.modules.set(lesson.module, {
          module: lesson.module,
          moduleTitle: lesson.moduleTitle,
          kind: lesson.kind,
          subunits: [],
        });
      }
      phase.modules.get(lesson.module).subunits.push(lesson);
    }
  }

  return [...phases.values()]
    .sort((a, b) => a.phase - b.phase)
    .map(p => ({
      ...p,
      modules: [...p.modules.values()]
        .sort((a, b) => moduleOrder(a.module) - moduleOrder(b.module))
        .map(m => ({ ...m, subunits: m.subunits.sort((a, b) => a.order - b.order) })),
    }));
}

export function loadLesson(slug) {
  for (const moduleDir of fs.readdirSync(CONTENT_DIR)) {
    const dirPath = path.join(CONTENT_DIR, moduleDir);
    if (!fs.statSync(dirPath).isDirectory()) continue;
    for (const file of fs.readdirSync(dirPath)) {
      if (!file.endsWith('.md')) continue;
      const raw = fs.readFileSync(path.join(dirPath, file), 'utf8');
      const { data, content } = matter(raw);
      if (data.slug === slug) return { ...normalize(data, moduleDir, file), body: content };
    }
  }
  return null;
}

// Flat ordered list of all subunits — used for prev/next navigation.
export function lessonSequence() {
  return loadCurriculum().flatMap(p => p.modules.flatMap(m => m.subunits));
}

function normalize(data, moduleDir, file) {
  const required = ['slug', 'title', 'phase', 'phaseTitle', 'module', 'moduleTitle', 'order'];
  for (const key of required) {
    if (data[key] === undefined) {
      throw new Error(`content/${moduleDir}/${file} is missing frontmatter field "${key}"`);
    }
  }
  return {
    slug: data.slug,
    title: data.title,
    phase: data.phase,
    phaseTitle: data.phaseTitle,
    module: data.module,
    moduleTitle: data.moduleTitle,
    kind: data.kind ?? 'lesson', // 'lesson' | 'project'
    order: data.order,
    minutes: data.minutes ?? 15,
    practice: data.practice ?? [],
    quiz: data.quiz ?? [],
    stub: data.stub ?? false,
  };
}

// Modules sort by their number ("M3" → 3); projects ("P0", "P-R") sort via explicit order.
function moduleOrder(moduleId) {
  const m = /^M(\d+)/.exec(moduleId);
  if (m) return Number(m[1]);
  const p = { 'P0': 3.5, 'P-R': 3.6, 'P1': 8.5, 'P2': 13.5, 'P3': 18.5 };
  return p[moduleId] ?? 99;
}
