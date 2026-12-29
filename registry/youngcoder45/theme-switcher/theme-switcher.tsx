"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

export interface ThemeOption {
  id: string;
  name: string;
  /** Optional colour swatch: background, foreground, accent, border. */
  swatch?: readonly string[];
  /** Controls the sun or moon glyph on the trigger. */
  mode?: "light" | "dark";
}

export interface ThemeSwitcherProps {
  themes: readonly ThemeOption[];
  /** Controlled theme id. */
  value?: string;
  /** Initial theme id when uncontrolled. Defaults to the first theme. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Accessible label for the trigger button. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Theme menu with colour swatches and full keyboard support.
 *
 * The component is presentation only: apply the chosen id to your root
 * element and CSS variables in onChange. Supports controlled and uncontrolled
 * use. No dependencies.
 */
export function ThemeSwitcher({
  themes,
  value,
  defaultValue,
  onChange,
  label = "Choose theme",
  className = "",
  style,
}: ThemeSwitcherProps) {
  const options = themes ?? [];
  const controlled = value !== undefined;
  const [internal, setInternal] = useState<string>(
    defaultValue ?? options[0]?.id ?? "",
  );
  const [open, setOpen] = useState(false);
  const selectedId = controlled ? value : internal;
  const selected =
    options.find((theme) => theme.id === selectedId) ?? options[0];
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  };

  const choose = (id: string) => {
    if (!controlled) setInternal(id);
    if (id !== selectedId) onChange?.(id);
    close(true);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && rootRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const active = menu?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    (active ?? menu?.querySelector<HTMLButtonElement>("button"))?.focus();
  }, [open]);

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
      return;
    }
    const buttons = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [],
    );
    if (buttons.length === 0) return;
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (event.key === "ArrowDown") next = (index + 1) % buttons.length;
    else if (event.key === "ArrowUp") next = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    if (next >= 0) {
      event.preventDefault();
      buttons[next].focus();
    }
  };

  const onMenuFocusOut = (event: ReactFocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !rootRef.current?.contains(next)) setOpen(false);
  };

  if (options.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className={`yc-ts ${className}`.trim()}
      style={style}
      data-yc-theme-switcher
    >
      <style>{CSS}</style>
      <button
        ref={buttonRef}
        type="button"
        className="yc-ts-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`yc-ts-${uid}-menu`}
        title={selected ? selected.name : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span aria-hidden="true">
          {selected?.mode === "light" ? "☀" : selected?.mode === "dark" ? "☾" : "◐"}
        </span>
      </button>
      {open && (
        <div
          ref={menuRef}
          id={`yc-ts-${uid}-menu`}
          className="yc-ts-menu"
          role="listbox"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          onBlur={onMenuFocusOut}
        >
          {options.map((theme) => {
            const active = theme.id === selected?.id;
            return (
              <button
                key={theme.id}
                type="button"
                className="yc-ts-option"
                role="option"
                aria-selected={active}
                data-theme-option={theme.id}
                onClick={() => choose(theme.id)}
              >
                {theme.swatch && theme.swatch.length > 0 && (
                  <span className="yc-ts-swatch" aria-hidden="true">
                    {theme.swatch.slice(0, 4).map((color, index) => (
                      <span key={`${theme.id}-${index}`} style={{ background: color }} />
                    ))}
                  </span>
                )}
                <span className="yc-ts-name">{theme.name}</span>
                {active && (
                  <span className="yc-ts-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ThemeSwitcher;

const CSS = `
.yc-ts {
  --yc-ts-bg: var(--card, #0f1526);
  --yc-ts-hover: var(--accent, #161f36);
  --yc-ts-fg: var(--foreground, #e7edf3);
  --yc-ts-dim: var(--muted-foreground, #8b99b5);
  --yc-ts-border: var(--border, #1e2a44);
  --yc-ts-border-hi: var(--border-hi, #34456b);
  --yc-ts-accent: var(--primary, #5ee0a0);
  --yc-ts-radius: var(--radius, 6px);
  position: relative;
  display: inline-block;
  font-family: inherit;
  font-size: 13px;
  color: var(--yc-ts-fg);
}
.yc-ts *, .yc-ts *::before, .yc-ts *::after {
  box-sizing: border-box;
}
.yc-ts-trigger {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid var(--yc-ts-border);
  border-radius: var(--yc-ts-radius);
  background: var(--yc-ts-bg);
  color: var(--yc-ts-dim);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.yc-ts-trigger:hover,
.yc-ts-trigger[aria-expanded="true"] {
  border-color: var(--yc-ts-border-hi);
  color: var(--yc-ts-accent);
}
.yc-ts-trigger:focus-visible {
  outline: 2px solid var(--yc-ts-accent);
  outline-offset: 2px;
}
.yc-ts-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  display: grid;
  gap: 2px;
  min-width: 168px;
  max-height: min(58vh, 420px);
  overflow-y: auto;
  padding: 6px;
  border: 1px solid var(--yc-ts-border);
  border-radius: var(--yc-ts-radius);
  background: var(--yc-ts-bg);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
}
.yc-ts-option {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 6px 9px;
  border: 1px solid transparent;
  border-radius: calc(var(--yc-ts-radius) - 2px);
  background: transparent;
  color: var(--yc-ts-fg);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}
.yc-ts-option:hover,
.yc-ts-option:focus-visible {
  background: color-mix(in srgb, var(--yc-ts-border-hi) 35%, transparent);
  outline: none;
}
.yc-ts-option[aria-selected="true"] {
  border-color: var(--yc-ts-border-hi);
  background: color-mix(in srgb, var(--yc-ts-accent) 14%, transparent);
}
.yc-ts-option:focus-visible {
  outline: 2px solid var(--yc-ts-accent);
  outline-offset: -2px;
}
.yc-ts-swatch {
  display: inline-flex;
  gap: 2px;
  flex: none;
}
.yc-ts-swatch span {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  border: 1px solid var(--yc-ts-border);
}
.yc-ts-name {
  flex: 1 1 auto;
  white-space: nowrap;
}
.yc-ts-check {
  flex: none;
  color: var(--yc-ts-accent);
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  .yc-ts-trigger {
    transition: none;
  }
}
`;
