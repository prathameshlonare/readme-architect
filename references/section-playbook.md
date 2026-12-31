# Section Playbook by Project Type

Pick only the sections that earn their space for the repository's type. A 100-line README that explains everything accurately beats a 300-line template padded with empty headings.

## Universal Skeleton (All Projects)

1. **Header**: Project title + 1-sentence concrete tagline (front-loading searchable stack/domain nouns) + 3 to 4 `style=flat-square` badges (verified CI, license, release/demo only).
2. **Context (2 to 3 sentences)**: Problem solved, runtime mode (e.g., offline, `$0` mock demo, local server, AWS deploy), and a live guest or mock demo link if applicable.
3. **Visual Proof**: Architecture diagram (Mermaid or local image) or 1 crisp screenshot/recording.
4. **What It Does (Table)**: 3-column table (`Layer / Feature` | `How` | `Why It Matters`) instead of bulleted paragraphs.
5. **Quick Start**: Keep open outside `<details>` for fast Time-to-Hello-World and linear LLM parsing. State prerequisites immediately above, then 3 to 6 copy-paste commands to install, run, and verify. Show the expected output under the run command when a real output is known (never invent one). Include Windows PowerShell vs Linux/macOS notes if they differ. When multiple runtime modes exist (such as `$0` mock/offline vs live Redis/AWS), include a 2-to-3 line snippet showing how to switch to live mode.
6. **Contents (only past roughly 250 lines)**: A `## Contents` index with anchor links near the top, so a long page stays navigable. Short READMEs skip it.
7. **`<details>` Drawers**: Deep technical maps tucked out of the main scroll path (endpoints, env vars, tradeoffs, `Non-Goals`, `Setup Gotchas`, repo map, and link to `AGENTS.md` / `/docs` if present).
8. **Footer**: Author / team credit + verified License link.

---

## Archetype Add-Ons (Choose What Fits)

### 1. Cloud, Infrastructure as Code (Terraform / CloudFormation) & DevOps
- **Why / Problem Solved**: Explicitly call out security posture, cost controls (`$0` idle toggles), and drift prevention.
- **Architecture Diagram (Required)**: Mermaid `flowchart TD` or `LR` showing network boundaries (public vs private subnets), IAM/auth, data stores, and monitoring.
- **Quick Start (`dev` vs `prod`)**: Separate dry-run (`plan`) from live `apply`, include a `curl` smoke test, and put an explicit `destroy` command inside a `> [!CAUTION]` admonition.
- **`<details>` Drawers to Include**:
  - `Design Decisions & Tradeoffs` (`Area / Decision` | `Chose` | `Rejected` | `Why`)
  - `State Bootstrap & Post-Destroy Cleanup Audit` (CLI commands to verify `$0` billing)
  - `Cost Breakdown` & `Known Limitations` (exact hourly/monthly numbers, Free Tier boundaries)
  - `Incident & Recovery / RCA` (link to `RCA.md` or summarize real failures caught during testing)

### 2. Full-Stack Web App / API Platform
- **Live Demo Block**: Public URL + 1-click guest or mock-role flow if mock/demo mode exists (never include real secrets or passwords).
- **Verified Metrics Table** (only if measured): CI jobs/time, test suites passed, container size optimization, SAST/CVE scan status, citing exact commands.
- **Quick Start**: Local dev/`$0` mock mode, concrete env/flag switch for live mode, Docker container run + `/health` check, and test suite command.
- **`<details>` Drawers to Include**:
  - `API Endpoints / Routes` (`Method + Path` | `Auth` | `Success` | `Errors`)
  - `Environment Variables` (`Variable` | `Example / Default` | `Required` | `Purpose`)
  - `Annotated Repo Map` + `Screenshots` grid

### 3. CLI Tool, Automation Script or Sysadmin Toolkit
- **Proof Above the Fold**: 10-line terminal input/output block (or VHS GIF) showing a real command and its actual stdout.
- **Command / Script Matrix**: `Script / Flag` | `Problem Solved` | `Example Usage`.
- **Quick Start**: Clone/install, `chmod +x` (if shell), `--help` / `--dry-run` check.
- **`<details>` Drawers to Include**:
  - `Flags, Exit Codes & Dependencies` (exact system binaries like `ss`, `jq`, `curl`, Bash version)
  - `Safety & Idempotency Behavior` (what mutates disk/state vs read-only flags)

### 4. Mobile App (Flutter / React Native / Capacitor)
- **Download / Install First**: Link directly to GitHub Releases APK/build before developer build steps so non-technical users can install it immediately.
- **Platform & Offline Behavior**: State minimum OS version, local storage engine (SQLite, localStorage), and permissions required.
- **Quick Start (Dev)**: Separate web/emulator dev loop from native Android/iOS build & `adb install` commands.
- **`<details>` Drawers to Include**:
  - `Data Sources & Provenance` (if bundling external datasets)
  - `Local Database Schema` & `Release Signing Pipeline`

### 5. ML / Data Science / Notebook Project
- **Scope & Disclaimer**: If medical, financial, or legal, place a `> [!WARNING]` disclaimer at the top.
- **Pipeline / Inference Flow**: Mermaid diagram showing input normalization -> feature encoding -> model artifact -> post-processing/thresholds.
- **Model Artifacts & Reproducibility**: State exactly where `.pkl` / weights come from (committed, downloaded from Releases, or generated by running notebook/script X) and exact pinned `requirements.txt`.
- **Verified Evaluation Table**: Report dataset size, train/test split, and exact metrics observed (`Accuracy`, `F1`, `AUC`) with the evaluation script path. Never write ungrounded `~90%` guesses.

### 6. Library, SDK or Agent Skill
- **Installation**: Single copy-paste command (`npm i`, `pip install`, `npx skills add`). Match the command and badges to where the package actually renders and publishes (GitHub repo page vs npm, PyPI, crates.io, Packagist): a registry page renders a subset of GitHub Markdown, so keep registry-facing READMEs free of `<details>` drawers and relative links that break there.
- **Minimal Runnable Example**: 5 to 12 lines showing input -> output.
- **Flows / API Reference Table**: Public functions, commands, or skill triggers and their inputs/outputs.
- **`<details>` Drawers to Include**: `Directory Structure`, `Configuration Options`, and `Running Self-Tests`.

### 7. Learning Curriculum, Study Notes, Guides & Playbooks (Non-Code or Hybrid)
- **Who It Is For & Methodology**: State target skill/outcome and study workflow (for example, build -> break -> document cycle) in 2 to 3 sentences.
- **Curriculum / Topic Map (Table)**: `Phase / Module` | `Topics Covered` | `Location / Link` | `Status`.
- **How to Navigate**: Exact folder/file naming pattern (`phase-XX/day-XXX/`) and how to read or practice modules instead of software `Install` steps.
- **`<details>` Drawers to Include**: `Standards / Rules`, `Capstone & Cheatsheet Index`. Skip `API Endpoints` and `Environment Variables` unless lab code actually uses them.

### 8. Dataset, Research, Design or Non-Tech Content Repo
- **Problem & Consumer**: Who uses these files (analysts, designers, organizers, general public) and what question or workflow they solve.
- **Sample Preview**: Show a 3-to-5 row data snippet, visual preview, or template excerpt above the fold so readers see what is inside without opening files.
- **Provenance & Scope**: State exact data/content sources, included fields/assets, and explicit exclusions (never claim completeness or fields that are absent).
- **How to Use / Download**: Direct download, CSV/PDF/Figma usage instructions, or build script only if one exists.
- **`<details>` Drawers to Include**: `Field / Asset Schema`, `Known Gaps & Data Caveats`, `Repository Map`. Omit software `Prerequisites` if no runtime is required.

### Hardware / Embedded Project
- **Safety and power first**: Any wiring, voltage, soldering, or battery hazard goes in a `> [!WARNING]` block before build steps.
- **Bill of Materials**: Table of parts (`Part` | `Spec` | `Qty` | `Where to get it`) with links only to real product pages found in the repo.
- **Build and flash**: Exact toolchain, board target, and flash command per board variant. When `platformio.ini` pins the environment, the canonical `pio run` (and `pio run -t upload` for flashing) may be listed as declared by the manifest, not verified by a run. Photos of the assembled build beat renders when they exist in the repo.
- **Validation evidence**: What was tested, on which hardware revision, with what result. Link the test data or report when present.
- **Citation**: When the repo carries a paper, DOI, or `CITATION.cff`, add a short cite block in the footer.

### Curated List (The README Is the Product)
- **Contents first**: Category index with anchor links at the top. The list itself is the content, so the length budget does not apply the same way.
- **One entry format, kept everywhere**: linked name, then a dash, then a one-line description ending in a period, identical on every entry, plus the curation rule for what earns a place.
- **Contribution rules**: How to suggest an entry, in 3 to 5 lines, linking `CONTRIBUTING.md` when one exists.
- **Split when it outgrows one page**: Move overflow categories to linked pages under `docs/`, keep a summary and link in the README. Never truncate the list to fit a line budget.

### Monorepo (Root README Is a Router)
- **Package table**: `Package` | `What it is` | `Docs / README` with a relative link per package. Detail lives in each package README, not duplicated at the root.
- **Workspace quick start**: The one or two root commands that install and build everything, verified against the root manifest.
- **Point, do not explain**: Link to the docs site or per-package READMEs for architecture and API detail. Zero-Code-Open applies per package, not to the whole tree in one file.

---

## Visual & Media Standards

- **Host assets locally**: Store screenshots, logos, and recordings inside `assets/` or `screenshots/` in the repository so external links do not expire.
- **Dark and light theme support**: Never use deprecated `#gh-dark-mode-only` / `#gh-light-mode-only` URL hashes. Wrap theme-specific assets in GitHub's native `<picture>` element (`prefers-color-scheme: dark` and `light`) with matching dimensions, or prefer native Mermaid diagrams and SVGs.
- **Lightweight recordings**: Prefer `.mp4`/`.webm` video or Charmbracelet VHS terminal recordings; keep GIFs under `3 to 5 MB`.
- **`README.md` vs. `AGENTS.md`**: Keep `README.md` focused on human onboarding and system understanding. If an `AGENTS.md` exists for coding-agent build/lint conventions, link to it instead of duplicating agent-only rules in `README.md`.

---

## Tables That Replace 200 Words of Prose

Use these exact table formats whenever explaining complex behavior:

**Capabilities / Architecture Summary:**
```markdown
| Layer / Feature | How | Why It Matters |
|---|---|---|
| **Atomic Ballot** | DynamoDB `transact_write_items` with `attribute_not_exists(student_id)` | Rejects duplicate votes with `409` instead of half-written state |
```

**Design Tradeoffs (Beats generic architecture essays):**
```markdown
| Decision | Chose | Rejected | Why |
|---|---|---|---|
| **Remote state lock** | S3 `use_lockfile = true` (Terraform 1.10+) | DynamoDB lock table | Atomic `.tflock` conditional writes with `$0` table overhead |
```

**Annotated Repo Map (Beats bare `tree` dumps):**
```text
project/
├── .github/workflows/ci.yml   # 4-job pipeline: lint, unit tests, Trivy scan, TF plan
├── backend/lambda/            # 12 Python 3.12 handlers
├── infra/terraform/           # Modular HCL (88 resources, offline_plan toggle)
└── docs/rca/                  # Post-mortem reports for bugs fixed during testing
```
