# Graph Report - Portfolio  (2026-12-24)

## Corpus Check
- 106 files · ~59,041 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 600 nodes · 962 edges · 52 communities (38 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7903524a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectExplorer.astro
- github.ts
- palette.ts
- package.json
- linux.ts
- shell.ts
- Section.astro
- GitHubActivity.astro
- steps
- ref_astro_content
- Layout.astro
- snake.js
- updates
- projects/[slug].astro
- ProjectCard.astro
- Term.astro
- extra.ts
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
- explorer.ts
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
- projects.ts
- identity
- components/Bookmarks.astro
- TopBar.astro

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
10. `renderResults()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `runLinux()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts

## Import Cycles
- None detected.

## Communities (52 total, 14 thin omitted)

### Community 0 - "ProjectExplorer.astro"
Cohesion: 0.17
Nodes (11): categories, filters, { projects }, Props, starsAsOf, statuses, years, yearsDesc (+3 more)

### Community 1 - "github.ts"
Cohesion: 0.07
Nodes (30): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk() (+22 more)

### Community 2 - "palette.ts"
Cohesion: 0.08
Nodes (36): PALETTE_HINT, SEARCH_GROUPS, SearchGroup, SearchItem, Theme, themes, Entry, escapeHtml() (+28 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (38): noteLastmods(), NOTES_DIR, serialize(), dependencies, astro@^7.5.3, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/sitemap@^3.7.7 (+30 more)

### Community 4 - "linux.ts"
Cohesion: 0.13
Nodes (39): banner(), cal(), cat(), cmatrix(), compile(), contactRows(), cowsay(), curl() (+31 more)

### Community 5 - "shell.ts"
Cohesion: 0.12
Nodes (32): linuxHelp(), appendOut(), boot(), Cmd, CmdOut, contactCmd(), dateCmd(), el() (+24 more)

### Community 6 - "Section.astro"
Cohesion: 0.05
Nodes (39): controls, Props, Props, { section }, Props, { section }, Props, { section } (+31 more)

### Community 7 - "GitHubActivity.astro"
Cohesion: 0.09
Nodes (23): asOf, best, Cell, cells, cur, { data, curatedStars }, firstReal, grid (+15 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, ASTRO_TELEMETRY_DISABLED, jobs, verify, name, on (+15 more)

### Community 9 - "ref_astro_content"
Cohesion: 0.17
Nodes (8): fmt, { note }, Props, notes, fmt, { note }, Props, selected

### Community 10 - "Layout.astro"
Cohesion: 0.12
Nodes (9): canonical, knowsAbout, Props, schema, searchContent, socialUrls, {
  title = 'Aditya Verma | Systems & Backend Developer, Rust, C & Python',
  description = 'Aditya Verma - systems & backend developer and electronics engineering student from Mumbai. Rust, C, C++, Python for Linux, embedded ESP32 & open source.',
  path,
  person = false,
  progress = false,
  noindex = false,
}, btn (+1 more)

### Community 11 - "snake.js"
Cohesion: 0.57
Nodes (5): draw(), openSnake(), resetGame(), spawnFood(), step()

### Community 12 - "updates"
Cohesion: 0.13
Nodes (14): include, prefix, day, interval, time, timezone, updates, commit-message (+6 more)

### Community 13 - "projects/[slug].astro"
Cohesion: 0.15
Nodes (9): clone, { project }, Props, related, stars, starsAsOf, statusLabel, backLinks (+1 more)

### Community 14 - "ProjectCard.astro"
Cohesion: 0.33
Nodes (5): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark

### Community 15 - "Term.astro"
Cohesion: 0.22
Nodes (8): close, focusInput(), loadShell(), open(), panel, Props, {
  title = 'aditya@arch: ~/dev/portfolio',
  meta = 'interactive · try `help`',
}, toggle

### Community 16 - "extra.ts"
Cohesion: 0.24
Nodes (7): directoryPages, hireOfferings, NowItem, pingRules, usesCategories, UsesCategory, neofetch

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

### Community 31 - "explorer.ts"
Cohesion: 0.50
Nodes (3): Dimension, DIMENSIONS, root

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
Cohesion: 0.21
Nodes (10): stars, extraLinks, githubStats, NavItem, paletteLinks, rig, socials, tagline (+2 more)

### Community 48 - "projects.ts"
Cohesion: 0.22
Nodes (9): byStars(), categoryOrder, cloneCommand(), Facet, groupByYear(), ProjectData, ProjectEntry, relatedProjects() (+1 more)

### Community 49 - "identity"
Cohesion: 0.22
Nodes (5): identity, seedEntries, hasQr, sponsors, endpoints

### Community 50 - "components/Bookmarks.astro"
Cohesion: 0.33
Nodes (3): { limit, filterable = false }, Props, tags

### Community 51 - "TopBar.astro"
Cohesion: 0.50
Nodes (3): { path }, Props, nav

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `github.ts`, `package.json`, `shell.ts`, `Section.astro`, `ref_astro_content`, `Layout.astro`, `projects/[slug].astro`, `extra.ts`, `Bookshelf.astro`, `profile.ts`, `components/Bookmarks.astro`, `TopBar.astro`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06755260243632337 - nodes in this community are weakly interconnected._
- **Why does `runLinux()` connect `linux.ts` to `shell.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08292682926829269 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.056025369978858354 - nodes in this community are weakly interconnected._
- **Should `linux.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._