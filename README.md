# urbumich.com v2

Next.js 15 + Tailwind 4, exported as a static site for GitHub Pages (same setup as the current site).

## Run it

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in /out
```

## Deploying

Pushing to `main` builds the site and publishes it to urbumich.com through GitHub Pages (`.github/workflows/deploy.yml`). The custom domain is in `CNAME`.

## Editing content (no design work needed)

Everything you'd change each semester is in `src/data/`:

| File | What's in it |
| --- | --- |
| `site.ts` | Headline and the rotating headline words (each tied to a real project), recruiting term, application deadline, Tally link, interest form, emails, Partner-page contact card, top-bar links |
| `projects.ts` | All client projects. `featured: 1–5` puts a project in the homepage list. `lat`/`lng` place the map pin automatically. `image` adds a deliverable screenshot. |
| `team.ts` | E-board (photo, role, LinkedIn) and this semester's project teams |
| `rush.ts` | Rush line events (date/time/place), which event is "Next up", and the majors that type out on /join |
| `content.ts` | Homepage photos, membership panels, treks, testimonials, Hack the Lease, Partner-page services |
| `logos.ts` | "Where we've been" logos as grey single-color masks, each with a full-color version shown on hover. Generated from the logo files on the current site. |
| `urbLogo.ts` | The URB cube logo split into two masks (letter faces + depth) so it can be recolored. Original file: `public/images/urb-logo.png` |

Any field set to `null` shows a grey placeholder, so the site never looks broken while content is missing.

## Pages

`/` · `/projects/` · `/about/` · `/join/` · `/partner/` (client page) · `/apply/` (Tally form). Old URLs `/f26rush/`, `/w26rush/`, `/clients/` and `/contact/` redirect to their new pages.

## Notes

- Motion (smooth scroll, pinned panels, stacking cards, rush line fill, word fill) all turns off for visitors with "reduce motion" on.
- The map is generated at build time from `projects.ts` with an Albers USA projection, so pins always line up. Cities closer than ~28px are grouped, and the biggest group gets a zoomed panel.
- "Where we've been" uses the real company logos (grey silhouettes that show their real colors on hover; rows slow down on hover). To add one, add an entry to `logos.ts` (a transparent PNG/WebP silhouette data URI, a same-size full-color `color` data URI, and display width and height).
- The top bar is one floating dock: URB cube (Home) | Projects · Team · Partner | maize Join. Links live in `nav` and `joinLink` in `site.ts`.
- The browser-tab icon is `src/app/icon.png` (maize cube); `apple-icon.png` is the iPhone home-screen icon.
- `NEXT_PUBLIC_PREVIEW=1` and `../mkpreview.py` were only used to make Claude preview builds. Ignore them for the real deploy.
- `NEXT_PUBLIC_IMG_BASE` is empty by default, so images load from this site's own `public/images/`. The preview set it to https://urbumich.com to borrow the live photos.
