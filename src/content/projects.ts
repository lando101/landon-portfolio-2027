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
      "Federal Student Aid’s AI chatbot helps more than 10,000 people each day find answers to common student aid questions.",
    tags: ["Lead UX/UI Design", "UX Research", "AI", "Figma Component Library"],
    image: "/work/aidan-cover.webp",
    nda: true,
    featured: true,
  },
  {
    slug: "sa-gov",
    title: "StudentAid.gov",
    client: "StudentAid.gov Project",
    tagline:
      "The signed-in homepage gives more than 40 million users a central place to manage their federal student aid.",
    tags: ["Lead UX/UI Design", "Workshop Facilitation", "UX Research"],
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
      "This Department of Defense application helps users organize sources, standardize citations, and automate source packets.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development"],
    image: "/work/global4sight-cover.webp",
    nda: true,
    protected: true,
  },
  {
    slug: "opas-portal",
    title: "OPAS Portal",
    client: "U.S. Government Project",
    tagline:
      "This Department of Justice application supports more than 30 workflows and serves over 5,000 users daily.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development", "Usability Testing"],
    image: "/work/opas-cover.webp",
    nda: true,
    protected: true,
    featured: true,
  },
  {
    slug: "confloe",
    title: "Coinfloe",
    client: "Cryptocurrency Project",
    tagline:
      "This cryptocurrency dashboard brings data from multiple services together in a beginner-friendly interface.",
    tags: ["UX/UI Design", "API Development", "Front-End Development"],
    image: "/work/coinfloe-cover.webp",
    featured: true,
  },
];

export function findProjectByPath(path?: string) {
  return projects.find((project) => projectPath(project.slug) === path);
}

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function projectUnlockHref(slug: string) {
  return `/unlock?next=${encodeURIComponent(projectPath(slug))}`;
}
