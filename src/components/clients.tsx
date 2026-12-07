"use client";

import { useState } from "react";
import { Photo } from "./basics";
import type { Project } from "@/data/projects";

type Service = { name: string; head: string; gets: string[]; project: Project | undefined };

export function ServicePicker({ services }: { services: Service[] }) {
  const [i, setI] = useState(0);
  const s = services[i];
  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Services" className="flex flex-wrap gap-2">
        {services.map((x, n) => (
          <button
            key={x.name}
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`min-h-[48px] rounded-full border px-6 text-base font-semibold transition-colors ${n === i ? "border-maize bg-maize text-ink" : "border-line-2 bg-panel hover:border-maize"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="card flex flex-wrap gap-10 p-6 sm:p-9">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <span className="text-[clamp(28px,3vw,36px)] font-extrabold leading-[1.05] tracking-[-0.045em]">{s.head}</span>
          <span className="eyebrow">What you get</span>
          <ul className="flex flex-col gap-3">
            {s.gets.map((g) => <li key={g} className="flex gap-3 text-base leading-relaxed text-[#c9cdd4]"><span className="text-maize">→</span>{g}</li>)}
          </ul>
        </div>
        {s.project && (
          <a href={s.project.partnerUrl ?? undefined} target="_blank" rel="noreferrer" className="group flex min-w-0 flex-[1_1_360px] flex-col gap-3">
            <span className="eyebrow">Example from our work</span>
            <Photo src={s.project.image} alt={`${s.project.partner} deliverable`} label={`${s.project.partner} · deliverable`} className="aspect-video w-full rounded-2xl border border-line" />
            <span className="text-lg font-semibold transition-colors group-hover:text-maize">{s.project.partner} · {s.project.title}</span>
            <span className="text-[15px] leading-relaxed text-sub">{s.project.description}</span>
          </a>
        )}
      </div>
    </div>
  );
}
