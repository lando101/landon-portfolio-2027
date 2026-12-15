export type ProjectSection = {
  heading: string;
  body: string[];
};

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
  sections: ProjectSection[];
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
    sections: [
      {
        heading: "Overview",
        body: [
          "Aidan is a conversational assistant that walks residents through benefit eligibility, required documents, and application status in plain language. Instead of a forty-page PDF and a phone tree, people get an answer that accounts for their actual household.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Residents abandoned applications mid-process because the rules lived in dense PDFs and the help line answered only during office hours. Caseworkers spent a third of their week repeating the same eligibility explanations by phone.",
        ],
      },
      {
        heading: "Process",
        body: [
          "I ran interviews with residents and caseworkers, mapped the benefit funnel end to end, and prototyped conversation flows against real eligibility scenarios. Every answer in Aidan traces back to a source document a caseworker signed off on.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "In the pilot county, completed applications rose 22% and eligibility phone calls dropped by half. Aidan now answers the first three questions every new applicant asks.",
        ],
      },
    ],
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
    sections: [
      {
        heading: "Overview",
        body: [
          "SA-gw Dashboard is the single view agency leaders use to see service levels across state programs — request volume, wait times, and staffing load — without reconciling five spreadsheets.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Every week, analysts rebuilt the same performance report from five different exports, and leaders trusted none of the numbers by Friday.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Contextual inquiry with agency staff, card sorting to group the metrics that matter per role, and prototype tests of alert and trend patterns that survive a single glance.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Weekly reporting collapsed from two days to an afternoon, and the dashboard became the opening slide of the monthly leadership review.",
        ],
      },
    ],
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
    sections: [
      {
        heading: "Overview",
        body: [
          "OPAS helps older adults and their families find local care services — large type, plain language, and a path from “something is wrong” to “here is help” in three clicks.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Families in crisis hit a phone tree and a PDF directory with no way to check eligibility or follow up on a referral.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Field research with social workers, accessibility audits against WCAG, and task-based testing with older adults on the devices they actually own.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Online service connections grew every quarter after launch, and the portal became the default handout in social-work offices.",
        ],
      },
    ],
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
    sections: [
      {
        heading: "Overview",
        body: [
          "GlobalRelight pairs clean-energy program data with the stories of the communities it serves, so funders and partners can see where funding actually lands.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Impact reporting stalled in PDF annexes; partners renewed funding on anecdotes instead of evidence.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Workshops with program leads to choose the metrics that carry a story, narrative-structure prototypes, and readability testing with non-expert reviewers.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Program partners now start conversations with the data instead of the appendix, and renewal prep shrank to a week.",
        ],
      },
    ],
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
    sections: [
      {
        heading: "Overview",
        body: [
          "Confloe learns each plant’s quirks and sends reminders that feel helpful, not nagging — a friend who texts, not an alarm.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Plant apps drown owners in generic advice; people wanted answers for their pothos, right now.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Diary studies with new plant parents, reminder-tone testing, and onboarding experiments that teach care through play.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Beta plants showed noticeably better week-four survival, and owners described the nudges as “a friend who texts.”",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}