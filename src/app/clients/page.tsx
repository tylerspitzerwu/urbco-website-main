import type { Metadata } from "next";
import Link from "@/components/Lnk";

// Old URL from the previous site. Sends visitors (and links already shared) to /projects/.
export const metadata: Metadata = { title: "Clients", robots: { index: false } };

export default function OldClients() {
  return (
    <section className="mx-auto max-w-[900px] px-4 pb-24 pt-40 sm:px-8">
      <meta httpEquiv="refresh" content="0;url=/projects/" />
      <p className="text-lg text-sub">Our client work has moved. <Link href="/projects/" className="font-semibold text-maize underline">See our projects →</Link></p>
    </section>
  );
}
