# Graph Report - Portfolio  (2026-12-29)

## Corpus Check
- 138 files · ~77,036 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 826 nodes · 1270 edges · 67 communities (49 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `353370ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skills.md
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
- github-activity.tsx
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
- generate-og.mjs
- projects.ts
- initTrickOrTreat
- codeversehub-website.mdx
- niri-utils.mdx
- check-links.mjs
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
- ProjectCard.astro
- components/Bookmarks.astro
- Section.astro
- Contact.astro
- build-registry.mjs
- projects/[slug].astro
- initToolchain
- shadcn registry directory submission
- r/registry.json
- christmas-theme.ts
- Registry changelog
- badge-wall/README.md
- command-palette/README.md
- github-activity/README.md
- FallingLeaves.astro

## God Nodes (most connected - your core abstractions)
1. `r()` - 34 edges
2. `runLinux()` - 34 edges
3. `identity` - 22 edges
4. `run()` - 18 edges
5. `setupSnowyard()` - 18 edges
6. `initCommandPalette()` - 16 edges
7. `scripts` - 12 edges
8. `PortfolioSection` - 11 edges
9. `load()` - 11 edges
10. `initTrickOrTreat()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `GET()` --calls--> `componentMarkdown()`  [EXTRACTED]
  src/pages/components/[slug].md.ts → src/lib/registry.ts
- `run()` --calls--> `runLinux()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts
- `startSnow()` --calls--> `setupSnowyard()`  [EXTRACTED]
  src/scripts/snow.ts → src/scripts/snowyard.ts

## Import Cycles
- None detected.

## Communities (67 total, 18 thin omitted)

### Community 0 - "skills.md"
Cohesion: 0.08
Nodes (23): Commit and stage rule (mandatory), Graphify (code graph), Coding agent guide, Common changes, Find the source of truth, Finish locally, Stack and scope, Trace before editing (+15 more)

### Community 1 - "github.ts"
Cohesion: 0.15
Nodes (16): BUNDLED, bundledData(), CalDay, ContributionCalendar, fetchCalendar(), fetchPublicRepos(), fetchRepoStars(), ghFetch() (+8 more)

### Community 2 - "palette.ts"
Cohesion: 0.07
Nodes (39): { path }, Props, PALETTE_HINT, SEARCH_GROUPS, SearchGroup, SearchItem, Theme, themes (+31 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (36): noteLastmods(), NOTES_DIR, serialize(), dependencies, astro@^7.5.3, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/sitemap@^3.7.8 (+28 more)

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
Cohesion: 0.13
Nodes (12): notes, Props, { section }, fmt, { note }, Props, notes, fmt (+4 more)

### Community 10 - "identity"
Cohesion: 0.19
Nodes (9): hireOfferings, nowData, NowItem, pingRules, usesCategories, UsesCategory, identity, recentNotes (+1 more)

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
  image = '/og.png',
  person = false,
  progress = false,
  noindex = false,
}, btn (+1 more)

### Community 14 - "Portfolio audit"
Cohesion: 0.11
Nodes (16): BadgeItem, BadgeWallProps, CommandPalette(), moveSelection(), onInputKeyDown(), CommandPaletteItem, CommandPaletteProps, Entry (+8 more)

### Community 15 - "github-activity.tsx"
Cohesion: 0.22
Nodes (13): Cell, clampLevel(), ContributionDay, dayAriaLabel(), dayFmt, deriveLevel(), GitHubActivity(), GitHubActivityProps (+5 more)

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

### Community 31 - "generate-og.mjs"
Cohesion: 0.18
Nodes (5): boxes, { items }, cacheFile(), readCache(), writeCache()

### Community 33 - "initTrickOrTreat"
Cohesion: 0.17
Nodes (18): close, dialog, openGame(), candy, initTrickOrTreat(), end(), hit(), point() (+10 more)

### Community 34 - "codeversehub-website.mdx"
Cohesion: 0.50
Nodes (3): Stack, Status, Why it matters

### Community 35 - "niri-utils.mdx"
Cohesion: 0.50
Nodes (3): Lessons, What it does, Why Rust

### Community 37 - "check-links.mjs"
Cohesion: 0.22
Nodes (8): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk()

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
Cohesion: 0.20
Nodes (11): stars, loadGitHubData(), extraLinks, githubStats, NavItem, paletteLinks, socials, tagline (+3 more)

### Community 52 - "ProjectCard.astro"
Cohesion: 0.25
Nodes (7): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark, repoFullName(), resolveStars()

### Community 53 - "components/Bookmarks.astro"
Cohesion: 0.33
Nodes (3): { limit, filterable = false }, Props, tags

### Community 54 - "Section.astro"
Cohesion: 0.14
Nodes (9): Props, { section }, Props, decoration, { id, index, title, path }, Props, neofetch, hasQr (+1 more)

### Community 55 - "Contact.astro"
Cohesion: 0.33
Nodes (4): Props, { section }, directoryPages, buttons

### Community 56 - "build-registry.mjs"
Cohesion: 0.40
Nodes (3): catalog, check, outputs

### Community 59 - "projects/[slug].astro"
Cohesion: 0.05
Nodes (37): featured, Props, rest, { section }, sixUp, starsAsOf, categories, filters (+29 more)

### Community 62 - "shadcn registry directory submission"
Cohesion: 0.50
Nodes (3): PR body, PR title, shadcn registry directory submission

### Community 63 - "r/registry.json"
Cohesion: 0.40
Nodes (4): homepage, items, name, $schema

### Community 64 - "christmas-theme.ts"
Cohesion: 0.11
Nodes (25): reducedMotion, sync(), toggle, Flake, newFlake(), startSnow(), draw(), resize() (+17 more)

### Community 80 - "FallingLeaves.astro"
Cohesion: 0.24
Nodes (4): colors, leaves, shapes, bar

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 445 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `github.ts`, `palette.ts`, `shell.ts`, `pages/index.astro`, `ref_astro_content`, `Layout.astro`, `profile.ts`, `components/Bookmarks.astro`, `Section.astro`, `Contact.astro`, `projects/[slug].astro`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `setupSnowyard()` (e.g. with `draw()` and `grab()`) actually correct?**
  _`setupSnowyard()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills.md` be split into smaller, more focused modules?**
  _Cohesion score 0.082010582010582 - nodes in this community are weakly interconnected._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07373737373737374 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._