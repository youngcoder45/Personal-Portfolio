# shadcn registry directory submission

After the portfolio release, confirm the [catalog](https://aditya-verma.me/r/registry.json)
and the three item URLs below return JSON. Add this entry to
[`apps/v4/registry/directory.json`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/directory.json)
and run `pnpm validate:registries` in the shadcn/ui checkout. See the
[registry directory instructions](https://ui.shadcn.com/docs/registry/registry-index).

```json
{
  "name": "@youngcoder45",
  "homepage": "https://aditya-verma.me/components/",
  "url": "https://aditya-verma.me/r/{name}.json",
  "description": "Terminal and retro web components for React, including a GitHub activity grid, an 88×31 badge wall, and a command palette."
}
```

## PR title

Add the @youngcoder45 component registry

## PR body

Adds `@youngcoder45`, an MIT licensed registry of React and TypeScript components
for terminal interfaces and retro websites. The components ship with scoped CSS
and require no additional runtime packages beyond React.

- [Component docs and previews](https://aditya-verma.me/components/)
- [Source](https://github.com/youngcoder45/Personal-Portfolio)
- [Catalog](https://aditya-verma.me/r/registry.json)
- [GitHub Activity Grid](https://aditya-verma.me/r/github-activity.json)
- [88×31 Badge Wall](https://aditya-verma.me/r/badge-wall.json)
- [Command Palette](https://aditya-verma.me/r/command-palette.json)

```sh
npx shadcn@latest add https://aditya-verma.me/r/github-activity.json
```
