"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

export interface CopyCommandOption {
  /** Tab label, for example npm or pnpm. */
  label: string;
  /** Command text placed on the clipboard. */
  command: string;
}

export interface CopyCommandProps {
  commands: readonly CopyCommandOption[];
  /** Tab selected when no saved preference exists. Defaults to the first. */
  defaultValue?: string;
  /** localStorage key for the last selected tab. Set to null to disable. */
  storageKey?: string | null;
  /** Accessible name for the command group. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* permission denied or insecure context; use the fallback */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * Command block with package-manager tabs and one-click copy.
 *
 * The selected tab is saved in localStorage when storageKey is set. Copy
 * feedback is announced through a polite live region and resets after a short
 * delay. No dependencies.
 */
export function CopyCommand({
  commands,
  defaultValue,
  storageKey = "yc-copy-command",
  label = "Commands",
  className = "",
  style,
}: CopyCommandProps) {
  const options = commands ?? [];
  const fallback =
    options.find((option) => option.label === defaultValue)?.label ??
    options[0]?.label ??
    "";
  const [selected, setSelected] = useState(fallback);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const current =
    options.find((option) => option.label === selected) ?? options[0];

  useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved && options.some((option) => option.label === saved)) {
        setSelected(saved);
      }
    } catch {
      /* storage disabled */
    }
    // Only restore on mount or when the storage key changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!current) return null;

  const select = (value: string) => {
    setSelected(value);
    setStatus("idle");
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, value);
    } catch {
      /* storage disabled */
    }
  };

  const copy = async () => {
    const ok = await writeClipboard(current.command);
    setStatus(ok ? "copied" : "error");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 1600);
  };

  return (
    <div
      className={`yc-cc ${className}`.trim()}
      style={style}
      data-yc-copy-command
    >
      <style>{CSS}</style>
      <fieldset className="yc-cc-tabs">
        <legend className="yc-cc-sr">{label}</legend>
        {options.map((option) => {
          const active = option.label === current.label;
          return (
            <label
              key={option.label}
              className={`yc-cc-tab${active ? " is-active" : ""}`}
            >
              <input
                className="yc-cc-radio"
                type="radio"
                name={`yc-cc-${uid}`}
                value={option.label}
                checked={active}
                onChange={() => select(option.label)}
              />
              {option.label}
            </label>
          );
        })}
      </fieldset>
      <div className="yc-cc-row">
        <code className="yc-cc-code">{current.command}</code>
        <button
          type="button"
          className={`yc-cc-copy${status === "copied" ? " is-done" : ""}`}
          onClick={copy}
        >
          {status === "copied"
            ? "copied"
            : status === "error"
              ? "failed"
              : "copy"}
        </button>
      </div>
      <span className="yc-cc-sr" role="status" aria-live="polite">
        {status === "copied"
          ? "Copied to clipboard"
          : status === "error"
            ? "Copy failed"
            : ""}
      </span>
    </div>
  );
}

export default CopyCommand;

const CSS = `
.yc-cc {
  --yc-cc-bg: var(--card, #0f1526);
  --yc-cc-inset: var(--background, #070a14);
  --yc-cc-border: var(--border, #1e2a44);
  --yc-cc-border-hi: var(--border-hi, #34456b);
  --yc-cc-fg: var(--foreground, #e7edf3);
  --yc-cc-dim: var(--muted-foreground, #8b99b5);
  --yc-cc-accent: var(--primary, #5ee0a0);
  --yc-cc-radius: var(--radius, 6px);
  display: grid;
  gap: 8px;
  max-width: 100%;
  font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", "Fira Code",
    "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  font-size: 13px;
  line-height: 1.45;
  color: var(--yc-cc-fg);
}
.yc-cc *, .yc-cc *::before, .yc-cc *::after {
  box-sizing: border-box;
}
.yc-cc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.yc-cc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}
.yc-cc-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border: 1px solid var(--yc-cc-border);
  border-radius: 999px;
  background: transparent;
  color: var(--yc-cc-dim);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}
.yc-cc-tab:hover {
  color: var(--yc-cc-fg);
  border-color: var(--yc-cc-border-hi);
}
.yc-cc-tab.is-active {
  color: var(--yc-cc-accent);
  border-color: var(--yc-cc-accent);
  background: color-mix(in srgb, var(--yc-cc-accent) 10%, transparent);
}
.yc-cc-tab:has(.yc-cc-radio:focus-visible) {
  outline: 2px solid var(--yc-cc-accent);
  outline-offset: 2px;
}
.yc-cc-radio {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
}
.yc-cc-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid var(--yc-cc-border);
  border-radius: var(--yc-cc-radius);
  background: var(--yc-cc-inset);
}
.yc-cc-code {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--yc-cc-fg);
  font: inherit;
}
.yc-cc-copy {
  flex: none;
  padding: 2px 9px;
  border: 1px solid var(--yc-cc-border-hi);
  border-radius: calc(var(--yc-cc-radius) - 2px);
  background: var(--yc-cc-bg);
  color: var(--yc-cc-dim);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.yc-cc-copy:hover {
  color: var(--yc-cc-fg);
  border-color: var(--yc-cc-accent);
}
.yc-cc-copy:focus-visible {
  outline: 2px solid var(--yc-cc-accent);
  outline-offset: 2px;
}
.yc-cc-copy.is-done {
  color: var(--yc-cc-accent);
  border-color: var(--yc-cc-accent);
}
@media (max-width: 480px) {
  .yc-cc-row {
    flex-wrap: wrap;
  }
  .yc-cc-copy {
    margin-left: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-cc-tab,
  .yc-cc-copy {
    transition: none;
  }
}
`;
