# Anti-Slop, Anti-Essay & Truth Rules

Every rule below eliminates patterns that make READMEs unreadable, inflated, or untrustworthy.

## 1. Anti-Essay Rules (Respect the Reader's Time)
- **No throat-clearing intros or portability-failing filler**: Cut `"In today's fast-paced digital landscape..."`, `"This project aims to provide a modern, comprehensive solution..."`, and `"Welcome to X!"`. Apply the portability test: if a sentence could move unchanged to another repository (*"Built with clean architecture for scalability"*), cut it or replace it with a concrete mechanism or verified number. Start directly with what the software does.
- **3-sentence paragraph cap**: If a prose block exceeds 3 sentences, convert it into a 2-to-3 column table or tight bullets.
- **No redundant sections or repeated facts**: Never write both `## Features` and `## Features Overview`, or repeat `## Documentation` twice. State each metric (test count, resource count, `$0` mode note) once in its primary section rather than repeating it across `What It Does`, `Known Limitations`, and `Repository Structure`. Never restate the same stack list in prose, a bullet list, and a table.
- **No cookie-cutter template trap**: Tailor headings to the project's domain (`What Each Script Does`, `The Break-Fix Engine`, `Operations & Incident Runbooks`) instead of defaulting blindly to `Features -> Installation -> Usage -> Contributing -> License`.
- **Never collapse `Quick Start` or critical prerequisites**: Keep installation, prerequisites, and primary run commands outside `<details>` so humans scan them immediately and AI agents parse them linearly.
- **Bury secondary detail in `<details>`**: Full file trees, env var tables, multi-screenshot galleries, cost tables, `Non-Goals`, setup gotchas, and raw endpoint lists belong inside `<details><summary><b>...</b></summary>` blocks.
- **Skip empty community padding & heavy widgets**: Omit `## Contributing`, `## Roadmap / Future Scope`, `## Acknowledgments`, and `## Tips` unless the repo actually has `CONTRIBUTING.md` or active external contributors. Skip visitor counters, star-history graphs on low-star repos, and heavy stats widgets.
- **Never use `## What is this?` or `## Why?` headings**: State the problem directly under `## What Problem This Solves` or right under the title.

## 2. Banned AI-Slop Vocabulary & Patterns
- **Zero em dashes (`—`)**: Use colons, commas, parentheses, or short separate sentences.
- **Zero banned buzzwords**: Never use `delve`, `foster`, `leverage`, `utilize`, `facilitate`, `empower`, `streamline`, `robust`, `cutting-edge`, `paradigm shift`, `game changer`, `tapestry`, `realm`, `beacon`, `multifaceted`, `meticulous`, `intricate`, `paramount`, `transformative`, `elevate`, `embark`, `supercharge`, `harness`, `ever-evolving`, `comprehensive solution`, `seamless`, `seamlessly`, `testament to`, `underscore`, `showcase`, `pivotal`, `crucial`.
- **No trailing `-ing` analysis tacks**: Rewrite *"Uses Docker multi-stage builds, significantly enhancing deployment efficiency"* as *"Uses a 2-stage `node:20-alpine` to `nginx:alpine` build, cutting image size from 1.75 GB to 151 MB."*
- **No negative parallelisms**: Avoid *"It's not just X, it's Y"* and *"Not only X, but also Y"*. State the fact plainly.
- **Plain verbs over fake-strong verbs & active imperative voice**: Prefer *is*, *has*, *runs*, and *stores* over *serves as*, *functions as*, *stands as*, or *boasts*. Write *"Run `terraform plan`"* instead of *"The user can execute `terraform plan`"*.
- **Cut empty adverbs, filler phrases & colon reveals**: Trim *simply*, *just*, *actually*, *truly*, *fundamentally*, *importantly*, *at its core*, *when it comes to*, *in order to*, and *going forward* when they add no technical precision. Rewrite dramatic colon reveals (*"The best part: it runs offline"*) as plain sentences.
- **No dramatic fragment stacks, synonym cycling, or mid-sentence bold spam**: Avoid staccato punch lists (*"Fast. Offline. Secure."* or *"Zero config. Zero servers. Zero hassle."*). Keep one clear noun for a component instead of rotating synonyms (`script` -> `utility` -> `tool` across consecutive sentences), and reserve `**bold**` for table keys, headings, or bullet lead-ins.
- **No weasel attribution or fake-profound kickers**: Never write *"industry best practices suggest"*, *"widely regarded as"*, *"Ultimately..."*, *"In conclusion..."*, or mic-drop closing taglines. Name the actual standard or end on the last concrete fact or footer.
- **No emoji overload**: Use `0` emojis in section headings (`## Architecture`, not `## 🏗️ Architecture` or `## ✨ Features`). Keep badges `style=flat-square` (max 3 to 4 at the top; never use `style=for-the-badge` walls).

## 3. Evidence & Truth Grounding
- **Verify every command**: Only write `npm ci`, `yarn start`, `pytest`, or `terraform apply` after confirming the exact lockfile, script, or `.tf` root exists. A manifest that pins the tool and target (a `packageManager` field, a `platformio.ini` environment) also confirms its canonical command; label such commands in the README as declared by the manifest, not run-verified, whenever they were not executed. Note OS differences (`.\venv\Scripts\...` on Windows vs `source venv/bin/activate` on Linux).
- **No fabricated metrics**: Every number (latency, test count, coverage, image size, resource count, accuracy) must trace to a verified test run, CI output, or file inspection. If unmeasured, omit the number.
- **No stale placeholders**: Never leave `yourusername`, `<your-repo-url>`, `<project-name>`, or `{{TODO}}` in clone commands or links.
- **No real secrets or tokens**: Never embed real passwords, API keys, or private tokens in README examples; point to guest/mock demo modes or environment variable names instead.
- **Match license and CI claims to reality**: Only add a License badge or link if a `LICENSE` file exists in the repo, and only emit a GitHub Actions CI badge if both the default branch (`main` vs `master`) and workflow filename are confirmed.
- **Verify image and doc links**: Every relative image (`screenshots/...`, `docs/...`) and doc link (`RCA.md`) must exist on disk at that exact path and casing.
- **Truthful authorship**: If built with a team or forked from another repo, state the exact scope of your contributions instead of claiming solo ownership.

## 4. Pre-Ship Self-Check

Run this mental check before finalizing any `README.md`:
1. Can a non-technical reader state what the project does and why it exists after reading the first 15 lines?
2. Can an engineer understand the architecture, dependencies, config, and entry points without opening any source files?
3. Are all deep tables/trees tucked into `<details>` so the page stays scannable?
4. Are there `0` em dashes, `0` banned buzzwords, `0` heading emojis, `0` portability-failing filler sentences, and `0` unverified commands or numbers?
