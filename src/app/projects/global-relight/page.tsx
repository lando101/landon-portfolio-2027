import {
  ArrowDownIcon, BinocularsIcon, CheckCircleIcon, CodeIcon, CoffeeIcon, CompassToolIcon, FunnelIcon,
  HardHatIcon, LightbulbIcon, TargetIcon, UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CaseStudyHero, CaseStudyOverview } from "@/components/case-study-intro";
import { RelatedCaseStudies } from "@/components/related-case-studies";
import { projects, projectUnlockHref } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { Artwork, Gallery, InterviewQuote, ScreenLens } from "../case-study-media";
import { DesignTools } from "../design-tools";
import study from "../case-study.module.css";
import hero from "../images/global.png";
import { Survey } from "./survey";
import styles from "./sources.module.css";
import competitors from "./images/competitors.png";
import internalAnalyst from "./images/internal-analyst.png";
import governmentAnalyst from "./images/government-analyst.png";
import productManager from "./images/product-manager.png";
import journey from "./images/journey.png";
import empathy from "./images/empathy.png";
import questions from "./images/questions.png";
import requestFlow from "./images/request-flow.png";
import citationFlow from "./images/citation-flow.png";
import credibilityFlow from "./images/credibility-flow.png";
import sitemap from "./images/sitemap.png";
import sketches from "./images/sketches.png";
import wireframes from "./images/wireframes.png";
import prototype from "./images/prototype.png";
import highFidelity from "./images/high-fidelity.png";
import exploreChanges from "./images/explore-changes.png";
import citationChanges from "./images/citation-changes.png";
import requestChanges from "./images/request-changes.png";

export const instant = false;

export const metadata: Metadata = {
  title: "Global4Sight® | Source discovery and citations",
  robots: { index: false, follow: true },
};

const personas = [
  { image: internalAnalyst, alt: "Marques Hudson, an internal analyst who needs to find new sources and cite them consistently" },
  { image: governmentAnalyst, alt: "Jacqueline Barret, a government analyst who needs up-to-date information about trusted sources" },
  { image: productManager, alt: "Mikayla Foley, a product manager who needs a shared home for project documentation" },
];

const flows = [
  { image: requestFlow, alt: "Requesting a new source, checking for duplicates and tracking a previous request" },
  { image: citationFlow, alt: "Creating a citation, saving it and choosing whether to create another" },
  { image: credibilityFlow, alt: "Searching for a source, opening its profile or requesting a missing source" },
];

const revisions = [
  {
    title: "Explore",
    image: exploreChanges,
    alt: "Explore before and after the header, category navigation and recently added sources changed",
    summary: "Analysts needed to know where they were, whether they were browsing all sources or looking at a single category.",
    changes: [
      "Moved the navigation into a consistent header so it stayed in place across pages.",
      "Used the same categories at the top and bottom of the page.",
      "Added an Explore heading to distinguish the page from a category view.",
      "Added a Recently Added section so returning analysts could spot new sources.",
    ],
  },
  {
    title: "Citations",
    image: citationChanges,
    alt: "Original citation form beside the revised step-by-step form with instructions and recent citations",
    summary: "The first form looked like a long list of requirements. I wanted analysts to see how to get started and what they could do with a finished citation.",
    changes: [
      "Introduced the tool with a Create Citation button and a summary of citation activity.",
      "Grouped the fields into steps and placed a short guide next to the form.",
      "Added a preview of the most recent citation with a way to see the full list.",
    ],
  },
  {
    title: "Source Requests",
    image: requestChanges,
    alt: "Before and after views of the source request form, including possible matches and open requests",
    summary: "If an analyst couldn’t find a publication, they needed a way to ask for it and check what happened next.",
    changes: [
      "Made Create Source Request the main action at the top of the page.",
      "Explained which fields analysts could leave blank and kept potential matches beside the form.",
      "Added Open Requests so analysts could check the status of previous submissions.",
    ],
  },
];

export default async function Global4SightPage() {
  if (!(await isUnlocked())) redirect(projectUnlockHref("global-relight"));

  const project = projects.find(({ slug }) => slug === "global-relight")!;
  return (
    <article id="top" className={`${study.study} ${styles.sources}`}>
      <CaseStudyHero
        project={project}
        subtitle="A Booz Allen Hamilton Project"
        description="Global4Sight helps analysts find credible sources, evaluate them, and create consistent citations for intelligence reports."
        projectLink={{
          label: "Explore Global4Sight",
          href: "https://www.boozallen.com/expertise/products/global4sight-data-driven-intelligence-insights.html",
        }}
        disciplines={["Lead UX / UI Design", "UX Research", "Front-End Development"]}
        image={hero}
        alt="Global4Sight Sources showing the citation tool and a summary of recent activity"
        gradient={["#a9cde9", "#e2effa", "#fafdff"]}
      />
      <CaseStudyOverview
        summary={<p>I led UX design for G4S Sources, an internal application at Booz Allen Hamilton. I interviewed analysts, designed the workflow, and helped build the interface. Analysts could go from researching a publication to creating a citation in the format required by the Defense Intelligence Agency (DIA).</p>}
        facts={[
          { label: "Project Scope", value: "New web application" },
          { label: "Tools", value: <DesignTools /> },
          { label: "Roles", value: "Lead UX/UI designer, UX researcher, front-end developer" },
          { label: "Team", value: (
            <ul className={study.team}>
              <li><CodeIcon size={18} color="#a43cb0" aria-hidden />2 developers</li>
              <li><CompassToolIcon size={18} color="#5955b8" aria-hidden />1 UX designer</li>
              <li><UsersThreeIcon size={18} color="#425dab" aria-hidden />4 stakeholders</li>
              <li><HardHatIcon size={18} color="#976215" aria-hidden />1 product owner</li>
              <li><TargetIcon size={18} color="#137074" aria-hidden />1 scrum master</li>
            </ul>
          ) },
        ]}
      >
        <h2>Challenge</h2>
        <p>When analysts needed to verify a new source, they had to decide for themselves what made it credible. Many went back to <strong>the same handful of publications</strong> they already knew.</p>
        <p>Clients expected a consistent citation format, but <strong>each team had its own process</strong>. Analysts spent time checking formatting by hand, and citations still varied from one report to the next.</p>
        <h3>Business Goals</h3>
        <ol>
          <li>Help analysts discover sources beyond their usual list.</li>
          <li>Reduce the time it takes to create a citation.</li>
          <li>Standardize citations across teams.</li>
          <li>Highlight sources that meet each analyst’s criteria.</li>
        </ol>
      </CaseStudyOverview>

      <section id="discovery" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <BinocularsIcon aria-hidden />
          <h2>01 / Discovery</h2>
          <p>How analysts choose a source</p>
        </header>
        <div className={study.copy}>
          <h3>User Interviews</h3>
          <p>Before I sketched a screen, I asked G4S analysts to walk me through how they chose and cited sources for a report.</p>
          <h4>Key Questions</h4>
          <ul>
            <li>How do you decide whether a source is credible?</li>
            <li>What makes choosing a source difficult?</li>
            <li>How do you create citations today?</li>
            <li>What would make it easier to find and cite a source?</li>
          </ul>
          <h4>Interview Findings</h4>
          <p>One analyst might look for transparency about where a story came from. Another might care most about how quickly a publication reported it. Analysts needed to see the evidence behind a source, not just a recommendation.</p>
          <p>Some analysts built their own citation tools in Excel. Others typed each reference by hand. Both groups had to check their work against the same formatting requirements.</p>
          <InterviewQuote attribution="G4S intelligence analyst, user interview">
            Formatting citations is a mess. It’s a tedious process that takes way too much time.
          </InterviewQuote>
        </div>
        <Survey />
        <div className={study.copy}>
          <h3>Competitive Analysis</h3>
          <p>I compared Crunchbase, OpenCorporates, PitchBook, and Dun &amp; Bradstreet. I looked at what data each service offered, how much it cost, who could use it, and what restrictions applied.</p>
        </div>
        <Artwork src={competitors} narrow alt="Comparison of four data services, including integrations, access restrictions, pricing and intended uses" />
        <div className={study.copy}>
          <h4>What the Services Left Out</h4>
          <p>Most services focused on sales research. They could help someone find a company, but they didn’t address the work of evaluating a publication and citing it in a report. Pricing was also difficult to compare without contacting each provider.</p>
        </div>
      </section>

      <section id="define" className={study.chapter}>
        <header>
          <FunnelIcon aria-hidden />
          <h2>02 / Define</h2>
          <p>Where the work breaks down</p>
        </header>
        <div className={study.copy}>
          <h3>Personas</h3>
          <p>I grouped what I heard into three personas. Internal and government analysts both needed reliable sources, while product managers needed to keep the team’s documentation and citations together.</p>
        </div>
        <Gallery label="Global4Sight personas" items={personas} />
        <div className={study.copy}>
          <h3>User Journey Mapping</h3>
          <p>I mapped how Marques, the internal analyst, would finish a report. He had already collected his sources, but he still had to look up the citation rules, compare examples, and send the finished document to his team for review.</p>
          <h4>Notable Opportunities Identified</h4>
          <ol>
            <li><span>Let analysts <strong>save and manage citations</strong> while working together.</span></li>
            <li><span>Make it easy to <strong>share a citation</strong> with a reviewer.</span></li>
            <li><span>Have the application <strong>apply the DIA format</strong> automatically.</span></li>
            <li><span>Keep citations and supporting documents <strong>in one place</strong>.</span></li>
          </ol>
        </div>
        <Artwork src={journey} narrow alt="Marques’s journey from gathering sources through research, citation formatting, and team review" />
        <div className={study.copy}>
          <h3>Empathy Map</h3>
          <p>I paired what analysts said with what they actually did. Someone who worried about using the wrong format might save several examples for reference, then spend even more time figuring out which one to follow.</p>
        </div>
        <Artwork src={empathy} narrow alt="Empathy map comparing what an analyst says, thinks, does, and feels while creating citations" />
      </section>

      <section id="ideate" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <LightbulbIcon aria-hidden />
          <h2>03 / Ideate</h2>
          <p>From discovery to citation</p>
        </header>
        <div className={study.copy}>
          <h3>How Might We?</h3>
          <p>I turned the research into questions for the team. How might we help someone find a publication they wouldn’t normally use? How might we make a citation faster to create and easier to check?</p>
        </div>
        <Artwork src={questions} narrow alt="Workshop prompts about discovery, citation formatting, source packets, translation and document storage" />
        <hr className={styles.divider} />
        <div className={study.copy}>
          <h3>Flow Diagrams</h3>
          <p>I mapped three tasks: requesting a source, creating a citation, and checking a source’s credibility. Drawing the paths side by side helped me identify the points where an analyst might have to start over.</p>
          <h4>Questions to Resolve</h4>
          <ul>
            <li>How can analysts request a source that isn’t in the catalog?</li>
            <li>What should they see when a search returns no results?</li>
            <li>How quickly can they start the next citation?</li>
            <li>How can we flag a source someone has already requested?</li>
          </ul>
        </div>
        <Gallery label="Analyst task flows" items={flows} />
        <hr className={styles.divider} />
        <div className={study.copy}>
          <h3>Site Map</h3>
          <p>The source profile became the link between the two main tasks. Analysts could find a publication through search or a category, check its profile, and start a citation from there.</p>
        </div>
        <Artwork src={sitemap} narrow alt="Site map linking Explore, filtered lists, categories, source profiles, citations and requests" />
        <hr className={styles.divider} />
        <div className={study.copy}>
          <h3>Hand Sketches</h3>
          <p>I sketched the Explore page alongside the profile and citation form. I wanted browsing to feel open-ended, but the next step to be obvious once an analyst chose a source.</p>
          <h4>Design Priorities</h4>
          <ul className={styles.priorities}>
            <li><CheckCircleIcon aria-hidden />Give analysts several ways to discover a publication.</li>
            <li><CheckCircleIcon aria-hidden />Reuse page layouts as the catalog grows.</li>
            <li><CheckCircleIcon aria-hidden />Make the next action clear at each step.</li>
            <li><CheckCircleIcon aria-hidden />Give the most important information the most space.</li>
          </ul>
        </div>
        <Artwork src={sketches} alt="Early sketches of Explore, source profiles, categories, citations and source requests" />
      </section>

      <section id="prototype" className={study.chapter}>
        <header>
          <CompassToolIcon aria-hidden />
          <h2>04 / Prototype</h2>
          <p>Putting the workflow to the test</p>
        </header>
        <div className={study.copy}>
          <h3>Lo-Fi Wireframes</h3>
          <p>I translated the sketches into wireframes to work out which information belonged on a source card and which details could wait until someone opened the profile.</p>
        </div>
        <Artwork src={wireframes} alt="Low-fidelity wireframes showing the source catalog, search results, profile, and forms" />
        <div className={study.copy}>
          <h3>Lo-Fi Prototype</h3>
          <p>I connected the wireframes to show the developers how an analyst could get to a source from several starting points. The blue paths converge on the profile at the far right, where the analyst can start a citation.</p>
        </div>
        <Artwork src={prototype} alt="Prototype connections from the Explore, category, and list pages to a source profile" />
        <div className={study.copy}>
          <h3>Hi-Fi Wireframes</h3>
          <p>I added publication logos and refined the type and color hierarchy. Analysts could scan groups of familiar publications and open a profile for more detail.</p>
        </div>
        <Artwork src={highFidelity} alt="Detailed Global4Sight designs for browsing publications, requesting sources and creating citations" />
        <div className={study.copy}>
          <h3>Feedback &amp; Insights</h3>
          <p>I showed the prototype to <strong>five users</strong> and gave management a separate walkthrough. The two groups raised different questions about the same screens.</p>
          <h4>What <em>Users</em> Told Me</h4>
          <ul>
            <li>Navigation felt crowded and disappeared on some pages.</li>
            <li>The categories at the top and bottom of Explore didn’t match.</li>
            <li>The citation form seemed to ask for more information than necessary.</li>
            <li>It was hard to tell Explore apart from a category page.</li>
          </ul>
          <h4>What <em>Management</em> Needed</h4>
          <ul>
            <li>A place to feature specific publications.</li>
            <li>A way to show analysts what was new in the catalog.</li>
            <li>Usage data to help decide which features were worth keeping.</li>
          </ul>
        </div>
        <h3 className={study.changes}><ArrowDownIcon aria-hidden /> Design Changes <ArrowDownIcon aria-hidden /></h3>
        {revisions.map(({ title, image, alt, summary, changes }, index) => (
          <section className={study.feature} key={title}>
            <div className={study.copy}>
              <span>0{index + 1} Feature Updates</span>
              <h4>{title}</h4>
              <p>{summary}</p>
            </div>
            <div className={`site-container ${styles.revision}`}>
              <ScreenLens image={image} alt={alt} width={1000} />
            </div>
            <div className={study.copy}>
              <h5>Change Log</h5>
              <ol>{changes.map(change => <li key={change}>{change}</li>)}</ol>
            </div>
          </section>
        ))}
      </section>

      <section id="takeaways" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <CoffeeIcon aria-hidden />
          <h2>Thoughts &amp; Takeaways</h2>
          <p>Taking a look back</p>
        </header>
        <div className={study.copy}>
          <h3>Meet More Analysts</h3>
          <p>Early feedback was positive, and interest grew beyond the internal team we designed for. I’d like to watch government analysts use the same workflow and see where their requirements differ, especially when they move between systems.</p>
          <h3>Make More Use of the Source Library</h3>
          <p>The more material analysts collect, the more useful it could be to other teams. I’d explore whether translation or sentiment analysis could help them assess unfamiliar documents. I’d start by finding out which decisions analysts want help with and which they need to make themselves.</p>
        </div>
      </section>

      <RelatedCaseStudies slugs={["sa-gov", "confloe"]} />
    </article>
  );
}
