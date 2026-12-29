"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
} from "react";

export interface RailSectionItem {
  /** Element id on the page. The link points to #id. */
  id: string;
  index?: string;
  label: string;
  /** Optional tooltip text, for example a file path. */
  path?: string;
}

export interface SectionRailProps {
  sections: readonly RailSectionItem[];
  label?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Fixed side rail that tracks the section in the middle of the viewport.
 *
 * Links jump to #id anchors. An IntersectionObserver tracks the active section
 * against a narrow band near 40% of the viewport height, with a scroll
 * fallback for the page bottom and for browsers without the observer.
 * No dependencies.
 */
export function SectionRail({
  sections,
  label = "Page sections",
  className = "",
  style,
}: SectionRailProps) {
  const items = sections ?? [];
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;
    const ids = items.map((item) => item.id);
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (targets.length === 0) return;

    let current = "";
    const setCurrent = (id: string) => {
      if (!id || id === current) return;
      current = id;
      setActive(id);
    };
    const pickFrom = (visible: Set<string>) => {
      if (visible.size === 0) return current;
      const band = window.innerHeight * 0.4;
      const candidates = Array.from(visible)
        .map((id) => ({
          id,
          top: document.getElementById(id)?.getBoundingClientRect().top ?? 0,
        }))
        .sort((a, b) => a.top - b.top);
      const above = candidates.filter((candidate) => candidate.top <= band + 1);
      return (above.length > 0 ? above[above.length - 1] : candidates[0]).id;
    };

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      const visible = new Set<string>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).id;
            if (entry.isIntersecting) visible.add(id);
            else visible.delete(id);
          }
          setCurrent(pickFrom(visible));
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      for (const target of targets) observer.observe(target);
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
        if (atBottom) {
          const last = targets[targets.length - 1];
          if (last) setCurrent(last.id);
          return;
        }
        if (!observer) {
          const band = window.innerHeight * 0.4;
          let next = targets[0].id;
          for (const target of targets) {
            if (target.getBoundingClientRect().top <= band) next = target.id;
          }
          setCurrent(next);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    const hash = window.location.hash
      ? decodeURIComponent(window.location.hash.slice(1))
      : "";
    if (hash && ids.includes(hash)) setCurrent(hash);
    else if (targets.length > 0) setCurrent(targets[0].id);

    return () => {
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      className={`yc-sr ${className}`.trim()}
      style={style}
      aria-label={label}
      data-yc-section-rail
    >
      <style>{CSS}</style>
      <span className="yc-sr-head" aria-hidden="true">
        fd
      </span>
      <ol className="yc-sr-list">
        {items.map((item) => {
          const current = active === item.id;
          return (
            <li key={item.id}>
              <a
                className="yc-sr-item"
                href={`#${item.id}`}
                title={item.path}
                aria-current={current ? "location" : undefined}
                aria-label={
                  item.index ? `${item.index} ${item.label}` : item.label
                }
                data-active={current ? "true" : "false"}
                onClick={() => setActive(item.id)}
              >
                <span className="yc-sr-dash" aria-hidden="true" />
                {item.index && (
                  <span className="yc-sr-index" aria-hidden="true">
                    {item.index}
                  </span>
                )}
                <span className="yc-sr-label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default SectionRail;

const CSS = `
.yc-sr {
  --yc-sr-bg: color-mix(in srgb, var(--background, #0b0f14) 86%, transparent);
  --yc-sr-fg: var(--foreground, #e7edf3);
  --yc-sr-dim: var(--muted-foreground, #8b99b5);
  --yc-sr-border: var(--border, #1e2a44);
  --yc-sr-border-hi: var(--border-hi, #34456b);
  --yc-sr-accent: var(--primary, #5ee0a0);
  --yc-sr-radius: var(--radius, 6px);
  position: fixed;
  top: 50%;
  left: max(0.75rem, calc((100vw - 1140px) / 2 - 132px));
  z-index: 40;
  display: flex;
  flex-direction: column;
  width: 52px;
  padding: 0.7rem 0.3rem;
  border: 1px solid var(--yc-sr-border);
  border-radius: var(--yc-sr-radius);
  background: var(--yc-sr-bg);
  backdrop-filter: blur(6px);
  transform: translateY(-50%);
  font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", "Fira Code",
    "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  font-size: 11px;
  line-height: 1.4;
  color: var(--yc-sr-dim);
}
.yc-sr *, .yc-sr *::before, .yc-sr *::after {
  box-sizing: border-box;
}
.yc-sr-head {
  padding-left: 0.2rem;
  color: var(--yc-sr-dim);
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.yc-sr-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0.55rem 0 0;
  padding: 0;
  list-style: none;
}
.yc-sr-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 4px;
  border-left: 1px solid var(--yc-sr-border);
  color: var(--yc-sr-dim);
  text-decoration: none;
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;
}
.yc-sr-item:hover {
  color: var(--yc-sr-fg);
}
.yc-sr-item[aria-current="location"],
.yc-sr-item[data-active="true"] {
  color: var(--yc-sr-accent);
  border-left-color: var(--yc-sr-accent);
  background: color-mix(in srgb, var(--yc-sr-accent) 8%, transparent);
}
.yc-sr-item:focus-visible {
  outline: 2px solid var(--yc-sr-accent);
  outline-offset: 1px;
}
.yc-sr-dash {
  display: block;
  flex: none;
  width: 10px;
  height: 1px;
  background: currentColor;
  opacity: 0.75;
  transition: width 0.18s ease;
}
.yc-sr-item[aria-current="location"] .yc-sr-dash,
.yc-sr-item[data-active="true"] .yc-sr-dash {
  width: 18px;
}
.yc-sr-index {
  font-variant-numeric: tabular-nums;
}
.yc-sr-label {
  position: absolute;
  top: 50%;
  left: calc(100% + 8px);
  padding: 3px 8px;
  border: 1px solid var(--yc-sr-border-hi);
  border-radius: var(--yc-sr-radius);
  background: var(--yc-sr-bg);
  color: var(--yc-sr-fg);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-50%);
  transition: opacity 0.15s ease;
}
.yc-sr-item:hover .yc-sr-label,
.yc-sr-item:focus-visible .yc-sr-label {
  opacity: 1;
}
@media (min-width: 1440px) {
  .yc-sr {
    left: max(1rem, calc((100vw - 1140px) / 2 - 150px));
    width: 140px;
  }
  .yc-sr-item {
    justify-content: flex-start;
  }
  .yc-sr-label {
    position: static;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    opacity: 1;
    pointer-events: auto;
    transform: none;
  }
}
@media (max-width: 1100px) {
  .yc-sr {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-sr-item,
  .yc-sr-dash,
  .yc-sr-label {
    transition: none;
  }
}
`;
