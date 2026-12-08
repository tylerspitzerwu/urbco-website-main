"use client";

import { useState } from "react";
import { img } from "@/data/site";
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
            <ClientLogo project={s.project} />
            <span className="text-lg font-semibold transition-colors group-hover:text-maize">{s.project.partner} · {s.project.title}</span>
            <span className="text-[15px] leading-relaxed text-sub">{s.project.description}</span>
          </a>
        )}
      </div>
    </div>
  );
}

/* Client logo on a quiet panel (logo files are made to read on dark: white type); the partner's name stands in as a wordmark until there's a logo file. */
function ClientLogo({ project: p }: { project: Project }) {
  const src = img(p.logo);
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-panel-2 transition-colors group-hover:border-maize">
      <div aria-hidden className="absolute inset-0 opacity-[.35] [background-image:radial-gradient(var(--color-line-2)_1px,transparent_1px)] [background-size:22px_22px]" />
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${p.partner} logo`} className="relative max-h-[46%] max-w-[58%] object-contain" />
      ) : (
        <span className="relative px-8 text-center text-[clamp(36px,4.6vw,64px)] font-black leading-[.9] tracking-[-0.055em]">{p.partner}</span>
      )}
      <span className="eyebrow absolute bottom-5 left-6">{p.domain} · {p.city}</span>
    </div>
  );
}
