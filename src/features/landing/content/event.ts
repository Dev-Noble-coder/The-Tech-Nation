/** Everything the page says, in one place. Change copy here, not in components. */

/** The application form. Until there is one, the page says applications open soon. */
// TODO(content): set this to the application form's URL once it exists.
export const applicationUrl: string | null = null;

/** Where newsletter sign-ups go. Until there is one, the form says sign-ups open soon. */
// TODO(api): point this at the newsletter service (e.g. a form endpoint) once there is one.
export const newsletterUrl: string | null = null;

export const firstEvent = {
  label: "Our first programme",
  name: "Student Tech Experience & Mini-Hackathon",
  dates: "4–5 February 2027",
  venue: "Achievers University",
  places: 20,
};

export const pillars = [
  {
    word: "Discover",
    body: "Hear from people building careers in technology, and see what’s possible beyond the classroom.",
  },
  {
    word: "Learn",
    body: "Pick up practical skills through hands-on sessions led by people who do the work every day.",
  },
  {
    word: "Build",
    body: "Team up across disciplines and turn real problems into working solutions.",
  },
];

export type OfferingIcon = "frontend" | "backend" | "design" | "ai";

export const offerings: { icon: OfferingIcon; name: string; body: string }[] = [
  {
    icon: "frontend",
    name: "Frontend Development",
    body: "Build responsive interfaces people can actually use, starting from the basics of React.",
  },
  {
    icon: "backend",
    name: "Backend Development",
    body: "Learn how apps handle data: APIs, databases and what happens on the server.",
  },
  {
    icon: "design",
    name: "UI/UX Design",
    body: "Understand your users, then shape their needs into wireframes and clear interfaces.",
  },
  {
    icon: "ai",
    name: "Building with AI",
    body: "Use AI assistants to write, debug and learn faster — and know where they fall short.",
  },
];

export const days = [
  {
    label: "Day 01",
    title: "Discover & learn",
    points: [
      "Talks from professionals working in global tech",
      "Hands-on frontend, backend and UI/UX workshops",
      "A practical session on building with AI",
      "Form your team and plan your solution",
    ],
  },
  {
    label: "Day 02",
    title: "Build & compete",
    points: [
      "A mini-hackathon on everyday student challenges",
      "Mentor support while you build",
      "Demo your prototype to a panel of judges",
      "Prizes for the top teams, certificates for everyone",
    ],
  },
];

export type TeamIcon = "lead" | "programme" | "tech" | "community" | "design" | "media" | "ops";

/** The organising team. */
// TODO(content): add each person's name and photo once confirmed.
export const team: { role: string; focus: string; icon: TeamIcon }[] = [
  { role: "Founder & Lead Organiser", focus: "Direction and partnerships", icon: "lead" },
  { role: "Programme & Partnerships", focus: "Speakers, mentors and judges", icon: "programme" },
  { role: "Technical Lead", focus: "Lab setup and event-day tech", icon: "tech" },
  { role: "Community Lead", focus: "Socials and participant updates", icon: "community" },
  { role: "Graphics Designer", focus: "Identity, flyers and certificates", icon: "design" },
  { role: "Content & Media", focus: "Photos, video and coverage", icon: "media" },
  { role: "Operations & Logistics", focus: "Venue, registration and timing", icon: "ops" },
];

export const faqs = [
  {
    question: "Who can join?",
    answer:
      "Students from any department. We want a mix of skills and backgrounds, not just people who already code.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No. Sessions are built for beginners and taught through practical exercises. Designers, problem-solvers and curious minds are just as valuable on a team.",
  },
  {
    question: "How many places are there?",
    answer:
      "Our first programme is deliberately small: 20 selected participants, working in four teams of about five.",
  },
  {
    question: "Can we use AI tools?",
    answer:
      "Yes. Just make sure you understand what you build, and can explain and demo it yourself.",
  },
];
