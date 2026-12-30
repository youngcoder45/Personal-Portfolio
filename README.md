# Aditya Verma · Portfolio (`aditya-verma.me`)

Terminal-flavoured personal website and digital garden for **Aditya Verma** (`youngcoder45`), built with [Astro 7](https://astro.build), TypeScript, MDX, and vanilla CSS. Static output, zero client-side UI framework, strict Content Security Policy.

**Live:** [https://aditya-verma.me](https://aditya-verma.me)

---

## Features

- **Terminal & POSIX Aesthetic:** Man-page bio, section index rail, window chrome, and a live IST (`UTC+05:30`) status bar.
- **Themes (default Christmas):** Switch via the top-bar theme picker. The site remembers your choice in `localStorage`. Halloween adds static decorations, Christmas adds interactive snowfall, hidden festive shapes and a snowman game, and New Year adds a midnight-gold palette, a live countdown, hidden party shapes and homepage fireworks. Hacker turns the site into a green-on-black terminal with matrix rain, CRT scanlines, glitching headings and a shell prompt banner.
- **Interactive Shell (`aditya-shell`):** Floating terminal dock supporting `help`, `whoami`, `neofetch`, `env`, `now`, `uses`, `hireme`, `pings`, `guestbook`, `status`, `snake`, `open <page>`, and POSIX-style commands.
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Fuzzy search across all pages, projects, field notes, social links, theme cycling, and easter eggs.
- **Pages & Content:**
  - `/` - Hero, `man aditya`, interactive toolchain, featured projects, installable components and `~/bin` shortcuts, recent notes, GitHub activity, and contact directory
  - `/about/` - Long-form `man(1)` datasheet, education, experience, and bookshelf
  - `/now/` - Living snapshot of current builds, explorations, and reading
  - `/uses/` - OS (`Arch Linux`, `Void / EclipseLinux`), `niri` Wayland setup, editors, and hardware (`ESP32`, `Arduino`, `Raspberry Pi`)
  - `/projects/` & `/notes/` - Filterable MDX collections with syntax highlighting (`Shiki`) and RSS feed (`/rss.xml`)
  - `/hire/` & `/pings/` - Collaboration offerings, printable résumé (`/resume/`), and async ping policy
  - `/guestbook/` & `/status/` - Local/GitHub terminal guestbook and live self-origin endpoint probes
- **88×31 Retro Badges & Snake:** Pixel-art web badges with a hover and keyboard-focus sheen, including a playable `~/games/snake.tty` modal.

---

## Getting Started

Requires **Node.js 24** and **npm**.

```sh
npm install
npm run dev          # Start local dev server
npm run check        # Run astro check (TypeScript & Astro diagnostics)
npm run build        # Generate og.png and build static site into dist/
npm run check:links  # Audit all internal links & anchors across dist/
npm run verify       # Run check + build + check:links
npm run preview      # Preview production build locally
```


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
  styles/            # theme tokens, seasonal styles, and responsive layout
```

---

## CI/CD & Deployment

- **CI (`.github/workflows/ci.yml`):** Runs on every push and pull request to `main` - executes `astro check`, `astro build`, and `check:links` on Node 24.
- **Hosting (Netlify):** Configured via [netlify.toml](netlify.toml) (`npm run build` → `dist/`), enforcing strict CSP headers (`default-src 'self'`), `X-Frame-Options: DENY`, and immutable caching on `/_astro/*` and `/fonts/*`.

### Live listening on `/now/`

Join the [Lanyard Discord server](https://discord.gg/lanyard), enable activity sharing in Discord, and set `DISCORD_USER_ID` in Netlify with Functions scope. To copy the numeric ID, enable Developer Mode in Discord and use **Copy User ID** on your profile. Redeploy to apply the setting, or use `netlify dev` with the variable set locally.

The card shows Spotify or music apps that publish a Discord Listening activity. For Amazon Music in a browser, use the [PreMiD activity](https://premid.app/library/amazon%20music). Lanyard makes your shared Discord presence publicly accessible. The portfolio only displays music activity.

---

## License

MIT - see [LICENSE.txt](LICENSE.txt).
