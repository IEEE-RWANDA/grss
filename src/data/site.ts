import eventsData from "./events.json";
import teamData from "./team.json";
// Central content file for the IEEE GRSS Rwanda Chapter website.
// Chapter members: update events, team, and contact info here — no need to
// touch the page components.

export type EventItem = {
  title: string;
  date: string; // ISO date, e.g. "2026-08-15"
  location: string;
  description: string;
  image?: string; // optional path under /public, e.g. "/events/workshop.jpg"
  registrationUrl?: string;
  past?: boolean;
};

export type TeamMember = {
  name: string;
  role: string;
  affiliation: string;
  photo?: string; // path under /public, e.g. "/team/jane.jpg"
  linkedin?: string;
};

export const site = {
  name: "IEEE GRSS Rwanda Chapter",
  // Chapter in formation under the IEEE Rwanda Subsection, Kigali.
  fullName: "IEEE GRSS Rwanda Chapter",
  email: "grss.rwanda@ieee.org", // TODO: confirm official chapter email
  city: "Kigali, Rwanda",
  host: "Carnegie Mellon University Africa, Kigali",
  social: {
    linkedin: "", // TODO: add GRSS Rwanda page when created
    twitter: "",
    instagram: "",
  },
};

export const events: EventItem[] = eventsData as EventItem[];

// TODO: replace with the actual executive committee once the chapter is
// formally established and officers are confirmed.
export const team: TeamMember[] = teamData as TeamMember[];
