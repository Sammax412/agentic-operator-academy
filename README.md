# 🎓 Agentic Operator Academy

A self-built, Duolingo-style learning platform for mastering **Claude Code and agentic engineering** — lessons, quizzes, spaced repetition, streaks, and hands-on agent practice, running entirely locally.

Built *with* Claude Code, to learn Claude Code. The first project in its own curriculum.

## Why

Paid platforms teach AI tools behind subscriptions, with generic content that goes stale as the tools evolve monthly. This is the alternative: a personal curriculum (see [CURRICULUM.md](CURRICULUM.md)) grounded in an evidence-based skill baseline, with every lesson written for one specific learner and updated as the ecosystem changes.

- **54 subunits · 19 modules · 4 phases** — from terminal fundamentals to multi-agent orchestration and overnight autonomous operations
- **5 real portfolio projects** as the practice spine, including a PE research agent built on the job
- **Read → quiz → practice → spaced repetition** loop; streaks reward consistency, not bingeing

## Stack

Next.js (App Router) · React · better-sqlite3 · lessons as plain markdown with frontmatter (content is the source of truth — adding a lesson = adding a file)

## Run it

```bash
npm install
npm run dev   # → http://localhost:3000
```

Your progress, quiz results, and streak live in `data/academy.db` (gitignored) — the repo carries the school, not the report card.

## Status

- [x] Session 1 — scaffold, content pipeline, curriculum tree, lesson reader, progress tracking, streaks
- [ ] Session 2 — quiz engine + SRS review deck
- [ ] Session 3 — polish, stats, full Phase 0 content
