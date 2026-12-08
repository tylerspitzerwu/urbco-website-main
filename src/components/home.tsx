"use client";

import Link from "@/components/Lnk";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Photo } from "./basics";
import { scrollPageBy } from "./chrome";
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

  // The panels slide as the page scrolls down, so a sideways trackpad swipe over them scrolls the page too.
  // At either end the swipe is left alone (so it can't trap the page).
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el || !pinned) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const p = scrollYProgress.get();
      if ((e.deltaX < 0 && p <= 0) || (e.deltaX > 0 && p >= 1)) return;
      e.preventDefault();
      scrollPageBy(e.deltaX * 1.5);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [pinned, scrollYProgress]);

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
      <div ref={stage} className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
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

/* ---------- Trek photos: deal out when scrolled into view, then swipe through ---------- */
// Where the back, middle and front cards sit. The first starts in from the edge: its tilt pushes a corner past 0, where the section clips it.
const SLOTS = [{ left: 6, top: 36, rotate: -9 }, { left: 25, top: 6, rotate: 3 }, { left: 44, top: 26, rotate: 10 }];

export function DealtCards({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const dealt = useInView(ref, { once: true, amount: 0.35 }) || !!reduce;
  const n = shots.length;
  // Card indices from back to front; the last one is on top.
  const [order, setOrder] = useState(() => shots.map((_, i) => i));
  const next = () => setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]); // top card goes to the back
  const prev = () => setOrder((o) => [...o.slice(1), o[0]]); // back card comes to the top
  const toFront = (idx: number) => setOrder((o) => [...o.filter((x) => x !== idx), idx]);
  const front = order[n - 1];

  // A sideways trackpad swipe over the deck flips one photo per swipe (right = next, left = previous).
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = deck.current;
    if (!el || n < 2) return;
    let sum = 0, done = false, quiet = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => { sum = 0; done = false; }, 220); // the swipe (and its momentum) has ended
      if (done) return;
      sum += e.deltaX;
      if (Math.abs(sum) > 40) {
        done = true;
        const fwd = sum > 0;
        setOrder((o) => (fwd ? [o[n - 1], ...o.slice(0, n - 1)] : [...o.slice(1), o[0]]));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); window.clearTimeout(quiet); };
  }, [n]);

  return (
    <div ref={deck}>
      <div ref={ref} className="relative aspect-[100/74]">
        {shots.map((s, idx) => {
          const pos = order.indexOf(idx);
          const isFront = pos === n - 1;
          const slot = SLOTS[Math.max(0, pos - (n - SLOTS.length))];
          return (
            <motion.figure
              key={idx}
              initial={false}
              animate={dealt
                ? { left: `${slot.left}%`, top: slot.top, rotate: slot.rotate, opacity: pos < n - SLOTS.length ? 0 : 1 }
                : { left: "36%", top: 20, rotate: 0, opacity: 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 28 }}
              style={{ zIndex: pos }}
              drag={isFront ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.7}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) next(); }}
              onTap={() => { if (!isFront) toFront(idx); }}
              className={`absolute m-0 w-[50%] touch-pan-y select-none overflow-hidden rounded-[20px] border-[6px] transition-colors duration-300 ${isFront ? "cursor-grab border-maize active:cursor-grabbing" : "cursor-pointer border-fg"}`}
            >
              <Photo src={s.photo} alt={`${s.place}, ${s.when}`} label={s.place} className="pointer-events-none aspect-[4/5] w-full" style={s.focus ? { objectPosition: s.focus } : undefined} />
              <figcaption className={`absolute bottom-3 left-3 rounded-lg bg-ink px-3 py-2 text-sm font-semibold transition-opacity duration-300 ${isFront ? "opacity-100" : "opacity-0"}`}>{s.place}</figcaption>
            </motion.figure>
          );
        })}
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={prev} aria-label="Previous photo" className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-sub transition-colors hover:border-maize hover:text-maize">←</button>
          <div className="flex gap-2" role="tablist" aria-label="Trek photos">
            {shots.map((s, idx) => (
              <button key={idx} type="button" role="tab" aria-selected={idx === front} aria-label={s.place} onClick={() => toFront(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === front ? "w-6 bg-maize" : "w-2 bg-line-2 hover:bg-sub"}`} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next photo" className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-sub transition-colors hover:border-maize hover:text-maize">→</button>
        </div>
      )}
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
