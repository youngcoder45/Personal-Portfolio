# Bookshelf

A single-row shelf of spine artwork with in-place cover reveals, hover lift, keyboard selection, and horizontal scrolling.

```sh
npx shadcn@latest add https://aditya-verma.me/r/bookshelf.json
```

```tsx
import { Bookshelf } from "./components/bookshelf";

const books = [
  {
    id: "design-notes",
    title: "Design notes",
    author: "Maya Chen",
    cover: {
      src: "/books/design-notes.svg",
      width: 600,
      height: 900,
      alt: "Design notes by Maya Chen, blue cover",
    },
    spine: { src: "/books/design-notes-spine.svg", height: 260, width: 36 },
  },
];

<Bookshelf books={books} defaultBookId="design-notes" />
```

Click, tap, Enter or Space opens a book; activate it again to close it. Escape or a pointer press outside the shelf closes it. Fine-pointer hover lifts closed books; reduced motion and touch disable movement.

[Documentation](https://aditya-verma.me/components/bookshelf/) · MIT
