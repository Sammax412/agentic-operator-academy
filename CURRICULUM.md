# The Agentic Operator Curriculum — v0.1 (draft for sign-off)

**Student:** Darren — rising junior CS major, CS1-level hands-on coding, Python focus, empty GitHub, Max 20x plan.
**Goal:** By Fall 2026 recruiting season: a public portfolio that says *"I automate business workflows with AI agents"* — aimed at finance-with-tech-angle and AI-consultancy roles, not pure SWE.
**Skill target:** Read-and-review code literacy + expert agent orchestration. Zero code-writing drills.
**Format:** 54 subunits across 19 modules and 4 phases, with 5 portfolio projects woven through. Each subunit = a medium-length read + a quiz + (usually) a hands-on agent task.

---

## Baseline assessment (from analysis of all 40 sessions, June 9 – July 8, 2026)

Darren is **not a beginner who needs delegation taught — he's a power user without vocabulary.** In one month he self-invented: hub-and-spoke orchestration (PM chat + disposable runner sessions with written briefs), independent auditor chats with clean-room contamination control, scoped safety mandates before irreversible actions, deliberate Opus/Fable model selection, and empirical verification loops. He already runs browser automation and parallel subagents.

What he lacks is the **built-in feature surface**: zero intentional plan mode, no CLAUDE.md, no git (filename-suffix versioning + hand-rolled ledgers), ~15 slash commands ever (all cosmetic), shell-vs-Claude-prompt confusion, didn't know `--resume`, pastes image *paths* instead of images. And his verification discipline is **reactive** — rigorous only after being burned (the fabricated-sources incident), thin otherwise (accepted "is it fully mapped?" self-report unchecked).

**Teaching stance throughout: "You already invented this — here's the button."** Every module explicitly maps one of his manual patterns onto the primitive that automates it:

| He invented (manually) | The curriculum maps it to |
|---|---|
| Written briefs pasted into fresh runner chats | Plan mode, subagents, custom skills (M3.3, M11, M10) |
| `Arena_Project_Context.md` re-read every session | CLAUDE.md + memory (M3.2) |
| Filename versioning v4→v8 + JSONL change ledgers | Git (M2, M8) |
| ALL-CAPS safety guardrails in prompts | Permission rules, settings.json, hooks (M3.3, M12) |
| Independent auditor chats | Subagent verification stages (M11, M17) |
| "Continue" nudges on multi-day runs | Headless mode, scheduled agents, hooks (M12) |
| Asking Claude to "teach me prompting" | M4 spec-writing, formalized |

---

## Daily formats (pick by available time)

| Day size | Time | What you do |
|---|---|---|
| Keep-the-streak | 10 min | SRS review cards only |
| Small | 30 min | SRS + read one subunit + quiz |
| Medium | 60–90 min | SRS + subunit + one project task |
| Large | 2 hr | SRS + project sprint (orchestration practice) |

Streak = SRS done. Progress bars: per-subunit while inside one; per-module otherwise.

---

## ⚡ Priority sprint — PE Research Agent (July 8–31, hard deadline)

Darren's PE internship ends July 31. Before then: build a **reliable research agent** for the firm. This becomes project **P-R**, jumps the queue, and the sprint pulls its prerequisite modules forward (just-in-time ordering) — the sprint IS the curriculum for weeks 1–3.

**Architecture decision:** a *reliable-research core* (fan-out research subagents + a mandatory source-verification stage: every claim traced to an accessible link containing the quoted fact — the IBIH audit machinery, formalized) with *specialized playbooks as Skills on top* (`/company-intro <name>`, `/market-size <segment>`, ...). "General agent that researches anything reliably" is the core; each associate interview becomes one encoded playbook. Built as Claude Code skills + subagents, not a from-scratch app — fastest path, and productizing via the Agent SDK stays available later (M16).

**Sprint plan:**
- **Week 1 (Jul 8–14):** P0 platform v1 in 2–3 sessions (doubles as M2/M3 practice) · interview associates at work, collect research playbooks (this is M18-style requirements gathering — consulting reps) · pull forward **M4** (spec-writing) · write the agent's spec, choose 2 launch playbooks
- **Week 2 (Jul 15–21):** build the core: research fan-out + verification stage · pull forward **M6** (verification), **M10** (Skills), **M11** (subagents) · dogfood on real work tasks daily
- **Week 3 (Jul 22–31):** second playbook, **M9** (MCP/web tooling) as needed · adversarial audit of outputs · README + demo + handoff so associates can run it after you leave (the consultant's leave-behind) · case-study write-up for the portfolio
- **Confidentiality split:** the framework lives in a public portfolio repo (generic playbooks, synthetic examples); firm-specific playbooks/data stay in a private repo at work. Never commit firm data to the public one.

**Then** the regular phases resume (~Aug 1), with M4/M6/M9/M10/M11 already banked and Phase 0 compressed to what the sprint didn't cover.

---

## Phase 0 — The Cockpit (weeks 1–2)
*Foundations + build your own school. Public GitHub activity starts here.*

### M0 · Orientation (1 subunit)
- 0.1 How this curriculum works — the loop: read → quiz → do → review; why SRS beats streak-chasing

### M1 · Terminal survival (3 subunits)
- 1.1 The shell mental model — what a terminal actually is; commands, arguments, output; **shell prompt vs Claude prompt** (you've typed `ls` and `claude -y` into chat — this ends that)
- 1.2 Files, paths, and navigation — absolute vs relative, `ls/cd/mkdir`, your home directory, hidden files
- 1.3 Just enough sysadmin — Homebrew, PATH, environment variables, killing stuck processes, reading errors like the 403 `/login` you once waited out

### M2 · Git & GitHub from zero (4 subunits)
*You reinvented this: `v4→v8` filename suffixes, "old wrong decks/" folders, hand-rolled JSONL change ledgers. Git is that machinery, built in, free.*
- 2.1 Why version control exists — snapshots, the time machine mental model
- 2.2 Repo, commit, branch, merge — the four nouns, learned by watching Claude do them and narrate
- 2.3 GitHub — remotes, push/pull, README culture, the contribution graph recruiters see
- 2.4 Git as your undo button — revert, reset, why agents + git = safety net

### M3 · Claude Code core (7 subunits)
- 3.1 The harness surface — shift+tab modes (you've entered plan mode 3 times by accident), `/help`, the slash-command map, `@file` references, pasting images (not file paths), queueing messages
- 3.2 What an agent is — model + tools + loop + context; what actually happens when you hit enter
- 3.3 CLAUDE.md & project memory — persistent context; retires the `Arena_Project_Context.md`-you-edited-24-times pattern and "rescan the folder" session starts
- 3.4 Plan mode & permission modes — what "Yes, and auto-accept" actually does (the June 9 flashcards plan died to this); `/permissions`, settings.json rules as the systematic version of your ALL-CAPS guardrails
- 3.5 Context management — /clear, /compact, context poisoning, when to start fresh; the economics behind your (correct!) instinct to "save your context window"
- 3.6 Models & economics — Opus/Sonnet/Haiku/Fable, thinking budgets, what Max 20x buys you; you already switch models deliberately — here's the fuller playbook
- 3.7 Sessions, resume, and history — `--resume`, `--continue`; you once abandoned a finished plan because you had to close your laptop; never again

### 🏗 P0 · Build this platform (with me)
Scaffold the learning app, wire the content pipeline, quizzes, SRS, streaks, progress bars. Your first repo with real commits. *(See PLATFORM-SPEC.md.)*

---

## Phase 1 — The Operator (weeks 3–6)
*Direct one agent so well it rarely misses.*

### M4 · Spec-writing & decomposition (3 subunits)
- 4.1 The one-shot spec — context, constraints, acceptance criteria; why vague prompts cost hours
- 4.2 Decomposition — slicing a project into agent-sized tasks; dependency ordering (your hub-chat habit, formalized)
- 4.3 Steering — when to interrupt, when to let it run; course-correcting without starting over

### M5 · Reading code you didn't write (4 subunits) — *Python-anchored*
- 5.1 Anatomy of a project — folders, entry points, imports, config files; where to look first
- 5.2 Reading functions & classes — tracing what code does without writing it; connects to your DS theory
- 5.3 Reading a diff — what changed, what could break; the reviewer's checklist
- 5.4 Code smells for reviewers — duplication, dead code, suspicious complexity; questions that catch agent mistakes

### M6 · Verification — make the agent prove it (3 subunits)
*Your auditor-chat machinery on the deck project was excellent — but you built it only after fabricated sources burned you, and elsewhere you accepted "is it fully mapped?" self-reports unchecked. This module makes verification habitual, not reactive.*
- 6.1 The verification mindset — "it compiled" ≠ "it works"; hallucinated success; never accept an agent's self-report as evidence
- 6.2 Tests without writing tests — what pytest does, asking agents to write + run tests, reading failures
- 6.3 End-to-end checks — run the actual app, screenshots, logs; verify like a user, not a compiler

### M7 · Debugging loops (2 subunits)
- 7.1 Errors as evidence — tracebacks, feeding errors/screenshots/logs back effectively
- 7.2 When the agent spins — recognizing circles, context resets, bisecting, asking for hypotheses first

### M8 · Git workflows with agents (2 subunits)
- 8.1 Branch-per-feature — safe experimentation, PRs to yourself, clean history
- 8.2 Recovering from bad agent work — revert vs reset in practice; fearlessness

### 🏗 P1 · Chinese vocab OCR flashcards
Photograph/export iPad notes → Claude vision extracts hanzi + pinyin + English → auto-generates SRS flashcards → phone-friendly review during commutes. First Claude API exposure; reuses P0's SRS engine. **Portfolio frame:** "unstructured handwriting → structured data pipeline."

---

## Phase 2 — The Force Multiplier (weeks 7–10)
*Extend, automate, parallelize.*

### M9 · MCP servers (2 subunits)
- 9.1 What MCP is — the USB-port metaphor; connecting Drive, browsers, databases
- 9.2 Choosing & configuring servers — when MCP vs a script; security of third-party servers

### M10 · Skills & slash commands (2 subunits)
- 10.1 Packaging expertise — what a Skill is; anatomy of SKILL.md
- 10.2 Build your own — /new-lesson and /weekly-review skills for this platform

### M11 · Subagents & parallel work (3 subunits)
- 11.1 Why your chats "call agents on their own" — Explore/Plan/general agents demystified
- 11.2 Delegation patterns — fan-out research, parallel implementation, worktrees
- 11.3 When parallelism hurts — coordination costs, conflicts, keeping yourself as integrator

### M12 · Hooks, headless & automation (3 subunits)
- 12.1 Hooks — trigger actions on events; guardrails and auto-formatting
- 12.2 Headless mode — `claude -p`, scripting Claude, scheduled/cron agents
- 12.3 Auto-ingest pipeline — automate P1: new note lands → cards appear (automation meets your real life)

### M13 · Agentic theory deep-dive (3 subunits) — *the consultant's vocabulary*
- 13.1 Failure modes — context poisoning, lost-in-the-middle, hallucinated success, runaway loops
- 13.2 Evals & reliability — how you'd prove an automation works to a client; simple eval harnesses
- 13.3 The economics of agents — cost per task, latency, when agents beat scripts beat humans

### 🏗 P2 · Internship path analyzer
Collect new-hire/role data from **compliant sources** (public announcements, official APIs, licensed datasets — includes an honest lesson on LinkedIn's ToS and why we design around it) → agent-assisted cleaning → analysis → "what experiences/skills lead to X internship" report + dashboard. **Portfolio frame:** data-diligence workflow — directly finance-relevant.

---

## Phase 3 — The Builder-Consultant (weeks 11–16)
*Ship real systems and package the story.*

### M14 · Web app anatomy & deployment (3 subunits)
- 14.1 Frontend / backend / database — the three-box mental model of every app you'll ever scope
- 14.2 Shipping — deploy the platform + P1 (Vercel/Railway); domains, builds
- 14.3 Secrets & safety — env vars, API keys, what never goes in a repo

### M15 · GitHub Actions & cloud agents (2 subunits)
- 15.1 CI basics — checks that run on every push; why teams require them
- 15.2 @claude on GitHub — agents reviewing and fixing PRs in the cloud

### M16 · Claude API & Agent SDK (2 subunits)
- 16.1 API fundamentals — messages, tools, vision; what P1 already taught you, formalized
- 16.2 Build a mini-agent — Agent SDK basics; the "automate a client's workflow" skill

### M17 · Multi-agent orchestration (3 subunits)
- 17.1 Pipelines & fan-out — research → implement → verify stages; orchestrating big builds
- 17.2 Overnight operations — the "10 agents while you sleep" workflow: parallel-safe decomposition, worktree isolation, automated verification gates (tests + CI) so morning review is fast, cost/failure budgeting; why unattended agents without gates just industrialize the fabricated-sources incident
- 17.3 Capstone orchestration — run part of P3's build as a coordinated multi-agent project, including at least one genuine overnight run you review the next morning

### M18 · The consulting portfolio (2 subunits)
- 18.1 Case-study storytelling — READMEs, demo GIFs, before/after metrics; writing for finance/consulting readers
- 18.2 Interview narrative — demoing your projects; "how would you automate our X?" answers

### 🏗 P3 · Asana-lite (capstone)
Scoped replica of the ~20% of Asana you actually use: projects, tasks, boards, due dates, comments. Multi-week, agent-orchestrated, deployed, written up as a case study. **Portfolio frame:** "replaced a $30/seat/month tool with a weekend of agent orchestration."

---

## Ongoing tracks (all phases)
- **Classwork copilot** — apply each new skill to real coursework: learn-with, not cheat-with; agent-assisted studying for your junior-year classes
- **What's new Wednesdays** — 10-min weekly lesson on Claude Code changes (keeps the curriculum from going stale like Kodree's)
- **SRS forever** — every quiz feeds the review deck; cards resurface at expanding intervals

## Kodree coverage check
Everything in Kodree's 12 modules maps here (CLI→M1/M3, CLAUDE.md→3.2, plan/loop→3.1/3.3, git→M2/M8, MCP→M9, Skills→M10, automation→M12, subagents→M11, plugins→M10/M15, 3 projects→our 4) **plus** the ten gaps it misses: context management, verification, spec-writing, permissions/safety, debugging, agentic theory, integrated foundations, deployment, ecosystem, freshness + true SRS.
