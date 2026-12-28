# Graph Report - Portfolio  (2026-12-29)

## Corpus Check
- 114 files · ~66,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 689 nodes · 1064 edges · 62 communities (48 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `abba52e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectExplorer.astro
- github.ts
- palette.ts
- package.json
- linux.ts
- shell.ts
- sections.ts
- GitHubActivity.astro
- steps
- ref_astro_content
- identity
- snake.js
- updates
- Layout.astro
- ProjectCard.astro
- FeaturedProjects.astro
- components.astro
- about.astro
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
- Site upgrade plan
- BootScreen.astro
- Toolchain.astro
- codeversehub-website.mdx
- niri-utils.mdx
- AGENTS.md
- eclipse-linux.mdx
- eigen-bot.mdx
- opencv-math-solver.mdx
- personal-portfolio.mdx
- student-performance-predictor.mdx
- profile.ts
- identity
- Component registry plan
- Comparison: aditya-verma.me vs akoder.xyz
- projects/index.astro
- FallingLeaves.astro
- projects/[slug].astro
- Section.astro
- scripts
- projects.ts
- astro.config.mjs
- Coding agent guide
- content.config.ts
- dependencies
- Contact.astro

## God Nodes (most connected - your core abstractions)
1. `r()` - 34 edges
2. `runLinux()` - 34 edges
3. `identity` - 23 edges
4. `run()` - 18 edges
5. `initCommandPalette()` - 16 edges
6. `load()` - 11 edges
7. `PortfolioSection` - 10 edges
8. `scripts` - 10 edges
9. `loadGitHubData()` - 9 edges
10. `fetchedOn()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `runLinux()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts

## Import Cycles
- None detected.

## Communities (62 total, 14 thin omitted)

### Community 0 - "ProjectExplorer.astro"
Cohesion: 0.14
Nodes (12): categories, filters, { projects }, Props, starsAsOf, statuses, years, yearsDesc (+4 more)

### Community 1 - "github.ts"
Cohesion: 0.07
Nodes (28): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk() (+20 more)

### Community 2 - "palette.ts"
Cohesion: 0.08
Nodes (36): PALETTE_HINT, SEARCH_GROUPS, SearchGroup, SearchItem, Theme, themes, Entry, escapeHtml() (+28 more)

### Community 3 - "package.json"
Cohesion: 0.19
Nodes (12): description, devDependencies, @astrojs/check@^0.9.4, sharp@^0.35.6, typescript@^5.8.3, name, private, type (+4 more)

### Community 4 - "linux.ts"
Cohesion: 0.13
Nodes (39): banner(), cal(), cat(), cmatrix(), compile(), contactRows(), cowsay(), curl() (+31 more)

### Community 5 - "shell.ts"
Cohesion: 0.08
Nodes (40): close, focusInput(), loadShell(), open(), panel, Props, {
  title = 'aditya@arch: ~/dev/portfolio',
  meta = 'interactive · try `help`',
}, toggle (+32 more)

### Community 6 - "sections.ts"
Cohesion: 0.07
Nodes (26): { limit, filterable = false }, Props, tags, controls, Props, Props, { section }, Props (+18 more)

### Community 7 - "GitHubActivity.astro"
Cohesion: 0.09
Nodes (23): asOf, best, Cell, cells, cur, { data, curatedStars }, firstReal, grid (+15 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, ASTRO_TELEMETRY_DISABLED, jobs, verify, name, on (+15 more)

### Community 9 - "ref_astro_content"
Cohesion: 0.15
Nodes (10): curatedStars, Props, { section }, fmt, { note }, Props, notes, fmt (+2 more)

### Community 10 - "identity"
Cohesion: 0.27
Nodes (6): hireOfferings, nowData, NowItem, pingRules, UsesCategory, recentNotes

### Community 11 - "snake.js"
Cohesion: 0.57
Nodes (5): draw(), openSnake(), resetGame(), spawnFood(), step()

### Community 12 - "updates"
Cohesion: 0.13
Nodes (14): include, prefix, day, interval, time, timezone, updates, commit-message (+6 more)

### Community 13 - "Layout.astro"
Cohesion: 0.12
Nodes (9): canonical, knowsAbout, Props, schema, searchContent, socialUrls, {
  title = 'Aditya Verma | Systems & Backend Developer, Rust, C & Python',
  description = 'Aditya Verma - systems & backend developer and electronics engineering student from Mumbai. Rust, C, C++, Python for Linux, embedded ESP32 & open source.',
  path,
  person = false,
  progress = false,
  noindex = false,
}, btn (+1 more)

### Community 14 - "ProjectCard.astro"
Cohesion: 0.25
Nodes (7): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark, repoFullName(), resolveStars()

### Community 15 - "FeaturedProjects.astro"
Cohesion: 0.29
Nodes (6): featured, Props, rest, { section }, sixUp, starsAsOf

### Community 17 - "about.astro"
Cohesion: 0.25
Nodes (3): tagline, curatedStars, profileLinks

### Community 18 - "bug_report.md"
Cohesion: 0.29
Nodes (6): Additional context, Describe the bug, Environment, Expected behaviour, Screenshots, To reproduce

### Community 19 - "Aditya Verma · Portfolio (`aditya-verma.me`)"
Cohesion: 0.29
Nodes (6): Aditya Verma · Portfolio (`aditya-verma.me`), CI/CD & Deployment, Features, Getting Started, License, Project Structure

### Community 20 - "Bookshelf.astro"
Cohesion: 0.38
Nodes (4): asset(), payload, Book, books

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

### Community 31 - "Site upgrade plan"
Cohesion: 0.04
Nodes (40): 90-day plan, After the plans, Channels and how to use them, Days 15-21: first launch, Days 1-7: build the base, Days 22-30: learn and improve, Days 8-14: publish and submit, Growth plan: get installs and attention (+32 more)

### Community 33 - "Toolchain.astro"
Cohesion: 0.19
Nodes (12): levelFilterOptions, Props, { section }, LEVEL_TAGS, levelTag(), Skill, SkillEvidence, SkillGroup (+4 more)

### Community 34 - "codeversehub-website.mdx"
Cohesion: 0.50
Nodes (3): Stack, Status, Why it matters

### Community 35 - "niri-utils.mdx"
Cohesion: 0.50
Nodes (3): Lessons, What it does, Why Rust

### Community 47 - "profile.ts"
Cohesion: 0.20
Nodes (9): { path }, Props, usesCategories, extraLinks, nav, NavItem, neofetch, paletteLinks (+1 more)

### Community 48 - "identity"
Cohesion: 0.25
Nodes (4): identity, seedEntries, selected, prerender

### Community 49 - "Component registry plan"
Cohesion: 0.11
Nodes (18): Component registry plan, Component roadmap, Example registry item, Key fact: shadcn is a code registry, not an npm package, Namespace choices, Npm package track (optional), Option A: GitHub registry first (fast, no approval), Option B: your own namespace without the directory (+10 more)

### Community 50 - "Comparison: aditya-verma.me vs akoder.xyz"
Cohesion: 0.15
Nodes (13): 1. Who each site serves, 2. What Akoder has that you do not, 3. What you have that Akoder does not, 4. What your components page has now, 5. How `npx shadcn@latest add @akoder/github-map` works, 6. What to copy, and what not to copy, 7. Strategic recommendation, Comparison: aditya-verma.me vs akoder.xyz (+5 more)

### Community 51 - "projects/index.astro"
Cohesion: 0.38
Nodes (5): stars, fetchedOn(), loadGitHubData(), githubStats, projects

### Community 52 - "FallingLeaves.astro"
Cohesion: 0.50
Nodes (3): colors, leaves, shapes

### Community 53 - "projects/[slug].astro"
Cohesion: 0.15
Nodes (9): clone, { project }, Props, related, stars, starsAsOf, statusLabel, backLinks (+1 more)

### Community 54 - "Section.astro"
Cohesion: 0.22
Nodes (5): { id, index, title, path }, Props, hasQr, sponsors, endpoints

### Community 55 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, astro, build, check, check:links, dev, og, prebuild (+2 more)

### Community 56 - "projects.ts"
Cohesion: 0.22
Nodes (9): byStars(), categoryOrder, cloneCommand(), Facet, groupByYear(), ProjectData, ProjectEntry, relatedProjects() (+1 more)

### Community 57 - "astro.config.mjs"
Cohesion: 0.33
Nodes (5): noteLastmods(), NOTES_DIR, serialize(), @astrojs/sitemap@^3.7.8, @astrojs/sitemap

### Community 58 - "Coding agent guide"
Cohesion: 0.29
Nodes (7): Coding agent guide, Common changes, Find the source of truth, Finish locally, Stack and scope, Trace before editing, Validate the change

### Community 59 - "content.config.ts"
Cohesion: 0.33
Nodes (5): astro@^7.5.3, astro, collections, notes, projects

### Community 60 - "dependencies"
Cohesion: 0.40
Nodes (5): dependencies, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/mdx, @astrojs/rss

### Community 61 - "Contact.astro"
Cohesion: 0.40
Nodes (4): Props, { section }, directoryPages, socials

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 377 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `github.ts`, `shell.ts`, `sections.ts`, `identity`, `Layout.astro`, `components.astro`, `about.astro`, `profile.ts`, `projects/index.astro`, `projects/[slug].astro`, `Section.astro`, `Contact.astro`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ProjectExplorer.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08292682926829269 - nodes in this community are weakly interconnected._
- **Should `linux.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._