export type SectionId =
  | 'about'
  | 'toolchain'
  | 'projects'
  | 'components'
  | 'notes'
  | 'environment'
  | 'reading'
  | 'bookmarks'
  | 'github'
  | 'sponsors'
  | 'contact';

export type PortfolioSection = {
  id: SectionId;
  index: string;
  label: string;
  title: string;
  path: string;
  enabled: boolean;
};

/**
 * Homepage section order and visibility. This is the single source of truth
 * for the section rail, the mobile section index, and the homepage renderer.
 */
export const portfolioSections: PortfolioSection[] = [
  {
    id: 'about',
    index: '01',
    label: 'about',
    title: 'man aditya',
    path: '~/.local/share/man/man1/aditya(1)',
    enabled: true,
  },
  {
    id: 'toolchain',
    index: '02',
    label: 'toolchain',
    title: 'toolchain',
    path: '~/.config/aditya/toolchain.json',
    enabled: true,
  },
  {
    id: 'projects',
    index: '03',
    label: 'projects',
    title: 'projects',
    path: '~/projects/*.mdx',
    enabled: true,
  },
  {
    id: 'components',
    index: '04',
    label: 'components',
    title: 'installable components',
    path: '~/registry/youngcoder45/*',
    enabled: true,
  },
  {
    id: 'notes',
    index: '05',
    label: 'notes',
    title: 'notes',
    path: '~/notes/{registry,field,postmortem}.mdx',
    enabled: true,
  },
  {
    id: 'environment',
    index: '06',
    label: 'environment',
    title: 'environment',
    path: '/proc/aditya/environ',
    enabled: true,
  },
  {
    id: 'reading',
    index: '07',
    label: 'reading',
    title: 'reading',
    path: '~/.local/share/aditya/bookshelf.db',
    enabled: true,
  },
  {
    id: 'bookmarks',
    index: '08',
    label: 'bookmarks',
    title: 'bookmarks',
    path: '~/.config/aditya/bookmarks.json',
    enabled: true,
  },
  {
    id: 'github',
    index: '09',
    label: 'activity',
    title: 'activity',
    path: '~/var/log/gh-activity.log',
    enabled: true,
  },
  {
    id: 'sponsors',
    index: '10',
    label: 'sponsors',
    title: 'sponsors',
    path: '~/var/log/sponsors.list',
    enabled: true,
  },
  {
    id: 'contact',
    index: '11',
    label: 'contact',
    title: 'contact',
    path: '~/.local/share/aditya/contact',
    enabled: true,
  },
];

export const enabledSections = portfolioSections.filter((section) => section.enabled);

export type RailId = SectionId | 'boot';

export type RailSection = {
  id: RailId;
  index: string;
  label: string;
  path: string;
};

export const heroSection = {
  id: 'boot',
  index: '00',
  label: 'boot',
  path: '~/',
} as const satisfies RailSection;

export const railSections: RailSection[] = [heroSection, ...enabledSections];
