export type SearchItem = {
  label: string;
  icon: string;
  href?: string;
  action?: 'view-source' | 'copy' | 'open-rss' | 'cycle-theme' | 'toggle-snowfall' | 'launch-fireworks' | 'play-snake' | 'play-trick-or-treat' | 'open-terminal';
  /** extra haystack fields for fuzzy matching (stack, tags, category, ...) */
  keywords?: string[];
};

export type SearchGroup = {
  title: string;
  items: SearchItem[];
};

export const SEARCH_GROUPS: SearchGroup[] = [
  {
    title: 'Pages',
    items: [
      { label: 'Home', icon: 'home', href: '/' },
      { label: 'About · man aditya', icon: 'dir', href: '/about/' },
      { label: 'Now · current focus', icon: 'dir', href: '/now/', keywords: ['status', 'working', 'reading'] },
      { label: 'Uses · rig & stack', icon: 'dir', href: '/uses/', keywords: ['hardware', 'arch', 'niri', 'esp32', 'setup'] },
      { label: 'Toolchain', icon: 'dir', href: '/#toolchain' },
      { label: 'Projects', icon: 'dir', href: '/projects/' },
      { label: 'Notes', icon: 'dir', href: '/notes/' },
      { label: 'Hire & Collaborate', icon: 'dir', href: '/hire/', keywords: ['work', 'freelance', 'services'] },
      { label: 'Bookmarks', icon: 'link', href: '/bookmarks/', keywords: ['links', 'tools', 'sites', 'animejs', 'arduino', 'splitmysong'] },
      { label: 'Components', icon: 'dir', href: '/components/', keywords: ['widgets', 'registry', '21st', 'ui'] },
      { label: 'Sponsor', icon: 'link', href: '/sponsor/', keywords: ['support', 'donate', 'upi', 'rupees', 'payment'] },
      { label: 'Certifications', icon: 'dir', href: '/about/#certifications', keywords: ['linkedin', 'mongodb', 'google cloud', 'linux foundation', 'nasa', 'anthropic'] },
      { label: 'Ping Policy', icon: 'dir', href: '/pings/', keywords: ['nohello', 'contact', 'sla'] },
      { label: 'Guestbook', icon: 'dir', href: '/guestbook/', keywords: ['sign', 'messages'] },
      { label: 'Status · live telemetry', icon: 'terminal', href: '/status/', keywords: ['health', 'uptime', 'latency'] },
      { label: 'Environment · current rig', icon: 'dir', href: '/#environment' },
      { label: 'GitHub Activity', icon: 'github', href: '/#github', keywords: ['repos', 'commits', 'stats'] },
      { label: 'View or print résumé', icon: 'file', href: '/resume/', keywords: ['cv', 'pdf', 'resume'] },
      { label: 'Bookshelf', icon: 'dir', href: '/about/#reading', keywords: ['books', 'reading'] },
      { label: 'Contact', icon: 'dir', href: '/#contact' },
      { label: 'RSS feed', icon: 'rss', href: '/rss.xml' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { label: 'Trick or treat', icon: 'terminal', action: 'play-trick-or-treat', keywords: ['Halloween', 'candy', 'game'] },
      { label: 'Play Snake · hidden game', icon: 'terminal', action: 'play-snake', keywords: ['snake', 'game', 'arcade'] },
      { label: 'Open Interactive Terminal', icon: 'terminal', action: 'open-terminal', keywords: ['shell', 'tty', 'cli'] },
      { label: 'View Source', icon: 'terminal', action: 'view-source' },
      { label: 'Copy page URL', icon: 'copy', action: 'copy' },
      { label: 'Open RSS feed', icon: 'rss', href: '/rss.xml' },
      { label: 'Toggle snowfall', icon: 'theme', action: 'toggle-snowfall', keywords: ['pause snowfall', 'resume snowfall'] },
      { label: 'Launch fireworks', icon: 'spark', action: 'launch-fireworks', keywords: ['new year', 'celebrate', 'party', 'firework'] },
      { label: 'Toggle theme', icon: 'theme', action: 'cycle-theme' },
      { label: 'Open GitHub', icon: 'github', href: 'https://github.com/youngcoder45' },
    ],
  },
];

export const PALETTE_HINT = 'Cmd K';
