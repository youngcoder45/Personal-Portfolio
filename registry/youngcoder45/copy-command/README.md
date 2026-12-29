# Copy Command

Package manager tabs with a copy button, saved tab preference, and polite copy feedback.

```sh
npx shadcn@latest add https://aditya-verma.me/r/copy-command.json
```

```tsx
import { CopyCommand } from "./components/copy-command";

<CopyCommand
  commands={[
    { label: "npm", command: "npx shadcn@latest add @youngcoder45/bookshelf" },
    { label: "pnpm", command: "pnpm dlx shadcn@latest add @youngcoder45/bookshelf" },
  ]}
/>
```

Tabs are a native radio group. Tab into the group, use the arrow keys to switch package managers, then press the copy button. Copy success or failure is announced through a polite status region.

[Documentation](https://aditya-verma.me/components/copy-command/) · MIT
