import type { Metadata } from "next";
import Link from "@/components/Lnk";

// Old URL from the previous site. Sends visitors (and links already shared) to /partner/.
export const metadata: Metadata = { title: "Contact", robots: { index: false } };

export default function OldContact() {
  return (
    <section className="mx-auto max-w-[900px] px-4 pb-24 pt-40 sm:px-8">
      <meta httpEquiv="refresh" content="0;url=/partner/" />
      <p className="text-lg text-sub">Contact has moved. <Link href="/partner/" className="font-semibold text-maize underline">Get in touch on the Partner page →</Link></p>
    </section>
  );
}
