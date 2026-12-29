"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export interface BookshelfBook {
  id: string;
  title: string;
  author: string;
  cover: { src: string; width: number; height: number; alt: string };
  spine: { src: string; height: number; width: number };
}

export interface BookshelfProps {
  /** Books render in the supplied order. IDs must be unique and stable. */
  books: readonly BookshelfBook[];
  /** Initially open book. Missing or unknown IDs start with every book closed. */
  defaultBookId?: string | null;
  /** Accessible name for the shelf. */
  label?: string;
  emptyMessage?: string;
  coverUnavailableMessage?: string;
  /** Closed-book hover lift in pixels, clamped to 0 through 20. */
  liftAmount?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Single-row bookshelf with spine artwork and expanding flat covers.
 *
 * Click, tap, Enter or Space opens a book; activate it again to close it.
 * Escape or a pointer press outside the shelf closes it. Hover lifts closed
 * books only on fine pointers, and reduced motion disables all movement.
 * No dependencies.
 */
export function Bookshelf({
  books,
  defaultBookId = null,
  label = "Bookshelf",
  emptyMessage = "More books will find their way here.",
  coverUnavailableMessage = "Cover unavailable",
  liftAmount = 10,
  className = "",
  style,
}: BookshelfProps) {
  const list = books ?? [];
  const lift = Number.isFinite(liftAmount)
    ? Math.min(20, Math.max(0, liftAmount))
    : 10;
  const initial = defaultBookId && list.some((b) => b.id === defaultBookId)
    ? defaultBookId
    : null;
  const [selectedId, setSelectedId] = useState<string | null>(initial);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const activeId =
    selectedId && list.some((book) => book.id === selectedId) ? selectedId : null;

  useEffect(() => {
    const dismissOutside = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("header")) return;
      if (rootRef.current?.contains(target) && target.closest("[data-yc-bs-book]")) return;
      setSelectedId(null);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!activeId || !railRef.current) return;
    const frame = window.requestAnimationFrame(() => {
      const rail = railRef.current;
      if (!rail) return;
      const book = rail.querySelector<HTMLElement>(
        `[data-yc-bs-book="${CSS.escape(activeId)}"]`,
      );
      if (!book) return;
      const ratio = Number(book.dataset.ratio) || 0;
      const finalWidth =
        book.dataset.open === "true"
          ? book.offsetHeight * ratio + 5
          : book.offsetWidth;
      const railRect = rail.getBoundingClientRect();
      const bookLeft =
        book.getBoundingClientRect().left - railRect.left + rail.scrollLeft;
      const centered = bookLeft - (railRect.width - finalWidth) / 2;
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const next = Math.max(0, Math.min(max, centered));
      if (Math.abs(next - rail.scrollLeft) > 1) {
        rail.scrollTo({
          left: next,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeId, list]);

  if (list.length === 0) {
    return (
      <div
        className={`yc-bs ${className}`.trim()}
        style={style}
        role="group"
        aria-label={label}
        data-yc-bookshelf
      >
        <style>{STYLES}</style>
        <p className="yc-bs-empty">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`yc-bs ${className}`.trim()}
      style={{ "--yc-bs-lift": `${lift}px`, ...style } as CSSProperties}
      role="group"
      aria-label={label}
      data-yc-bookshelf
    >
      <style>{STYLES}</style>
      <div ref={railRef} className="yc-bs-rail">
        <div className="yc-bs-books">
          {list.map((book) => {
            const open = activeId === book.id;
            const ratio = book.cover.width / book.cover.height;
            const failed = Boolean(failedCovers[book.cover.src]);
            const bookStyle = {
              "--book-height": `${book.spine.height}px`,
              "--spine-width": `${book.spine.width}px`,
              "--cover-ratio": `${ratio}`,
            } as CSSProperties;
            return (
              <button
                key={book.id}
                type="button"
                className="yc-bs-book"
                data-yc-bs-book={book.id}
                data-ratio={ratio}
                data-open={open ? "true" : "false"}
                style={bookStyle}
                aria-label={`${book.title}, by ${book.author}`}
                aria-pressed={open}
                onClick={() => setSelectedId(open ? null : book.id)}
              >
                <span className="yc-bs-artwork">
                  <span className="yc-bs-volume" aria-hidden="true">
                    <span className="yc-bs-cover">
                      {failed ? (
                        <span className="yc-bs-fallback">
                          <span>{book.title}</span>
                          <span>{book.author}</span>
                          <span>{coverUnavailableMessage}</span>
                        </span>
                      ) : (
                        <img
                          className="yc-bs-cover-img"
                          src={book.cover.src}
                          width={book.cover.width}
                          height={book.cover.height}
                          alt={book.cover.alt}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedCovers((previous) => ({
                              ...previous,
                              [book.cover.src]: true,
                            }))
                          }
                        />
                      )}
                    </span>
                  </span>
                  <span className="yc-bs-spine" aria-hidden="true">
                    <img
                      className="yc-bs-spine-img"
                      src={book.spine.src}
                      width={book.spine.width}
                      height={book.spine.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="yc-bs-ledge" aria-hidden="true" />
    </div>
  );
}

export default Bookshelf;

const STYLES = `
.yc-bs {
  --yc-bs-bg: var(--background, #0b0f14);
  --yc-bs-card: var(--card, #0f1526);
  --yc-bs-border: var(--border, #1e2a44);
  --yc-bs-border-hi: var(--border-hi, #34456b);
  --yc-bs-fg: var(--foreground, #e7edf3);
  --yc-bs-dim: var(--muted-foreground, #8b99b5);
  --yc-bs-accent: var(--primary, #5ee0a0);
  --yc-bs-radius: var(--radius, 3px);
  --book-scale: 1;
  margin: 0 auto;
  padding: 8px 0 24px;
}
.yc-bs *, .yc-bs *::before, .yc-bs *::after {
  box-sizing: border-box;
}
.yc-bs-empty {
  margin: 0;
  padding: 4rem 1.5rem;
  color: var(--yc-bs-dim);
  font-size: 0.84rem;
  text-align: center;
}
.yc-bs-rail {
  position: relative;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}
.yc-bs-rail::-webkit-scrollbar {
  display: none;
}
.yc-bs-books {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: max-content;
  min-height: calc(320px * var(--book-scale));
  margin: 0 auto;
  padding: 24px 32px 0;
}
.yc-bs-book {
  --depth: calc(var(--spine-width) * var(--book-scale));
  position: relative;
  display: block;
  flex: 0 0 auto;
  width: calc(var(--depth) + 4px);
  height: calc(var(--book-height) * var(--book-scale));
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}
.yc-bs-book[data-open="true"] {
  width: calc(var(--book-height) * var(--book-scale) * var(--cover-ratio) + 5px);
  z-index: 1;
}
.yc-bs-book:focus-visible {
  outline: 2px solid var(--yc-bs-accent);
  outline-offset: 5px;
  border-radius: 2px;
}
.yc-bs-artwork {
  position: absolute;
  inset: 0;
  display: block;
  overflow: clip;
  pointer-events: none;
  transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.yc-bs-book[data-open="true"] .yc-bs-artwork {
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}
.yc-bs-volume {
  position: absolute;
  inset: 0 auto 0 2px;
  display: block;
  width: calc(var(--book-height) * var(--book-scale) * var(--cover-ratio));
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
}
.yc-bs-spine {
  position: absolute;
  inset: 0 auto 0 2px;
  display: block;
  width: var(--depth);
  overflow: hidden;
  border-radius: calc(var(--yc-bs-radius) / 2);
  pointer-events: none;
  opacity: 1;
  transition: opacity 0.18s ease;
}
.yc-bs-book[data-open="true"] .yc-bs-volume {
  opacity: 1;
}
.yc-bs-book[data-open="true"] .yc-bs-spine {
  opacity: 0;
}
.yc-bs-cover {
  position: absolute;
  inset: 0;
  display: block;
  overflow: hidden;
  background: var(--yc-bs-card);
  border-radius: 0 calc(var(--yc-bs-radius) / 2) calc(var(--yc-bs-radius) / 2) 0;
}
.yc-bs-cover-img,
.yc-bs-spine-img {
  display: block;
  width: 100%;
  height: 100%;
}
.yc-bs-cover-img {
  object-fit: cover;
}
.yc-bs-cover::after,
.yc-bs-spine::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--yc-bs-border);
  pointer-events: none;
}
.yc-bs-fallback {
  display: flex;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: 10px;
  background: var(--yc-bs-card);
  color: var(--yc-bs-fg);
  font-size: 12px;
  line-height: 1.4;
  text-align: center;
}
.yc-bs-fallback span:last-child {
  color: var(--yc-bs-dim);
  font-size: 10px;
}
.yc-bs-ledge {
  margin: 0 24px;
  height: 8px;
  border-radius: 0.5rem;
  background: linear-gradient(180deg, var(--yc-bs-border-hi), var(--yc-bs-border));
}
@media (hover: hover) and (pointer: fine) {
  .yc-bs-book:not([data-open="true"]):hover .yc-bs-artwork {
    transform: translateY(calc(var(--yc-bs-lift, 10px) * -1));
  }
}
@media (max-width: 480px) {
  .yc-bs {
    --book-scale: 0.78;
    padding-top: 28px;
  }
  .yc-bs-books {
    gap: 2px;
    padding-inline: 24px;
  }
  .yc-bs-ledge {
    margin-inline: 0;
    border-radius: var(--yc-bs-radius);
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-bs-book,
  .yc-bs-artwork,
  .yc-bs-volume,
  .yc-bs-spine {
    transition: none !important;
  }
  .yc-bs-artwork {
    transform: none !important;
  }
}
`;
