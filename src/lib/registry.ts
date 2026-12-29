import data from '../data/components.json';
import config from '../../components.json';
import catalog from '../../registry.json';

export const registry = data.registry;
export type RegistryComponent = (typeof registry)[number];

export const registryUrl = (slug: string) =>
  config.registries['@youngcoder45'].replace('{name}', slug);

export const registrySource = (slug: string) =>
  catalog.items.find((item) => item.name === slug)!.meta.source;

export const installExamples = (slug: string) => [
  { manager: 'npm', command: `npx shadcn@latest add ${registryUrl(slug)}` },
  { manager: 'pnpm', command: `pnpm dlx shadcn@latest add ${registryUrl(slug)}` },
  { manager: 'yarn', command: `yarn dlx shadcn@latest add ${registryUrl(slug)}` },
  { manager: 'bun', command: `bunx --bun shadcn@latest add ${registryUrl(slug)}` },
];

export const manualInstall = (slug: string) =>
  `Copy ${slug}.tsx from the registry source into your React application and import it from that location.`;

export function componentMarkdown(component: RegistryComponent) {
  const { title, slug, summary, version, props, a11y, usage, docs } = component;
  return [
    `# ${title}`, summary, `Version ${version} · MIT · React and TypeScript`,
    '## Install', ...installExamples(slug).map(({ manager, command }) => `### ${manager}\n\n\`\`\`sh\n${command}\n\`\`\``),
    '## Usage', `\`\`\`tsx\n${usage}\n\`\`\``,
    '## Props', props.map(({ name, description }) => `- \`${name}\` — ${description}`).join('\n'),
    '## Accessibility', a11y,
    '## Manual install', `${manualInstall(slug)} [Source](${registrySource(slug)}).`,
    `[Component page](${docs}) · [Registry JSON](${registryUrl(slug)})`,
  ].join('\n\n') + '\n';
}
