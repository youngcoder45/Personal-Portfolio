# Graph Report - Portfolio  (2026-12-29)

## Corpus Check
- 131 files · ~73,181 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 3, .example 1, (none) 1)

## Summary
- 884 nodes · 1293 edges · 79 communities (59 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d5b7fa94`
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
- AGENTS.md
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
- generate-og.mjs
- github-activity.tsx
- Section.astro
- scripts
- Growth plan: get installs and attention
- astro.config.mjs
- Coding agent guide
- content.config.ts
- dependencies
- Portfolio audit
- shadcn registry directory submission
- r/registry.json
- christmas-theme.ts
- check-links.mjs
- Registry changelog
- badge-wall/README.md
- command-palette/README.md
- github-activity/README.md
- PortfolioSection
- ProjectCard.astro
- components/Bookmarks.astro
- FeaturedProjects.astro
- build-registry.mjs
- GitHub.astro
- Environment.astro
- RecentNotes.astro
- initToolchain

## God Nodes (most connected - your core abstractions)
1. `r()` - 34 edges
2. `runLinux()` - 34 edges
3. `identity` - 22 edges
4. `run()` - 18 edges
5. `initCommandPalette()` - 16 edges
6. `scripts` - 12 edges
7. `PortfolioSection` - 11 edges
8. `load()` - 11 edges
9. `loadGitHubData()` - 9 edges
10. `CommandPalette()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `runLinux()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `GET()` --calls--> `componentMarkdown()`  [EXTRACTED]
  src/pages/components/[slug].md.ts → src/lib/registry.ts
- `helpCmd()` --calls--> `linuxHelp()`  [EXTRACTED]
  src/scripts/shell.ts → src/scripts/linux.ts
- `initCommandPalette()` --calls--> `apply()`  [EXTRACTED]
  src/scripts/palette.ts → src/scripts/theme.ts

## Import Cycles
- None detected.

## Communities (79 total, 20 thin omitted)

### Community 0 - "ProjectExplorer.astro"
Cohesion: 0.06
Nodes (32): categories, filters, { projects }, Props, starsAsOf, statuses, years, yearsDesc (+24 more)

### Community 1 - "github.ts"
Cohesion: 0.15
Nodes (16): BUNDLED, bundledData(), CalDay, ContributionCalendar, fetchCalendar(), fetchPublicRepos(), fetchRepoStars(), ghFetch() (+8 more)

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
Cohesion: 0.22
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
Cohesion: 0.10
Nodes (12): colors, leaves, shapes, canonical, knowsAbout, Props, schema, searchContent (+4 more)

### Community 14 - "Portfolio audit"
Cohesion: 0.11
Nodes (16): BadgeItem, BadgeWallProps, CommandPalette(), moveSelection(), onInputKeyDown(), CommandPaletteItem, CommandPaletteProps, Entry (+8 more)

### Community 15 - "generate-og.mjs"
Cohesion: 0.11
Nodes (18): 1. GitHub Activity Grid (`github-activity`), 1. Your answers (recorded), 2. 88x31 Badge Wall (`badge-wall`), 2. How Akoder's install flow works (checked 2026-12-29), 3. Command Palette (`command-palette`), 3. Decisions for this repo, 4. Phases and progress, 5. Component specs (+10 more)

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

### Community 31 - "Component registry plan"
Cohesion: 0.04
Nodes (43): 1. Who each site serves, 2. What Akoder has that you do not, 3. What you have that Akoder does not, 4. What your components page has now, 5. How `npx shadcn@latest add @akoder/github-map` works, 6. What to copy, and what not to copy, 7. Strategic recommendation, Comparison: aditya-verma.me vs akoder.xyz (+35 more)

### Community 33 - "Toolchain.astro"
Cohesion: 0.21
Nodes (11): levelFilterOptions, Props, { section }, LEVEL_TAGS, levelTag(), Skill, SkillEvidence, SkillGroup (+3 more)

### Community 34 - "codeversehub-website.mdx"
Cohesion: 0.50
Nodes (3): Stack, Status, Why it matters

### Community 35 - "niri-utils.mdx"
Cohesion: 0.50
Nodes (3): Lessons, What it does, Why Rust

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
Cohesion: 0.15
Nodes (13): stars, { path }, Props, extraLinks, githubStats, nav, NavItem, paletteLinks (+5 more)

### Community 52 - "generate-og.mjs"
Cohesion: 0.18
Nodes (5): boxes, { items }, cacheFile(), readCache(), writeCache()

### Community 53 - "github-activity.tsx"
Cohesion: 0.22
Nodes (13): Cell, clampLevel(), ContributionDay, dayAriaLabel(), dayFmt, deriveLevel(), GitHubActivity(), GitHubActivityProps (+5 more)

### Community 54 - "Section.astro"
Cohesion: 0.22
Nodes (5): { id, index, title, path }, Props, seedEntries, hasQr, sponsors

### Community 55 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, astro, build, check, check:links, dev, og, prebuild (+4 more)

### Community 56 - "Growth plan: get installs and attention"
Cohesion: 0.14
Nodes (14): 90-day plan, After the plans, Channels and how to use them, Days 15-21: first launch, Days 1-7: build the base, Days 22-30: learn and improve, Days 8-14: publish and submit, Growth plan: get installs and attention (+6 more)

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

### Community 61 - "Portfolio audit"
Cohesion: 0.14
Nodes (14): 1. Navigation and homepage, 2. Components index page (`/components/`), 3. Component detail pages (`/components/[slug]/`), 4. Visual polish, keep the identity, 5. Proof and community, 6. Sponsor page, 7. SEO, sharing, and measurement, 8. Build order (+6 more)

### Community 62 - "shadcn registry directory submission"
Cohesion: 0.17
Nodes (10): After launch, Future work (not now), npm package, Official shadcn directory PR, Project screenshots / demo clips, Sponsor offer, Testimonials page, PR body (+2 more)

### Community 63 - "r/registry.json"
Cohesion: 0.40
Nodes (4): homepage, items, name, $schema

### Community 64 - "christmas-theme.ts"
Cohesion: 0.24
Nodes (8): reducedMotion, sync(), toggle, Flake, newFlake(), startSnow(), draw(), resize()

### Community 65 - "check-links.mjs"
Cohesion: 0.22
Nodes (8): DIST, htmlFiles, isFile(), problems, resolveTarget(), SKIP_EXTENSIONS, SKIP_PREFIXES, walk()

### Community 70 - "PortfolioSection"
Cohesion: 0.22
Nodes (6): Props, { section }, Props, { section }, Props, PortfolioSection

### Community 71 - "ProjectCard.astro"
Cohesion: 0.25
Nodes (7): { project, showBlurb = true, liveStars, starsAsOf }, Props, stars, statusLabel, statusMark, repoFullName(), resolveStars()

### Community 72 - "components/Bookmarks.astro"
Cohesion: 0.33
Nodes (3): { limit, filterable = false }, Props, tags

### Community 73 - "FeaturedProjects.astro"
Cohesion: 0.29
Nodes (6): featured, Props, rest, { section }, sixUp, starsAsOf

### Community 74 - "build-registry.mjs"
Cohesion: 0.40
Nodes (3): catalog, check, outputs

### Community 75 - "GitHub.astro"
Cohesion: 0.40
Nodes (4): curatedStars, Props, { section }, loadGitHubData()

### Community 77 - "RecentNotes.astro"
Cohesion: 0.50
Nodes (3): notes, Props, { section }

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 509 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `identity` connect `identity` to `ProjectExplorer.astro`, `github.ts`, `shell.ts`, `sections.ts`, `ref_astro_content`, `Layout.astro`, `Bookshelf.astro`, `profile.ts`, `Section.astro`, `PortfolioSection`, `components/Bookmarks.astro`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ProjectExplorer.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `palette.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08292682926829269 - nodes in this community are weakly interconnected._
- **Should `linux.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._