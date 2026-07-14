// Centralized content for the portfolio. Keeping copy and data here
// (instead of hardcoding inside components) means components stay
// purely presentational and the content can be edited in one place.

export const profile = {
  name: "Anshika Bajpai",
  role: "Frontend Engineer",
  tagline: "I build interfaces the way an engineer builds a bridge: load-tested, documented, meant to last.",
  location: "Remote",
  email: "anshikabajpai608@gmail.com",
  summary:
    "Frontend engineer with a background in structural design thinking — I treat every interface like a spec: define the constraints, draft the schematic, then build to it. Comfortable across the stack, most at home turning ambiguous requirements into components other engineers enjoy reading.",
};

export const skills = [
  { name: "JavaScript / TypeScript", level: 92 },
  { name: "React", level: 95 },
  { name: "CSS / Design Systems", level: 88 },
  { name: "Node.js", level: 78 },
  { name: "Testing (Jest/RTL)", level: 74 },
  { name: "Accessibility (WCAG)", level: 81 },
];

export const projects = [
  {
    id: "proj-01",
    code: "P-01",
    title: "Ledgerline",
    description:
      "A budgeting app with a spreadsheet-grade entry grid and real-time sync across devices.",
    stack: ["React", "Node.js", "PostgreSQL"],
    link: "#",
  },
  {
    id: "proj-02",
    code: "P-02",
    title: "Fieldnote",
    description:
      "Offline-first note taking for researchers, with tag-based retrieval and versioned edits.",
    stack: ["React", "IndexedDB", "Service Workers"],
    link: "#",
  },
  {
    id: "proj-03",
    code: "P-03",
    title: "Switchboard",
    description:
      "An internal admin console for routing support tickets, built for a 40-person ops team.",
    stack: ["React", "GraphQL", "Express"],
    link: "#",
  },
];

export const education = [
  {
    id: "edu-01",
    period: "2016 — 2020",
    school: "State University of Technology",
    credential: "B.S. in Computer Science",
    detail: "Focus on human-computer interaction and distributed systems.",
  },
  {
    id: "edu-02",
    period: "2020 — 2021",
    school: "Coding Bridge Academy",
    credential: "Full-Stack Web Development, Certificate",
    detail: "Intensive program covering modern JavaScript frameworks and backend services.",
  },
];

export const certificates = [
  {
    id: "cert-01",
    year: "2024",
    title: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
  },
  {
    id: "cert-02",
    year: "2023",
    title: "Professional Frontend Engineer",
    issuer: "Meta (Coursera)",
  },
  {
    id: "cert-03",
    year: "2022",
    title: "Accessibility Specialist",
    issuer: "IAAP",
  },
];
