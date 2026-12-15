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
    protected: false,
    sections: [
      {
        heading: "Overview",
        body: [
          "Aidan is a conversational assistant that walks residents through benefit eligibility, required documents, and application status — in plain language.",
          "This is placeholder case-study content. The full write-up will cover research, conversation design, and accessibility decisions.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Residents gave up on applications mid-process because the rules were buried in dense PDFs and the help lines were hard to reach.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Interviews with residents and caseworkers, journey mapping of the benefit funnel, and iterative testing of conversation flows with real eligibility scenarios.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Placeholder outcome: completed applications rose and support contacts fell after launch. Real metrics will land here.",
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
    protected: true,
    sections: [
      {
        heading: "Overview",
        body: [
          "A single view of service-level metrics for state agencies, designed for staff who live in the tool all day.",
          "Placeholder content — detailed case study coming later.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Teams reconciled performance from five different spreadsheets every week, and nobody trusted the numbers.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Contextual inquiry with agency staff, card sorting for metric grouping, and prototype tests of alert and trend patterns.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Placeholder outcome: weekly reporting time cut dramatically. Real numbers will land here.",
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
    protected: false,
    sections: [
      {
        heading: "Overview",
        body: [
          "GlobalRelight pairs program data with human stories so funders and community partners see impact, not just rows.",
          "Placeholder content — full case study coming later.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Impact reports stalled in PDF annexes; partners couldn't see where funding actually landed.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Workshops with program leads, narrative structure prototyping, and readability testing with non-expert reviewers.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Placeholder outcome: partners renewed programs faster with the new reporting flow.",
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
    protected: true,
    sections: [
      {
        heading: "Overview",
        body: [
          "OPAS helps older adults find adult protective and support services, with language options and large-type design throughout.",
          "Placeholder content — full case study coming later.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Families in crisis hit a phone tree and a PDF directory with no way to check eligibility or status.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Field research with social workers, accessibility audits, and task-based testing with older adults.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Placeholder outcome: service connections completed online grew after launch.",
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
    protected: false,
    sections: [
      {
        heading: "Overview",
        body: [
          "Confloe learns each plant's needs and sends reminders that feel helpful, not nagging.",
          "Placeholder content — full case study coming later.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "Plant apps drown owners in generic advice; people wanted answers for *their* pothos, right now.",
        ],
      },
      {
        heading: "Process",
        body: [
          "Diary studies with new plant parents, reminder-tone testing, and onboarding experiments.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Placeholder outcome: better week-4 plant survival in beta cohort.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}