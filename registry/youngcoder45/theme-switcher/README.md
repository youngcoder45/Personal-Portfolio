# Theme Switcher

A compact theme menu with colour swatches, controlled or uncontrolled selection, and full keyboard navigation.

```sh
npx shadcn@latest add https://aditya-verma.me/r/theme-switcher.json
```

```tsx
import { ThemeSwitcher } from "./components/theme-switcher";

<ThemeSwitcher
  themes={[
    { id: "day", name: "Day", mode: "light", swatch: ["#f4f1ea", "#17191c", "#186f3d", "#cfc7b2"] },
    { id: "night", name: "Night", mode: "dark", swatch: ["#0a0e1a", "#edf2fb", "#5ee0a0", "#1e2a44"] },
  ]}
  defaultValue="night"
  onChange={(id) => {
    document.documentElement.dataset.theme = id;
  }}
/>
```

The trigger exposes aria-haspopup and aria-expanded. Arrow keys, Home, and End move between options; Escape closes the menu and returns focus to the trigger. The component only reports the chosen id; the host applies the theme.

[Documentation](https://aditya-verma.me/components/theme-switcher/) · MIT
