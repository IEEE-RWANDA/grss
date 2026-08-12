import eventsData from "./events.json";
import teamData from "./team.json";
// Central content file for the IEEE GRSS Rwanda website.
// Student leaders: update events, team, and contact info here — no need to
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
  name: "IEEE GRSS Rwanda",
  // Public-facing name; the About page explains the Joint SBC structure.
  fullName: "IEEE Geoscience and Remote Sensing Society Rwanda",
  email: "grss.rwanda@ieee.org", // TODO: confirm official email
  city: "Kigali, Rwanda",
  host: "Carnegie Mellon University Africa, Kigali",
  social: {
    linkedin: "", // TODO: add GRSS Rwanda page when created
    twitter: "",
    instagram: "",
  },
};

export const events: EventItem[] = eventsData as EventItem[];

// TODO: replace with the actual Joint SBC committee once its student leaders
// are confirmed.
export const team: TeamMember[] = teamData as TeamMember[];
