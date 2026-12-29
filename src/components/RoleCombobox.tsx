"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Plus, Search } from "lucide-react";

export interface RoleOption {
  value: string;
  category?: string;
}

export function RoleCombobox({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Search or type any role...",
  helperText,
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (next: string) => void;
  options: RoleOption[];
  placeholder?: string;
  helperText?: string;
}) {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const blurTimer = useRef<number | null>(null);

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return options.slice(0, 8);
    return options
      .filter(
        (o) =>
          o.value.toLowerCase().includes(q) ||
          (o.category && o.category.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [options, value]);

  const exactMatch = options.some(
    (o) => o.value.toLowerCase() === value.trim().toLowerCase()
  );
  const canCreateCustom = value.trim().length > 0 && !exactMatch;

  const pick = (nextVal: string) => {
    onChange(nextVal);
    setOpen(false);
    setHighlightIdx(0);
  };

  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[0.875rem] font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dr-ink-muted)]" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-listbox`}
          aria-autocomplete="list"
          autoComplete="off"
          value={value}
          onFocus={() => {
            if (blurTimer.current) window.clearTimeout(blurTimer.current);
            setOpen(true);
          }}
          onBlur={() => {
            blurTimer.current = window.setTimeout(() => setOpen(false), 140);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
            setHighlightIdx(0);
          }}
          onKeyDown={(e) => {
            const total = filtered.length + (canCreateCustom ? 1 : 0);
            if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
              setOpen(true);
              return;
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setHighlightIdx((i) => (total > 0 ? (i + 1) % total : 0));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setHighlightIdx((i) => (total > 0 ? (i - 1 + total) % total : 0));
            } else if (e.key === "Enter" && open) {
              if (highlightIdx < filtered.length && filtered[highlightIdx]) {
                e.preventDefault();
                pick(filtered[highlightIdx].value);
              } else if (canCreateCustom) {
                e.preventDefault();
                pick(value.trim());
              }
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder={placeholder}
          className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] pl-10 pr-4 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
        />
      </div>

      {helperText && (
        <p className="mt-1.5 text-[0.75rem] text-[var(--dr-ink-muted)]">
          {helperText}
        </p>
      )}

      <AnimatePresence>
        {open && (filtered.length > 0 || canCreateCustom) && (
          <motion.ul
            id={`${id}-listbox`}
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 right-0 z-30 mt-1.5 max-h-[260px] overflow-y-auto rounded-2xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-1.5 shadow-[var(--dr-shadow-frame)]"
          >
            {filtered.map((opt, idx) => {
              const selected =
                value.trim().toLowerCase() === opt.value.toLowerCase();
              const active = idx === highlightIdx;
              return (
                <li key={opt.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      pick(opt.value);
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3.5 text-left text-[0.875rem] transition-colors ${
                      active
                        ? "bg-[var(--dr-surface-tint)] text-[var(--dr-ink)]"
                        : "text-[var(--dr-ink-secondary)] hover:bg-[var(--dr-surface-tint)] hover:text-[var(--dr-ink)]"
                    }`}
                  >
                    <span className="font-medium text-[var(--dr-ink)]">
                      {opt.value}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 text-[0.75rem] text-[var(--dr-ink-muted)]">
                      {opt.category}
                      {selected && <Check className="h-3.5 w-3.5 text-[var(--dr-primary)]" />}
                    </span>
                  </button>
                </li>
              );
            })}

            {canCreateCustom && (
              <li role="option" aria-selected={false}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(value.trim());
                  }}
                  className={`mt-1 flex min-h-[44px] w-full items-center gap-2 rounded-xl border-t border-[var(--dr-border)] px-3.5 pt-1 text-left text-[0.875rem] font-semibold text-[var(--dr-primary)] ${
                    highlightIdx === filtered.length
                      ? "bg-[var(--dr-primary-soft)]"
                      : "hover:bg-[var(--dr-primary-soft)]"
                  }`}
                >
                  <Plus className="h-4 w-4 shrink-0" />
                  Use &ldquo;{value.trim()}&rdquo;
                </button>
              </li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
