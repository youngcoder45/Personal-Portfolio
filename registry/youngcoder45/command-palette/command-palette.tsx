"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";

export type CommandPaletteItem = {
  /** Stable id used for recents. Defaults to the label. */
  id?: string;
  label: string;
  /** Group heading. Items keep the order they first appear in. */
  group?: string;
  /** Extra search terms. */
  keywords?: string[];
  /** Right-aligned hint, for example a page path or shortcut. */
  hint?: string;
  icon?: ReactNode;
  /** Navigate to a URL when selected. */
  href?: string;
  /** Custom action. Runs before `href` navigation when both are set. */
  onSelect?: () => void;
  disabled?: boolean;
};

export interface CommandPaletteProps {
  items?: CommandPaletteItem[];
  groups?: { title: string; items: CommandPaletteItem[] }[];
  renderIcon?: (item: CommandPaletteItem) => ReactNode;
  placeholder?: string;
  emptyText?: string;
  /** Single key used with Meta/Ctrl. Default `"k"`. `/` also opens when not typing. */
  shortcut?: string;
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Close the dialog after selecting an item. Default `true`. */
  closeOnSelect?: boolean;
  /** localStorage key for recent items. Set to `null` to disable recents. */
  recentsKey?: string | null;
  /** Maximum items shown for a query. Default `50`. */
  maxResults?: number;
  /** Dialog aria-label. Default `"Command palette"`. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

type KeyedItem = { item: CommandPaletteItem; key: string };

type RawEntry = KeyedItem & {
  indices: Set<number>;
  score: number;
};

type Entry = RawEntry & { flatIndex: number };

type Group = {
  title: string;
  entries: Entry[];
};

const RECENTS_CAP = 5;

function keyOf(item: CommandPaletteItem): string {
  // Recents persist keys across reloads, so the fallback must not depend on
  // list position: commands can be reordered without explicit ids.
  return item.id ?? item.label;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return target.isContentEditable;
}

function matchToken(token: string, field: string): number | null {
  const t = field.toLowerCase();
  const q = token.toLowerCase();
  if (q.length === 0) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 85;
  if (t.includes(q)) return 70;

  let qi = 0;
  let score = 0;
  let prev = -2;
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] !== q[qi]) continue;
    if (i === prev + 1) score += 2;
    else if (i === 0 || t[i - 1] === " " || t[i - 1] === "-" || t[i - 1] === ".")
      score += 3;
    else score += 1;
    if (i === t.length - 1) score += 1;
    prev = i;
    qi += 1;
  }
  if (qi < q.length) return null;
  return 40 + Math.min(score, 25);
}

function fuzzyMatch(
  query: string,
  label: string,
  keywords: string[] = [],
): { score: number; indices: Set<number> } | null {
  const q = query.trim().toLowerCase();
  if (!q) return { score: 0, indices: new Set<number>() };
  const tokens = q.split(/\s+/).filter(Boolean);
  const fields = [label, ...keywords].map((field) => field.toLowerCase());
  const labelLower = label.toLowerCase();
  const indices = new Set<number>();
  let score = 0;

  for (const token of tokens) {
    let bestTier = -1;
    for (const field of fields) {
      const tier = matchToken(token, field);
      if (tier === null) continue;
      if (tier > bestTier) bestTier = tier;
    }
    if (bestTier < 0) return null;
    score += bestTier;
    for (
      let idx = labelLower.indexOf(token);
      idx !== -1;
      idx = labelLower.indexOf(token, idx + token.length)
    ) {
      for (let i = 0; i < token.length; i += 1) indices.add(idx + i);
    }
  }

  return { score, indices };
}

function renderHighlighted(label: string, indices: Set<number>): ReactNode {
  if (indices.size === 0) return label;
  const nodes: ReactNode[] = [];
  let plain = "";
  for (let i = 0; i < label.length; i += 1) {
    if (indices.has(i)) {
      if (plain) {
        nodes.push(plain);
        plain = "";
      }
      nodes.push(
        <mark key={`m-${i}`} className="yc-cp-mark">
          {label[i]}
        </mark>,
      );
    } else {
      plain += label[i];
    }
  }
  if (plain) nodes.push(plain);
  return nodes;
}

/**
 * Keyboard-first command palette.
 *
 * Opens with Cmd/Ctrl+K (configurable) or `/` when not typing. Supports fuzzy
 * search, grouped results, roving selection, recent items and a focus trap.
 * No dependencies.
 */
export function CommandPalette({
  items,
  groups: suppliedGroups,
  renderIcon,
  placeholder = "Search pages, projects, notes...",
  emptyText = "No results for",
  shortcut = "k",
  open,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  recentsKey = "yc-command-palette-recents",
  maxResults = 50,
  label = "Command palette",
  className = "",
  style,
}: CommandPaletteProps) {
  const controlled = open !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = controlled ? Boolean(open) : uncontrolledOpen;

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [recentKeys, setRecentKeys] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const uid = useId().replace(/:/g, "");

  const setOpen = useCallback(
    (next: boolean) => {
      if (!controlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );

  const keyedItems = useMemo<KeyedItem[]>(
    () => (items ?? suppliedGroups?.flatMap(({ title, items }) => items.map((item) => ({ ...item, group: title }))) ?? [])
      .map((item) => ({ item, key: keyOf(item) })),
    [items, suppliedGroups],
  );

  // Global shortcuts and Escape.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isShortcut =
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === shortcut.toLowerCase();
      if (isShortcut) {
        event.preventDefault();
        setOpen(!isOpen);
        return;
      }
      if (!isOpen && event.key === "/" && !isTypingTarget(event.target)) {
        event.preventDefault();
        setOpen(true);
        return;
      }
      if (isOpen && event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setOpen, shortcut]);

  // On open: remember focus, reset query, load recents, lock body scroll.
  useEffect(() => {
    if (!isOpen) return;
    restoreRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setQuery("");
    setSelected(0);
    if (recentsKey) {
      try {
        const raw = window.localStorage.getItem(recentsKey);
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
          setRecentKeys(
            parsed.filter((v): v is string => typeof v === "string").slice(0, RECENTS_CAP),
          );
        } else {
          setRecentKeys([]);
        }
      } catch {
        setRecentKeys([]);
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 0);
    const input = inputRef.current;
    const restore = restoreRef.current;
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      if (restore && document.body.contains(restore)) restore.focus();
      if (input && document.activeElement === input) input.blur();
    };
  }, [isOpen, recentsKey]);

  const { groups, flat } = useMemo<{ groups: Group[]; flat: Entry[] }>(() => {
    const q = query.trim().toLowerCase();
    const resultGroups: { title: string; entries: RawEntry[] }[] = [];

    if (!q) {
      if (recentsKey && recentKeys.length > 0) {
        const recentEntries: RawEntry[] = [];
        for (const key of recentKeys) {
          const found = keyedItems.find((entry) => entry.key === key);
          if (found) {
            recentEntries.push({
              ...found,
              indices: new Set<number>(),
              score: 0,
            });
          }
        }
        if (recentEntries.length > 0) {
          resultGroups.push({ title: "Recent", entries: recentEntries });
        }
      }

      const grouped = new Map<string, RawEntry[]>();
      for (const entry of keyedItems) {
        const title = entry.item.group ?? "Commands";
        if (!grouped.has(title)) grouped.set(title, []);
        grouped.get(title)?.push({
          ...entry,
          indices: new Set<number>(),
          score: 0,
        });
      }
      for (const [title, entries] of grouped) {
        resultGroups.push({
          title,
          entries: entries.slice(0, Math.max(0, maxResults)),
        });
      }
    } else {
      const matched: RawEntry[] = [];
      for (const entry of keyedItems) {
        const match = fuzzyMatch(q, entry.item.label, entry.item.keywords);
        if (!match) continue;
        matched.push({ ...entry, ...match });
      }
      matched.sort(
        (a, b) =>
          b.score - a.score || a.item.label.localeCompare(b.item.label),
      );
      const grouped = new Map<string, RawEntry[]>();
      for (const entry of matched.slice(0, Math.max(0, maxResults))) {
        const title = entry.item.group ?? "Commands";
        if (!grouped.has(title)) grouped.set(title, []);
        grouped.get(title)?.push(entry);
      }
      for (const [title, entries] of grouped) {
        resultGroups.push({ title, entries });
      }
    }

    const outFlat: Entry[] = [];
    const outGroups: Group[] = resultGroups.map((group) => ({
      title: group.title,
      entries: group.entries.map((entry) => {
        const indexed: Entry = { ...entry, flatIndex: outFlat.length };
        outFlat.push(indexed);
        return indexed;
      }),
    }));

    return { groups: outGroups, flat: outFlat };
  }, [keyedItems, maxResults, query, recentsKey, recentKeys]);

  const selectedEntry = useMemo<Entry | null>(() => {
    const current =
      selected >= 0 && selected < flat.length ? flat[selected] : null;
    if (current && !current.item.disabled) return current;
    return flat.find((entry) => !entry.item.disabled) ?? null;
  }, [flat, selected]);

  const pushRecent = useCallback(
    (key: string) => {
      if (!recentsKey) return;
      setRecentKeys((previous) => {
        const next = [key, ...previous.filter((k) => k !== key)].slice(
          0,
          RECENTS_CAP,
        );
        try {
          window.localStorage.setItem(recentsKey, JSON.stringify(next));
        } catch {
          /* private mode or storage disabled */
        }
        return next;
      });
    },
    [recentsKey],
  );

  const runEntry = useCallback(
    (entry: Entry) => {
      if (entry.item.disabled) return;
      pushRecent(entry.key);
      entry.item.onSelect?.();
      if (entry.item.href) window.location.assign(entry.item.href);
      if (closeOnSelect) setOpen(false);
    },
    [closeOnSelect, pushRecent, setOpen],
  );

  // Keep the active item in view.
  useEffect(() => {
    if (!isOpen || !selectedEntry) return;
    const node = document.getElementById(
      `yc-cp-${uid}-${selectedEntry.flatIndex}`,
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [isOpen, selectedEntry, uid]);

  const moveSelection = (direction: 1 | -1) => {
    const enabled = flat.filter((entry) => !entry.item.disabled);
    if (enabled.length === 0) return;
    const currentPos = selectedEntry
      ? enabled.findIndex(
          (entry) => entry.flatIndex === selectedEntry.flatIndex,
        )
      : -1;
    const nextPos =
      direction === 1
        ? (currentPos + 1 + enabled.length) % enabled.length
        : currentPos <= 0
          ? enabled.length - 1
          : currentPos - 1;
    setSelected(enabled[nextPos].flatIndex);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveSelection(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveSelection(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (selectedEntry && !selectedEntry.item.disabled) runEntry(selectedEntry);
    }
  };

  const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Tab") {
      // The combobox input is the only tab stop; keep focus inside the dialog.
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="yc-cp-overlay"
      data-yc-command-palette
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <style>{CSS}</style>
      <div
        ref={dialogRef}
        className={`yc-cp-dialog ${className}`.trim()}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onKeyDown={onDialogKeyDown}
      >
        <div className="yc-cp-header">
          <svg
            className="yc-cp-search-icon"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="yc-cp-input"
            value={query}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls={`yc-cp-${uid}-results`}
            aria-autocomplete="list"
            aria-activedescendant={
              selectedEntry
                ? `yc-cp-${uid}-${selectedEntry.flatIndex}`
                : undefined
            }
            aria-label="Search commands"
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onInputKeyDown}
          />
          <kbd className="yc-cp-kbd">Esc</kbd>
        </div>

        <div
          id={`yc-cp-${uid}-results`}
          className="yc-cp-results"
          role="listbox"
          aria-label="Results"
        >
          {flat.length === 0 ? (
            <div className="yc-cp-empty">
              {emptyText}{" "}
              {query.trim() ? <strong>&quot;{query.trim()}&quot;</strong> : null}
            </div>
          ) : (
            groups.map((group) => (
              <div
                key={group.title}
                className="yc-cp-group"
                role="group"
                aria-label={group.title}
              >
                <div className="yc-cp-group-title" aria-hidden="true">
                  {group.title}
                </div>
                {group.entries.map((entry) => {
                  const isSelected =
                    selectedEntry?.flatIndex === entry.flatIndex;
                  const icon = renderIcon?.(entry.item) ?? entry.item.icon;
                  return (
                    <div
                      key={`${entry.flatIndex}-${entry.key}`}
                      id={`yc-cp-${uid}-${entry.flatIndex}`}
                      className={`yc-cp-item${isSelected ? " is-selected" : ""}${
                        entry.item.disabled ? " is-disabled" : ""
                      }`}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={entry.item.disabled || undefined}
                      onMouseEnter={() => {
                        if (!entry.item.disabled) {
                          setSelected(entry.flatIndex);
                        }
                      }}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => {
                        if (!entry.item.disabled) runEntry(entry);
                      }}
                    >
                      {icon && (
                        <span className="yc-cp-item-icon" aria-hidden="true">
                          {icon}
                        </span>
                      )}
                      <span className="yc-cp-item-label">
                        {renderHighlighted(entry.item.label, entry.indices)}
                      </span>
                      {entry.item.hint && (
                        <span className="yc-cp-item-hint">
                          {entry.item.hint}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="yc-cp-footer">
          <span className="yc-cp-hint">
            <kbd className="yc-cp-kbd">↑</kbd>
            <kbd className="yc-cp-kbd">↓</kbd> navigate
          </span>
          <span className="yc-cp-hint">
            <kbd className="yc-cp-kbd">↵</kbd> open
          </span>
          <span className="yc-cp-hint">
            <kbd className="yc-cp-kbd">Esc</kbd> close
          </span>
          <span className="yc-cp-count" aria-live="polite">
            {flat.length} {flat.length === 1 ? "result" : "results"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;

const CSS = `
.yc-cp-overlay {
  --yc-cp-bg: var(--background, #0b0f14);
  --yc-cp-card: var(--card, #0f141b);
  --yc-cp-fg: var(--foreground, #e7edf3);
  --yc-cp-dim: var(--muted-foreground, #8b97a8);
  --yc-cp-border: var(--border, #1d2834);
  --yc-cp-border-hi: color-mix(in srgb, var(--yc-cp-fg) 26%, var(--yc-cp-border));
  --yc-cp-sel: var(--accent, rgba(74, 222, 128, 0.16));
  --yc-cp-accent: var(--primary, #4ade80);
  --yc-cp-radius: var(--radius, 8px);
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: start center;
  padding: 12vh 16px 16px;
  background: rgba(3, 6, 10, 0.62);
  backdrop-filter: blur(4px);
  box-sizing: border-box;
  font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", "Fira Code",
    "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  font-size: 13px;
  line-height: 1.45;
}
.yc-cp-overlay *, .yc-cp-overlay *::before, .yc-cp-overlay *::after {
  box-sizing: border-box;
}
.yc-cp-dialog {
  width: min(560px, 100%);
  max-height: min(70vh, 520px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--yc-cp-border-hi);
  border-radius: var(--yc-cp-radius);
  background: var(--yc-cp-card);
  color: var(--yc-cp-fg);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55);
}
.yc-cp-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--yc-cp-border);
}
.yc-cp-search-icon {
  flex: none;
  color: var(--yc-cp-dim);
}
.yc-cp-input {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--yc-cp-fg);
  font: inherit;
  font-size: 14px;
  padding: 2px 0;
  caret-color: var(--yc-cp-accent);
}
.yc-cp-input::placeholder {
  color: var(--yc-cp-dim);
  opacity: 0.75;
}
.yc-cp-kbd {
  display: inline-block;
  padding: 1px 5px;
  border: 1px solid var(--yc-cp-border);
  border-radius: 4px;
  background: var(--yc-cp-bg);
  color: var(--yc-cp-dim);
  font: inherit;
  font-size: 10px;
  line-height: 1.5;
  white-space: nowrap;
}
.yc-cp-results {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 6px;
}
.yc-cp-group + .yc-cp-group {
  margin-top: 6px;
}
.yc-cp-group-title {
  padding: 4px 8px;
  color: var(--yc-cp-dim);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.yc-cp-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 8px;
  border: 1px solid transparent;
  border-radius: max(2px, calc(var(--yc-cp-radius) - 3px));
  color: var(--yc-cp-fg);
  cursor: pointer;
}
.yc-cp-item.is-selected {
  border-color: var(--yc-cp-border-hi);
  background: var(--yc-cp-sel);
}
.yc-cp-item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.yc-cp-item-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--yc-cp-dim);
}
.yc-cp-item-icon svg {
  width: 100%;
  height: 100%;
  display: block;
}
.yc-cp-item-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
}
.yc-cp-mark {
  background: transparent;
  color: var(--yc-cp-accent);
  font-weight: 700;
}
.yc-cp-item-hint {
  flex: none;
  color: var(--yc-cp-dim);
  font-size: 10px;
  white-space: nowrap;
}
.yc-cp-empty {
  padding: 22px 12px;
  text-align: center;
  color: var(--yc-cp-dim);
  font-size: 12px;
}
.yc-cp-empty strong {
  color: var(--yc-cp-fg);
}
.yc-cp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding: 8px 12px;
  border-top: 1px solid var(--yc-cp-border);
  color: var(--yc-cp-dim);
  font-size: 10px;
}
.yc-cp-hint {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}
.yc-cp-count {
  margin-left: auto;
  white-space: nowrap;
}
@media (max-width: 520px) {
  .yc-cp-overlay {
    padding: 6vh 10px 10px;
  }
  .yc-cp-dialog {
    max-height: 80vh;
  }
  .yc-cp-item-hint {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-cp-overlay {
    backdrop-filter: none;
  }
}
`;
