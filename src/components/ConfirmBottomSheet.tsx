"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, ShieldCheck } from "lucide-react";

export interface ConfirmSheetState {
  title: string;
  message: string;
  detail?: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: "primary" | "danger";
  onConfirm: () => void;
}

export function ConfirmBottomSheet({
  state,
  onClose,
}: {
  state: ConfirmSheetState | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!state) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, state]);

  const isDanger = state?.tone === "danger";

  return (
    <AnimatePresence>
      {state && (
        <div
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-sheet-title"
        >
          <motion.button
            type="button"
            aria-label="Close confirmation dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101319]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: 96, opacity: 0.85 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
            className="relative z-10 w-full max-w-[440px] rounded-t-[24px] border border-[var(--dr-border)] bg-[var(--dr-surface)] px-5 pb-7 pt-3 shadow-2xl sm:rounded-[18px] sm:p-6"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--dr-border-strong)] sm:hidden" />

            <div
              className={`mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-[12px] ${
                isDanger
                  ? "bg-[#E85D3F]/14 text-[#C23F24]"
                  : "bg-[var(--dr-primary-soft)] text-[var(--dr-primary)]"
              }`}
            >
              {isDanger ? <AlertTriangle className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
            </div>

            <h2
              id="confirm-sheet-title"
              className="font-display text-[1.25rem] font-extrabold tracking-[-0.025em] text-[var(--dr-ink)]"
            >
              {state.title}
            </h2>
            <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
              {state.message}
            </p>

            {state.detail && (
              <div className="mt-3 rounded-[10px] border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-3.5 py-2.5 text-[0.8125rem] leading-[1.45] text-[var(--dr-ink-muted)]">
                {state.detail}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row-reverse">
              <button
                type="button"
                onClick={() => {
                  const fn = state.onConfirm;
                  onClose();
                  fn();
                }}
                className={`min-h-[48px] w-full rounded-[10px] px-5 text-[0.9375rem] font-bold text-[#FDFCF9] transition-opacity hover:opacity-92 sm:w-auto ${
                  isDanger ? "bg-[#C23F24]" : "bg-[var(--dr-primary)]"
                }`}
              >
                {state.confirmLabel}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] w-full rounded-[10px] border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-5 text-[0.9375rem] font-semibold text-[var(--dr-ink)] hover:bg-[var(--dr-surface)] sm:w-auto"
              >
                {state.cancelLabel ?? "Cancel"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
