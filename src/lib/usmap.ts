// Builds the project map at build time: a dot-matrix US map plus pin positions
// computed from real lat/lng with the same projection, so pins can't drift.
import { geoAlbersUsa, geoContains, geoMercator, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Feature, Geometry } from "geojson";
import us from "us-atlas/states-10m.json";
import type { Project } from "@/data/projects";

export type Side = "below" | "above" | "left" | "right";
export type Pin = { key: string; label: string; x: number; y: number; cities: string[]; side: Side };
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
      side: "below" as Side,
    };
  });

  placeLabels(pins, W, H);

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
        return { key: p.city, label: short(p.city), x: (x / IW) * 100, y: (y / IH) * 100, cities: [p.city], side: "below" as Side };
      }),
    };
    placeLabels(inset.pins, IW, IH, 0.7);
  }
  return { w: W, h: H, dots: dotPath(proj, W, H, 11), pins, inset };
}

/**
 * Puts each label below its pin unless that would cover another pin or label (e.g. Washington, D.C. between
 * New York City and Norfolk); then above, left or right. Every label gets revisited until none can move to a
 * clearer spot, so an early label shifts (Michigan's goes above) when that frees room for a later one.
 * Sizes are in map units, measured for the narrowest map that shows labels (720px of 960, `scale`);
 * below that the labels hide (projects.tsx).
 */
function placeLabels(pins: Pin[], w: number, h: number, scale = 0.75) {
  type Box = { x0: number; y0: number; x1: number; y1: number };
  const u = 1 / scale;
  const R = 26 * u, GAP = 24 * u, LH = 12 * u, CH = 6.5 * u; // halo radius, pin centre to label, label height, width per letter
  const SIDES: Side[] = ["below", "above", "left", "right"];
  const boxes = pins.map((p) => {
    const c = { x: (p.x / 100) * w, y: (p.y / 100) * h }, lw = p.label.length * CH;
    return {
      halo: { x0: c.x - R, y0: c.y - R, x1: c.x + R, y1: c.y + R },
      at: {
        below: { x0: c.x - lw / 2, y0: c.y + GAP, x1: c.x + lw / 2, y1: c.y + GAP + LH },
        above: { x0: c.x - lw / 2, y0: c.y - GAP - LH, x1: c.x + lw / 2, y1: c.y - GAP },
        left: { x0: c.x - GAP - lw, y0: c.y - LH / 2, x1: c.x - GAP, y1: c.y + LH / 2 },
        right: { x0: c.x + GAP, y0: c.y - LH / 2, x1: c.x + GAP + lw, y1: c.y + LH / 2 },
      } as Record<Side, Box>,
    };
  });
  const area = (a: Box, b: Box) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  // How much a label there would cover (off the map counts as everything), plus a nudge toward below, then above...
  const cost = (i: number, s: Side) => {
    const b = boxes[i].at[s];
    if (b.x0 < 0 || b.y0 < 0 || b.x1 > w || b.y1 > h) return Infinity;
    return boxes.reduce((t, o, j) => (j === i ? t : t + area(b, o.halo) + area(b, o.at[pins[j].side])), 0) + SIDES.indexOf(s) * 0.01;
  };
  pins.forEach((p) => (p.side = "below"));
  for (let pass = 0; pass < 10; pass++) {
    let moved = false;
    pins.forEach((p, i) => {
      const best = SIDES.reduce((a, b) => (cost(i, b) < cost(i, a) ? b : a), p.side);
      if (best !== p.side) { p.side = best; moved = true; }
    });
    if (!moved) break;
  }
}
