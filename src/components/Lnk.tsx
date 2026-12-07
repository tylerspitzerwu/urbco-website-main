"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

// Normal builds use Next's client-side Link. The hosted preview (NEXT_PUBLIC_PREVIEW=1)
// can live under any folder, so it uses plain links resolved against the current page.
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
const ROUTES = ["projects", "about", "join", "partner", "apply", "f26rush"];

function resolve(href: string) {
  const [pathPart, hash] = href.split("#");
  let path = window.location.pathname.replace(/index\.html$/, "").replace(/\/$/, "");
  const last = path.split("/").pop() ?? "";
  if (ROUTES.includes(last)) path = path.slice(0, -last.length - 1);
  const route = pathPart.replace(/^\/|\/$/g, "");
  return `${path}/${route ? route + "/" : ""}index.html${hash ? "#" + hash : ""}`;
}

export default function Link(props: ComponentProps<typeof NextLink>) {
  if (!PREVIEW) return <NextLink {...props} />;
  const { href, children, onClick, prefetch: _p, replace: _r, scroll: _s, ...rest } = props as ComponentProps<typeof NextLink> & { onClick?: React.MouseEventHandler<HTMLAnchorElement> };
  const h = typeof href === "string" ? href : String(href.pathname ?? "/");
  return (
    <a
      {...(rest as object)}
      href={h}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        const target = resolve(h);
        if (h.startsWith("#")) { window.location.hash = h; return; }
        window.location.href = target;
      }}
    >
      {children}
    </a>
  );
}
