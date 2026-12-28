# 88×31 Badge Wall

A wall of classic web badges with text, links, and optional icons.

```sh
npx shadcn@latest add https://aditya-verma.me/r/badge-wall.json
```

```tsx
import { BadgeWall } from "./components/badge-wall";

<BadgeWall badges={[{ label: "Arch Linux", href: "https://archlinux.org/", lines: ["archlinux", "i use arch btw"] }]} />
```

Use Tab to move among badge links and buttons. Each interactive badge takes its accessible name from label.

[Documentation](https://aditya-verma.me/components/badge-wall/) · MIT
