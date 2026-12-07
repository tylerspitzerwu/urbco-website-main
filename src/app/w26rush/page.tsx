import type { Metadata } from "next";
import Link from "@/components/Lnk";

// Old URL from the previous site. Sends visitors (and links already shared) to /join/.
export const metadata: Metadata = { title: "Rush", robots: { index: false } };

export default function OldRush() {
  return (
    <section className="mx-auto max-w-[900px] px-4 pb-24 pt-40 sm:px-8">
      <meta httpEquiv="refresh" content="0;url=/join/" />
      <p className="text-lg text-sub">Rush has moved. <Link href="/join/" className="font-semibold text-maize underline">Go to the Join page →</Link></p>
    </section>
  );
}
