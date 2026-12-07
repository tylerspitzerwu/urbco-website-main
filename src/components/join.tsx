"use client";

import Link from "@/components/Lnk";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Ph } from "./basics";
import type { RushEvent } from "@/data/rush";

function EventCard({ e, align, state }: { e: RushEvent; align: "left" | "right"; state: "next" | "done" | "upcoming" }) {
  const tag = state === "next" ? "Next up" : e.optional ? "Optional" : e.name === "Application Due" ? "Deadline" : null;
  return (
    <div
      className={`flex w-full max-w-[460px] flex-col gap-2.5 rounded-[20px] border bg-panel p-6 ${align === "left" ? "lg:items-end lg:text-right" : ""} ${state === "next" ? "border-maize shadow-[0_0_0_6px_rgba(255,203,5,.12)]" : "border-line"}`}
    >
      {tag && <span className={`w-fit rounded-md px-2 py-1 font-mono text-[10.5px] uppercase tracking-[.06em] ${state === "next" ? "bg-maize text-ink" : "bg-panel-2 text-dim"}`}>{tag}</span>}
      <span className="text-2xl font-extrabold tracking-[-0.03em]">{e.name}</span>
      <span className="font-mono text-xs uppercase tracking-[.05em] text-[#c9cdd4]">
        <span className="lg:hidden"><Ph value={e.date}>Date</Ph> · </span><Ph value={e.time}>Time</Ph> · <Ph value={e.place}>Location</Ph>
      </span>
      <p className="text-[15px] leading-relaxed text-sub">{e.description}</p>
      {e.link && <Link href={e.link.href} className="w-fit font-semibold text-maize">{e.link.label} →</Link>}
    </div>
  );
}

export function RushLine({ open, closed, nextUp }: { open: RushEvent[]; closed: RushEvent[]; nextUp: number | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const rows: ({ kind: "phase"; label: string } | { kind: "event"; e: RushEvent; idx: number })[] = [
    { kind: "phase", label: "Open rush" },
    ...open.map((e, i) => ({ kind: "event" as const, e, idx: i })),
    { kind: "phase", label: "Closed rush" },
    ...closed.map((e, i) => ({ kind: "event" as const, e, idx: open.length + i })),
  ];
  let side = 0;

  return (
    <div ref={ref} className="relative">
      <div className="relative pb-10">
      <div aria-hidden className="absolute bottom-0 left-[22px] top-0 w-1 -translate-x-1/2 rounded bg-line lg:left-1/2" />
      <motion.div aria-hidden className="absolute left-[22px] top-0 w-1 origin-top -translate-x-1/2 rounded bg-maize lg:left-1/2" style={{ height: "100%", scaleY: reduce ? 1 : fill }} />
      <ol className="relative flex flex-col">
        {rows.map((r, i) => {
          if (r.kind === "phase")
            return (
              <li key={i} className="flex py-8 pl-12 lg:justify-center lg:pl-0">
                <span className="relative rounded-full border border-line-2 bg-ink px-5 py-2.5 font-mono text-[13px] uppercase tracking-[.06em]">{r.label}</span>
              </li>
            );
          const left = side++ % 2 === 0;
          const state = nextUp === null ? "upcoming" : r.idx === nextUp ? "next" : r.idx < nextUp ? "done" : "upcoming";
          const dot = (
            <span
              className={`relative block rounded-full border-4 ${state === "upcoming" ? "border-line-2 bg-ink" : "border-maize bg-maize"}`}
              style={{ width: state === "next" ? 30 : 20, height: state === "next" ? 30 : 20, boxShadow: state === "next" ? "0 0 0 8px rgba(255,203,5,.2)" : undefined }}
            />
          );
          const date = <span className={`hidden text-2xl font-bold tracking-tight lg:block ${state === "next" ? "text-maize" : "text-faint"}`}><Ph value={r.e.date}>Date</Ph></span>;
          return (
            <li key={i} className={`grid grid-cols-[44px_1fr] items-center gap-4 py-3 lg:grid-cols-[1fr_72px_1fr] lg:gap-0 ${state === "done" ? "opacity-60" : ""}`}>
              <div className="hidden justify-end pr-6 lg:flex">{left ? <EventCard e={r.e} align="left" state={state} /> : date}</div>
              <div className="flex justify-center">{dot}</div>
              <div className="lg:pl-6">
                <div className="lg:hidden"><EventCard e={r.e} align="right" state={state} /></div>
                <div className="hidden lg:block">{left ? date : <EventCard e={r.e} align="right" state={state} />}</div>
              </div>
            </li>
          );
        })}
      </ol>
      </div>
      <div className="flex flex-col gap-3 pb-2 lg:items-center lg:text-center">
        <span className="relative -ml-[6px] flex h-14 w-14 items-center justify-center rounded-2xl bg-maize text-2xl font-black text-ink lg:ml-0" aria-hidden>✓</span>
        <span className="eyebrow pt-2 !text-maize">Final stop</span>
        <span className="display text-[clamp(40px,5vw,72px)]">Decisions released.<br />Welcome to URB!</span>
      </div>
    </div>
  );
}

/** Types and deletes each word in turn, like today's site. */
export function Typewriter({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [w, setW] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const word = words[w];
    const t = setTimeout(
      () => {
        if (!del && n < word.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else { setDel(false); setW((w + 1) % words.length); }
      },
      !del && n === word.length ? 2600 : del ? 35 : 60,
    );
    return () => clearTimeout(t);
  }, [w, n, del, words, reduce]);
  if (reduce) return <span className="font-medium text-maize">{words.join(" ")}</span>;
  return (
    <span className="font-medium text-maize" aria-live="off">
      {words[w].slice(0, n)}<span className="caret" aria-hidden />
      <span className="sr-only">{words.join(" ")}</span>
    </span>
  );
}
