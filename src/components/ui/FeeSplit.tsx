"use client";

import { useEffect, useRef, useState } from "react";

const YOURS = 9800;
const OURS = 4200;
const BAR_MS = 700;
const COUNT_MS = 1100;

type Phase = "done" | "waiting" | "running";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/**
 * The 70/30 example. The bars fill left to right and the figures count up once, when they scroll into view.
 * Without JavaScript, or with reduced motion, it simply shows the final figures.
 */
export default function FeeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("done");
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen (or above it) at load: leave it alone rather than blank it and replay.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let frame = requestAnimationFrame(() => {
      setPhase("waiting");
      setProgress(0);
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        cancelAnimationFrame(frame);
        setPhase("running");
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(Math.max(now - start, 0) / COUNT_MS, 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const bar = (delay: number) => ({
    clipPath: phase === "waiting" ? "inset(0 100% 0 0)" : "inset(0 0% 0 0)",
    transition: phase === "running" ? `clip-path ${BAR_MS}ms cubic-bezier(0.2, 0, 0, 1) ${delay}ms` : undefined,
  });

  return (
    <div ref={ref} className="mt-5 grid grid-cols-[7fr_3fr] gap-1.5 font-body">
      <div style={bar(0)} className="rounded-l-[5px] bg-accent-secondary px-4 py-6 text-bg-primary sm:px-7">
        <p className="text-[28px] font-semibold leading-none tabular-nums sm:text-[44px]">
          <span aria-hidden="true">{money(YOURS * progress)}</span>
          <span className="sr-only">{money(YOURS)}</span>
        </p>
        <p className="mt-2 text-base sm:text-lg">You keep 70%</p>
      </div>
      <div style={bar(250)} className="rounded-r-[5px] bg-bg-primary px-3 py-6 text-white sm:px-6">
        <p className="text-xl font-semibold leading-7 tabular-nums sm:text-[30px] sm:leading-[44px]">
          <span aria-hidden="true">{money(OURS * progress)}</span>
          <span className="sr-only">{money(OURS)}</span>
        </p>
        <p className="mt-2 text-base sm:text-lg">Landbridge</p>
      </div>
    </div>
  );
}
