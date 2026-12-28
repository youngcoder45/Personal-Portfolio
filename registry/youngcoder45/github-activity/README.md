# GitHub Activity Grid

A contribution calendar with daily counts, keyboard navigation, and streak stats.

```sh
npx shadcn@latest add https://aditya-verma.me/r/github-activity.json
```

```tsx
import { GitHubActivity } from "./components/github-activity";

<GitHubActivity data={[{ date: "2026-01-01", count: 3 }]} />
```

Tab into the grid. Use the arrow keys to move between days and Home or End to jump to either end.

[Documentation](https://aditya-verma.me/components/github-activity/) · MIT
