// Homepage cards and navigation. Case-study content lives in each route.
export const caseStudyPasscodesEnabled =
  process.env.NEXT_PUBLIC_PORTFOLIO_PASSCODES_ENABLED !== "false";

export type Project = {
  slug: string;
  title: string;
  navDescription: string;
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
    navDescription: "Federal Student Aid chatbot",
    registered: true,
    client: "StudentAid.gov Project",
    tagline:
      "Federal Student Aid’s chatbot helps more than 10,000 people a day find answers about the FAFSA form, loan repayment, and forgiveness.",
    tags: ["Lead UX/UI Design", "UX Research", "AI", "Figma Component Library"],
    image: "/work/aidan-cover.webp",
    nda: true,
    featured: true,
  },
  {
    slug: "sa-gov",
    title: "StudentAid.gov",
    navDescription: "Financial aid dashboard",
    client: "StudentAid.gov Project",
    tagline:
      "More than 40 million people use the dashboard to check their financial aid, track applications, and manage loans.",
    tags: ["Lead UX/UI Design", "Workshop Facilitation", "UX Research"],
    image: "/work/dashboard-cover.webp",
    nda: true,
    protected: caseStudyPasscodesEnabled,
    featured: true,
  },
  {
    slug: "global-relight",
    title: "Global4Sight",
    navDescription: "Intelligence research tool",
    registered: true,
    client: "Booz Allen Project",
    tagline:
      "Department of Defense teams use Global4Sight to organize sources, standardize citations, and assemble source packets automatically.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development"],
    image: "/work/global4sight-cover.webp",
    nda: true,
    protected: caseStudyPasscodesEnabled,
    featured: true,
  },
  {
    slug: "opas-portal",
    title: "OPAS Portal",
    navDescription: "Workflow automation for DOJ",
    client: "U.S. Government Project",
    tagline:
      "This Department of Justice application supports more than 30 workflows for over 5,000 daily users.",
    tags: ["Lead UX/UI Design", "UX Research", "Front-End Development", "Usability Testing"],
    image: "/work/opas-cover.webp",
    nda: true,
    protected: caseStudyPasscodesEnabled,
    featured: true,
  },
  {
    slug: "confloe",
    title: "Coinfloe",
    navDescription: "Digital asset tracker",
    client: "A Digital Asset Project",
    tagline:
      "Coinfloe brings data from several services into one dashboard for people new to cryptocurrency.",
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
