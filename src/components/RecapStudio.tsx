"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, Download } from "lucide-react";
import {
  computeCurrentStreak,
  updateRecap,
  useDayReelState,
  type DayReelState,
} from "@/lib/dayreel-store";

type RecapThemeKey = DayReelState["recapTheme"];

interface RecapPalette {
  key: RecapThemeKey;
  label: string;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  primary: string;
  pulse: string;
  border: string;
}

const RECAP_PALETTES: RecapPalette[] = [
  {
    key: "ivory",
    label: "Warm Ivory",
    bg: "#F6F3EC",
    surface: "#FCFBF7",
    ink: "#141820",
    muted: "#5C6474",
    primary: "#1D4ED8",
    pulse: "#DC4F36",
    border: "#DCD6C8",
  },
  {
    key: "obsidian",
    label: "Matte Obsidian",
    bg: "#101319",
    surface: "#171B24",
    ink: "#F1EFE9",
    muted: "#939BAA",
    primary: "#7FB0FF",
    pulse: "#F07963",
    border: "#262C3A",
  },
  {
    key: "cobalt",
    label: "Electric Cobalt",
    bg: "#1D4ED8",
    surface: "#1740B5",
    ink: "#F6F3EC",
    muted: "#DCE6FA",
    primary: "#F6F3EC",
    pulse: "#F59A88",
    border: "#4B74E3",
  },
  {
    key: "coral",
    label: "Signal Coral",
    bg: "#DC4F36",
    surface: "#C4422B",
    ink: "#FCFBF7",
    muted: "#FADBD4",
    primary: "#FCFBF7",
    pulse: "#141820",
    border: "#E67560",
  },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function RecapStudio() {
  const state = useDayReelState();
  const reduce = useReducedMotion();
  const [downloaded, setDownloaded] = useState(false);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 200, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 200, damping: 24 });

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 10);
    rawTiltX.set(-ny * 10);
  };

  const handleCardLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const palette =
    RECAP_PALETTES.find((p) => p.key === state.recapTheme) ?? RECAP_PALETTES[0];
  const streak = computeCurrentStreak(state.streakDays);
  const lastSeven = state.streakDays.slice(-7);
  const weekDone = lastSeven.filter(Boolean).length;
  const recentFrames = state.frames.slice(0, 3);

  const handleDownload = async () => {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    await document.fonts?.ready;

    // Background
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle outer inset border
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 42);
    ctx.stroke();

    // Exact DayReel floating abstract mark (top-left)
    const mx = 108;
    const my = 114;
    ctx.fillStyle = palette.primary;
    ctx.globalAlpha = 0.34;
    drawRoundedRect(ctx, mx, my + 48, 48, 17, 8.5);
    ctx.fill();
    ctx.globalAlpha = 0.7;
    drawRoundedRect(ctx, mx + 12, my + 24, 58, 17, 8.5);
    ctx.fill();
    ctx.globalAlpha = 1;
    drawRoundedRect(ctx, mx + 2, my, 46, 17, 8.5);
    ctx.fill();
    ctx.fillStyle = palette.pulse;
    ctx.beginPath();
    ctx.arc(mx + 65, my + 8.5, 10.5, 0, Math.PI * 2);
    ctx.fill();

    // Wordmark beside mark
    ctx.fillStyle = palette.ink;
    ctx.font = `800 38px "Bricolage Grotesque", system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillText("DayReel", mx + 98, my + 33);

    // Handle top-right
    ctx.fillStyle = palette.muted;
    ctx.font = `500 28px "Roboto Mono", ui-monospace, monospace`;
    ctx.textAlign = "right";
    ctx.fillText(`@${state.handle || "taye"}`, W - 108, my + 33);
    ctx.textAlign = "left";

    // Headline in italic Instrument Serif (wrapped manually)
    ctx.fillStyle = palette.ink;
    ctx.font = `italic 400 108px "Instrument Serif", Georgia, serif`;
    ctx.textBaseline = "top";
    const words = (state.recapTitle || "A quiet week of steady craft.").split(/\s+/);
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > W - 216 && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    lines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, 108, 250 + idx * 116);
    });

    // Big streak readout
    ctx.fillStyle = palette.primary;
    ctx.font = `600 164px "Roboto Mono", ui-monospace, monospace`;
    ctx.fillText(`${streak}`, 108, 635);
    ctx.fillStyle = palette.muted;
    ctx.font = `500 30px "DM Sans", system-ui, sans-serif`;
    ctx.fillText("day streak active", 112, 816);

    // Seven-day pill stamps
    const pillStart = 108;
    const pillY = 898;
    const gap = 18;
    const pw = (W - 216 - gap * 6) / 7;
    const labels = ["M", "T", "W", "T", "F", "S", "S"];
    lastSeven.forEach((done, i) => {
      const px = pillStart + i * (pw + gap);
      drawRoundedRect(ctx, px, pillY, pw, 84, 22);
      ctx.fillStyle = done ? palette.primary : palette.surface;
      ctx.fill();
      if (!done) {
        ctx.strokeStyle = palette.border;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.fillStyle = done ? palette.bg : palette.muted;
      ctx.font = `600 28px "Roboto Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(labels[i], px + pw / 2, pillY + 42);
    });
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    // Recent frame list lines
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(108, 1028);
    ctx.lineTo(W - 108, 1028);
    ctx.stroke();

    recentFrames.forEach((f, idx) => {
      const ly = 1054 + idx * 52;
      ctx.fillStyle = palette.muted;
      ctx.font = `500 24px "Roboto Mono", ui-monospace, monospace`;
      ctx.fillText(`D${f.dayNumber}`, 108, ly);
      ctx.fillStyle = palette.ink;
      ctx.font = `500 26px "DM Sans", system-ui, sans-serif`;
      const trimmed = f.title.length > 42 ? `${f.title.slice(0, 40)}...` : f.title;
      ctx.fillText(trimmed, 198, ly - 1);
    });

    // Footer bar
    ctx.fillStyle = palette.muted;
    ctx.font = `500 24px "DM Sans", system-ui, sans-serif`;
    ctx.fillText(`${weekDone} of 7 days logged this week`, 108, H - 118);
    if (state.showWatermark) {
      ctx.textAlign = "right";
      ctx.font = `500 24px "Roboto Mono", ui-monospace, monospace`;
      ctx.fillText("dayreel.app", W - 108, H - 118);
    }

    const link = document.createElement("a");
    link.download = `dayreel-recap-${state.handle || "taye"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <section
      id="recap"
      className="mx-auto w-full max-w-[1320px] scroll-mt-20 border-t border-[var(--dr-border)] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
        {/* Left — Controls */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col lg:col-span-6"
        >
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
            Friday recap, ready to share
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
            Every week turns into a clean 1080 by 1350 story PNG built from your real drops. Pick a palette, edit the line, and download it straight from the browser.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="recap-headline"
                className="mb-2 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
              >
                Weekly headline
              </label>
              <input
                id="recap-headline"
                type="text"
                maxLength={54}
                value={state.recapTitle}
                onChange={(e) => updateRecap({ recapTitle: e.target.value })}
                className="h-12 w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="recap-handle"
                className="mb-2 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
              >
                Your handle
              </label>
              <input
                id="recap-handle"
                type="text"
                maxLength={24}
                value={state.handle}
                onChange={(e) =>
                  updateRecap({
                    handle: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""),
                  })
                }
                className="font-mono-num h-12 w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            <div>
              <span className="mb-2.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]">
                Card palette
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:max-w-[440px]">
                {RECAP_PALETTES.map((p) => {
                  const active = p.key === state.recapTheme;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => updateRecap({ recapTheme: p.key })}
                      aria-pressed={active}
                      className={`relative inline-flex min-h-[46px] items-center gap-2 rounded-full border px-4 py-2.5 text-[0.875rem] font-medium transition-[transform,border-color] duration-150 active:scale-95 ${
                        active
                          ? "border-[var(--dr-ink)] text-[var(--dr-ink)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="recap-theme-ring"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[var(--dr-surface-tint)]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: p.bg }}
                      />
                      <span className="relative z-10">{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
              <input
                type="checkbox"
                checked={state.showWatermark}
                onChange={(e) => updateRecap({ showWatermark: e.target.checked })}
                className="h-5 w-5 rounded accent-[var(--dr-primary)]"
              />
              Include quiet dayreel.app footer mark
            </label>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleDownload}
                className="dr-btn-primary inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 px-7 text-[1rem] font-semibold sm:w-auto"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2.25} />
                    PNG downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" strokeWidth={2} />
                    Download 1080×1350 PNG
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right — Live 4:5 Story Card Preview with Cursor-Spring Tilt */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.54, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          onPointerMove={handleCardMove}
          onPointerLeave={handleCardLeave}
          style={{ perspective: 1000 }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <motion.div
            layout
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              backgroundColor: palette.bg,
              color: palette.ink,
              borderColor: palette.border,
            }}
            className="flex aspect-[4/5] w-full max-w-[430px] flex-col justify-between rounded-[28px] border p-7 shadow-[var(--dr-shadow-frame)] transition-[background-color,color,border-color] duration-250 will-change-transform sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <svg width="26" height="26" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                    <rect x="24" y="72" width="46" height="16" rx="8" fill={palette.primary} opacity="0.34" />
                    <rect x="34" y="50" width="54" height="16" rx="8" fill={palette.primary} opacity="0.7" />
                    <rect x="26" y="28" width="44" height="16" rx="8" fill={palette.primary} />
                    <circle cx="86" cy="36" r="10" fill={palette.pulse} />
                  </svg>
                  <span className="font-display text-[1.0625rem] font-extrabold tracking-[-0.03em]">
                    DayReel
                  </span>
                </div>
                <span
                  style={{ color: palette.muted }}
                  className="font-mono-num text-[0.8125rem]"
                >
                  @{state.handle || "taye"}
                </span>
              </div>

              <p className="font-editorial mt-7 text-[clamp(2rem,4vw,2.7rem)] italic leading-[1.04]">
                {state.recapTitle || "A quiet week of steady craft."}
              </p>

              <div className="mt-7 flex items-baseline gap-3">
                <span
                  style={{ color: palette.primary }}
                  className="font-mono-num text-[3.75rem] font-semibold leading-none tracking-[-0.05em]"
                >
                  {streak}
                </span>
                <span style={{ color: palette.muted }} className="text-[0.9375rem]">
                  day streak active
                </span>
              </div>

              <div className="mt-5 grid grid-cols-7 gap-2">
                {["M", "T", "W", "T", "F", "S", "S"].map((label, i) => {
                  const done = lastSeven[i];
                  return (
                    <div
                      key={i}
                      style={{
                        backgroundColor: done ? palette.primary : palette.surface,
                        color: done ? palette.bg : palette.muted,
                        borderColor: done ? palette.primary : palette.border,
                      }}
                      className="font-mono-num flex aspect-square items-center justify-center rounded-lg border text-[0.75rem] font-semibold"
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ borderColor: palette.border }} className="border-t pt-4">
              <div className="space-y-1.5 text-[0.8125rem]">
                {recentFrames.map((f) => (
                  <div key={f.id} className="flex items-baseline gap-3 truncate">
                    <span style={{ color: palette.muted }} className="font-mono-num shrink-0">
                      D{f.dayNumber}
                    </span>
                    <span className="truncate">{f.title}</span>
                  </div>
                ))}
              </div>

              <div
                style={{ color: palette.muted }}
                className="mt-4 flex items-center justify-between text-[0.75rem]"
              >
                <span>{weekDone} of 7 days logged</span>
                {state.showWatermark && (
                  <span className="font-mono-num">dayreel.app</span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
