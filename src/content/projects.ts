/**
 * Slim index used by the home grid and the password guard.
 * Case-study content lives in each project's own page file
 * (src/app/projects/<slug>/page.tsx) as JSX, not here.
 */
export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  tags: string[];
  /** Grouped under the home grid: civic work leads, then everything else. */
  category: "Civic & public service" | "Other work";
  /** 16:9 cover art in /public/work. */
  image: string;
  /** When true, the project page requires the portfolio password to view. */
  protected: boolean;
};

export const projects: Project[] = [
  {
    slug: "aidan",
    title: "Aidan",
    tagline:
      "An AI assistant that helps citizens navigate government benefits without the paperwork maze.",
    year: "2025",
    role: "Lead UX Designer",
    tags: ["AI", "User Research", "Accessibility"],
    category: "Civic & public service",
    image: "/work/aidan.svg",
    protected: false,
  },
  {
    slug: "sa-gov",
    title: "SA-gw Dashboard",
    tagline:
      "A service-gateway dashboard that makes agency performance visible to the people who run it.",
    year: "2024",
    role: "UX Designer",
    tags: ["Dashboards", "Data Viz", "Government"],
    category: "Civic & public service",
    image: "/work/sa-gov.svg",
    protected: true,
  },
  {
    slug: "opas-portal",
    title: "OPAS Portal",
    tagline:
      "A portal that connects older adults and their families to local care services in three clicks.",
    year: "2023",
    role: "Senior UX Designer",
    tags: ["Service Design", "Government", "Accessibility"],
    category: "Civic & public service",
    image: "/work/opas-portal.svg",
    protected: true,
  },
  {
    slug: "global-relight",
    title: "GlobalRelight",
    tagline:
      "A storytelling platform that turns clean-energy program data into stories communities act on.",
    year: "2023",
    role: "UX Designer",
    tags: ["Web Design", "Storytelling", "Sustainability"],
    category: "Other work",
    image: "/work/global-relight.svg",
    protected: false,
  },
  {
    slug: "confloe",
    title: "Confloe",
    tagline:
      "A plant-care companion that keeps houseplants alive with gentle, timely nudges.",
    year: "2022",
    role: "Product Designer",
    tags: ["Mobile", "Consumer", "Onboarding"],
    category: "Other work",
    image: "/work/confloe.svg",
    protected: false,
  },
];