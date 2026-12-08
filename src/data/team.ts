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

// Current semester's project teams. The first member is the PM; for analysts, role is their major.
export const teamsTerm = "Fall 2026";
export const teams: Team[] = [
  {
    client: "Urban Solar",
    blurb: null,
    members: [
      { name: "Ethan Sapp", role: "Project Manager", photo: "/images/about_pics/headshots/ethan.jpg" },
      { name: "Henry Parker", role: "Urban Technology", photo: "/images/about_pics/headshots/henry.png" },
      { name: "Julia Rogers", role: "Economics", photo: "/images/about_pics/headshots/julia.jpg" },
      { name: "Skylar Vanhecke", role: "Physics" },
      { name: "Richard Geng", role: "Computer Science" },
    ],
  },
  {
    client: "Throne Labs",
    blurb: null,
    members: [
      { name: "Yoshi Sarkar", role: "Project Manager", photo: "/images/about_pics/headshots/yoshi.jpg" },
      { name: "Amy Mei", role: "Economics" },
      { name: "Shivani Angadi", role: "IOE" },
      { name: "Ashu Mathiyazhagan", role: "Business" },
      { name: "Akaash Ejantkar", role: "Economics" },
      { name: "Julian Deines", role: "Civil Engineering" },
    ],
  },
  {
    client: "Adobe",
    blurb: null,
    members: [
      { name: "Charles Agnew", role: "Project Manager", photo: "/images/about_pics/headshots/charles.jpg" },
      { name: "Jared Meryn", role: "Economics + IA" },
      { name: "Reese Atwater", role: "Economics" },
      { name: "Tyler Endres", role: "Business" },
      { name: "Kate Dudnick", role: "Data Science" },
      { name: "Hayden Beaver", role: "Business" },
    ],
  },
  {
    client: "Chip Motors",
    blurb: null,
    members: [
      { name: "Raj Dixit", role: "Project Manager" },
      { name: "Natalie Beckman", role: "Economics", photo: "/images/about_pics/headshots/natalie.jpg" },
      { name: "Marek Alent", role: "Business" },
      { name: "Gigi Ritter", role: "Computer Science", photo: "/images/about_pics/headshots/giselle.jpg" },
      { name: "Ritvik Goyal", role: "Computer Engineering" },
    ],
  },
  {
    client: "World Economic Forum",
    blurb: null,
    members: [
      { name: "Alexa Kahn", role: "Project Manager", photo: "/images/about_pics/headshots/alexa.jpg" },
      { name: "Alira Walker", role: "Math" },
      { name: "Everett Wang", role: "Political Science + Data Science" },
      { name: "Ishan Patel", role: "Undeclared Engineering" },
      { name: "Shaurya Sharma", role: "Computer Science" },
    ],
  },
  {
    client: "SpaceLab / ULI",
    blurb: null,
    members: [
      { name: "Sofia Boussouf", role: "Project Manager" },
      { name: "Analu Jahi", role: "Urban Technology" },
      { name: "Kate Liechty", role: "Urban Technology" },
      { name: "Charlie Zast", role: "Urban Technology" },
      { name: "Gianna Gentile", role: "Actuarial Mathematics" },
      { name: "Ryan Panepucci", role: "Economics + Statistics" },
    ],
  },
];
