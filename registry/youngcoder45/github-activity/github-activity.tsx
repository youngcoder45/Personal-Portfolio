"use client";

import { useMemo, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";

export type ContributionDay = {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  count: number;
  /** Optional level 0-4. Derived from counts when omitted. */
  level?: number;
};

export interface GitHubActivityProps {
  /** Consecutive calendar days, oldest first. Include days with no contributions. */
  data: ContributionDay[];
  /** Total shown in the summary. Defaults to the sum of day counts. */
  total?: number;
  /** Shown in the calendar label. Optional. */
  username?: string;
  /** Show the stat row above the grid. Default `true`. */
  showStats?: boolean;
  /** Show the less/more legend. Default `true`. */
  showLegend?: boolean;
  className?: string;
  style?: CSSProperties;
}

type Cell = {
  day: ContributionDay;
  index: number;
  col: number;
  row: number;
  level: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;

const dayFmt = new Intl.DateTimeFormat("en", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const shortFmt = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthFmt = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});

function parseDate(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

function safeDateLabel(date: string): string {
  const parsed = parseDate(date);
  return Number.isNaN(parsed.getTime()) ? date : dayFmt.format(parsed);
}

function safeShortLabel(date: string): string {
  const parsed = parseDate(date);
  return Number.isNaN(parsed.getTime()) ? date : shortFmt.format(parsed);
}

function dayAriaLabel(day: ContributionDay): string {
  const unit = day.count === 1 ? "contribution" : "contributions";
  return `${day.count} ${unit} on ${safeDateLabel(day.date)}`;
}

function deriveLevel(count: number, max: number): number {
  if (count <= 0) return 0;
  if (max <= 0) return 1;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function clampLevel(level: number | undefined, count: number, max: number): number {
  if (typeof level === "number" && Number.isFinite(level)) {
    return Math.max(0, Math.min(4, Math.round(level)));
  }
  return deriveLevel(count, max);
}

/**
 * Theme-aware GitHub contribution calendar.
 *
 * No data fetching: pass the daily counts you already have from the GitHub API.
 * Uses the host project's shadcn CSS variables when present, with dark
 * fallbacks so it still works in a plain React app.
 */
export function GitHubActivity({
  data: days,
  total,
  username,
  showStats = true,
  showLegend = true,
  className = "",
  style,
}: GitHubActivityProps) {
  const maxCount = useMemo(
    () => days.reduce((max, day) => Math.max(max, day.count), 0),
    [days],
  );

  const pad = useMemo(() => {
    if (days.length === 0) return 0;
    const start = parseDate(days[0].date);
    return Number.isNaN(start.getTime()) ? 0 : start.getUTCDay();
  }, [days]);

  const weekCount = Math.max(0, Math.ceil((pad + days.length) / 7));

  const cells: (Cell | null)[] = [];
  for (let i = 0; i < pad; i += 1) cells.push(null);
  days.forEach((day, index) => {
    const absolute = pad + index;
    cells.push({
      day,
      index,
      col: Math.floor(absolute / 7),
      row: absolute % 7,
      level: clampLevel(day.level, day.count, maxCount),
    });
  });

  const stats = useMemo(() => {
    const summed = days.reduce((sum, day) => sum + day.count, 0);
    const activeDays = days.filter((day) => day.count > 0).length;

    let currentStreak = 0;
    for (let i = days.length - 1; i >= 0; i -= 1) {
      if (days[i].count > 0) {
        currentStreak += 1;
      } else if (currentStreak === 0 && i === days.length - 1) {
        // Today may still be empty; keep checking the days before it.
        continue;
      } else {
        break;
      }
    }

    let longestStreak = 0;
    let run = 0;
    for (const day of days) {
      if (day.count > 0) {
        run += 1;
        if (run > longestStreak) longestStreak = run;
      } else {
        run = 0;
      }
    }

    let best: ContributionDay | null = null;
    for (const day of days) {
      if (!best || day.count > best.count) best = day;
    }

    const start = days[0]?.date;
    const end = days[days.length - 1]?.date;
    return {
      total: typeof total === "number" ? total : summed,
      activeDays,
      currentStreak,
      longestStreak,
      bestCount: best?.count ?? 0,
      bestDate: best?.date ?? "",
      range:
        start && end
          ? `${safeShortLabel(start)} - ${safeShortLabel(end)}`
          : "",
    };
  }, [days, total]);

  const monthLabels = useMemo(() => {
    const labels: { col: number; label: string }[] = [];
    let lastKey = "";
    for (let col = 0; col < weekCount; col += 1) {
      const probe = days[Math.max(0, Math.min(days.length - 1, col * 7 + 3 - pad))];
      if (!probe?.date) continue;
      const date = parseDate(probe.date);
      if (Number.isNaN(date.getTime())) continue;
      const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
      if (key === lastKey) continue;
      const prev = labels[labels.length - 1];
      if (!prev || col - prev.col >= 2) {
        labels.push({ col, label: monthFmt.format(date) });
        lastKey = key;
      }
    }
    return labels;
  }, [days, pad, weekCount]);

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    days.length > 0 ? days.length - 1 : -1,
  );
  const [focusIndex, setFocusIndex] = useState<number>(() =>
    days.length > 0 ? days.length - 1 : -1,
  );

  const activeCell = useMemo(() => {
    if (activeIndex < 0) return null;
    if (activeIndex >= days.length) return null;
    return cells.find((cell) => cell?.index === activeIndex) ?? null;
  }, [activeIndex, cells, days.length]);

  if (days.length === 0) {
    return (
      <div className={`yc-gh ${className}`.trim()} style={style} data-yc-github-activity>
        <style>{CSS}</style>
        <p className="yc-gh-empty">
          No contribution data yet. Pass <code>data</code> from the GitHub API
          to render the calendar.
        </p>
      </div>
    );
  }

  const safeFocus =
    focusIndex >= 0 && focusIndex < days.length ? focusIndex : 0;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const cells = event.currentTarget.querySelectorAll("button");
    const current = Array.from(cells).indexOf(event.target as HTMLButtonElement);
    if (current < 0) return;
    const offsets: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
    const offset = offsets[event.key];
    const next = event.key === "Home" ? 0 : event.key === "End" ? cells.length - 1 : current + offset;
    if (!Number.isFinite(next)) return;
    event.preventDefault();
    cells[Math.max(0, Math.min(cells.length - 1, next))]?.focus();
  };

  const bestLabel = stats.bestDate
    ? `${safeShortLabel(stats.bestDate)} · ${stats.bestCount}`
    : "—";

  return (
    <div className={`yc-gh ${className}`.trim()} style={style} data-yc-github-activity>
      <style>{CSS}</style>

      {showStats && (
        <div className="yc-gh-stats" role="list" aria-label="GitHub statistics">
          <div className="yc-gh-stat" role="listitem">
            <span className="yc-gh-k">contributions</span>
            <span className="yc-gh-v">{stats.total.toLocaleString()}</span>
            <span className="yc-gh-src">{stats.activeDays} active days</span>
          </div>
          <div className="yc-gh-stat" role="listitem">
            <span className="yc-gh-k">current streak</span>
            <span className="yc-gh-v">
              {stats.currentStreak} {stats.currentStreak === 1 ? "day" : "days"}
            </span>
            <span className="yc-gh-src">longest {stats.longestStreak} days</span>
          </div>
          <div className="yc-gh-stat" role="listitem">
            <span className="yc-gh-k">best day</span>
            <span className="yc-gh-v">{stats.bestCount}</span>
            <span className="yc-gh-src">{bestLabel}</span>
          </div>
        </div>
      )}

      <p className="yc-gh-sum">
        <strong>{stats.total.toLocaleString()}</strong> contributions
        {stats.range ? ` · ${stats.range}` : ""}
        {username ? ` · @${username}` : ""}
      </p>

      <div className="yc-gh-scroll">
        <div className="yc-gh-inner">
          <div
            className="yc-gh-months"
            aria-hidden="true"
            style={{ gridTemplateColumns: `repeat(${Math.max(weekCount, 1)}, ${CELL}px)` }}
          >
            {monthLabels.map((m) => (
              <span key={`${m.col}-${m.label}`} style={{ gridColumn: m.col + 1 }}>
                {m.label}
              </span>
            ))}
          </div>

          <div className="yc-gh-row">
            <div className="yc-gh-weekdays" aria-hidden="true">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            <div
              className="yc-gh-grid"
              role="group"
              aria-label={
                username ? `Contribution calendar for @${username}` : "Contribution calendar"
              }
              onKeyDown={handleKeyDown}
              onMouseLeave={() => setActiveIndex(-1)}
            >
              {cells.map((cell, i) =>
                cell ? (
                  <button
                    key={cell.day.date}
                    type="button"
                    className="yc-gh-cell"
                    data-level={cell.level}
                    aria-label={dayAriaLabel(cell.day)}
                    tabIndex={cell.index === safeFocus ? 0 : -1}
                    style={{ gridColumn: cell.col + 1, gridRow: cell.row + 1 }}
                    onMouseEnter={() => setActiveIndex(cell.index)}
                    onMouseLeave={() => setActiveIndex(-1)}
                    onFocus={() => {
                      setFocusIndex(cell.index);
                      setActiveIndex(cell.index);
                    }}
                    onBlur={() => setActiveIndex(-1)}
                    onClick={() => {
                      setFocusIndex(cell.index);
                      setActiveIndex(cell.index);
                    }}
                  />
                ) : (
                  <span
                    key={`pad-${i}`}
                    aria-hidden="true"
                    className="yc-gh-pad"
                    style={{
                      gridColumn: Math.floor(i / 7) + 1,
                      gridRow: (i % 7) + 1,
                    }}
                  />
                ),
              )}

              {activeCell && (
                <div
                  className="yc-gh-tip"
                  aria-hidden="true"
                  style={{
                    left: activeCell.col * STEP + CELL / 2,
                    top: activeCell.row * STEP - 6,
                  }}
                >
                  {activeCell.day.count}{" "}
                  {activeCell.day.count === 1 ? "contribution" : "contributions"} ·{" "}
                  {safeDateLabel(activeCell.day.date)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showLegend && (
        <p className="yc-gh-legend">
          <span>less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className="yc-gh-cell yc-gh-swatch"
              data-level={level}
              aria-hidden="true"
            />
          ))}
          <span>more</span>
          <span className="yc-gh-hint">
            · hover, tap or use arrow keys for daily counts
          </span>
        </p>
      )}

      <p className="yc-gh-readout" aria-live="polite">
        {activeCell
          ? `${activeCell.day.count} ${
              activeCell.day.count === 1 ? "contribution" : "contributions"
            } on ${safeDateLabel(activeCell.day.date)}`
          : "Hover a day or use arrow keys to inspect it."}
      </p>
    </div>
  );
}

export default GitHubActivity;

const CSS = `
.yc-gh {
  --yc-gh-bg: var(--background, #0b0f14);
  --yc-gh-card: var(--card, #0f141b);
  --yc-gh-fg: var(--foreground, #e7edf3);
  --yc-gh-muted: var(--muted-foreground, #8b97a8);
  --yc-gh-border: var(--border, #1d2834);
  --yc-gh-accent: var(--primary, #4ade80);
  --yc-gh-radius: var(--radius, 6px);
  color: var(--yc-gh-fg);
  font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", "Fira Code",
    "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  font-size: 12px;
  line-height: 1.5;
  max-width: 100%;
}
.yc-gh *, .yc-gh *::before, .yc-gh *::after {
  box-sizing: border-box;
}
.yc-gh-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.yc-gh-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: 1px solid var(--yc-gh-border);
  border-radius: var(--yc-gh-radius);
  background: var(--yc-gh-card);
}
.yc-gh-k {
  color: var(--yc-gh-muted);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.yc-gh-v {
  color: var(--yc-gh-fg);
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.yc-gh-src {
  color: var(--yc-gh-muted);
  font-size: 10px;
}
.yc-gh-sum {
  margin: 0 0 8px;
  color: var(--yc-gh-muted);
  font-size: 11px;
}
.yc-gh-sum strong {
  color: var(--yc-gh-fg);
}
.yc-gh-scroll {
  overflow-x: auto;
  padding-bottom: 2px;
}
.yc-gh-inner {
  width: max-content;
  min-width: 100%;
  padding: 28px 12px 12px;
  border: 1px solid var(--yc-gh-border);
  border-radius: var(--yc-gh-radius);
  background: var(--yc-gh-card);
}
.yc-gh-months {
  display: grid;
  gap: ${GAP}px;
  margin-left: 25px;
  margin-bottom: 4px;
  color: var(--yc-gh-muted);
  font-size: 10px;
  white-space: nowrap;
  pointer-events: none;
}
.yc-gh-months span {
  width: max-content;
}
.yc-gh-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
}
.yc-gh-weekdays {
  display: grid;
  grid-template-rows: repeat(7, ${CELL}px);
  gap: ${GAP}px;
  width: 19px;
  flex: none;
  color: var(--yc-gh-muted);
  font-size: 9px;
  line-height: ${CELL}px;
}
.yc-gh-weekdays span {
  visibility: hidden;
}
.yc-gh-weekdays span:nth-child(1),
.yc-gh-weekdays span:nth-child(3),
.yc-gh-weekdays span:nth-child(5),
.yc-gh-weekdays span:nth-child(7) {
  visibility: visible;
}
.yc-gh-grid {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-template-rows: repeat(7, ${CELL}px);
  gap: ${GAP}px;
  width: max-content;
}
.yc-gh-cell,
.yc-gh-pad {
  display: block;
  width: ${CELL}px;
  height: ${CELL}px;
  border-radius: 2px;
  border: 0;
  padding: 0;
  background: var(--yc-gh-muted);
  opacity: 0.16;
}
.yc-gh-cell {
  cursor: pointer;
  transition: transform 0.12s ease, outline-color 0.12s ease, opacity 0.12s ease;
}
.yc-gh-cell[data-level="0"] {
  background: var(--yc-gh-muted);
  opacity: 0.16;
}
.yc-gh-cell[data-level="1"] {
  background: color-mix(in srgb, var(--yc-gh-accent) 28%, transparent);
  opacity: 1;
}
.yc-gh-cell[data-level="2"] {
  background: color-mix(in srgb, var(--yc-gh-accent) 48%, transparent);
  opacity: 1;
}
.yc-gh-cell[data-level="3"] {
  background: color-mix(in srgb, var(--yc-gh-accent) 70%, transparent);
  opacity: 1;
}
.yc-gh-cell[data-level="4"] {
  background: var(--yc-gh-accent);
  opacity: 1;
}
.yc-gh-pad {
  opacity: 0;
  pointer-events: none;
}
.yc-gh-grid .yc-gh-cell:hover {
  transform: scale(1.22);
  outline: 1px solid var(--yc-gh-accent);
  outline-offset: 1px;
  opacity: 1;
}
.yc-gh-grid .yc-gh-cell:focus-visible {
  outline: 2px solid var(--yc-gh-accent);
  outline-offset: 2px;
  opacity: 1;
}
.yc-gh-swatch {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 2px;
  margin: 0 1px;
}
.yc-gh-tip {
  position: absolute;
  z-index: 5;
  transform: translate(-50%, -100%);
  padding: 4px 8px;
  border: 1px solid var(--yc-gh-border);
  border-radius: var(--yc-gh-radius);
  background: var(--yc-gh-card);
  color: var(--yc-gh-fg);
  font-size: 10px;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}
.yc-gh-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin: 10px 0 0;
  color: var(--yc-gh-muted);
  font-size: 10px;
}
.yc-gh-hint {
  margin-left: 4px;
}
.yc-gh-readout {
  margin: 6px 0 0;
  color: var(--yc-gh-muted);
  font-size: 10px;
  min-height: 1.4em;
}
.yc-gh-empty {
  margin: 0;
  padding: 16px;
  border: 1px dashed var(--yc-gh-border);
  border-radius: var(--yc-gh-radius);
  color: var(--yc-gh-muted);
}
@media (prefers-reduced-motion: reduce) {
  .yc-gh-cell { transition: none; }
  .yc-gh-grid .yc-gh-cell:hover { transform: none; }
}
`;
