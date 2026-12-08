// Builds the project map at build time: a dot-matrix US map plus pin positions
// computed from real lat/lng with the same projection, so pins can't drift.
import { geoAlbersUsa, geoContains, geoMercator, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Feature, Geometry } from "geojson";
import us from "us-atlas/states-10m.json";
import type { Project } from "@/data/projects";

export type Pin = { key: string; label: string; x: number; y: number; cities: string[] };
export type MapData = { w: number; h: number; dots: string; pins: Pin[]; inset: { w: number; h: number; dots: string; pins: Pin[]; label: string } | null };

// Friendly names for clusters of nearby cities.
// Name a cluster of nearby cities as one region on the main map.
const REGION_LABELS: Record<string, string> = { "Detroit, MI": "SE Michigan", "San Francisco, CA": "Bay Area", "San Jose, CA": "Bay Area" };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const topo = us as any;
const nation = feature(topo, topo.objects.nation) as unknown as FeatureCollection | Feature<Geometry>;

function dotPath(proj: GeoProjection, w: number, h: number, step: number) {
  let d = "";
  for (let y = step / 2; y < h; y += step)
    for (let x = step / 2; x < w; x += step) {
      const ll = proj.invert?.([x, y]);
      if (!ll || !geoContains(nation as never, ll)) continue;
      const back = proj(ll);
      if (!back || Math.abs(back[0] - x) > 1 || Math.abs(back[1] - y) > 1) continue;
      d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    }
  return d;
}

// Canadian province codes: a pin in Canada keeps its province in the label ("Victoria, BC").
const PROVINCES = new Set(["AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT"]);
const abroad = (city: string) => PROVINCES.has(city.split(", ").pop() ?? "");

export function buildMap(projects: Project[]): MapData {
  const W = 960, H = 600;
  // Extra room at the top so a pin just over the Canadian border (Victoria, BC) isn't against the edge.
  const proj = geoAlbersUsa().fitExtent([[10, 44], [W - 10, H - 10]], nation as never);
  const cities = new Map<string, { lat: number; lng: number }>();
  projects.filter((p) => p.onMap !== false).forEach((p) => cities.set(p.city, { lat: p.lat, lng: p.lng }));
  // geoAlbersUsa also places cities just over the border (Victoria, BC). Ones further away come back null and
  // get no pin; their projects still show in the grid.
  const pts = [...cities.entries()].flatMap(([city, c]) => {
    const xy = proj([c.lng, c.lat]);
    return xy ? [{ city, x: xy[0], y: xy[1], lat: c.lat, lng: c.lng }] : [];
  });

  // Group cities closer than 28px on the main map.
  const groups: (typeof pts)[] = [];
  pts.forEach((p) => {
    const g = groups.find((gr) => gr.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 28));
    if (g) g.push(p); else groups.push([p]);
  });
  // "Washington" alone would read as the state, so D.C. keeps its full name.
  const short = (c: string) => (c === "Washington, D.C." ? c : c.split(",")[0]);
  const pins: Pin[] = groups.map((g) => {
    const label = g.length > 1 ? g.map((p) => REGION_LABELS[p.city]).find(Boolean) ?? g.map((p) => short(p.city)).join(" + ") : abroad(g[0].city) ? g[0].city : short(g[0].city); // keep "BC" so a pin outside the US says where it is
    return {
      key: g.map((p) => p.city).join("|"),
      label,
      x: (g.reduce((s, p) => s + p.x, 0) / g.length / W) * 100,
      y: (g.reduce((s, p) => s + p.y, 0) / g.length / H) * 100,
      cities: g.map((p) => p.city),
    };
  });

  // Zoomed inset for the biggest cluster.
  const big = groups.filter((g) => g.length > 1).sort((a, b) => b.length - a.length)[0];
  let inset: MapData["inset"] = null;
  if (big) {
    const IW = 400, IH = 300;
    const lngs = big.map((p) => p.lng), lats = big.map((p) => p.lat);
    const pad = 0.45;
    const bbox = {
      type: "Feature",
      properties: {},
      geometry: {
        type: "MultiPoint",
        coordinates: [[Math.min(...lngs) - pad, Math.min(...lats) - pad], [Math.max(...lngs) + pad, Math.max(...lats) + pad]],
      },
    };
    const ip = geoMercator().fitExtent([[30, 30], [IW - 30, IH - 30]], bbox as never);
    inset = {
      w: IW, h: IH,
      dots: dotPath(ip, IW, IH, 9),
      label: pins.find((p) => p.cities.includes(big[0].city))?.label ?? "",
      pins: big.map((p) => {
        const [x, y] = ip([p.lng, p.lat]) ?? [0, 0];
        return { key: p.city, label: short(p.city), x: (x / IW) * 100, y: (y / IH) * 100, cities: [p.city] };
      }),
    };
  }
  return { w: W, h: H, dots: dotPath(proj, W, H, 11), pins, inset };
}
