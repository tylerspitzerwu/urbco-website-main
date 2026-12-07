// Every client project. Order = order on the Projects page.
// `featured` puts a project in the Projects page stack and the homepage list (lower = first).
// lat/lng place the pin on the map automatically.

export type Domain = "Mobility" | "Real Estate" | "Energy" | "AEC" | "Government" | "Public Tech";

export type Project = {
  id: string;
  partner: string;
  /** Partner's website. null = no live site; the name shows without a link. */
  partnerUrl: string | null;
  domain: Domain;
  city: string;
  lat: number;
  lng: number;
  title: string;
  short: string;
  description: string;
  tags: string[];
  featured?: number;
  image?: string | null; // deliverable screenshot; null = grey placeholder
  /** Client logo, e.g. "/images/clients/fram.svg". Without one, the Partner page shows the name as a wordmark. */
  logo?: string | null;
};

export const domains: Domain[] = ["Mobility", "Real Estate", "Energy", "AEC", "Government", "Public Tech"];

const DETROIT = { city: "Detroit, MI", lat: 42.3314, lng: -83.0458 };
const NYC = { city: "New York City, NY", lat: 40.7128, lng: -74.006 };

export const projects: Project[] = [
  {
    id: "adu-market-entry",
    partner: "DroneDeploy",
    partnerUrl: "https://www.dronedeploy.com",
    domain: "AEC",
    city: "San Francisco, CA", lat: 37.7749, lng: -122.4194,
    title: "ADU Market-Entry GTM Strategy",
    short: "ADU market-entry strategy for California",
    description:
      "Conducted policy research and developed a go-to-market strategy for DroneDeploy's entry into California's accessory dwelling unit market.",
    tags: ["GTM", "Market Research", "Housing Policy"],
    featured: 1,
  },
  {
    id: "detroit-sustainability-map",
    logo: "/images/clients/detroit.svg",
    partner: "City of Detroit",
    partnerUrl: "https://detroitmi.gov/government/mayors-office/office-sustainability",
    domain: "Government",
    ...DETROIT,
    title: "Sustainability Resources Map",
    short: "Sustainability map for the Office of Sustainability",
    description:
      "Built a web-based sustainability resource map and developed community outreach recommendations to help Detroit residents live more sustainably.",
    tags: ["Web Development", "Community Outreach", "Sustainability"],
    featured: 2,
  },
  {
    id: "on-chain-real-estate-gtm",
    partner: "40 Acres",
    partnerUrl: "https://www.40acresapp.com",
    domain: "Real Estate",
    ...DETROIT,
    title: "On-Chain Real Estate GTM Strategy",
    short: "Go-to-market for on-chain community real estate",
    description:
      "Built a ground-up go-to-market strategy, conducted policy research, and positioned 40 Acres' community real estate ownership platform.",
    tags: ["GTM", "Policy Research", "Market Positioning"],
    featured: 3,
  },
  {
    id: "ebike-app-ux",
    logo: "/images/clients/clip.svg",
    partner: "CLIP",
    partnerUrl: "https://clip.bike",
    domain: "Mobility",
    ...NYC,
    title: "E-Bike Attachment App UX Research",
    short: "App design for a portable e-bike upgrade",
    description:
      "Conducted UX research and designed a mobile app integrating the hardware and software experience for CLIP's portable e-bike upgrade.",
    tags: ["UX Research", "Product Design"],
    featured: 4,
  },
  {
    id: "campus-planning-platform",
    partner: "Hanbury",
    partnerUrl: "https://hanbury.design",
    domain: "AEC",
    city: "Norfolk, VA", lat: 36.8508, lng: -76.2859,
    title: "Digital Campus Planning Platform",
    short: "Digital campus planning platform",
    description:
      "Conducted UX research and built a web platform that digitized part of Hanbury's campus planning process.",
    tags: ["UX Research", "Web Development", "Campus Planning"],
    featured: 5,
  },
  {
    id: "infrastructure-resilience-pricing",
    partner: "Mira Intel",
    partnerUrl: "https://miraintel.com",
    domain: "Real Estate",
    ...NYC,
    title: "Infrastructure Resilience Pricing Strategy",
    short: "Pricing for drone-based infrastructure resilience",
    description:
      "Built a tiered pricing strategy and financial model for Mira Intel's drone-based infrastructure resilience platform.",
    tags: ["Financial Modeling", "Pricing Strategy"],
  },
  {
    id: "multifamily-solar",
    logo: "/images/clients/fram.png",
    partner: "Fram Energy",
    partnerUrl: "https://www.framenergy.com",
    domain: "Energy",
    city: "Los Angeles, CA", lat: 34.0522, lng: -118.2437,
    title: "Multifamily Solar Market Entry",
    short: "Multifamily solar market entry",
    description:
      "Developed a go-to-market strategy for Fram Energy's solar billing software to enter California's multifamily real estate market.",
    tags: ["GTM", "Market Entry", "Multifamily Solar"],
  },
  {
    id: "ann-arbor-resource-map",
    partner: "City of Ann Arbor",
    partnerUrl: "https://www.a2gov.org/sustainability-innovations-home/",
    domain: "Government",
    city: "Ann Arbor, MI", lat: 42.2808, lng: -83.743,
    title: "Municipal Sustainability Resource Map",
    short: "Sustainability resource map",
    description:
      "Designed and built a web-based map that helps Ann Arbor residents discover local sustainability resources.",
    tags: ["Web Development", "GIS", "Government"],
  },
  {
    id: "air-quality-market-entry",
    logo: "/images/clients/justair.svg",
    partner: "JustAir",
    partnerUrl: "https://www.justair.co",
    domain: "Public Tech",
    ...DETROIT,
    title: "Air Quality Awareness & Market Entry",
    short: "Air quality awareness and market entry",
    description:
      "Led user segmentation, product strategy, and market-entry planning for JustAir's expansion across Wayne County.",
    tags: ["User Research", "Product Strategy", "Market Entry"],
  },
  {
    id: "battery-safety-stakeholder-strategy",
    partner: "ESSPI",
    partnerUrl: "https://esspi.com",
    domain: "Energy",
    ...DETROIT,
    title: "Battery Safety Stakeholder Strategy",
    short: "Battery safety stakeholder strategy",
    description:
      "Conducted stakeholder research and developed a marketing strategy to support ESSPI's collaboration with university partners.",
    tags: ["Stakeholder Research", "Marketing Strategy"],
  },
  {
    id: "campus-gtm",
    partner: "CLIP",
    partnerUrl: "https://clip.bike",
    domain: "Mobility",
    ...NYC,
    title: "Campus Market GTM Strategy",
    short: "Campus go-to-market strategy",
    description:
      "Conducted user research and developed a go-to-market strategy for bringing CLIP's e-bike upgrade to college students.",
    tags: ["User Research", "GTM"],
  },
  {
    id: "civic-engagement-app",
    partner: "Politics on the Go",
    partnerUrl: null, // politicsonthego.info stopped resolving (Dec 2026)
    domain: "Public Tech",
    ...DETROIT,
    title: "Civic Engagement App UX Research",
    short: "Civic engagement app",
    description:
      "Led UX research and designed an app that makes political information more accessible and helps students stay informed.",
    tags: ["UX Research", "Civic Tech"],
  },
];

export const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

// Clients shown in rotating logo strips (current clients included).
export const clientNames = [
  "DroneDeploy", "City of Detroit", "Throne Labs", "40 Acres", "Hanbury", "City of Ann Arbor",
  "ESSPI", "CLIP", "JustAir", "Mira Intel", "Fram Energy", "Politics on the Go",
];
