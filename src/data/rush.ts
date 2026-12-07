// The rush line on /join. Event names and descriptions are from the F26 rush.
// date / time / place: null shows a grey placeholder. Set `nextUp` to the index
// of the event to highlight (or null to highlight nothing).

export type RushEvent = {
  name: string;
  date: string | null;
  time: string | null;
  place: string | null;
  description: string;
  optional?: boolean;
  link?: { label: string; href: string };
};

export const rushTerm = "W27";

export const openRush: RushEvent[] = [
  { name: "Festifall North", date: null, time: null, place: null, description: "Come find us roaming Festifall North to learn more about URB!" },
  { name: "Festifall Central", date: null, time: null, place: null, description: "Come to our Festifall table to meet URB members and learn about what we do!" },
  { name: "General Meeting 1 (Hybrid)", date: null, time: null, place: null, description: "Come to a general meeting to learn what URB has planned for the semester and meet a ton of our members. Attending a general meeting in-person is HIGHLY recommended!" },
  { name: "General Meeting 2 (Hybrid)", date: null, time: null, place: null, description: "Final opportunity to meet the team and ask questions before applications close." },
  { name: "Application Due", date: null, time: "11:59pm", place: "urbumich.com/apply", description: "Submit your application before the deadline to be considered for closed rush.", link: { label: "Apply", href: "/apply/" } },
];

export const closedRush: RushEvent[] = [
  { name: "Slideshow Karaoke", date: null, time: null, place: null, description: "Show off your impromptu presentation and collaboration skills!" },
  { name: "Optimization Challenge", date: null, time: null, place: null, description: "Does your team have what it takes to fly? This challenge will push you to solve a fun business problem with fellow rushees." },
  { name: "Speed Dating", date: null, time: null, place: null, description: "Answer a barrage of fun questions from URB members." },
  { name: "Professional Development Event", date: null, time: null, place: null, description: "Work in a group to create and present a solution to a real urban technology problem." },
  { name: "Optional Coffee Chats", date: null, time: "Times vary", place: "Locations vary", description: "An optional opportunity to speak with an URB member ahead of interviews.", optional: true },
  { name: "Interviews", date: null, time: "Times vary", place: "Locations vary", description: "Individual interviews offered to qualified applicants so we can learn as much about you as we can." },
];

// Index across openRush + closedRush (0-based). null = nothing highlighted.
export const nextUp: number | null = 0;

export const majors = [
  "Urban Technology.", "Computer Science.", "Business.", "Industrial and Operations Engineering.",
  "Information Analysis.", "Environment.", "Economics.", "Civil Engineering.", "Mathematics.", "UX Design.",
];
