<div align="center">

# readme-architect

**Agent skill that reads any tech or non-tech repository and builds or audits concise, evidence-grounded GitHub README.md files for both non-technical and technical readers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Standard-Agent%20Skills-0ea5e9?style=flat-square)](SKILL.md)

<p>
  <a href="#how-it-works">Workflow</a> ·
  <a href="#what-it-does">What It Does</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#skill-architecture-and-files">Skill Structure</a>
</p>

</div>

Most generated READMEs either dump 350 lines of corporate buzzwords or leave out setup, architecture, and tradeoff details so readers still have to open source files. `readme-architect` enforces the **Zero-Code-Open standard**: a non-technical reader understands what the project does in 10–30 seconds, while an engineer or AI agent gets verified commands, architecture flow, config, and tradeoffs without opening a single code file.

## How It Works

```mermaid
flowchart LR
    In["Repo Files or Spec Notes"] --> S1["1. Scan & Classify<br/>(Tech, Data, Curriculum, Non-Tech)"]
    S1 --> S2["2. Adaptive Layout<br/>(Open Quick Start + <details>)"]
    S2 --> S3["3. Anti-Slop & Truth<br/>(Zero buzzwords, verified paths)"]
    S3 --> S4["4. Pre-Ship Gate<br/>(Optional lint_readme.mjs)"]
    S4 --> Out["README.md or Sub-doc"]
```

## What It Does

| Principle | How It Works | Why It Matters |
|---|---|---|
| **Evidence scan & classification** | Reads manifests (`package.json`, `requirements.txt`, `main.tf`), CI, `AGENTS.md`, `LICENSE`, or non-code folders/datasets/notes first; adapts dynamically or runs spec-only | Prevents fabricated commands, forced tech sections on non-tech repos, and fake CI or license badges |
| **Triple-reader layering** | Front-loads searchable nouns in the first 200 words, keeps a 1-sentence hook, visual proof (`<picture>` / Mermaid), `What It Does` table, and open `Quick Start` visible (`80–230` lines) | Non-tech readers get value in 10–30s, engineers get instant setup, and AI agents parse linearly |
| **Progressive disclosure** | Tucks API/CLI/schema references, env vars, `Decision \| Chose \| Rejected \| Why` tradeoffs, `Non-Goals`, setup gotchas, and annotated repo maps into `<details>` | Keeps the main scroll concise while staying self-contained without opening files |
| **Zero AI slop** | Bans em dashes, 32 corporate buzzwords, fragment stacks, fake-strong verbs, portability-failing filler, repeated metrics, and placeholders (`yourusername`) | Replaces generic template padding with verifiable engineering prose |

## Quick Start

### 1. AI Coding Agents (Claude Code, Codex, Antigravity, Cursor)

Install via Vercel Skills CLI or clone directly:

```bash
npx skills add prathameshlonare/readme-architect

# Or clone manually (macOS/Linux):
git clone https://github.com/prathameshlonare/readme-architect.git ~/.agents/skills/readme-architect

# Or Windows PowerShell (OpenCode global skills directory):
git clone https://github.com/prathameshlonare/readme-architect.git "$env:USERPROFILE\.config\opencode\skills\readme-architect"
```

Invoke inside any project or workspace:

```text
Use readme-architect to write or rewrite README.md from this repo's actual files.
Use readme-architect to audit README.md against the codebase before fixing it.
Use readme-architect to rewrite ARCHITECTURE.md (sub-doc mode, no badges).
Use readme-architect in spec-only mode from these project notes: [...]
```

### 2. ChatGPT, Claude.ai, or Gemini Web (No CLI)

1. Paste [SKILL.md](SKILL.md), [references/anti-slop-and-truth-rules.md](references/anti-slop-and-truth-rules.md), and [assets/readme-template.md](assets/readme-template.md) into a chat.
2. Add your repo files (`package.json`, `main.tf`, routes) or non-code materials (folder list, CSV headers, curriculum notes) and ask it to generate `README.md`.

### 3. Optional Local Linter (Node.js 18+)

Zero runtime dependency is required to use the skill. When Node.js `18+` is available locally, run deterministic checks on any draft:

```bash
node scripts/lint_readme.mjs path/to/README.md
node scripts/lint_readme.mjs path/to/ARCHITECTURE.md --subdoc --json
```

<details id="skill-architecture-and-files">
<summary><b>Skill Architecture and Files</b></summary>

```text
readme-architect/
├── SKILL.md                                  # Router, 4-step workflow, length budget, and Pre-Ship Gate
├── scripts/
│   └── lint_readme.mjs                       # Optional Node.js 18+ linter (zero runtime requirement for the skill)
├── references/
│   ├── section-playbook.md                   # Adaptive sections across 8 project types + table templates
│   └── anti-slop-and-truth-rules.md          # Anti-essay caps, banned words, and truth verification rules
├── assets/
│   └── readme-template.md                    # Copy-paste Markdown scaffold with <details> drawers
├── LICENSE                                   # MIT license
└── README.md
```

</details>

<details>
<summary><b>Supported Project Archetypes (8 Tech & Non-Tech Types)</b></summary>

`references/section-playbook.md` adapts section structure dynamically across eight repository types, plus hardware, curated-list, and monorepo patterns:
1. **Cloud, IaC & DevOps**: Network/IAM Mermaid flow, `$0` dry-run vs live deploy, `> [!CAUTION]` teardown commands, cost breakdown, and RCAs.
2. **Full-Stack Web & API**: Live mock or guest demo links, verified CI/test/container metrics, API route tables, and env var tables.
3. **CLI & Sysadmin Toolkits**: Above-the-fold command matrix, `--dry-run`/mutating flags, system binary prerequisites, and safety caveats.
4. **Mobile Apps (Flutter / Capacitor / RN)**: Direct APK/Release link before dev build commands, offline storage details, and signing notes.
5. **ML & Data Notebooks**: Safety disclaimers, inference flow diagram, artifact provenance, and split-verified evaluation metrics.
6. **Libraries, SDKs & Agent Skills**: Single-line install, minimal runnable snippet, and public trigger/API table.
7. **Learning Curriculums, Study Notes & Guides**: Topic/phase roadmap table, navigation pattern, and standards without forced software install steps.
8. **Datasets, Design & Non-Tech Content**: Sample data/visual preview, source provenance, usage terms, and schema without invented runtime commands.

</details>

<details>
<summary><b>Non-Goals and Known Limitations</b></summary>

- **Non-Goals**: Not designed for `CHANGELOG.md`, incident `RCA.md` post-mortems, `CONTRIBUTING.md`, or `AGENTS.md` machine-instruction files (use dedicated post-mortem or agent-spec formats for those).
- **Linter scope**: `scripts/lint_readme.mjs` deterministically checks em dashes, 32 banned words, placeholders, `#gh-dark-mode-only` hashes, `for-the-badge` walls, broken local links, broken anchor links, and `Quick Start` placement, and warns on heading emojis, empty image alt text, and long pages without a Contents index; semantic checks (portability test, fragment stacks, command accuracy) remain part of the Pre-Ship Gate.

</details>

---

**Author:** Prathamesh Lonare ([GitHub](https://github.com/prathameshlonare)) · **License:** [MIT](LICENSE)
