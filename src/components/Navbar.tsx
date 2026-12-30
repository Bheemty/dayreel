"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useDayReelState } from "@/lib/dayreel-store";

const NAV_LINKS = [
  { href: "#journey", id: "journey", label: "How it rolls" },
  { href: "#roles", id: "roles", label: "Roles" },
  { href: "#reel", id: "reel", label: "Reel" },
  { href: "#mobile-app", id: "mobile-app", label: "Mobile app" },
  { href: "#faq", id: "faq", label: "FAQ" },
  { href: "#pricing", id: "pricing", label: "Pricing" },
];

export function Navbar({ variant = "landing" }: { variant?: "landing" | "subpage" }) {
  const pathname = usePathname();
  const state = useDayReelState();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const reduce = useReducedMotion();

  // Smooth scroll progress hairline across top edge
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (variant === "landing" && window.scrollY < 260) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  // Active section scroll-spy on the landing page
  useEffect(() => {
    if (variant !== "landing") return;
    const sectionIds = ["reel", "roles", "streak", "recap", "pricing"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -52% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [variant]);

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const resolvedHref = (href: string) => {
    if (variant === "subpage" && href.startsWith("#")) return `/${href}`;
    return href;
  };

  const isActiveLink = (item: (typeof NAV_LINKS)[number]) => {
    if (item.href.startsWith("/u/")) {
      return pathname?.startsWith("/u/") ?? false;
    }
    if (variant === "landing") {
      return activeSection === item.id;
    }
    return false;
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[70] w-full transition-[padding,background-color] duration-250 ease-[var(--ease-out)] ${
          scrolled && !menuOpen ? "lg:pt-2.5" : "pt-0"
        }`}
      >
        {/* Reading scroll progress hairline (desktop & mobile) */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: reduce ? 0 : smoothProgress, transformOrigin: "0% 50%" }}
          className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-[var(--dr-primary)] opacity-85"
        />

        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex h-[70px] w-full items-center justify-between px-5 transition-[max-width,height,background-color,border-color,border-radius,box-shadow] duration-250 ease-[var(--ease-out)] sm:px-8 ${
            menuOpen
              ? "max-w-[1320px] border-b border-transparent bg-transparent"
              : scrolled
              ? "max-w-[1320px] border-b border-[var(--dr-border)] bg-[var(--dr-nav-bg)] backdrop-blur-xl lg:h-[62px] lg:max-w-[1060px] lg:rounded-full lg:border lg:px-4 lg:shadow-[var(--dr-shadow-float)]"
              : "max-w-[1320px] border-b border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            onClick={() => {
              setMenuOpen(false);
              setActiveSection("");
            }}
            className={`relative z-[60] flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-[var(--dr-ink)] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
              menuOpen ? "pointer-events-none translate-x-3 opacity-0 lg:pointer-events-auto lg:translate-x-0 lg:opacity-100" : "translate-x-0 opacity-100"
            }`}
          >
            <BrandMark size={30} framed />
            <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
              DayReel
            </span>
          </Link>

          {/* Desktop Capsule Links with Sliding Active Pill (lg+ so 768px tablet stays uncrowded) */}
          <div className="hidden items-center gap-1 rounded-full border border-transparent lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item);
              return (
                <Link
                  key={item.href}
                  href={resolvedHref(item.href)}
                  onClick={() => {
                    if (item.href.startsWith("#")) setActiveSection(item.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-150 ${
                    active
                      ? "text-[var(--dr-primary)]"
                      : "text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      transition={{ type: "spring", stiffness: 390, damping: 32 }}
                      className="absolute inset-x-1 inset-y-1 rounded-full border border-[var(--dr-border)] bg-[var(--dr-primary-soft)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Strictly hidden below lg — tablet portrait & mobile keep theme toggle inside the full-screen menu */}
            <div className="hidden lg:block">
              <ThemeToggle variant="icon" />
            </div>

            {state.isSignedIn ? (
              <Link
                href="/app"
                aria-current={pathname === "/app" ? "page" : undefined}
                className="dr-btn-primary hidden min-h-[44px] items-center justify-center whitespace-nowrap px-5 text-[0.9375rem] font-semibold lg:inline-flex"
              >
                Workspace
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="dr-nav-link hidden min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-3.5 text-[0.9375rem] font-medium lg:inline-flex"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="dr-btn-primary hidden min-h-[44px] items-center justify-center whitespace-nowrap px-5 text-[0.9375rem] font-semibold lg:inline-flex"
                >
                  Get started
                </Link>
              </>
            )}

            {/* Two-line animated hamburger -> X button (44×44px minimum touch target) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              className="relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-95 lg:hidden"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <motion.span
                  initial={false}
                  animate={menuOpen ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.08 }
                      : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="absolute left-0 top-0 block h-[2px] w-5 origin-center rounded-full bg-current"
                />
                <motion.span
                  initial={false}
                  animate={menuOpen ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.08 }
                      : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="absolute bottom-0 left-0 block h-[2px] w-5 origin-center rounded-full bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Right-Side Slide-In Glassy Drawer with Dimmed Blurred Backdrop Behind */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[55] lg:hidden">
            {/* Dark softly blurred backdrop — tap the left peek area to close */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[var(--dr-scrim)] backdrop-blur-[3px]"
            />

            {/* Sharp-edged right-anchored drawer leaving a clean thin dimmed strip on the left */}
            <motion.div
              id="mobile-nav-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              data-lenis-prevent
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={
                reduce
                  ? { duration: 0.16 }
                  : { duration: 0.32, ease: [0.32, 0.72, 0, 1] }
              }
              style={{ backgroundColor: "var(--dr-drawer-glass)" }}
              className="fixed bottom-0 right-0 top-0 z-[60] flex h-[100dvh] w-[min(calc(100vw-44px),400px)] flex-col justify-between overflow-x-hidden overflow-y-auto overscroll-contain border-l border-[var(--dr-border)] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 shadow-[var(--dr-shadow-frame)] backdrop-blur-lg"
            >
              <div>
                {/* Drawer top bar: logo inside top-left, space on right for the animated X button */}
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
                  transition={
                    reduce
                      ? { duration: 0.12 }
                      : { duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="mb-6 flex h-[44px] items-center pr-14"
                >
                  <Link
                    href="/"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveSection("");
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--dr-ink)]"
                  >
                    <BrandMark size={30} framed />
                    <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
                      DayReel
                    </span>
                  </Link>
                </motion.div>

                {/* Large staggered navigation links — slide in one by one from right to left */}
                <div className="flex flex-col divide-y divide-[var(--dr-border)] border-y border-[var(--dr-border)]">
                  {NAV_LINKS.map((item, idx) => {
                    const active = isActiveLink(item);
                    return (
                      <motion.div
                        key={item.href}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, x: 76 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
                        transition={
                          reduce
                            ? { duration: 0.12 }
                            : {
                                duration: 0.34,
                                delay: 0.14 + idx * 0.075,
                                ease: [0.22, 1, 0.36, 1],
                              }
                        }
                      >
                        <Link
                          href={resolvedHref(item.href)}
                          onClick={() => {
                            setMenuOpen(false);
                            if (item.href.startsWith("#")) setActiveSection(item.id);
                          }}
                          aria-current={active ? "page" : undefined}
                          className={`font-display flex min-h-[60px] w-full items-center justify-between py-3 text-[clamp(2rem,9vw,2.85rem)] font-extrabold leading-[1.06] tracking-[-0.04em] transition-colors duration-150 ${
                            active
                              ? "text-[var(--dr-primary)]"
                              : "text-[var(--dr-ink)] active:text-[var(--dr-primary)]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--dr-primary)]" aria-hidden="true" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Controls — Primary/Secondary CTAs lead; quiet Theme switch sits tucked beneath */}
              <div className="mt-7 flex flex-col gap-4">
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 64 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 32 }}
                  transition={
                    reduce
                      ? { duration: 0.12 }
                      : {
                          duration: 0.34,
                          delay: 0.14 + NAV_LINKS.length * 0.075,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="flex flex-col gap-2.5"
                >
                  {state.isSignedIn ? (
                    <Link
                      href="/app"
                      onClick={() => setMenuOpen(false)}
                      className="dr-btn-primary inline-flex min-h-[52px] w-full items-center justify-center text-[1rem] font-semibold"
                    >
                      Open workspace (@{state.handle})
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/signup"
                        onClick={() => setMenuOpen(false)}
                        className="dr-btn-primary inline-flex min-h-[52px] w-full items-center justify-center text-[1rem] font-semibold"
                      >
                        Get started free
                      </Link>
                      <Link
                        href="/login"
                        onClick={() => setMenuOpen(false)}
                        className="dr-btn-secondary inline-flex min-h-[52px] w-full items-center justify-center text-[1rem] font-semibold"
                      >
                        Log in
                      </Link>
                    </>
                  )}
                </motion.div>

                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 52 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  transition={
                    reduce
                      ? { duration: 0.12 }
                      : {
                          duration: 0.32,
                          delay: 0.2 + NAV_LINKS.length * 0.075,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  <ThemeToggle variant="row" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
