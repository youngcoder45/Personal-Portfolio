# Command Palette

A keyboard driven search dialog for pages and actions, with grouped results and optional recents.

```sh
npx shadcn@latest add https://aditya-verma.me/r/command-palette.json
```

```tsx
import { CommandPalette } from "./components/command-palette";

<CommandPalette items={[{ label: "Projects", href: "/projects/", group: "Pages" }]} />
```

Open with Cmd/Ctrl+K or /. Use the arrow keys and Enter to select. Escape closes the dialog and restores focus.

[Documentation](https://aditya-verma.me/components/command-palette/) · MIT
