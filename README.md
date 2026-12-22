<div align="center">

# readme-architect

**Agent skill that reads any tech or non-tech repository and builds concise, evidence-grounded GitHub README.md files for both non-technical and technical readers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Standard-Agent%20Skills-0ea5e9?style=flat-square)](SKILL.md)

<p>
  <a href="#what-it-does">What It Does</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#skill-architecture-and-files">Skill Structure</a>
</p>

</div>

Most generated READMEs either dump 350 lines of corporate buzzwords or leave out critical setup, architecture, and tradeoff details so readers still have to dig through source code. `readme-architect` enforces the **Zero-Code-Open standard**: a non-technical reader understands what the project does in 10 seconds, while an engineer gets verified setup commands, architecture flow, environment variables, and tradeoffs without opening a single code file.

## What It Does

| Principle | How It Works | Why It Matters |
|---|---|---|
| **Evidence scan & classification** | Reads code manifests (`package.json`, `requirements.txt`, `main.tf`), CI, `AGENTS.md`, `LICENSE`, or non-code folders/datasets/notes first; adapts sections dynamically (or runs spec-only if no repo exists) | Prevents fabricated commands, forced tech sections on non-tech repos, and fake CI or license badges |
| **Triple-reader layering** | Front-loads searchable stack nouns in the first 200 words, keeps a 1-sentence hook, visual proof (`<picture>` / Mermaid), `What It Does` table, and open `Quick Start` visible (`80` to `230` lines total) | Non-tech readers get value in 10–30s, engineers get instant setup, and AI agents parse linearly |
| **Progressive disclosure** | Tucks API/CLI references, env var tables, `Decision \| Chose \| Rejected \| Why` tradeoffs, `Non-Goals`, setup gotchas, and annotated repo maps into `<details>` blocks | Keeps the main scroll concise while staying self-contained without opening code |
| **Zero AI slop** | Bans em dashes, corporate buzzwords, cookie-cutter heading clones, heading emoji spam, repeated metrics, and placeholder strings (`yourusername`, `<your-repo-url>`) | Replaces generic template padding with verifiable engineering prose |

## Quick Start

### For AI Coding Agents (Claude Code, Codex, Antigravity, Cursor)

Install globally with the Vercel Skills CLI:

```bash
npx skills add prathameshlonare/readme-architect
```

Or clone directly into your skills directory:

```bash
# Global skills store
git clone https://github.com/prathameshlonare/readme-architect.git ~/.agents/skills/readme-architect

# Or OpenCode global skills directory
git clone https://github.com/prathameshlonare/readme-architect.git ~/.config/opencode/skills/readme-architect
```

Then ask your agent inside any project:

```text
Use readme-architect to rewrite README.md from this repository's code and config.
```

### For ChatGPT, Claude.ai, or Gemini Web (No CLI)

1. Paste [SKILL.md](SKILL.md) and [assets/readme-template.md](assets/readme-template.md) into a chat.
2. Add your raw project notes or key files (`package.json`, `Dockerfile`, routes, env vars) and ask it to generate `README.md` following the skill.

<details id="skill-architecture-and-files">
<summary><b>Skill Architecture and Files</b></summary>

```text
readme-architect/
├── SKILL.md                                  # Router, 4-step workflow, length budget, and Pre-Ship Gate
├── scripts/
│   └── lint_readme.mjs                       # Optional Node.js 18+ linter (zero runtime requirement for the skill)
├── references/
│   ├── section-playbook.md                   # Adaptive sections across 6 project types + table templates
│   └── anti-slop-and-truth-rules.md          # Anti-essay caps, banned words, and truth verification rules
├── assets/
│   └── readme-template.md                    # Copy-paste Markdown scaffold with <details> drawers
├── LICENSE                                   # MIT license
└── README.md
```

</details>

<details>
<summary><b>Supported Project Archetypes</b></summary>

`references/section-playbook.md` adapts section structure dynamically across eight technical and non-technical repository types:
1. **Cloud, IaC & DevOps**: Network/IAM Mermaid flow, `$0` dry-run vs live deploy, `> [!CAUTION]` teardown commands, cost breakdown, and RCAs.
2. **Full-Stack Web & API**: Live demo credentials, verified CI/test/container metrics, API route tables, and env var tables.
3. **CLI & Sysadmin Toolkits**: Above-the-fold command matrix, `--dry-run`/mutating flags, system binary prerequisites, and safety caveats.
4. **Mobile Apps (Flutter / Capacitor / RN)**: Direct APK/Release link before dev build commands, offline storage details, and signing notes.
5. **ML & Data Notebooks**: Safety disclaimers, inference flow diagram, artifact provenance, and split-verified evaluation metrics.
6. **Libraries, SDKs & Agent Skills**: Single-line install, minimal runnable snippet, and public trigger/API table.
7. **Learning Curriculums, Study Notes & Guides**: Topic/phase roadmap table, navigation pattern, and standards without forced software install steps.
8. **Datasets, Design & Non-Tech Content**: Sample data/visual preview, source provenance, usage terms, and schema without invented runtime commands.

</details>

---

**Author:** Prathamesh Lonare ([GitHub](https://github.com/prathameshlonare)) · **License:** [MIT](LICENSE)
