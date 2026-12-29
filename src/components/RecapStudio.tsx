"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, Download } from "lucide-react";
import {
  computeBestStreak,
  computeCurrentStreak,
  getFrameImages,
  getFrameTagDisplay,
  getRoleProfile,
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
  glowA: string;
  glowB: string;
  dot: string;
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
    border: "#D8D1C2",
    glowA: "rgba(29, 78, 216, 0.14)",
    glowB: "rgba(220, 79, 54, 0.10)",
    dot: "rgba(20, 24, 32, 0.08)",
  },
  {
    key: "obsidian",
    label: "Matte Obsidian",
    bg: "#0F131A",
    surface: "#181E28",
    ink: "#F1EFE9",
    muted: "#95A0B2",
    primary: "#80B2FF",
    pulse: "#F07963",
    border: "#2A3242",
    glowA: "rgba(128, 178, 255, 0.22)",
    glowB: "rgba(240, 121, 99, 0.14)",
    dot: "rgba(241, 239, 233, 0.075)",
  },
  {
    key: "cobalt",
    label: "Electric Cobalt",
    bg: "#163FB0",
    surface: "#103294",
    ink: "#F6F3EC",
    muted: "#CFDCF8",
    primary: "#F6F3EC",
    pulse: "#F7A18E",
    border: "rgba(246, 243, 236, 0.24)",
    glowA: "rgba(147, 197, 253, 0.26)",
    glowB: "rgba(247, 161, 142, 0.16)",
    dot: "rgba(246, 243, 236, 0.11)",
  },
  {
    key: "coral",
    label: "Signal Coral",
    bg: "#C9432B",
    surface: "#B33822",
    ink: "#FCFBF7",
    muted: "#F9D6CE",
    primary: "#FCFBF7",
    pulse: "#141820",
    border: "rgba(252, 251, 247, 0.24)",
    glowA: "rgba(252, 231, 210, 0.22)",
    glowB: "rgba(20, 24, 32, 0.16)",
    dot: "rgba(252, 251, 247, 0.11)",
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

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, r);
  ctx.clip();
  const ratio = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / ratio;
  const sh = h / ratio;
  const sx = (img.naturalWidth - sw) / 2;
  const sy = (img.naturalHeight - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function RecapStudio() {
  const state = useDayReelState();
  const roleInfo = getRoleProfile(state, state.role);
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
    rawTiltY.set(nx * 8);
    rawTiltX.set(-ny * 8);
  };

  const handleCardLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const palette =
    RECAP_PALETTES.find((p) => p.key === state.recapTheme) ?? RECAP_PALETTES[0];
  const streak = computeCurrentStreak(state.streakDays);
  const bestStreak = computeBestStreak(state.streakDays);
  const lastSeven = state.streakDays.slice(-7);
  const weekDone = lastSeven.filter(Boolean).length;
  const goalPct = Math.min(1, weekDone / Math.max(1, state.weeklyGoal));
  const recentFrames = state.frames.slice(0, 3);
  const previewPhotos = state.frames
    .map((f) => getFrameImages(f)[0])
    .filter((src): src is string => Boolean(src))
    .slice(0, 3);

  const ringR = 26;
  const ringCirc = 2 * Math.PI * ringR;
  const ringDash = ringCirc * (1 - goalPct);

  const handleDownload = async () => {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    await document.fonts?.ready;

    // 1. Base Canvas + Soft Architectural Radial Glows
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, W, H);

    const g1 = ctx.createRadialGradient(W * 0.88, H * 0.14, 20, W * 0.88, H * 0.14, 560);
    g1.addColorStop(0, palette.glowA);
    g1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.14, H * 0.86, 20, W * 0.14, H * 0.86, 480);
    g2.addColorStop(0, palette.glowB);
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Subtle dot matrix texture
    ctx.fillStyle = palette.dot;
    for (let x = 76; x < W - 60; x += 36) {
      for (let y = 76; y < H - 60; y += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Outer hairline editorial frame + corner registration ticks
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 44);
    ctx.stroke();

    ctx.strokeStyle = palette.primary;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    const tick = 16;
    const corners: [number, number, number, number][] = [
      [88, 88, 1, 1],
      [W - 88, 88, -1, 1],
      [88, H - 88, 1, -1],
      [W - 88, H - 88, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * tick);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * tick, cy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 2. Editorial Masthead
    const mx = 104;
    const my = 114;
    ctx.fillStyle = palette.primary;
    ctx.globalAlpha = 0.34;
    drawRoundedRect(ctx, mx, my + 40, 40, 14, 7);
    ctx.fill();
    ctx.globalAlpha = 0.72;
    drawRoundedRect(ctx, mx + 10, my + 20, 48, 14, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
    drawRoundedRect(ctx, mx + 2, my, 38, 14, 7);
    ctx.fill();
    ctx.fillStyle = palette.pulse;
    ctx.beginPath();
    ctx.arc(mx + 54, my + 7, 8.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette.ink;
    ctx.font = `800 36px "Bricolage Grotesque", system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillText("DayReel", mx + 82, my + 27);

    // Role pill on top right
    const badgeText = roleInfo.label.toUpperCase();
    ctx.font = `600 18px "Roboto Mono", ui-monospace, monospace`;
    const bw = ctx.measureText(badgeText).width + 36;
    drawRoundedRect(ctx, W - 104 - bw, my + 6, bw, 42, 21);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = palette.primary;
    ctx.textAlign = "center";
    ctx.fillText(badgeText, W - 104 - bw / 2, my + 28);
    ctx.textAlign = "left";

    // Subtle eyebrow
    ctx.fillStyle = palette.muted;
    ctx.font = `500 20px "Roboto Mono", ui-monospace, monospace`;
    ctx.fillText(`WEEKLY PROOF  ·  @${state.handle || "taye"}`, 104, 218);

    // 3. Sculptural Italic Headline
    ctx.fillStyle = palette.ink;
    ctx.font = `italic 400 100px "Instrument Serif", Georgia, serif`;
    ctx.textBaseline = "top";
    const words = (state.recapTitle || roleInfo.recapLine).split(/\s+/);
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > W - 208 && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    lines.slice(0, 2).forEach((line, idx) => {
      ctx.fillText(line, 104, 248 + idx * 104);
    });

    // 4. Sculpted Stat Band (Ring + Streak + Best + Week)
    const bandY = 482;
    drawRoundedRect(ctx, 104, bandY, W - 208, 178, 30);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Completion Ring
    const rcx = 192;
    const rcy = bandY + 89;
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(rcx, rcy, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = palette.primary;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(rcx, rcy, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * goalPct);
    ctx.stroke();
    ctx.fillStyle = palette.ink;
    ctx.font = `600 24px "Roboto Mono", ui-monospace, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${weekDone}/${state.weeklyGoal}`, rcx, rcy);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    const statCols = [
      { x: 286, value: `${streak}d`, label: "ACTIVE STREAK", color: palette.primary },
      { x: 540, value: `${bestStreak}d`, label: "BEST RUN", color: palette.ink },
      { x: 758, value: `${state.frames.length}`, label: "TOTAL LOGS", color: palette.ink },
    ];
    for (const s of statCols) {
      ctx.fillStyle = s.color;
      ctx.font = `600 66px "Roboto Mono", ui-monospace, monospace`;
      ctx.fillText(s.value, s.x, bandY + 38);
      ctx.fillStyle = palette.muted;
      ctx.font = `500 18px "Roboto Mono", ui-monospace, monospace`;
      ctx.fillText(s.label, s.x + 2, bandY + 120);
    }

    // 5. Visual Photo Strip (pulls real logged frame images!)
    const loadedImgs = (await Promise.all(previewPhotos.map(loadImage))).filter(
      (i): i is HTMLImageElement => Boolean(i)
    );
    const stripY = 696;
    if (loadedImgs.length > 0) {
      const gap = 18;
      const cw = (W - 208 - gap * (loadedImgs.length - 1)) / loadedImgs.length;
      loadedImgs.forEach((img, idx) => {
        drawImageCover(ctx, img, 104 + idx * (cw + gap), stripY, cw, 206, 22);
      });
    }

    // 6. 7-Day Cadence Strip
    const cadY = loadedImgs.length > 0 ? 934 : 716;
    const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
    const pGap = 16;
    const pw = (W - 208 - pGap * 6) / 7;
    lastSeven.forEach((done, i) => {
      const px = 104 + i * (pw + pGap);
      drawRoundedRect(ctx, px, cadY, pw, 72, 20);
      ctx.fillStyle = done ? palette.primary : palette.surface;
      ctx.fill();
      if (!done) {
        ctx.strokeStyle = palette.border;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.fillStyle = done ? palette.bg : palette.muted;
      ctx.font = `600 22px "Roboto Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(dayLabels[i], px + pw / 2, cadY + 36);
    });
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    // 7. Recent Log Highlights with Role Tag Pills
    const listY = cadY + 102;
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(104, listY - 14);
    ctx.lineTo(W - 104, listY - 14);
    ctx.stroke();

    recentFrames.forEach((f, idx) => {
      const ly = listY + idx * 54;
      const tLabel = getFrameTagDisplay(f, roleInfo);
      ctx.font = `600 18px "Roboto Mono", ui-monospace, monospace`;
      const tw = Math.min(180, ctx.measureText(tLabel).width + 28);
      drawRoundedRect(ctx, 104, ly, tw, 36, 18);
      ctx.fillStyle = palette.surface;
      ctx.fill();
      ctx.strokeStyle = palette.border;
      ctx.stroke();
      ctx.fillStyle = palette.primary;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tLabel.slice(0, 14), 104 + tw / 2, ly + 19);

      ctx.textAlign = "left";
      ctx.fillStyle = palette.ink;
      ctx.font = `500 25px "DM Sans", system-ui, sans-serif`;
      const trimmed = f.title.length > 40 ? `${f.title.slice(0, 38)}...` : f.title;
      ctx.fillText(trimmed, 104 + tw + 22, ly + 19);
    });

    // 8. Quiet Editorial Colophon
    ctx.fillStyle = palette.muted;
    ctx.font = `500 20px "Roboto Mono", ui-monospace, monospace`;
    ctx.textBaseline = "middle";
    ctx.fillText(`${weekDone} OF 7 DAYS LOGGED`, 104, H - 108);
    if (state.showWatermark) {
      ctx.textAlign = "right";
      ctx.fillText("dayreel.app  ·  built daily", W - 104, H - 108);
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
          className="flex flex-col lg:col-span-5"
        >
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
            Friday recap, designed like a poster
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
            Your streak, role badge, recent screenshots, and top logs compose automatically into a crisp 1080×1350 story PNG you&apos;ll actually want to share.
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
                Poster palette
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {RECAP_PALETTES.map((p) => {
                  const active = p.key === state.recapTheme;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => updateRecap({ recapTheme: p.key })}
                      aria-pressed={active}
                      className={`relative inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[0.8125rem] font-medium transition-[transform,border-color] duration-150 active:scale-95 sm:justify-start sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[0.875rem] ${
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
                        className="relative z-10 h-3 w-3 shrink-0 rounded-full border border-black/15 sm:h-3.5 sm:w-3.5"
                        style={{ backgroundColor: p.bg }}
                      />
                      <span className="relative z-10 whitespace-nowrap">{p.label}</span>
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
                    Poster PNG downloaded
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

        {/* Right — Editorial Contact-Sheet Poster Card Preview */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.54, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          onPointerMove={handleCardMove}
          onPointerLeave={handleCardLeave}
          style={{ perspective: 1100 }}
          className="flex justify-center lg:col-span-7 lg:justify-end"
        >
          <motion.div
            layout
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              backgroundColor: palette.bg,
              color: palette.ink,
              borderColor: palette.border,
              backgroundImage: `radial-gradient(circle at 88% 12%, ${palette.glowA} 0%, transparent 48%), radial-gradient(circle at 12% 88%, ${palette.glowB} 0%, transparent 46%), radial-gradient(${palette.dot} 1px, transparent 1px)`,
              backgroundSize: "100% 100%, 100% 100%, 16px 16px",
            }}
            className="relative flex aspect-[4/5] w-full max-w-[490px] flex-col justify-between overflow-hidden rounded-[30px] border p-6 shadow-[var(--dr-shadow-frame)] transition-[background-color,color,border-color] duration-250 will-change-transform sm:p-8"
          >
            {/* Subtle Contact-Sheet Corner Registration Marks */}
            <span aria-hidden="true" style={{ borderColor: palette.primary }} className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l-2 border-t-2 opacity-50" />
            <span aria-hidden="true" style={{ borderColor: palette.primary }} className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r-2 border-t-2 opacity-50" />
            <span aria-hidden="true" style={{ borderColor: palette.primary }} className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b-2 border-l-2 opacity-50" />
            <span aria-hidden="true" style={{ borderColor: palette.primary }} className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b-2 border-r-2 opacity-50" />

            <div>
              {/* Masthead */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                    <rect x="24" y="72" width="46" height="16" rx="8" fill={palette.primary} opacity="0.34" />
                    <rect x="34" y="50" width="54" height="16" rx="8" fill={palette.primary} opacity="0.72" />
                    <rect x="26" y="28" width="44" height="16" rx="8" fill={palette.primary} />
                    <circle cx="86" cy="36" r="10" fill={palette.pulse} />
                  </svg>
                  <span className="font-display text-[1rem] font-extrabold tracking-[-0.03em]">
                    DayReel
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.primary,
                  }}
                  className="font-mono-num max-w-[54%] truncate rounded-full border px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em]"
                >
                  {roleInfo.label}
                </span>
              </div>

              <div
                style={{ color: palette.muted }}
                className="font-mono-num mt-4 text-[0.6875rem] uppercase tracking-[0.09em]"
              >
                Weekly proof · @{state.handle || "taye"}
              </div>

              <p className="font-editorial mt-2 line-clamp-2 text-[clamp(1.85rem,3.6vw,2.75rem)] italic leading-[1.02]">
                {state.recapTitle || roleInfo.recapLine}
              </p>

              {/* Sculpted Stat Strip with Mini Completion Ring */}
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mt-4 flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 sm:px-4"
              >
                <div className="relative h-[56px] w-[56px] shrink-0">
                  <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="32" cy="32" r={ringR} fill="none" stroke={palette.border} strokeWidth="6" />
                    <circle
                      cx="32"
                      cy="32"
                      r={ringR}
                      fill="none"
                      stroke={palette.primary}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringDash}
                    />
                  </svg>
                  <span className="font-mono-num absolute inset-0 flex items-center justify-center text-[0.7rem] font-semibold">
                    {weekDone}/{state.weeklyGoal}
                  </span>
                </div>

                <div className="grid flex-1 grid-cols-3 gap-2 text-left">
                  <div>
                    <div
                      style={{ color: palette.primary }}
                      className="font-mono-num text-[1.25rem] font-semibold leading-none sm:text-[1.45rem]"
                    >
                      {streak}d
                    </div>
                    <div style={{ color: palette.muted }} className="font-mono-num mt-1 text-[0.6rem] uppercase tracking-[0.06em]">
                      Streak
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-num text-[1.25rem] font-semibold leading-none sm:text-[1.45rem]">
                      {bestStreak}d
                    </div>
                    <div style={{ color: palette.muted }} className="font-mono-num mt-1 text-[0.6rem] uppercase tracking-[0.06em]">
                      Best
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-num text-[1.25rem] font-semibold leading-none sm:text-[1.45rem]">
                      {state.frames.length}
                    </div>
                    <div style={{ color: palette.muted }} className="font-mono-num mt-1 text-[0.6rem] uppercase tracking-[0.06em]">
                      Logs
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Photo Collage from Real Logged Frames */}
              {previewPhotos.length > 0 && (
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {previewPhotos.map((src, i) => (
                    <div
                      key={`${src}-${i}`}
                      style={{ borderColor: palette.border }}
                      className="aspect-[4/3] overflow-hidden rounded-xl border"
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              {/* Crisp 7-Day Cadence Strip */}
              <div className="mt-3.5 grid grid-cols-7 gap-1.5">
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
                      className="font-mono-num flex h-9 items-center justify-center rounded-xl border text-[0.7rem] font-semibold"
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Highlights + Colophon */}
            <div style={{ borderColor: palette.border }} className="mt-3 border-t pt-3">
              <div className="space-y-1.5 text-[0.78rem]">
                {recentFrames.map((f) => (
                  <div key={f.id} className="flex items-center gap-2 truncate">
                    <span
                      style={{
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                        color: palette.primary,
                      }}
                      className="font-mono-num shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold"
                    >
                      {getFrameTagDisplay(f, roleInfo)}
                    </span>
                    <span className="truncate font-medium">{f.title}</span>
                  </div>
                ))}
              </div>

              <div
                style={{ color: palette.muted }}
                className="font-mono-num mt-3 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.06em]"
              >
                <span>{weekDone} of 7 days logged</span>
                {state.showWatermark && <span>dayreel.app · built daily</span>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
