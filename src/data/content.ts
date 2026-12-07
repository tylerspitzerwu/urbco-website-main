// Homepage + shared content. photo: null = grey placeholder.

// focus: which part of the photo stays in frame when it's cropped, as a CSS object-position
// ("center 20%" keeps more of the top). Defaults to the center.
export type Shot = { when: string; place: string; photo: string | null; focus?: string };

// Photos the homepage frame steps through.
export const heroShots: Shot[] = [
  { when: "URB Consulting", place: "The team", photo: "/images/URB_heroshot.JPG", focus: "center 18%" },
  { when: "NYC trek · Fall 2026", place: "Madison Energy, New York", photo: "/images/nyc-rooftop-f26.jpg", focus: "center 70%" },
  { when: "Fall 2025", place: "JPMorganChase HQ, New York", photo: "/images/jpmcf25.jpeg" },
  { when: "Fall 2025", place: "Newlab, Brooklyn", photo: "/images/newlabf25.jpeg" },
  { when: "Fall 2026", place: "Hack the Lease", photo: null },
  { when: "Winter 2025", place: "Newlab, Detroit", photo: "/images/IMG_0545.JPG" },
];

export const pillars = [
  { title: "Client projects", body: "A semester on a real client team: go-to-market, web and app builds, product strategy, data, UX, policy research, and market entry." },
  { title: "Professional development", body: "Treks and speaker events with leading companies in consulting and tech, planned so you learn as much as possible." },
  { title: "Analyst training", body: "Resume building, communication, decks, and the professional skills you'll use in your first internship." },
  { title: "Community", body: "We prioritize our community above all else. Join URB and meet your new best friends!" },
];

export const nycTrek2026 = ["Throne Labs", "FTI Consulting", "Madison Energy Infrastructure", "Baringa", "Adobe", "Uber"];

export const trekCards: Shot[] = [
  { when: "Fall 2025", place: "JPMorganChase HQ, NYC", photo: "/images/jpmcf25.jpeg" },
  { when: "Fall 2026", place: "Baringa, NYC", photo: "/images/baringa-f26.jpg" },
  { when: "Fall 2026", place: "Madison Energy, NYC", photo: "/images/nyc-rooftop-f26.jpg" },
];

export const community = ["/images/pic1.jpeg", "/images/pic2.jpeg", "/images/pic3.jpeg", "/images/pic4.jpeg", "/images/pic5.jpeg", "/images/pic6.JPEG"];

export const testimonials = [
  {
    quote:
      "URB gave me the confidence to lead a team of people with completely different strengths and approaches, and to genuinely value what each of them brought to the table. That independence carried straight into my first internship, where I could take ownership of my work from day one.",
    name: "Julia Rogers",
    detail: "Economics and Political Science, 2030",
    photo: "/images/about_pics/headshots/julia.jpg",
  },
  {
    quote:
      "URB's culture of kindness paired with high expectations makes it the best filter for meeting genuinely interesting, capable people. Some of my closest friends at Michigan came from my project team. Joining URB has been nothing but a win.",
    name: "Henry Parker",
    detail: "Urban Technology, 2029",
    photo: "/images/about_pics/headshots/henry.png",
  },
];

// "Where we've been" from today's site. Logos live in logos.ts (grey silhouettes that show their real colors on hover).
export const companies = [
  "Microsoft", "Bank of America", "Adobe", "Accenture", "Baringa", "FTI Consulting", "Datadog",
  "Colliers", "Lucid", "Coinbase", "SMBC", "KPMG", "McKinsey", "Tesla",
  "Ally", "UBS", "McDonald's", "Qualcomm", "AECOM", "Southwest", "Brookfield",
  "Brookings", "Hanbury", "GM", "Amazon", "Dick's", "Intuit",
];

export const hackTheLease = {
  when: "November 2026",
  photo: null as string | null,
  body:
    "URB's hackathon, sponsored by student housing firm Hackberry Lane and run with the Michigan Real Estate Club. 18 teams from across the university built platforms for a real student housing problem and competed for a $3,000 prize in front of industry judges.",
};

export const services = [
  {
    name: "Strategy",
    head: "Go-to-market, market entry, and pricing.",
    gets: ["Market sizing and competitive landscape", "A go-to-market or market-entry plan", "Pricing options with a financial model", "A final deck and presentation"],
    projectId: "multifamily-solar",
  },
  {
    name: "Software",
    head: "Web platforms, maps, and internal tools.",
    gets: ["A working web tool your team can use", "Source code and documentation", "UX research behind the design"],
    projectId: "detroit-sustainability-map",
  },
  {
    name: "Research",
    head: "Users, stakeholders, and policy.",
    gets: ["User or stakeholder interviews", "Segmentation and key insights", "A policy or regulation scan", "Recommendations you can act on"],
    projectId: "air-quality-market-entry",
  },
  {
    name: "Design",
    head: "UX research to clickable prototype.",
    gets: ["User research and journey maps", "Wireframes and a clickable prototype", "A design handoff your engineers can build from"],
    projectId: "ebike-app-ux",
  },
];

export const phases = [
  { weeks: "Start", name: "Scope", body: "A kickoff call to agree on the question, the deliverables, and what success looks like." },
  { weeks: "Early", name: "Research", body: "Interviews, market and policy research, and data gathering, with a midpoint check-in." },
  { weeks: "Middle", name: "Build", body: "Models, prototypes, code, and recommendations, reviewed with you along the way." },
  { weeks: "End", name: "Deliver", body: "A final presentation and a full handoff of everything the team built." },
];

export const clientAsks = [
  "One point of contact for the semester",
  "Regular short check-in calls with the team",
  "Access to the data or people the team needs",
  "Time for a final presentation",
];
