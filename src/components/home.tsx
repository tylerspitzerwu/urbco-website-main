"use client";

import Link from "@/components/Lnk";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Photo } from "./basics";
import type { Shot } from "@/data/content";
import type { Project } from "@/data/projects";

/* ---------- Framed photo with crop marks that steps through shots ---------- */
export function PhotoFrame({ shots, interval = 4500 }: { shots: Shot[]; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % shots.length), interval);
    return () => clearTimeout(t);
  }, [i, paused, reduce, interval, shots.length]);
  const s = shots[i];
  const corner = "absolute h-8 w-8 sm:h-10 sm:w-10 border-maize";
  return (
    <motion.div
      ref={ref}
      style={{ scale: reduce ? 1 : scale }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-line bg-panel-2 sm:aspect-[16/8]"
    >
      {shots.map((sh, n) => (
        <div key={n} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: n === i ? 1 : 0 }} aria-hidden={n !== i}>
          <Photo src={sh.photo} alt={`${sh.place}, ${sh.when}`} label={`Photo · ${sh.place}`} className="h-full w-full" style={sh.focus ? { objectPosition: sh.focus } : undefined} />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
      <span aria-hidden className={`${corner} left-4 top-4 border-l-[3px] border-t-[3px] sm:left-5 sm:top-5`} />
      <span aria-hidden className={`${corner} right-4 top-4 border-r-[3px] border-t-[3px] sm:right-5 sm:top-5`} />
      <span aria-hidden className={`${corner} bottom-4 left-4 border-b-[3px] border-l-[3px] sm:bottom-5 sm:left-5`} />
      <span aria-hidden className={`${corner} bottom-4 right-4 border-b-[3px] border-r-[3px] sm:bottom-5 sm:right-5`} />
      <span className="eyebrow absolute left-16 top-7 !text-fg sm:left-20 sm:top-8">{String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}</span>
      <div className="absolute inset-x-6 bottom-8 flex flex-col gap-5 sm:inset-x-12 sm:bottom-12 sm:flex-row sm:items-end sm:justify-between" aria-live="polite">
        <div className="flex min-w-0 flex-col gap-2">
          <span className="eyebrow !text-maize">{s.when}</span>
          <span className="text-[clamp(26px,3.4vw,48px)] font-extrabold leading-none tracking-[-0.04em]">{s.place}</span>
        </div>
        <div className="flex w-full shrink-0 gap-1.5 sm:w-[340px]">
          {shots.map((sh, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}: ${sh.place}`} className="flex h-11 flex-1 items-center">
              <span className="relative block h-1 w-full overflow-hidden rounded-full bg-fg/25">
                <span
                  key={`${i}-${paused}`}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: n < i ? "var(--color-fg)" : "var(--color-maize)",
                    width: n < i ? "100%" : n === i ? (paused || reduce ? "100%" : undefined) : "0%",
                    animation: n === i && !paused && !reduce ? `fill ${interval}ms linear forwards` : undefined,
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes fill{from{width:0}to{width:100%}}`}</style>
    </motion.div>
  );
}

/* ---------- Pinned panels that slide sideways as you scroll ---------- */
function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const f = () => setD(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return d;
}

export function PinnedPanels({ items, head }: { items: { title: string; body: string }[]; head: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${Math.max(0, items.length - 2.4) * 31}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);
  const pinned = desktop && !reduce;

  const panels = items.map((p, i) => (
    <div
      key={p.title}
      className={`flex min-h-[380px] shrink-0 snap-start flex-col justify-between rounded-3xl p-8 lg:min-h-[440px] ${i === 0 ? "bg-maize text-ink" : "border border-line bg-panel"}`}
      style={{ width: pinned ? "31vw" : "min(84vw, 420px)", maxWidth: 520 }}
    >
      <span className={`text-[92px] font-black leading-[.8] tracking-[-0.06em] ${i === 0 ? "" : "outline-text"}`}>{String(i + 1).padStart(2, "0")}</span>
      <div className="flex flex-col gap-3">
        <span className="text-[34px] font-extrabold leading-tight tracking-[-0.04em]">{p.title}</span>
        <span className={`text-base leading-relaxed ${i === 0 ? "" : "text-sub"}`}>{p.body}</span>
      </div>
    </div>
  ));

  if (!pinned) {
    return (
      <section ref={ref} className="relative mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <div>{head}</div>
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8">{panels}</div>
      </section>
    );
  }
  return (
    <section ref={ref} className="relative" style={{ height: `${100 + items.length * 30}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1280px] px-8">{head}</div>
        <div className="mx-auto mt-10 w-full max-w-[1280px] px-8">
          <motion.div style={{ x }} className="flex gap-4">{panels}</motion.div>
          <div className="mt-8 h-[3px] w-full max-w-[420px] rounded bg-line"><motion.div style={{ width: bar }} className="h-full rounded bg-maize" /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Project rows with a floating preview on hover ---------- */
export function WorkRows({ items }: { items: Project[] }) {
  const [hov, setHov] = useState<number | null>(null);
  const [y, setY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="relative border-t border-line"
      onMouseMove={(e) => { const b = ref.current?.getBoundingClientRect(); if (b) setY(e.clientY - b.top); }}
      onMouseLeave={() => setHov(null)}
    >
      {items.map((p, i) => (
        <Link
          key={p.id}
          href={`/projects/#${p.id}`}
          onMouseEnter={() => setHov(i)}
          onFocus={() => setHov(i)}
          className="group flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-line py-6 transition-colors hover:text-maize focus-visible:text-maize focus-visible:outline-none"
        >
          <span className="eyebrow w-10">{String(i + 1).padStart(2, "0")}</span>
          <span className="w-full text-[clamp(34px,4.4vw,56px)] font-extrabold leading-none tracking-[-0.05em] transition-transform duration-300 group-hover:translate-x-3 md:w-[440px]">{p.partner}</span>
          <span className="min-w-[200px] flex-1 text-base text-sub">{p.short}</span>
          <span className="eyebrow">{p.domain}</span>
        </Link>
      ))}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[4%] hidden w-[300px] overflow-hidden rounded-2xl border border-line-2 shadow-[0_20px_60px_rgba(0,0,0,.6)] transition-opacity duration-300 lg:block"
        style={{ top: y - 110, opacity: hov === null ? 0 : 1, transform: "rotate(-4deg)" }}
      >
        <Photo src={hov !== null ? items[hov].image : null} alt="" label={hov !== null ? `${items[hov].partner} · deliverable` : ""} className="aspect-[4/3] w-full" />
      </div>
    </div>
  );
}

/* ---------- Trek photos that deal out as you scroll ---------- */
function Dealt({ shot, i, p }: { shot: Shot; i: number; p: MotionValue<number> }) {
  const rot = [-9, 3, 10][i] ?? 0;
  // Start the first card in from the edge: its tilt pushes a corner past 0, where the section clips it.
  const left = [6, 25, 44][i] ?? 0;
  const rotate = useTransform(p, [0, 1], [0, rot]);
  const x = useTransform(p, [0, 1], ["22%", "0%"]);
  return (
    <motion.figure
      style={{ rotate, x, left: `${left}%`, top: [36, 6, 26][i] }}
      className={`absolute m-0 w-[50%] overflow-hidden rounded-[20px] border-[6px] ${i === 2 ? "border-maize" : "border-fg"}`}
    >
      <Photo src={shot.photo} alt={`${shot.place}, ${shot.when}`} label={shot.place} className="aspect-[4/5] w-full" style={shot.focus ? { objectPosition: shot.focus } : undefined} />
      {i === 2 && <figcaption className="absolute bottom-3 left-3 rounded-lg bg-ink px-3 py-2 text-sm font-semibold">{shot.place}</figcaption>}
    </motion.figure>
  );
}
export function DealtCards({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  return (
    <div ref={ref} className="relative h-[360px] sm:h-[440px]">
      {shots.slice(0, 3).map((s, i) => <Dealt key={i} shot={s} i={i} p={p} />)}
    </div>
  );
}

/* ---------- Quote whose words light up as it scrolls past ---------- */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.22, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}
export function WordFill({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(28px,3.6vw,52px)] font-bold leading-[1.12] tracking-[-0.035em]">
      {words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />)}
    </p>
  );
}
