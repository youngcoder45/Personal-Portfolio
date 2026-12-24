# Coding agent guide

Use this guide to locate the right files and verify changes. Read [AGENTS.md](AGENTS.md) first for the mandatory Graphify and commit workflow.

## Stack and scope

This is Aditya Verma's terminal-themed portfolio, built with Astro, TypeScript, MDX, and vanilla CSS. Astro produces a static site in `dist/`; browser interactions use scripts without a client UI framework. Use Node.js 24 and npm, as configured in CI and Netlify.

Keep changes focused on the requested outcome. Reuse existing components, helpers, and data sources before adding code or dependencies. Preserve unrelated working-tree changes.

## Find the source of truth

| Task | Start here |
| --- | --- |
| Identity, social links, profile facts | [src/lib/profile.ts](src/lib/profile.ts) |
| Homepage section order and visibility | [src/data/sections.ts](src/data/sections.ts) |
| Skill groups and supporting evidence | [src/data/skills.ts](src/data/skills.ts) |
| Now, uses, hire, and ping policy data | [src/data/extra.ts](src/data/extra.ts) |
| Projects and notes | [src/content/](src/content/) and [src/content.config.ts](src/content.config.ts) |
| Shared project ordering and GitHub data | [src/lib/projects.ts](src/lib/projects.ts) and [src/lib/github.ts](src/lib/github.ts) |
| Routes and page composition | [src/pages/](src/pages/) |
| Shared layout, metadata, and search content | [src/components/Layout.astro](src/components/Layout.astro) |
| Homepage sections | [src/components/home/](src/components/home/) |
| Shell commands and simulated Linux commands | [src/scripts/shell.ts](src/scripts/shell.ts) and [src/scripts/linux.ts](src/scripts/linux.ts) |
| Command palette and theme behavior | [src/scripts/palette.ts](src/scripts/palette.ts) and [src/scripts/theme.ts](src/scripts/theme.ts) |
| Colors, typography, themes, and responsive styles | [src/styles/global.css](src/styles/global.css) |
| Content loading, sitemap, and Astro CSP | [astro.config.mjs](astro.config.mjs) |
| Hosting, redirects, and security headers | [netlify.toml](netlify.toml) |

## Trace before editing

1. Run `graphify query "<symbol or keywords>"` before the first search or file read, then open the returned files first.
2. Use `graphify explain "<symbol>()"` to inspect a function and its callers, and `graphify path "A" "B"` to trace connections. Identify affected callers and files before changing a function.
3. Read current source from disk. Use `rg` for exact identifiers, strings, and config keys; the graph can be stale.
4. Update every affected consumer, including content, types, navigation, and checks where applicable. Avoid duplicating shared data in components.
5. After code edits, run `graphify update .`. Include changed `graphify-out/graph.json` and `graphify-out/GRAPH_REPORT.md` in the commit; exclude Graphify caches and generated HTML.

## Common changes

- **Content:** Follow an existing MDX entry and the collection schema. Keep project categories and statuses within the declared enums. Preserve note draft filtering and valid publication dates. Use existing directory-style internal URLs with trailing slashes.
- **Pages and navigation:** Reuse `Layout.astro` and existing components. Check the homepage section map, command palette, and shell navigation for affected entries. Keep canonical URLs and metadata consistent with the route.
- **UI and themes:** Use existing CSS variables and terminal motifs. Check narrow screens, keyboard access, visible focus, contrast, and reduced-motion behavior when affected. Keep theme data and CSS aligned.
- **Browser behavior:** Extend the existing script responsible for the interaction. Preserve input validation and error handling. Treat user input and remote data as untrusted; keep tokens and secrets out of browser output.
- **Security and assets:** Preserve the Astro and Netlify CSP settings. Prefer self-hosted assets and check compatibility before adding external resources or browser requests.

## Validate the change

The available commands are defined in [package.json](package.json):

```sh
npm ci                # Install dependencies from the lockfile
npm run dev           # Local development server
npm run check         # Astro and TypeScript diagnostics
npm run build         # Generate the OG image and build dist/
npm run check:links   # Audit links and anchors in the existing dist/
npm run verify        # Check, build, then audit links (CI sequence)
npm run preview       # Serve the production build locally
```

Run the smallest relevant check before committing. For documentation-only changes, review the diff and local links. For source changes, run `npm run check`; for content, routing, or generated output changes, also build and audit links. A link audit needs a current build. For interaction or styling changes, exercise the affected UI in a browser and report if that was unavailable.

There is no `test` or `typecheck` npm script. Use the existing checks, and add a small focused test or assert-based self-check for new nontrivial logic. Do not add a test framework for a trivial edit. Fix failures caused by the change and report any remaining blockers accurately.

## Finish locally

Follow the commit rules in [AGENTS.md](AGENTS.md): commit each completed standalone change after its checks pass. Inspect `git diff` and stage only the intended files. Do not stage secrets, `.env`, `data/`, databases, Graphify caches, or unrelated edits. Write a short commit message explaining why the change exists, and do not push unless asked.

Report what changed, what passed, and any checks skipped or remaining risks.
