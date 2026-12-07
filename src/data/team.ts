// About page. photo: path under /images, or null for a grey placeholder.

export type Person = { name: string | null; role: string; photo?: string | null; linkedin?: string | null };

// Spring 2027 e-board. Headshots: run `scripts/headshot.sh <photo> <firstname>` from site/;
// until a file exists the card shows a grey placeholder.
// List in any order: the page shows the President first, then everyone else by last name.
const board: Person[] = [
  { name: "Yoshi Sarkar", role: "President", photo: "/images/about_pics/headshots/yoshi.jpg", linkedin: "https://www.linkedin.com/in/yoshi-sarkar/" },
  { name: "Charles Agnew", role: "VP Finance", photo: "/images/about_pics/headshots/charles.jpg", linkedin: "https://www.linkedin.com/in/charles-agnew-75bba138a/" },
  { name: "Rahul Boaz", role: "VP External Affairs", photo: "/images/about_pics/headshots/rahul.jpg", linkedin: "https://www.linkedin.com/in/rahulboaz/" },
  { name: "Ethan Sapp", role: "VP Client Relations", photo: "/images/about_pics/headshots/ethan.jpg", linkedin: "https://www.linkedin.com/in/ethansapp/" },
  { name: "Natalie Beckman", role: "VP Community", photo: "/images/about_pics/headshots/natalie.jpg", linkedin: "https://www.linkedin.com/in/natalie-beckman/" },
  { name: "Arunima Vasudev", role: "VP Professional Development", photo: "/images/about_pics/headshots/arunima.jpg", linkedin: "https://www.linkedin.com/in/arunima-vasudev/" },
  { name: "Joyce Kim", role: "VP Marketing", photo: "/images/about_pics/headshots/joyce.jpg", linkedin: "https://www.linkedin.com/in/joyce-kim-341176378/" },
  { name: "Alexa Kahn", role: "VP Recruitment", photo: "/images/about_pics/headshots/alexa.jpg", linkedin: "https://www.linkedin.com/in/alexa-kahn-b19700284/" },
];

const lastName = (p: Person) => (p.name ?? "").split(" ").slice(-1)[0];
export const eboard: Person[] = [...board].sort(
  (a, b) => Number(b.role === "President") - Number(a.role === "President") || lastName(a).localeCompare(lastName(b)),
);

export type Team = { client: string | null; url?: string; blurb: string | null; members: Person[] };

const placeholder = (role: string, n: number): Person[] => Array.from({ length: n }, () => ({ name: null, role }));

// Current semester's project teams. The first member is shown as the lead.
export const teamsTerm = "Fall 2026";
export const teams: Team[] = [
  {
    client: "Urban Solar",
    blurb: null,
    members: [{ name: "Ethan Sapp", role: "Project Manager", photo: "/images/about_pics/headshots/ethan.jpg" }, ...placeholder("Analyst", 4)],
  },
  {
    client: "Throne Labs",
    blurb: null,
    members: [{ name: "Yoshi Sarkar", role: "Project Manager", photo: "/images/about_pics/headshots/yoshi.jpg" }, ...placeholder("Analyst", 4)],
  },
  {
    client: "Adobe",
    blurb: null,
    members: [{ name: "Charles Agnew", role: "Project Manager", photo: "/images/about_pics/headshots/charles.jpg" }, ...placeholder("Analyst", 4)],
  },
  {
    client: "Chip Motors",
    blurb: null,
    members: [{ name: "Raj Dixit", role: "Project Manager" }, ...placeholder("Analyst", 4)],
  },
  {
    client: "World Economic Forum",
    blurb: null,
    members: [{ name: "Alexa Kahn", role: "Project Manager", photo: "/images/about_pics/headshots/alexa.jpg" }, ...placeholder("Analyst", 4)],
  },
  {
    client: null,
    blurb: null,
    members: [{ name: "Sofia Boussouf", role: "Project Manager" }, ...placeholder("Analyst", 4)],
  },
];
