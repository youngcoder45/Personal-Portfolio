# Graph Report - Portfolio  (2026-12-29)

## Corpus Check
- 134 files · ~75,218 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 908 nodes · 1337 edges · 71 communities (51 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c1830f0a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectExplorer.astro
- github.ts
- palette.ts
- package.json
- linux.ts
- shell.ts
- pages/index.astro
- GitHubActivity.astro
- steps
- ref_astro_content
- identity
- snake.js
- updates
- Layout.astro
- Portfolio audit
- generate-og.mjs
- Term.astro
- bug_report.md
- Aditya Verma · Portfolio (`aditya-verma.me`)
- Bookshelf.astro
- guestbook.js
- dotfiles-infra.mdx
- why-niri.mdx
- discord-matrix-bridge.mdx
- pull_request_template.md
- feature_request.md
- tsconfig.json
- esp32-registers.mdx
- tui-without-curses.mdx
- discord-server-exporter-bot.mdx
- Component registry plan
- projects.ts
- Toolchain.astro
- codeversehub-website.mdx
- niri-utils.mdx
- Comparison: aditya-verma.me vs akoder.xyz
- eclipse-linux.mdx
- eigen-bot.mdx
- opencv-math-solver.mdx
- personal-portfolio.mdx
- student-performance-predictor.mdx
- profile.ts
- rss.xml.ts
- github-activity.json
- components.json
- profile.ts
- Growth plan: get installs and attention
- Questions for you (32)
- Section.astro
- 2. What Akoder has that you do not
- 90-day plan
- Portfolio plans: Akoder comparison and component registry
- 1. Navigation and homepage
- FallingLeaves.astro
- Portfolio audit
- shadcn registry directory submission
- r/registry.json
- setupSnowyard
- ReadingProgress.astro
- Registry changelog
- badge-wall/README.md
- command-palette/README.md
- github-activity/README.md
- initToolchain

## God Nodes (most connected - your core abstractions)
1. `r()` - 34 edges
2. `runLinux()` - 34 edges
3. `identity` - 22 edges
4. `setupSnowyard()` - 18 edges
5. `run()` - 18 edges
6. `initCommandPalette()` - 16 edges
7. `scripts` - 12 edges
8. `PortfolioSection` - 11 edges
9. `load()` - 11 edges
10. `loadGitHubData()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `GET()` --calls--> `componentMarkdown()`  [EXTRACTED]
  src/pages/components/[slug].md.ts → src/lib/registry.ts
- `run()` --calls--> `runLinux()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `startSnow()` --calls--> `setupSnowyard()`  [EXTRACTED]
  src/scripts/snow.ts → src/scripts/snowyard.ts
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts

## Import Cycles
- None detected.

## Communities (71 total, 20 thin omitted)

### Community 0 - "ProjectExplorer.astro"
Cohesion: 0.05
Nodes (41): featured, Props, rest, { section }, sixUp, starsAsOf, { project, showBlurb = true, liveStars, starsAsOf }, Props (+33 more)

### Community 1 - "github.ts"
Cohesion: 0.06
Nodes (34): catalog, check, outputs, DIST, htmlFiles, isFile(), problems, resolveTarget() (+26 more)

### Community 2 - "palette.ts"
Cohesion: 0.06
Nodes (45): Commit and stage rule (mandatory), Graphify (code graph), Coding agent guide, Common changes, Find the source of truth, Finish locally, Stack and scope, Trace before editing (+37 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (39): noteLastmods(), NOTES_DIR, serialize(), dependencies, astro@^7.5.3, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/sitemap@^3.7.8 (+31 more)

### Community 4 - "linux.ts"
Cohesion: 0.13
Nodes (39): banner(), cal(), cat(), cmatrix(), compile(), contactRows(), cowsay(), curl() (+31 more)

### Community 5 - "shell.ts"
Cohesion: 0.08
Nodes (41): close, focusInput(), loadShell(), open(), panel, Props, {
  title = 'aditya@arch: ~/dev/portfolio',
  meta = 'interactive · try `help`',
}, toggle (+33 more)

### Community 6 - "pages/index.astro"
Cohesion: 0.11
Nodes (18): Props, { section }, { section }, curatedStars, Props, { section }, Props, { section } (+10 more)

### Community 7 - "GitHubActivity.astro"
Cohesion: 0.09
Nodes (23): asOf, best, Cell, cells, cur, { data, curatedStars }, firstReal, grid (+15 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, ASTRO_TELEMETRY_DISABLED, jobs, verify, name, on (+15 more)

### Community 9 - "ref_astro_content"
Cohesion: 0.11
Nodes (13): notes, Props, { section }, fmt, { note }, Props, notes, fmt (+5 more)

### Community 10 - "identity"
Cohesion: 0.19
Nodes (10): Props, { section }, directoryPages, hireOfferings, NowItem, pingRules, usesCategories, UsesCategory (+2 more)

### Community 11 - "snake.js"
Cohesion: 0.57
Nodes (5): draw(), openSnake(), resetGame(), spawnFood(), step()

### Community 12 - "updates"
Cohesion: 0.13
Nodes (14): include, prefix, day, interval, time, timezone, updates, commit-message (+6 more)

### Community 13 - "Layout.astro"
Cohesion: 0.10
Nodes (12): { limit, filterable = false }, Props, tags, canonical, knowsAbout, Props, schema, searchContent (+4 more)

### Community 14 - "Portfolio audit"
Cohesion: 0.07
Nodes (29): BadgeItem, BadgeWallProps, CommandPalette(), moveSelection(), onInputKeyDown(), CommandPaletteItem, CommandPaletteProps, Entry (+21 more)

### Community 15 - "generate-og.mjs"
Cohesion: 0.11
Nodes (18): 1. GitHub Activity Grid (`github-activity`), 1. Your answers (recorded), 2. 88x31 Badge Wall (`badge-wall`), 2. How Akoder's install flow works (checked 2026-12-29), 3. Command Palette (`command-palette`), 3. Decisions for this repo, 4. Phases and progress, 5. Component specs (+10 more)

### Community 16 - "Term.astro"
Cohesion: 0.11
Nodes (20): homepage, items, name, $schema, controls, Props, examples, { slug } (+12 more)

### Community 18 - "bug_report.md"
Cohesion: 0.29
Nodes (6): Additional context, Describe the bug, Environment, Expected behaviour, Screenshots, To reproduce

### Community 19 - "Aditya Verma · Portfolio (`aditya-verma.me`)"
Cohesion: 0.29
Nodes (6): Aditya Verma · Portfolio (`aditya-verma.me`), CI/CD & Deployment, Features, Getting Started, License, Project Structure

### Community 20 - "Bookshelf.astro"
Cohesion: 0.27
Nodes (6): asset(), payload, Book, books, nowData, recentNotes

### Community 22 - "dotfiles-infra.mdx"
Cohesion: 0.29
Nodes (6): Backup strategy, Deployment: symlink the top level, Machine-specific configuration, Repository structure, Rules that survived contact with reality, The niri/KDE split

### Community 23 - "why-niri.mdx"
Cohesion: 0.29
Nodes (6): Configuration, How scrollable tiling works, Niri vs conventional tiling compositors, The trade-offs, honestly, Where to go next, Who actually benefits

### Community 24 - "discord-matrix-bridge.mdx"
Cohesion: 0.29
Nodes (6): Architecture, Limitations, Next step, Setup requirements, What actually syncs, What I took away

### Community 25 - "pull_request_template.md"
Cohesion: 0.33
Nodes (5): Checklist, Description, Related issue, Screenshots (if visual change), Type of change

### Community 26 - "feature_request.md"
Cohesion: 0.40
Nodes (4): Additional context, Describe alternatives you've considered, Describe the solution you'd like, Is your feature request related to a problem?

### Community 27 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, exclude, extends, include

### Community 28 - "esp32-registers.mdx"
Cohesion: 0.40
Nodes (4): Reading the register map, The same thing in Rust, What it buys back, What Rust actually costs

### Community 29 - "tui-without-curses.mdx"
Cohesion: 0.40
Nodes (4): Drawing is `printf` with numbers, Getting the terminal to shut up, The canvas discipline, What lessons came back

### Community 30 - "discord-server-exporter-bot.mdx"
Cohesion: 0.40
Nodes (4): Design, Lessons, Output, Related

### Community 31 - "Component registry plan"
Cohesion: 0.11
Nodes (18): Component registry plan, Component roadmap, Example registry item, Key fact: shadcn is a code registry, not an npm package, Namespace choices, Npm package track (optional), Option A: GitHub registry first (fast, no approval), Option B: your own namespace without the directory (+10 more)

### Community 33 - "Toolchain.astro"
Cohesion: 0.19
Nodes (12): levelFilterOptions, Props, { section }, LEVEL_TAGS, levelTag(), Skill, SkillEvidence, SkillGroup (+4 more)

### Community 34 - "codeversehub-website.mdx"
Cohesion: 0.50
Nodes (3): Stack, Status, Why it matters

### Community 35 - "niri-utils.mdx"
Cohesion: 0.50
Nodes (3): Lessons, What it does, Why Rust

### Community 37 - "Comparison: aditya-verma.me vs akoder.xyz"
Cohesion: 0.29
Nodes (7): 1. Who each site serves, 3. What you have that Akoder does not, 4. What your components page has now, 5. How `npx shadcn@latest add @akoder/github-map` works, 6. What to copy, and what not to copy, 7. Strategic recommendation, Comparison: aditya-verma.me vs akoder.xyz

### Community 47 - "profile.ts"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 48 - "rss.xml.ts"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 49 - "github-activity.json"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 50 - "components.json"
Cohesion: 0.13
Nodes (14): aliases, components, utils, registries, @youngcoder45, rsc, $schema, style (+6 more)

### Community 51 - "profile.ts"
Cohesion: 0.12
Nodes (16): stars, Props, { section }, { path }, Props, loadGitHubData(), extraLinks, githubStats (+8 more)

### Community 52 - "Growth plan: get installs and attention"
Cohesion: 0.29
Nodes (7): After the plans, Channels and how to use them, Growth plan: get installs and attention, Launch assets checklist, Metrics that matter, Positioning, Rules to keep trust

### Community 53 - "Questions for you (32)"
Cohesion: 0.29
Nodes (6): Build, access, and process, Goals and identity, Questions for you (32), Quick decisions I need most, Registry and components, Site design and content

### Community 54 - "Section.astro"
Cohesion: 0.18
Nodes (7): Props, decoration, { id, index, title, path }, Props, seedEntries, hasQr, sponsors

### Community 55 - "2. What Akoder has that you do not"
Cohesion: 0.33
Nodes (6): 2. What Akoder has that you do not, Component detail pages, Docs made for agents, Installable registry (the big gap), Product funnel on the homepage, Sponsors and social proof

### Community 56 - "90-day plan"
Cohesion: 0.29
Nodes (7): 90-day plan, Days 15-21: first launch, Days 1-7: build the base, Days 22-30: learn and improve, Days 8-14: publish and submit, Month 2: widen the set, Month 3: compound

### Community 57 - "Portfolio plans: Akoder comparison and component registry"
Cohesion: 0.33
Nodes (6): Files, First moves after your answers, Notes and limits, Portfolio plans: Akoder comparison and component registry, The short version, Why this folder

### Community 59 - "1. Navigation and homepage"
Cohesion: 0.50
Nodes (4): 1. Navigation and homepage, Add Components to the main nav, Homepage hierarchy, Honest copy

### Community 60 - "FallingLeaves.astro"
Cohesion: 0.50
Nodes (3): colors, leaves, shapes

### Community 61 - "Portfolio audit"
Cohesion: 0.20
Nodes (10): 2. Components index page (`/components/`), 3. Component detail pages (`/components/[slug]/`), 4. Visual polish, keep the identity, 5. Proof and community, 6. Sponsor page, 7. SEO, sharing, and measurement, 8. Build order, Acceptance criteria (+2 more)

### Community 62 - "shadcn registry directory submission"
Cohesion: 0.17
Nodes (10): After launch, Future work (not now), npm package, Official shadcn directory PR, Project screenshots / demo clips, Sponsor offer, Testimonials page, PR body (+2 more)

### Community 63 - "r/registry.json"
Cohesion: 0.40
Nodes (4): homepage, items, name, $schema

### Community 64 - "setupSnowyard"
Cohesion: 0.11
Nodes (25): reducedMotion, sync(), toggle, Flake, newFlake(), startSnow(), draw(), resize() (+17 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `ProjectExplorer.astro`, `github.ts`, `shell.ts`, `pages/index.astro`, `ref_astro_content`, `Layout.astro`, `Bookshelf.astro`, `profile.ts`, `Section.astro`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `setupSnowyard()` (e.g. with `draw()` and `grab()`) actually correct?**
  _`setupSnowyard()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ProjectExplorer.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.04931972789115646 - nodes in this community are weakly interconnected._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05551020408163265 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06033182503770739 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05758582502768549 - nodes in this community are weakly interconnected._