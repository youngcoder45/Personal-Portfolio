# Graph Report - Portfolio  (2026-12-29)

## Corpus Check
- 139 files · ~77,392 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 826 nodes · 1270 edges · 73 communities (54 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4dfe1c73`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding agent guide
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
- scripts
- projects.ts
- initTrickOrTreat
- codeversehub-website.mdx
- niri-utils.mdx
- projects/[slug].astro
- eclipse-linux.mdx
- eigen-bot.mdx
- opencv-math-solver.mdx
- personal-portfolio.mdx
- student-performance-predictor.mdx
- profile.ts
- rss.xml.ts
- github-activity.json
- components.json
- ref_node_fs
- ProjectCard.astro
- components/Bookmarks.astro
- Section.astro
- profile.ts
- check-links.mjs
- generate-og.mjs
- astro.config.mjs
- ProjectExplorer.astro
- FeaturedProjects.astro
- content.config.ts
- shadcn registry directory submission
- r/registry.json
- christmas-theme.ts
- dependencies
- Registry changelog
- badge-wall/README.md
- command-palette/README.md
- github-activity/README.md
- skills.md
- notes/[slug].astro
- explorer.ts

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
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `startSnow()` --calls--> `setupSnowyard()`  [EXTRACTED]
  src/scripts/snow.ts → src/scripts/snowyard.ts

## Import Cycles
- None detected.

## Communities (73 total, 19 thin omitted)

### Community 0 - "Coding agent guide"
Cohesion: 0.29
Nodes (7): Coding agent guide, Common changes, Find the source of truth, Finish locally, Stack and scope, Trace before editing, Validate the change

### Community 1 - "github.ts"
Cohesion: 0.15
Nodes (16): BUNDLED, bundledData(), CalDay, ContributionCalendar, fetchCalendar(), fetchPublicRepos(), fetchRepoStars(), ghFetch() (+8 more)

### Community 2 - "palette.ts"
Cohesion: 0.07
Nodes (39): { path }, Props, PALETTE_HINT, SEARCH_GROUPS, SearchGroup, SearchItem, Theme, themes (+31 more)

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

### Community 6 - "pages/index.astro"
Cohesion: 0.06
Nodes (33): Props, { section }, Props, { section }, curatedStars, Props, { section }, Props (+25 more)

### Community 7 - "GitHubActivity.astro"
Cohesion: 0.09
Nodes (23): asOf, best, Cell, cells, cur, { data, curatedStars }, firstReal, grid (+15 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, ASTRO_TELEMETRY_DISABLED, jobs, verify, name, on (+15 more)

### Community 9 - "ref_astro_content"
Cohesion: 0.14
Nodes (10): notes, Props, { section }, fmt, { note }, Props, notes, selected (+2 more)

### Community 10 - "identity"
Cohesion: 0.21
Nodes (10): Props, { section }, directoryPages, hireOfferings, NowItem, pingRules, usesCategories, UsesCategory (+2 more)

### Community 11 - "snake.js"
Cohesion: 0.57
Nodes (5): draw(), openSnake(), resetGame(), spawnFood(), step()

### Community 12 - "updates"
Cohesion: 0.13
Nodes (14): include, prefix, day, interval, time, timezone, updates, commit-message (+6 more)

### Community 13 - "Layout.astro"
Cohesion: 0.08
Nodes (14): root, shapes, colors, leaves, shapes, canonical, knowsAbout, Props (+6 more)

### Community 14 - "Portfolio audit"
Cohesion: 0.11
Nodes (16): BadgeItem, BadgeWallProps, CommandPalette(), moveSelection(), onInputKeyDown(), CommandPaletteItem, CommandPaletteProps, Entry (+8 more)

### Community 15 - "github-activity.tsx"
Cohesion: 0.22
Nodes (13): Cell, clampLevel(), ContributionDay, dayAriaLabel(), dayFmt, deriveLevel(), GitHubActivity(), GitHubActivityProps (+5 more)

### Community 16 - "Term.astro"
Cohesion: 0.09
Nodes (22): homepage, items, name, $schema, controls, Props, { section }, examples (+14 more)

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

### Community 31 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, astro, build, check, check:links, dev, og, prebuild (+4 more)

### Community 33 - "initTrickOrTreat"
Cohesion: 0.17
Nodes (18): close, dialog, openGame(), candy, initTrickOrTreat(), end(), hit(), point() (+10 more)

### Community 34 - "codeversehub-website.mdx"
Cohesion: 0.50
Nodes (3): Stack, Status, Why it matters

### Community 35 - "niri-utils.mdx"
Cohesion: 0.50
Nodes (3): Lessons, What it does, Why Rust

### Community 37 - "projects/[slug].astro"
Cohesion: 0.17
Nodes (9): relatedProjects(), clone, { project }, Props, related, stars, starsAsOf, statusLabel (+1 more)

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

### Community 51 - "ref_node_fs"
Cohesion: 0.22
Nodes (6): catalog, check, outputs, cacheFile(), readCache(), writeCache()

### Community 52 - "ProjectCard.astro"
Cohesion: 0.25
Nodes (7): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark, repoFullName(), resolveStars()

### Community 53 - "components/Bookmarks.astro"
Cohesion: 0.33
Nodes (3): { limit, filterable = false }, Props, tags

### Community 54 - "Section.astro"
Cohesion: 0.20
Nodes (6): decoration, { id, index, title, path }, Props, seedEntries, hasQr, sponsors

### Community 55 - "profile.ts"
Cohesion: 0.21
Nodes (10): stars, extraLinks, githubStats, NavItem, paletteLinks, rig, socials, tagline (+2 more)

### Community 56 - "check-links.mjs"
Cohesion: 0.22
Nodes (8): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk()

### Community 58 - "astro.config.mjs"
Cohesion: 0.33
Nodes (5): noteLastmods(), NOTES_DIR, serialize(), @astrojs/sitemap@^3.7.8, @astrojs/sitemap

### Community 59 - "ProjectExplorer.astro"
Cohesion: 0.12
Nodes (20): categories, filters, { projects }, Props, starsAsOf, statuses, years, yearsDesc (+12 more)

### Community 60 - "FeaturedProjects.astro"
Cohesion: 0.29
Nodes (6): featured, Props, rest, { section }, sixUp, starsAsOf

### Community 61 - "content.config.ts"
Cohesion: 0.33
Nodes (5): astro@^7.5.3, astro, collections, notes, projects

### Community 62 - "shadcn registry directory submission"
Cohesion: 0.50
Nodes (3): PR body, PR title, shadcn registry directory submission

### Community 63 - "r/registry.json"
Cohesion: 0.40
Nodes (4): homepage, items, name, $schema

### Community 64 - "christmas-theme.ts"
Cohesion: 0.12
Nodes (22): powder-snow@^0.1.0, powder-snow, reducedMotion, sync(), startSnow(), Ball, bodyRadii, clamp() (+14 more)

### Community 65 - "dependencies"
Cohesion: 0.40
Nodes (5): dependencies, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/mdx, @astrojs/rss

### Community 71 - "notes/[slug].astro"
Cohesion: 0.40
Nodes (3): fmt, { note }, Props

### Community 72 - "explorer.ts"
Cohesion: 0.50
Nodes (3): Dimension, DIMENSIONS, root

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 445 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `github.ts`, `palette.ts`, `shell.ts`, `pages/index.astro`, `ref_astro_content`, `Layout.astro`, `Bookshelf.astro`, `projects/[slug].astro`, `components/Bookmarks.astro`, `Section.astro`, `profile.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `setupSnowyard()` (e.g. with `draw()` and `grab()`) actually correct?**
  _`setupSnowyard()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07373737373737374 - nodes in this community are weakly interconnected._
- **Should `linux.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._
- **Should `shell.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.080338266384778 - nodes in this community are weakly interconnected._