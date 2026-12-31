const experienceStart = new Date("2018-02-01");
export const experienceStartLabel = String(experienceStart.getUTCFullYear());

export function yearsOfExperience(today: Date) {
  const [month, , year] = today
    .toLocaleDateString("en-US", { timeZone: "America/New_York" })
    .split("/")
    .map(Number);
  const months = (year - experienceStart.getUTCFullYear()) * 12 + (month - 1) - experienceStart.getUTCMonth();
  return Math.max(0, Math.floor(months / 6)) / 2;
}

export const clearances = [
  { name: "Top Secret with SCI Eligibility", detail: "Active / Sponsored by DoD / Reinvestigated Summer 2023" },
  { name: "Public Trust", detail: "Active / Sponsored by ED / Investigated Winter 2023" },
];

export type ExperienceEntry = {
  period: string;
  name: string;
  detail: string;
  note?: string;
};

export const employment: ExperienceEntry[] = [
  { period: "2022–Present", name: "Deloitte", detail: "Studio Senior", note: "UX design and front-end development for federal and state agencies" },
  { period: "2018–2022", name: "Booz Allen Hamilton", detail: "Staff Technologist", note: "Federal consulting and internal product design" },
  { period: "May–Aug 2017", name: "NGA", detail: "Web Design Internship", note: "Data ingestion tool for the National Geospatial-Intelligence Agency" },
];

export const clients: ExperienceEntry[] = [
  { period: "2025–Present", name: "FDIC", detail: "Lead UX Designer and Front-End Engineer", note: "AI solutions and application development" },
  { period: "2022–2025", name: "Department of Education / FSA", detail: "Lead UX Interaction Designer", note: "StudentAid.gov dashboard, Aidan, and the FAFSA form" },
  { period: "2022", name: "State of Texas", detail: "Front-End Developer", note: "Data visualization application" },
  { period: "2022", name: "U.S. Army", detail: "UX Designer", note: "Classified web application" },
  { period: "2021–2022", name: "Booz Allen Hamilton", detail: "Lead UX Designer", note: "Global4Sight intelligence research platform" },
  { period: "2020–2021", name: "DIA", detail: "Lead UX Designer", note: "Classified geospatial applications" },
  { period: "2018–2020", name: "FBI / DOJ", detail: "Lead UX Designer", note: "Internal workflow and process automation" },
];
