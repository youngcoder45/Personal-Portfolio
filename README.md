# Aditya Verma · Portfolio (`aditya-verma.me`)

Terminal-flavoured personal website and digital garden for **Aditya Verma** (`youngcoder45`), built with [Astro 5](https://astro.build), TypeScript, MDX, and vanilla CSS. Static output, zero client-side UI framework, strict Content Security Policy.

**Live:** [https://aditya-verma.me](https://aditya-verma.me)

---

## Features

- **Terminal & POSIX Aesthetic:** Man-page bio, section index rail, window chrome, and a live IST (`UTC+05:30`) status bar.
- **14 Themes (Default: Day):** Instant switching via the top-bar theme picker (`paper`/Day, `dark`/Night, `nord`, `dracula`, `sunset`, `dim`, `synthwave`, `forest`, `abyss`, `retro`, `cyberpunk`, `halloween`, `autumn`, `coffee`) persisted in `localStorage`.
- **Interactive Shell (`aditya-shell`):** Floating terminal dock supporting `help`, `whoami`, `neofetch`, `env`, `now`, `uses`, `hireme`, `pings`, `guestbook`, `status`, `snake`, `open <page>`, and POSIX-style commands.
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Fuzzy search across all pages, projects, field notes, social links, theme cycling, and easter eggs.
- **Pages & Content:**
  - `/` - Hero, `man aditya`, interactive toolchain, featured projects, recent notes, `/proc/aditya/environ`, GitHub activity, and contact directory
  - `/about/` - Long-form `man(1)` datasheet, education, experience, and bookshelf
  - `/now/` - Living snapshot of current builds, explorations, and reading
  - `/uses/` - OS (`Arch Linux`, `Void / EclipseLinux`), `niri` Wayland setup, editors, and hardware (`ESP32`, `Arduino`, `Raspberry Pi`)
  - `/projects/` & `/notes/` - Filterable MDX collections with syntax highlighting (`Shiki`) and RSS feed (`/rss.xml`)
  - `/hire/` & `/pings/` - Collaboration offerings, downloadable résumé (`/resume.pdf`), and async ping policy
  - `/guestbook/` & `/status/` - Local/GitHub terminal guestbook and live self-origin endpoint probes
- **88×31 Retro Badges & Snake:** Self-contained SVG web badges at the bottom of the page, including a playable `~/games/snake.tty` modal.

---

## Getting Started

Requires **Node.js 20+** and **npm**.

```sh
npm install
npm run dev          # Start local dev server
npm run check        # Run astro check (TypeScript & Astro diagnostics)
npm run build        # Generate og.png and build static site into dist/
npm run check:links  # Audit all internal links & anchors across dist/
npm run verify       # Run check + build + check:links
npm run preview      # Preview production build locally
```

> **Note:** Place your résumé PDF at `public/resume.pdf` so `/hire/`'s download button and `npm run check:links` resolve `/resume.pdf`.

---

## Project Structure

```text
.github/
  workflows/ci.yml   # CI checks (astro check, build, internal link audit)
public/              # Static assets (fonts, me.png, og.png, robots.txt, llms.txt)
scripts/
  generate-og.mjs    # Build-time Open Graph image generator (sharp)
  check-links.mjs    # Static dist/ internal link & anchor auditor
src/
  components/        # Layout, TopBar, FooterBar, Term, RetroBadges, home sections
  content/           # MDX collections for projects/ and notes/
  data/              # Navigation extras, skills, books, search index, themes
  lib/               # Identity, socials, GitHub stats loader, project helpers
  pages/             # Astro routes (/, /about, /now, /uses, /hire, /pings, /guestbook, /status, /projects, /notes, /rss.xml)
  scripts/           # Client-side TS (aditya-shell, Cmd+K palette, theme switcher, explorer)
  styles/            # global.css design tokens, 14 themes, and responsive layout
```

---

## CI/CD & Deployment

- **CI (`.github/workflows/ci.yml`):** Runs on every push and pull request to `main` - executes `astro check`, `astro build`, and `check:links` on Node 20.
- **Hosting (Netlify):** Configured via [netlify.toml](netlify.toml) (`npm run build` → `dist/`), enforcing strict CSP headers (`default-src 'self'`), `X-Frame-Options: DENY`, and immutable caching on `/_astro/*` and `/fonts/*`.

---

## License

MIT - see [LICENSE.txt](LICENSE.txt).
