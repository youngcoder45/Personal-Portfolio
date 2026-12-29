import { identity } from '../lib/profile';

export type NowItem = {
  label: string;
  value: string;
  href?: string;
};

export const nowData = {
  updated: 'December 2026',
  location: 'Mumbai, India (IST · UTC+05:30)',
  headline: 'Building low-level Linux tooling, packaging for the AUR, and studying E&TC.',
  focus: [
    {
      label: 'Primary build',
      value: 'niri-utils — Rust IPC & window helper layer for the Niri scrolling Wayland compositor',
      href: '/projects/niri-utils/',
    },
    {
      label: 'Distro & init',
      value: 'EclipseLinux & Dynamod — Void-based pet distro with custom init & boot scripts',
      href: '/projects/eclipse-linux/',
    },
    {
      label: 'Hardware bench',
      value: 'ESP32 bare-metal register mapping, GPIO interrupts, and serial telemetry',
      href: '/notes/esp32-registers/',
    },
    {
      label: 'Community',
      value: 'Growing @TheCodeVerseHub — shipping FOSS tools, bots, and study notes together',
      href: 'https://github.com/TheCodeVerseHub',
    },
    {
      label: 'Academics',
      value: 'B.Tech in Electronics & Telecommunications at Mumbai University (2026–2030)',
      href: '/about/',
    },
  ] satisfies NowItem[],
  explorations: [
    'Writing raw terminal UIs in C without ncurses (POSIX termios + ioctl)',
    'Wayland protocol internals and zero-bloat Rust CLI ergonomics',
    'AI × embedded workflows: lightweight inference and vision pipelines on edge hardware',
  ],
} as const;

export type LearningTopic = {
  topic: string;
  status: string;
  items: { label: string; href?: string }[];
};

/** Real study topics derived from field notes, projects and the reading list. */
export const learningLog: LearningTopic[] = [
  {
    topic: 'Systems & terminal',
    status: 'active',
    items: [
      { label: 'Raw C terminal UIs with termios and ioctl (no ncurses)', href: '/notes/tui-without-curses/' },
      { label: 'Rust IPC and window helpers for niri (niri-utils)', href: '/projects/niri-utils/' },
    ],
  },
  {
    topic: 'Embedded & silicon',
    status: 'active',
    items: [
      { label: 'Bare-metal ESP32 register maps, GPIO interrupts and timers', href: '/notes/esp32-registers/' },
      { label: 'AI × embedded: lightweight inference and vision on edge hardware' },
    ],
  },
  {
    topic: 'Linux & infrastructure',
    status: 'ongoing',
    items: [
      { label: 'Dotfiles as infrastructure: reproducible shells and configs', href: '/notes/dotfiles-infra/' },
      { label: 'Void-based distro internals and custom Dynamod init', href: '/projects/eclipse-linux/' },
      { label: 'Arch User Repository packaging and maintenance', href: '/about/' },
    ],
  },
  {
    topic: 'AI & language models',
    status: 'reading',
    items: [
      { label: 'Build a Large Language Model (From Scratch) — Sebastian Raschka' },
      { label: 'Hands-On Large Language Models — Jay Alammar & Maarten Grootendorst' },
      { label: 'Designing Machine Learning Systems — Chip Huyen' },
    ],
  },
];

export type ShippedItem = {
  date: string;
  title: string;
  detail?: string;
  href?: string;
};

/** Dated updates from this site's real commit history. */
export const recentlyShipped: ShippedItem[] = [
  {
    date: '2026-12-30',
    title: 'Added the /now/ greeting hero',
    detail: 'Large IST-aware greeting, accent rule and live clock at the top of this page.',
  },
  {
    date: '2026-12-30',
    title: 'Published 4 new registry components',
    detail: 'Bookshelf, Copy Command, Theme Switcher and Section Rail join the @youngcoder45 registry.',
    href: '/components/',
  },
  {
    date: '2026-12-30',
    title: 'Bookshelf added to the homepage',
    detail: '13-book shelf now sits below the environment section and opens covers in place.',
    href: '/#reading',
  },
  {
    date: '2026-12-30',
    title: 'Added MongoDB, NASA and Anthropic certificates',
    detail: 'Code Agents with MongoDB, NASA Open Science 101 and Anthropic MCP now sit with the Linux Foundation certificate.',
    href: '/about/#certifications',
  },
  {
    date: '2026-12-29',
    title: 'Night theme palette refreshed',
    detail: 'Deeper midnight blues, softer mint accent and stronger text contrast across the site.',
  },
  {
    date: '2026-12-29',
    title: 'Expanded all 4 field notes',
    detail: 'Each note grew past 2,000 words with deeper sections, clearer examples and corrected ESP32 APIs.',
    href: '/notes/',
  },
  {
    date: '2026-12-29',
    title: 'Added Linux Foundation LFD102 certificate',
    detail: 'Open Source Software Development (LFD102) added to the certifications list on the about page.',
    href: '/about/#certifications',
  },
];

export type UsesCategory = {
  id: string;
  title: string;
  path: string;
  items: { name: string; detail: string; note?: string }[];
};

export const usesCategories: UsesCategory[] = [
  {
    id: 'os-wm',
    title: 'OS & Window Manager',
    path: '/etc/aditya/desktop.conf',
    items: [
      { name: 'Arch Linux', detail: 'Daily driver · x86_64 · AUR maintainer', note: 'rolling, minimal, predictable' },
      { name: 'Void / EclipseLinux', detail: 'Pet distro · custom Dynamod init', note: 'learning init & boot from scratch' },
      { name: 'niri (26.04)', detail: 'Scrolling Wayland compositor', note: 'infinite strip > rigid tiling' },
      { name: 'kitty (0.41.1)', detail: 'GPU-accelerated terminal emulator', note: 'fast rendering & ligatures' },
      { name: 'zsh + fish', detail: 'Shells with hand-rolled starship-ish prompt', note: 'POSIX scripts + interactive ergonomics' },
    ],
  },
  {
    id: 'editors-dev',
    title: 'Editors & Toolchain',
    path: '~/.config/aditya/toolchain',
    items: [
      { name: 'Neovim (Lua) + Zed', detail: 'Primary editors · LSP everywhere', note: 'VS Code only when forced' },
      { name: 'Rust + Cargo', detail: 'CLI tools, Wayland IPC, systems daemons' },
      { name: 'GCC / Clang + GDB', detail: 'C/C++ systems & bare-metal debugging' },
      { name: 'Python + FastAPI', detail: 'Async Discord/Matrix bots, data & CV pipelines' },
      { name: 'GNU Stow + Git', detail: 'Declarative dotfiles & reproducible setups', note: 'tracked on GitHub' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & Silicon',
    path: '/dev/boards/*',
    items: [
      { name: 'ESP32', detail: 'Wi-Fi / BLE microcontroller · ESP-IDF & bare-metal C' },
      { name: 'Arduino (AVR)', detail: 'Rapid sensor prototyping & serial I/O' },
      { name: 'Raspberry Pi', detail: 'Linux on metal · GPIO & self-hosted experiments' },
      { name: 'x86_64 Workstation', detail: 'Primary Arch build & compile machine' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Self-Hosting',
    path: '/etc/aditya/infra',
    items: [
      { name: 'Docker + Compose', detail: 'Containerized services & isolated build environments' },
      { name: 'GitHub Actions', detail: 'CI/CD, static link auditing, AUR/release automation' },
      { name: 'Astro 5 + Vanilla CSS', detail: 'This site — zero client framework bloat, 13 themes' },
      { name: 'Netlify + Static Edge', detail: 'Strict CSP headers, zero-JS-required static delivery' },
    ],
  },
];

export const hireOfferings = [
  {
    title: 'Systems & CLI Tooling',
    stack: 'Rust · C · C++ · Linux',
    summary: 'Fast, dependency-light CLI tools, Wayland/IPC utilities, system daemons, and POSIX automation.',
    turnaround: 'Scoped per milestone',
  },
  {
    title: 'Embedded & Hardware Prototypes',
    stack: 'ESP32 · Arduino · C · MQTT',
    summary: 'Sensor telemetry, firmware bring-up, register-level drivers, and hardware-to-cloud bridges.',
    turnaround: 'Hardware + firmware spec first',
  },
  {
    title: 'Backend Services & Bots',
    stack: 'Python · FastAPI · TypeScript · SQLite/Postgres',
    summary: 'Async Discord/Matrix bots, REST/WebSocket APIs, archivers, and self-hosted automation.',
    turnaround: 'Clean repo + docs included',
  },
  {
    title: 'Arch / Linux Packaging & Infra',
    stack: 'PKGBUILD · Docker · CI/CD · systemd',
    summary: 'AUR packaging, reproducible dotfiles/container setups, and lightweight server hardening.',
    turnaround: 'Reproducible configs',
  },
] as const;

export const directoryPages = [
  { label: '~/now', path: '/now/', desc: 'What I am building, studying, and exploring right now' },
  { label: '~/uses', path: '/uses/', desc: 'OS, niri Wayland rice, editors, and hardware boards' },
  { label: '~/hire', path: '/hire/', desc: 'Systems, embedded, and backend collaborations + résumé' },
  { label: '~/pings', path: '/pings/', desc: 'Ping policy — how to reach me & get a fast reply' },
  { label: '~/bookmarks', path: '/bookmarks/', desc: 'Tools and sites I keep coming back to, with tags' },
  { label: '~/components', path: '/components/', desc: 'Interactive widgets used on this site + 21st.dev picks' },
  { label: '~/sponsor', path: '/sponsor/', desc: 'Sponsor my open-source work — 100 rupees per month via UPI' },
  { label: '~/guestbook', path: '/guestbook/', desc: 'Old-web terminal guestbook & community sign-in' },
  { label: '~/status', path: '/status/', desc: 'Live client-side site & telemetry diagnostics' },
] as const;

export const pingRules = [
  {
    title: 'Skip the bare "hi" / "hello"',
    body: 'Drop your full question, context, or idea in the first message. Asynchronous communication works best when I can read the whole context in one pass.',
  },
  {
    title: 'Include environment details for tech help',
    body: 'If you are asking about Arch, niri, EclipseLinux, or an ESP32 issue, include your distro/board, exact error output, and what you already tried.',
  },
  {
    title: 'Response window (IST · UTC+05:30)',
    body: `Usually within 24 hours on ${identity.email} or GitHub Issues. I am an engineering student, so daytime lectures/labs can delay replies until evening IST.`,
  },
  {
    title: 'Always happy to talk about',
    body: 'Rust/C systems programming, Wayland compositors, bare-metal ESP32, FOSS packaging, and @TheCodeVerseHub collaborations.',
  },
] as const;
