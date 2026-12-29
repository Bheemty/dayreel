"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  format = "plain",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  format?: "plain" | "comma";
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduce = useReducedMotion();

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, { stiffness: 120, damping: 24, mass: 0.7 });
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    if (reduce) {
      motionVal.set(value);
      return;
    }
    if (inView) {
      motionVal.set(value);
    }
  }, [inView, value, reduce, motionVal]);

  useEffect(() => {
    if (reduce) return;
    const unsubscribe = springVal.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return unsubscribe;
  }, [springVal, reduce]);

  const shown = reduce ? value : display;
  const formatted =
    format === "comma" ? shown.toLocaleString("en-NG") : String(shown);

  return (
    <span ref={ref} className={`font-mono-num ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
