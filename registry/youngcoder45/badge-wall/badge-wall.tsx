"use client";

import type { CSSProperties, ReactNode } from "react";

export type BadgeItem = {
  /** Accessible name and default tooltip. */
  label: string;
  /** Link target. Renders an anchor when present. */
  href?: string;
  /** Tooltip override. */
  title?: string;
  lines?: [string, string?];
  /** Top line. */
  top?: string;
  /** Bottom line (smaller). */
  bottom?: string;
  /** Single-line text. Used when `top` is not set. */
  text?: string;
  /** Background colour. */
  bg?: string;
  /** Border colour. */
  border?: string;
  /** Main text colour. */
  fg?: string;
  /** Second line colour. */
  accent?: string;
  /** Optional small icon or graphic on the left. */
  icon?: ReactNode;
  /** Click handler for badge buttons (when `href` is not set). */
  onClick?: () => void;
};

export interface BadgeWallProps {
  badges: BadgeItem[];
  columns?: number;
  /** Accessible label for the wall. Default `"88x31 web badges"`. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_BG = "#0b0d10";
const DEFAULT_BORDER = "#31414f";
const DEFAULT_FG = "#e7edf3";
const DEFAULT_ACCENT = "#4ade80";

/**
 * Old-web 88x31 badge wall.
 *
 * Renders text badges with optional icons, links and button behaviour.
 * No external assets, no dependencies. Uses the host theme's border/foreground
 * tokens for the empty state and focus ring.
 */
export function BadgeWall({
  badges,
  columns,
  label = "88x31 web badges",
  className = "",
  style,
}: BadgeWallProps) {
  return (
    <div
      className={`yc-bw ${className}`.trim()}
      style={style}
      data-yc-badge-wall
      role="group"
      aria-label={label}
    >
      <style>{CSS}</style>
      <ul className="yc-bw-wall" style={columns && columns >= 1 && Number.isFinite(columns) ? { maxWidth: `calc(${Math.floor(columns)} * (88px + 7px) - 7px)` } : undefined}>
        {(badges ?? []).map((badge, index) => {
          const [top, bottom] = badge.lines ?? [badge.top, badge.bottom];
          const shared = {
            className: "yc-bw-item",
            "aria-label": badge.label,
            title: badge.title ?? badge.label,
          } as const;
          const inner = (
            <span
              className="yc-bw-badge"
              style={{
                background: badge.bg ?? DEFAULT_BG,
                borderColor: badge.border ?? DEFAULT_BORDER,
                color: badge.fg ?? DEFAULT_FG,
              }}
            >
              {badge.icon && (
                <span className="yc-bw-icon" aria-hidden="true">
                  {badge.icon}
                </span>
              )}
              <span className="yc-bw-copy">
                {top || bottom ? (
                  <>
                    {top && <span className="yc-bw-top">{top}</span>}
                    {bottom && (
                      <span
                        className="yc-bw-bottom"
                        style={{ color: badge.accent ?? DEFAULT_ACCENT }}
                      >
                        {bottom}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="yc-bw-top">{badge.text ?? badge.label}</span>
                )}
              </span>
            </span>
          );

          return (
            <li key={`${badge.label}-${index}`}>
              {badge.href ? (
                <a
                  {...shared}
                  className="yc-bw-item yc-bw-link"
                  href={badge.href}
                  target={badge.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    badge.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {inner}
                </a>
              ) : badge.onClick ? (
                <button
                  {...shared}
                  className="yc-bw-item yc-bw-button"
                  type="button"
                  onClick={badge.onClick}
                >
                  {inner}
                </button>
              ) : (
                <span {...shared} className="yc-bw-item">
                  {inner}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BadgeWall;

const CSS = `
.yc-bw {
  --yc-bw-focus: var(--ring, var(--primary, #4ade80));
  --yc-bw-radius: 6px;
  max-width: 100%;
}
.yc-bw *, .yc-bw *::before, .yc-bw *::after {
  box-sizing: border-box;
}
.yc-bw-wall {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.yc-bw-item {
  display: inline-flex;
  width: 88px;
  height: 31px;
  border-radius: var(--yc-bw-radius);
  text-decoration: none;
  line-height: 1;
  border: 0;
  padding: 0;
  background: transparent;
  font: inherit;
  cursor: default;
  transition: transform 0.12s ease;
}
.yc-bw-link,
.yc-bw-button {
  cursor: pointer;
}
.yc-bw-item:hover {
  transform: translateY(-1px);
}
.yc-bw-item:focus-visible {
  outline: 2px solid var(--yc-bw-focus);
  outline-offset: 2px;
}
.yc-bw-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  height: 100%;
  padding: 2px 4px;
  border: 1px solid;
  border-radius: var(--yc-bw-radius);
  overflow: hidden;
  font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", "Fira Code",
    "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
}
.yc-bw-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 11px;
  line-height: 1;
}
.yc-bw-icon svg {
  width: 100%;
  height: 100%;
  display: block;
}
.yc-bw-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  width: 100%;
}
.yc-bw-icon + .yc-bw-copy {
  width: auto;
  align-items: flex-start;
  text-align: left;
}
.yc-bw-top {
  font-size: 9px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.yc-bw-bottom {
  font-size: 7.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .yc-bw-item { transition: none; }
  .yc-bw-item:hover { transform: none; }
}
`;
