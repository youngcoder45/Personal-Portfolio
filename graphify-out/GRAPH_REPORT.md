# Graph Report - Portfolio  (2026-12-30)

## Corpus Check
- 178 files · ~108,210 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 1091 nodes · 1567 edges · 99 communities (64 shown, 35 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8bfeceed`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- components/Bookmarks.astro
- github.ts
- palette.ts
- package.json
- linux.ts
- shell.ts
- pages/index.astro
- GitHubActivity.astro
- steps
- ref_astro_content
- now.astro
- snake.js
- updates
- Layout.astro
- github-activity.tsx
- ChristmasHidden.astro
- Term.astro
- bookshelf.json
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
- fireworks.test.mjs
- eclipse-linux.mdx
- eigen-bot.mdx
- opencv-math-solver.mdx
- personal-portfolio.mdx
- student-performance-predictor.mdx
- profile.ts
- rss.xml.ts
- github-activity.json
- components.json
- FallingLeaves.astro
- projects/[slug].astro
- check-links.mjs
- github-activity.tsx
- copy-command.json
- skills.ts
- FeaturedProjects.astro
- astro.config.mjs
- ProjectExplorer.astro
- section-rail.json
- content.config.ts
- shadcn registry directory submission
- r/registry.json
- christmas-theme.ts
- dependencies
- Registry changelog
- badge-wall/README.md
- command-palette/README.md
- github-activity/README.md
- explorer.ts
- Section.astro
- theme-switcher.json
- seasonal.ts
- GitHub.astro
- codeverse-compositor.mdx
- codeverselinuxdistro.mdx
- discord-bot-in-python.mdx
- fuzz-wall.mdx
- inuitoko.mdx
- miku.mdx
- my-kde-dotfiles.mdx
- my-linux-wallpapers.mdx
- new-niri-minimal-dots.mdx
- nusty.mdx
- schrodinger.mdx
- sunhelm.mdx
- generate-og.mjs
- profile.ts
- initToolchain
- ReadingProgress.astro
- bookshelf/README.md
- copy-command/README.md
- section-rail/README.md
- theme-switcher/README.md
- skills.md
- PortfolioSection
- ProjectCard.astro

## God Nodes (most connected - your core abstractions)
1. `r()` - 34 edges
2. `runLinux()` - 34 edges
3. `identity` - 23 edges
4. `run()` - 18 edges
5. `setupSnowyard()` - 18 edges
6. `initCommandPalette()` - 16 edges
7. `PortfolioSection` - 12 edges
8. `scripts` - 12 edges
9. `load()` - 11 edges
10. `loadGitHubData()` - 11 edges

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

## Communities (99 total, 35 thin omitted)

### Community 0 - "components/Bookmarks.astro"
Cohesion: 0.25
Nodes (5): { limit, filterable = false }, Props, tags, Props, { section }

### Community 1 - "github.ts"
Cohesion: 0.15
Nodes (16): BUNDLED, bundledData(), CalDay, ContributionCalendar, fetchCalendar(), fetchPublicRepos(), fetchRepoStars(), ghFetch() (+8 more)

### Community 2 - "palette.ts"
Cohesion: 0.07
Nodes (40): { path }, Props, PALETTE_HINT, SEARCH_GROUPS, SearchGroup, SearchItem, defaultTheme, Theme (+32 more)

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
Cohesion: 0.18
Nodes (9): enabledSections, heroSection, portfolioSections, RailId, RailSection, railSections, SectionId, sectionComponents (+1 more)

### Community 7 - "GitHubActivity.astro"
Cohesion: 0.09
Nodes (23): asOf, best, Cell, cells, cur, { data, curatedStars }, firstReal, grid (+15 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, ASTRO_TELEMETRY_DISABLED, jobs, verify, name, on (+15 more)

### Community 9 - "ref_astro_content"
Cohesion: 0.13
Nodes (10): fmt, { note }, Props, notes, fmt, { note }, Props, selected (+2 more)

### Community 10 - "now.astro"
Cohesion: 0.11
Nodes (16): hireOfferings, learningLog, LearningTopic, nowData, NowItem, recentlyShipped, ShippedItem, UsesCategory (+8 more)

### Community 11 - "snake.js"
Cohesion: 0.57
Nodes (5): draw(), openSnake(), resetGame(), spawnFood(), step()

### Community 12 - "updates"
Cohesion: 0.13
Nodes (14): include, prefix, day, interval, time, timezone, updates, commit-message (+6 more)

### Community 13 - "Layout.astro"
Cohesion: 0.07
Nodes (19): canonical, collectionPaths, crumbs, knowsAbout, orgNode, personNode, Props, publishedIso (+11 more)

### Community 14 - "github-activity.tsx"
Cohesion: 0.05
Nodes (31): BadgeItem, BadgeWallProps, BookshelfBook, BookshelfProps, CommandPalette(), moveSelection(), onInputKeyDown(), CommandPaletteItem (+23 more)

### Community 16 - "Term.astro"
Cohesion: 0.08
Nodes (25): homepage, items, name, $schema, controls, Props, { section }, Props (+17 more)

### Community 17 - "bookshelf.json"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 18 - "bug_report.md"
Cohesion: 0.29
Nodes (6): Additional context, Describe the bug, Environment, Expected behaviour, Screenshots, To reproduce

### Community 19 - "Aditya Verma · Portfolio (`aditya-verma.me`)"
Cohesion: 0.25
Nodes (7): Aditya Verma · Portfolio (`aditya-verma.me`), CI/CD & Deployment, Features, Getting Started, License, Live listening on `/now/`, Project Structure

### Community 20 - "Bookshelf.astro"
Cohesion: 0.15
Nodes (12): payload, Props, Props, { section }, activity, shelf, { slug }, Book (+4 more)

### Community 22 - "dotfiles-infra.mdx"
Cohesion: 0.18
Nodes (10): A deploy script worth keeping, Backup strategy, Deployment: symlink the top level, Machine-specific configuration, Repository structure, Rules that survived contact with reality, Secrets, permissions and file modes, The niri/KDE split (+2 more)

### Community 23 - "why-niri.mdx"
Cohesion: 0.17
Nodes (11): Configuration, How scrollable tiling works, Niri vs conventional tiling compositors, Screenshots, portals and recording, The IPC surface, The mental model: one strip per monitor, The trade-offs, honestly, Where to go next (+3 more)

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
Cohesion: 0.20
Nodes (9): First, what "bare metal" means on an ESP32, Pad configuration is half the battle, Reading the register map, References, The same thing in Rust, Toolchain and flashing, briefly, What I would tell someone starting out, What it buys back (+1 more)

### Community 29 - "tui-without-curses.mdx"
Cohesion: 0.17
Nodes (11): Drawing is `printf` with numbers, Getting the terminal to shut up, Input is a tiny state machine, Progress, bars and status, Restoring the terminal, even when things go wrong, Testing a program that talks to a tty, The alternate screen and the cursor, The canvas discipline (+3 more)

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

### Community 37 - "fireworks.test.mjs"
Cohesion: 0.05
Nodes (24): nowPlaying(), catalog, check, outputs, BurstStyle, CHAMPAGNE, clamp(), Color (+16 more)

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

### Community 51 - "FallingLeaves.astro"
Cohesion: 0.50
Nodes (3): colors, leaves, shapes

### Community 52 - "projects/[slug].astro"
Cohesion: 0.17
Nodes (9): clone, { project }, projectSchema, Props, related, stars, starsAsOf, statusLabel (+1 more)

### Community 53 - "check-links.mjs"
Cohesion: 0.16
Nodes (11): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk() (+3 more)

### Community 54 - "github-activity.tsx"
Cohesion: 0.22
Nodes (13): Cell, clampLevel(), ContributionDay, dayAriaLabel(), dayFmt, deriveLevel(), GitHubActivity(), GitHubActivityProps (+5 more)

### Community 55 - "copy-command.json"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 56 - "skills.ts"
Cohesion: 0.19
Nodes (12): levelFilterOptions, Props, { section }, LEVEL_TAGS, levelTag(), Skill, SkillEvidence, SkillGroup (+4 more)

### Community 57 - "FeaturedProjects.astro"
Cohesion: 0.29
Nodes (6): featured, Props, rest, { section }, sixUp, starsAsOf

### Community 58 - "astro.config.mjs"
Cohesion: 0.19
Nodes (8): gitDates, gitLastmod(), lastmodFor(), noteMods, NOTES_DIR, ROOT, serialize(), sourceFor()

### Community 59 - "ProjectExplorer.astro"
Cohesion: 0.11
Nodes (20): categories, filters, { projects }, Props, starsAsOf, statuses, years, yearsDesc (+12 more)

### Community 60 - "section-rail.json"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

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
Nodes (24): reducedMotion, sync(), Flake, newFlake(), startSnow(), draw(), resize(), Ball (+16 more)

### Community 65 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, @astrojs/mdx@^8.2.1, @astrojs/rss@^4.0.20, @astrojs/sitemap@^3.7.8, @astrojs/mdx, @astrojs/rss, @astrojs/sitemap

### Community 66 - "Registry changelog"
Cohesion: 0.50
Nodes (3): 1.0.0, 1.1.0, Registry changelog

### Community 70 - "explorer.ts"
Cohesion: 0.50
Nodes (3): Dimension, DIMENSIONS, root

### Community 71 - "Section.astro"
Cohesion: 0.15
Nodes (9): Props, { section }, decoration, { id, index, title, path }, Props, directoryPages, pingRules, identity (+1 more)

### Community 72 - "theme-switcher.json"
Cohesion: 0.12
Nodes (16): author, categories, dependencies, description, docs, files, meta, docs (+8 more)

### Community 73 - "seasonal.ts"
Cohesion: 0.10
Nodes (13): target, reducedMotion, sync(), Column, glyph(), startMatrix(), draw(), resize() (+5 more)

### Community 74 - "GitHub.astro"
Cohesion: 0.22
Nodes (7): curatedStars, Props, { section }, card, label, trackLine, loadGitHubData()

### Community 87 - "generate-og.mjs"
Cohesion: 0.21
Nodes (8): boxes, contentCard(), escapeXml(), { items }, noteFiles, projectFiles, windowChrome(), wrapText()

### Community 89 - "profile.ts"
Cohesion: 0.17
Nodes (12): stars, usesCategories, extraLinks, githubStats, NavItem, neofetch, paletteLinks, rig (+4 more)

### Community 96 - "skills.md"
Cohesion: 0.18
Nodes (9): Commit and stage rule (mandatory), Graphify (code graph), Coding agent guide, Common changes, Find the source of truth, Finish locally, Stack and scope, Trace before editing (+1 more)

### Community 97 - "PortfolioSection"
Cohesion: 0.20
Nodes (7): Props, { section }, notes, Props, { section }, Props, PortfolioSection

### Community 98 - "ProjectCard.astro"
Cohesion: 0.25
Nodes (7): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark, repoFullName(), resolveStars()

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 647 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `Section.astro` to `github.ts`, `palette.ts`, `shell.ts`, `pages/index.astro`, `ref_astro_content`, `now.astro`, `Layout.astro`, `Term.astro`, `projects/[slug].astro`, `profile.ts`, `PortfolioSection`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `setupSnowyard()` (e.g. with `draw()` and `grab()`) actually correct?**
  _`setupSnowyard()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07342995169082125 - nodes in this community are weakly interconnected._
- **Should `linux.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._
- **Should `shell.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.080338266384778 - nodes in this community are weakly interconnected._