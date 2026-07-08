# Learning Platform — v1 Spec (draft for sign-off)

A local-first, Duolingo-style web app that serves the curriculum in CURRICULUM.md. Building it is project P0 — Darren's first real repo.

## Stack (proposed)
- **Next.js + React + SQLite** — one process, runs with `npm run dev`, zero external services
- Lessons live as **markdown files** in `content/` (frontmatter carries quiz questions + practice tasks) — so writing/updating lessons is just editing files, and Claude Code can author new content with a `/new-lesson` skill later (M10)
- SQLite stores only *your state*: progress, quiz results, SRS scheduling, streaks
- Deployed to the real internet later as the M14 exercise

## v1 features (build order)
1. **Curriculum tree** — phases → modules → subunits from `content/`; locked/unlocked flow
2. **Lesson reader** — clean typography, mobile-friendly, dark mode
3. **Quiz engine** — MCQ + short-answer after each subunit; pass unlocks the next
4. **SRS review deck** — SM-2 scheduling; every quiz question becomes a card; daily review queue
5. **Streaks** — a day counts if the SRS queue is cleared; calendar heatmap (GitHub-graph style)
6. **Progress bars** — per-subunit bar while inside a subunit; per-module bars on the tree view
7. **Practice checklist** — each subunit's hands-on agent task, checked off manually

## v2 (after Phase 1)
- Claude API grading of free-text answers (ties into M16)
- Stats dashboard (time, accuracy, weak topics)
- "What's new Wednesdays" feed
- LAN/phone access for commute review (or fold into P1's app)

## Build plan (P0, ~3 sessions)
1. **Session 1:** scaffold repo, content pipeline, curriculum tree + lesson reader; first git commits + push (this IS module M2's practice)
2. **Session 2:** quiz engine + SRS + streaks
3. **Session 3:** progress bars, polish, seed Phase 0 lesson content

Written by Claude with Darren, July 8, 2026.
