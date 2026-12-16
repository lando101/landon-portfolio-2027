// Homepage cards and navigation. Case-study content lives in each route.
export type Project = {
  slug: string;
  title: string;
  registered?: boolean;
  client: string;
  tagline: string;
  tags: string[];
  image: string;
  nda?: boolean;
  protected?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "aidan",
    title: "Aidan",
    registered: true,
    client: "StudentAid.gov Project",
    tagline:
      "Federal Student Aid’s AI chatbot helps more than 10,000 people each day with common student aid questions.",
    tags: ["Lead UX/UI Design", "UX Research", "AI", "Figma Library"],
    image: "/work/aidan-cover.webp",
    nda: true,
    featured: true,
  },
  {
    slug: "sa-gov",
    title: "SA.gov Dashboard",
    client: "StudentAid.gov Project",
    tagline:
      "The signed-in homepage for more than 40 million StudentAid.gov users, giving them a starting point for managing their federal student aid.",
    tags: ["Lead UI/UX Design", "Brainstorming / Facilitation", "UX Research"],
    image: "/work/dashboard-cover.webp",
    nda: true,
    protected: true,
    featured: true,
  },
  {
    slug: "global-relight",
    title: "Global4Sight",
    registered: true,
    client: "Booz Allen Project",
    tagline:
      "A DoD application for organizing sources, standardizing citations, and automating source packets.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development"],
    image: "/work/global4sight-cover.webp",
    nda: true,
  },
  {
    slug: "opas-portal",
    title: "OPAS Portal",
    client: "U.S. Government Project",
    tagline:
      "A Department of Justice application that supports more than 30 workflows and serves over 5,000 daily users.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development", "Usability Testing"],
    image: "/work/opas-cover.webp",
    nda: true,
    protected: true,
    featured: true,
  },
  {
    slug: "confloe",
    title: "Coinfloe",
    client: "Crypto Currency Project",
    tagline:
      "A beginner-friendly cryptocurrency dashboard that brings data from several services into one place.",
    tags: ["UX/UI Design", "API Development", "Front-End Development"],
    image: "/work/coinfloe-cover.webp",
    featured: true,
  },
];
