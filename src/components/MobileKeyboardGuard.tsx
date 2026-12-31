"use client";

import { useEffect } from "react";

/**
 * Slides the focused input, textarea, or select cleanly above mobile virtual keyboards
 * using the visualViewport API, preventing keyboards from ever covering form fields.
 */
export function MobileKeyboardGuard() {
  useEffect(() => {
    const isField = (el: EventTarget | null): el is HTMLElement => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        el.isContentEditable
      );
    };

    const ensureVisible = (target: HTMLElement) => {
      const vv = window.visualViewport;
      const vh = vv ? vv.height : window.innerHeight;
      const rect = target.getBoundingClientRect();
      const safeBottom = vh - 28;
      const safeTop = 76;

      if (rect.bottom > safeBottom || rect.top < safeTop) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    let timer: number | undefined;
    const onFocusIn = (e: FocusEvent) => {
      if (!isField(e.target)) return;
      const el = e.target;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ensureVisible(el), 260);
    };

    const onViewportChange = () => {
      const vv = window.visualViewport;
      if (!vv) return;
      const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty("--kb-inset", `${Math.round(kbHeight)}px`);
      if (kbHeight > 80 && isField(document.activeElement)) {
        ensureVisible(document.activeElement);
      }
    };

    document.addEventListener("focusin", onFocusIn, true);
    window.visualViewport?.addEventListener("resize", onViewportChange);
    window.visualViewport?.addEventListener("scroll", onViewportChange);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("focusin", onFocusIn, true);
      window.visualViewport?.removeEventListener("resize", onViewportChange);
      window.visualViewport?.removeEventListener("scroll", onViewportChange);
      document.documentElement.style.removeProperty("--kb-inset");
    };
  }, []);

  return null;
}
