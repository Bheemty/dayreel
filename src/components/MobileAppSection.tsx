"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bell, Check, ShieldCheck, Smartphone, Sparkles } from "lucide-react";

const WAITLIST_KEY = "dayreel_mobile_waitlist_v1";

export function MobileAppSection() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      window.localStorage.setItem(WAITLIST_KEY, email.trim());
    } catch {
      // ignore storage errors
    }
    setJoined(true);
    setEmail("");
  };

  return (
    <section
      id="mobile-app"
      className="w-full scroll-mt-20 overflow-x-clip bg-[#1D4ED8] text-[#F6F3EC]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 [&>*]:min-w-0">
        {/* Left — Cobalt Mobile Preview Device */}
        <motion.div
          initial={reduce ? false : { y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="dr-frame-float w-full max-w-[330px] rounded-[34px] border-[6px] border-[#101319] bg-[#101319] p-5 text-[#F1EFE9] shadow-[0_32px_80px_-24px_rgba(10,16,32,0.65)]">
            <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[#262C3A]" />
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[0.75rem] text-[#7FB0FF]">
                9:00 PM · CHECK-IN
              </span>
              <span className="rounded-[4px] bg-[#1B2942] px-2 py-0.5 font-mono-num text-[0.72rem] font-bold text-[#7FB0FF]">
                19d
              </span>
            </div>
            <h3 className="font-display mt-3 text-[1.35rem] font-extrabold leading-[1.15]">
              Drop today&apos;s frame in 10 seconds
            </h3>
            <div className="mt-4 overflow-hidden rounded-[10px] border border-[#262C3A]">
              <img
                src="/frames/frame-swatches.jpg"
                alt="DayReel mobile frame preview"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-[8px] bg-[#171B24] px-3.5 py-2.5 text-[0.8125rem]">
              <span className="flex items-center gap-1.5 text-[#C8CCD5]">
                <ShieldCheck className="h-4 w-4 text-[#7FB0FF]" />
                2 freezes ready
              </span>
              <span className="flex items-center gap-1 font-mono-num text-[#F07963]">
                <Sparkles className="h-3.5 w-3.5" />
                4
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right — Coming Soon Copy + Waitlist */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-[6px] bg-[#1740B5] px-3 py-1.5 text-[0.8125rem] font-semibold text-[#F6F3EC]">
            <Smartphone className="h-4 w-4 text-[#F07963]" />
            <span>Mobile app coming soon · iOS &amp; Android</span>
          </div>

          <h2 className="font-display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#F6F3EC]">
            Your evening check-in,{" "}
            <span className="font-editorial font-normal italic">on your home screen.</span>
          </h2>
          <p className="mt-4 max-w-[48ch] text-[1.03125rem] leading-[1.6] text-[#E8EEF9]">
            Use the full DayReel web studio right now — and get early access to our native iOS and Android app with lock-screen reminders, offline frame drafts, and instant Friday recap shares.
          </p>

          <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-[#F6F3EC]">
            {[
              "Gentle 12-hour evening ping so you never forget a win",
              "Snap photos straight from your camera roll into your reel",
              "Home-screen streak ring widget for iOS & Android",
            ].map((it) => (
              <li key={it} className="flex items-start gap-2.5">
                <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#F07963]" />
                <span>{it}</span>
              </li>
            ))}
          </ul>

          {joined ? (
            <div className="mt-8 inline-flex min-h-[50px] items-center gap-2 rounded-[6px] bg-[#1740B5] px-5 text-[0.9375rem] font-semibold text-[#F6F3EC]">
              <Check className="h-4 w-4 text-[#F07963]" strokeWidth={2.5} />
              You&apos;re on the DayReel mobile waitlist.
            </div>
          ) : (
            <form
              onSubmit={handleJoin}
              className="mt-8 flex max-w-[480px] flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="dr-waitlist" className="sr-only">
                Email for mobile app launch alert
              </label>
              <input
                id="dr-waitlist"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="min-h-[50px] flex-1 rounded-[6px] border border-white/30 bg-[#1740B5] px-4 text-[#F6F3EC] placeholder:text-[#C9D8F7] focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[50px] shrink-0 rounded-[6px] bg-[#F6F3EC] px-6 text-[0.9375rem] font-bold text-[#101319] transition-colors hover:bg-[#E8EEF9]"
              >
                Notify me
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
