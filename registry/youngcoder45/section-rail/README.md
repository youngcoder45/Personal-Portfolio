# Section Rail

A fixed side rail that tracks the section in view and jumps to anchors with scroll-aware active states.

```sh
npx shadcn@latest add https://aditya-verma.me/r/section-rail.json
```

```tsx
import { SectionRail } from "./components/section-rail";

<SectionRail
  sections={[
    { id: "about", index: "01", label: "about", path: "~/about" },
    { id: "projects", index: "02", label: "projects", path: "~/projects" },
  ]}
/>
```

The rail is a nav landmark with links to `#id` anchors. The active link carries `aria-current="location"`. Labels appear on hover and keyboard focus. It hides below 1100px so small screens are not covered.

[Documentation](https://aditya-verma.me/components/section-rail/) · MIT
