import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Apply", description: "Apply to URB Consulting." };

export default function ApplyPage() {
  return (
    <section className="mx-auto flex max-w-[900px] flex-col gap-8 px-4 pb-24 pt-40 sm:px-8">
      <span className="eyebrow !text-maize">{site.recruitingTerm} recruitment</span>
      <h1 className="display text-[clamp(56px,8vw,112px)]">Apply to <span className="text-maize">URB!</span></h1>
      <div className="overflow-hidden rounded-3xl border border-line bg-panel">
        <iframe
          title="URB Consulting application"
          src={site.tallyUrl.replace("/r/", "/embed/") + "?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"}
          className="h-[1100px] w-full"
          loading="lazy"
        />
      </div>
      <p className="text-sub">
        Form not loading? <a href={site.tallyUrl} target="_blank" rel="noreferrer" className="font-semibold text-maize underline underline-offset-4">Open the application in a new tab</a>.
      </p>
    </section>
  );
}
