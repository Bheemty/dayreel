"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

interface HeroFrameSpec {
  id: string;
  src: string;
  alt: string;
  stamp: string;
  caption: string;
  posClass: string;
  baseRotate: number;
  scrollX: number;
  scrollY: number;
  scrollRotate: number;
  depth: number;
  aspectClass: string;
  delay: number;
  floatClass: string;
}

const HERO_FRAMES: HeroFrameSpec[] = [
  {
    id: "hf-1",
    src: "/frames/frame-swatches.jpg",
    alt: "Warm ivory, cobalt, and terracotta paper swatches on stone",
    stamp: "Day 42",
    caption: "Swatch study",
    posClass: "top-[7%] left-[1.5%] xl:left-[2%] w-[158px] xl:w-[190px]",
    baseRotate: -6,
    scrollX: -95,
    scrollY: -55,
    scrollRotate: -13,
    depth: 20,
    aspectClass: "aspect-[4/4]",
    delay: 0.08,
    floatClass: "dr-frame-float",
  },
  {
    id: "hf-2",
    src: "/mockups/dayreel-01-apparel.jpg",
    alt: "Slate hoodie and warm ivory tee with DayReel embroidery",
    stamp: "Day 41",
    caption: "Studio proof",
    posClass: "bottom-[7%] left-[2%] xl:left-[3%] w-[176px] xl:w-[214px]",
    baseRotate: 4,
    scrollX: -110,
    scrollY: 75,
    scrollRotate: 11,
    depth: 28,
    aspectClass: "aspect-[4/3]",
    delay: 0.16,
    floatClass: "dr-frame-float-alt",
  },
  {
    id: "hf-3",
    src: "/frames/frame-sketch.jpg",
    alt: "Open dot-grid sketchbook with ink layout frames",
    stamp: "Day 40",
    caption: "Wireframe",
    posClass: "top-[6%] right-[1.5%] xl:right-[2%] w-[160px] xl:w-[192px]",
    baseRotate: 5,
    scrollX: 98,
    scrollY: -52,
    scrollRotate: 12,
    depth: 22,
    aspectClass: "aspect-[4/4]",
    delay: 0.12,
    floatClass: "dr-frame-float-alt",
  },
  {
    id: "hf-4",
    src: "/frames/frame-desk.jpg",
    alt: "Sunlit wooden studio desk with laptop, notebook, and cobalt mug",
    stamp: "Day 39",
    caption: "Morning reset",
    posClass: "bottom-[7%] right-[2%] xl:right-[3%] w-[176px] xl:w-[214px]",
    baseRotate: -4,
    scrollX: 112,
    scrollY: 72,
    scrollRotate: -10,
    depth: 30,
    aspectClass: "aspect-[4/3]",
    delay: 0.2,
    floatClass: "dr-frame-float",
  },
  {
    id: "hf-5",
    src: "/frames/frame-architecture.jpg",
    alt: "Sunlit warm plaster spiral curve casting crisp shadows",
    stamp: "Day 38",
    caption: "Light study",
    posClass: "top-[42%] left-[1%] hidden min-[1600px]:block w-[156px]",
    baseRotate: -8,
    scrollX: -165,
    scrollY: 16,
    scrollRotate: -16,
    depth: 18,
    aspectClass: "aspect-square",
    delay: 0.24,
    floatClass: "dr-frame-float",
  },
  {
    id: "hf-6",
    src: "/mockups/dayreel-02-tote.jpg",
    alt: "Unbleached canvas tote displaying the DayReel lockup",
    stamp: "Day 37",
    caption: "Tote proof",
    posClass: "top-[42%] right-[1%] hidden min-[1600px]:block w-[156px]",
    baseRotate: 7,
    scrollX: 165,
    scrollY: 20,
    scrollRotate: 15,
    depth: 18,
    aspectClass: "aspect-square",
    delay: 0.28,
    floatClass: "dr-frame-float-alt",
  },
];

function FloatingHeroFrame({
  spec,
  scrollProgress,
  mouseX,
  mouseY,
  reduce,
}: {
  spec: HeroFrameSpec;
  scrollProgress: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reduce: boolean | null;
}) {
  const tx = useTransform(scrollProgress, [0, 1], [0, reduce ? 0 : spec.scrollX]);
  const ty = useTransform(scrollProgress, [0, 1], [0, reduce ? 0 : spec.scrollY]);
  const rot = useTransform(
    scrollProgress,
    [0, 1],
    [spec.baseRotate, reduce ? spec.baseRotate : spec.scrollRotate]
  );
  const frameOpacity = useTransform(scrollProgress, [0, 0.85, 1], [1, 0.9, 0.55]);
  const mx = useTransform(mouseX, [-1, 1], reduce ? [0, 0] : [-spec.depth, spec.depth]);
  const my = useTransform(mouseY, [-1, 1], reduce ? [0, 0] : [-spec.depth * 0.75, spec.depth * 0.75]);

  return (
    <motion.a
      href="#reel"
      aria-label={`Jump to ${spec.caption} in the living reel`}
      style={{
        x: tx,
        y: ty,
        rotate: rot,
        opacity: frameOpacity,
      }}
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.68, delay: spec.delay, ease: [0.23, 1, 0.32, 1] }}
      className={`dr-frame-card group absolute z-10 hidden rounded-[18px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-2 shadow-[var(--dr-shadow-frame)] will-change-transform lg:block ${spec.posClass}`}
    >
      <div className={spec.floatClass} style={{ animationDelay: `${spec.delay * 3}s` }}>
        <motion.div style={{ x: mx, y: my }} className="w-full">
          <div className={`relative w-full overflow-hidden rounded-[12px] bg-[var(--dr-surface-tint)] ${spec.aspectClass}`}>
            <img
              src={spec.src}
              alt={spec.alt}
              decoding="async"
              fetchPriority="high"
              className="dr-frame-img h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between px-1.5 pb-0.5 pt-2 text-[0.75rem]">
            <span className="truncate font-medium text-[var(--dr-ink)]">
              {spec.caption}
            </span>
            <span className="font-mono-num shrink-0 pl-2 text-[var(--dr-ink-muted)]">
              {spec.stamp}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.a>
  );
}

export function KineticHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);
  const netY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const mouseY = useSpring(rawMouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex min-h-[min(calc(100svh-70px),780px)] w-full max-w-[1440px] flex-col items-center justify-center overflow-x-clip px-5 pb-10 pt-8 sm:px-8 lg:pb-16 lg:pt-6"
    >
      {/* Large-Box Architectural Net Grid (theme-calibrated, softly masked & parallaxed) */}
      <motion.div
        aria-hidden="true"
        style={{ y: netY }}
        className="dr-hero-net pointer-events-none absolute inset-0"
      />

      {/* Soft Non-Rigid Center Layer Blur + Subtle Warm/Cobalt Ambient Depth */}
      <div
        aria-hidden="true"
        className="dr-hero-center-blur pointer-events-none absolute inset-0 z-[1]"
      />
      {/* Soft Zero-Cost Radial Ambient Depth (replaces heavy full-layer blur!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 36% at 50% 34%, color-mix(in srgb, var(--dr-primary) 9%, transparent) 0%, transparent 72%), radial-gradient(ellipse 30% 26% at 72% 72%, color-mix(in srgb, var(--dr-pulse) 7%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Desktop / Laptop Floating Contact-Sheet Frames */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] [&>*]:pointer-events-auto">
        {HERO_FRAMES.map((spec) => (
          <FloatingHeroFrame
            key={spec.id}
            spec={spec}
            scrollProgress={scrollYProgress}
            mouseX={mouseX}
            mouseY={mouseY}
            reduce={reduce}
          />
        ))}
      </div>

      {/* Centered Commanding Copy Block — Intentional 2-Line Giant Desktop Headline */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-[920px] flex-col items-center text-center"
      >
        <motion.h1
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[clamp(3.15rem,13vw,4.35rem)] font-extrabold leading-[0.94] tracking-[-0.048em] text-[var(--dr-ink)] lg:text-[clamp(4.6rem,6.7vw,6rem)]"
        >
          Every day
          <br className="hidden lg:inline" />{" "}
          leaves a frame.
        </motion.h1>

        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.54, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 max-w-[48ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] font-normal leading-[1.52] text-[var(--dr-ink-secondary)]"
        >
          Built for every tech role. Log one quick win a day — UI, code, queries, tests, specs, or notes — and turn steady work into a living reel.
        </motion.p>

        {/* Extended-width CTAs for stronger touch & click points */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:max-w-[540px] sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#drop-bar"
            className="dr-btn-primary inline-flex min-h-[56px] w-full items-center justify-center px-9 text-[1.03125rem] font-semibold sm:min-w-[244px] sm:flex-1"
          >
            Try a 5-second drop
          </a>
          <Link
            href="/app"
            className="dr-btn-secondary inline-flex min-h-[56px] w-full items-center justify-center px-9 text-[1.03125rem] font-semibold sm:min-w-[244px] sm:flex-1"
          >
            Open live app
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-5 text-[0.875rem] leading-[1.45] text-[var(--dr-ink-muted)]"
        >
          Sample studio reel loaded locally in your browser. Zero sign-up required to try.
        </motion.p>
      </motion.div>

      {/* Mobile / Tablet Swipeable Filmstrip Rail */}
      <div
        aria-label="Sample studio frames"
        className="dr-rail-scroll relative z-20 mt-10 flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-7 pt-1 lg:hidden"
      >
        {HERO_FRAMES.slice(0, 4).map((spec) => (
          <a
            key={spec.id}
            href="#reel"
            className="w-[232px] shrink-0 snap-start rounded-[18px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-2 shadow-[var(--dr-shadow-float)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[var(--dr-surface-tint)]">
              <img
                src={spec.src}
                alt={spec.alt}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-1.5 pb-0.5 pt-2 text-[0.75rem]">
              <span className="truncate font-medium text-[var(--dr-ink)]">
                {spec.caption}
              </span>
              <span className="font-mono-num shrink-0 pl-2 text-[var(--dr-ink-muted)]">
                {spec.stamp}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
