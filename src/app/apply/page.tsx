import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { rushWhen } from "@/data/rush";

export const metadata: Metadata = { title: "Apply", description: "Apply to URB Consulting." };

export default function ApplyPage() {
  if (!site.applicationsOpen)
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-[900px] flex-col items-start justify-center gap-6 px-4 pb-24 pt-40 sm:px-8">
        <span className="eyebrow !text-maize">{site.recruitingTerm} recruitment</span>
        <h1 className="display text-[clamp(56px,8vw,112px)]">Applications open <span className="text-maize">soon.</span></h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-sub">
          The {site.recruitingTerm} application opens in {rushWhen}. Follow us on Instagram to hear the moment it&apos;s live.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-maize">Follow @urb.consulting →</a>
          <Link href="/join/" className="btn btn-ghost">How rush works</Link>
        </div>
      </section>
    );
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
