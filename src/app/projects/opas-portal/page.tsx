import {
  ArrowDownIcon, ArrowRightIcon, BinocularsIcon, ChartBarIcon, CheckCircleIcon,
  CodeIcon, CodepenLogoIcon, CoffeeIcon, CompassToolIcon, FunnelIcon,
  HardHatIcon, LightbulbIcon, TargetIcon, UserCheckIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { CaseStudyHero, CaseStudyOverview } from "@/components/case-study-intro";
import { RelatedCaseStudies } from "@/components/related-case-studies";
import { projects, projectUnlockHref } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { Artwork, Gallery, InterviewQuote, ScreenLens } from "../case-study-media";
import study from "../case-study.module.css";
import figma from "../images/figma-mark.png";
import vscode from "../images/vscode.png";
import styles from "./opas.module.css";
import hero from "./images/hero.png";
import powerpoint from "./images/powerpoint.png";
import journey from "./images/journey.png";
import submitter from "./images/submitter.png";
import approver from "./images/approver.png";
import sketches from "./images/sketches.png";
import travelFlow from "./images/travel-flow.png";
import sitemap from "./images/sitemap.png";
import wireframes from "./images/wireframes.png";
import styleGuide from "./images/style-guide.png";
import finalScreens from "./images/final.png";

export const instant = false;

export const metadata: Metadata = {
  title: "OPAS Portal | Forms and approvals",
  robots: { index: false, follow: true },
};

const personas = [
  { image: submitter, alt: "Rachael, a new analyst who needs to find the right forms and track her submissions" },
  { image: approver, alt: "Todd, an experienced approver who reviews tickets across several workflows every day" },
];

const decisions = [
  ["Form codes were hard to recognize.", "Name forms after the task people need to complete."],
  ["People didn’t know which forms applied to them.", "Guide them through a few choices based on their situation."],
  ["Hundreds of options competed for attention.", "Show relevant forms first and keep the full list within reach."],
  ["Approvers kept searching for the same forms.", "Let them save favorites and open forms from the task list."],
  ["The task list was difficult to scan.", "Add search, sorting, and filters that work independently in each tab."],
  ["The dated interface made priorities hard to see.", "Use type, spacing, and familiar icons to distinguish actions from details."],
  ["Pages were slow to respond.", "Reduce the amount of work the application does on load."],
  ["Outages caught people by surprise.", "Give the team a way to send service alerts."],
];

const screens = [
  {
    title: "Home Page",
    role: "Submitter",
    alt: "Home page wireframe with seven topic cards and a summary of open work",
    priorities: [
      "Start with a short prompt in everyday language.",
      "Show a few broad topics before asking for details.",
      "Keep unfinished work visible without showing the entire task list.",
    ],
  },
  {
    title: "Task List",
    role: "Approver",
    alt: "Task list wireframe with tabs, filters, a work queue, and a record details panel",
    priorities: [
      "Put the queue and its filters in view as soon as the page opens.",
      "Let approvers switch between work queues without losing their filters.",
      "Show record details and related forms without leaving the table.",
    ],
  },
];

export default async function OpasPortalPage() {
  if (!(await isUnlocked())) redirect(projectUnlockHref("opas-portal"));

  const project = projects.find(({ slug }) => slug === "opas-portal")!;
  return (
    <article id="top" className={`${study.study} ${styles.opas}`}>
      <CaseStudyHero
        project={project}
        subtitle="A U.S. Government Project"
        description="OPAS helps Department of Justice employees find the right forms, submit requests, and follow them through each stage of approval."
        disciplines={["Lead UX / UI Design", "UX Research", "Front-End Development", "Usability Testing"]}
        image={hero}
        alt="OPAS Portal’s guided form finder and task list for reviewing requests"
        gradient={["#efbba9", "#fae8e1", "#fffcfa"]}
      />
      <CaseStudyOverview
        summary={
          <p>I led the UX redesign of OPAS and helped build the new front end. Employees used the portal to report travel, request access, and handle tasks related to finance, security, and their careers. Each submission became a ticket that one or more people had to review.</p>
        }
        facts={[
          { label: "Project Scope", value: "Replacement of an existing web application" },
          { label: "Tools", value: (
            <ul className={study.tools}>
              <li><Image src={vscode} alt="Visual Studio Code" /></li>
              <li><Image src={figma} alt="Figma" /></li>
              <li><Image src={powerpoint} alt="PowerPoint" /></li>
              <li><CodepenLogoIcon size={25} color="#18181b" aria-label="CodePen" role="img" /></li>
            </ul>
          ) },
          { label: "Roles", value: "Lead UX / UI designer, UX researcher, front-end developer" },
          { label: "Team", value: (
            <ul className={study.team}>
              <li><CodeIcon size={18} color="#a43cb0" aria-hidden />3 developers</li>
              <li><CompassToolIcon size={18} color="#5955b8" aria-hidden />1 UX designer</li>
              <li><HardHatIcon size={18} color="#976215" aria-hidden />1 product owner</li>
              <li><ChartBarIcon size={18} color="#425dab" aria-hidden />1 analyst</li>
              <li><TargetIcon size={18} color="#137074" aria-hidden />1 scrum master</li>
            </ul>
          ) },
          { label: "Duration", value: "2.5 years" },
        ]}
      >
        <h2>Challenge</h2>
        <p>An employee reporting a trip might visit OPAS only once a year. The portal expected them to <strong>know the name of the form</strong> before they could get started. Some chose the wrong one. Others gave up.</p>
        <p>Approvers knew the forms by heart. They still had to look them up several times a day and work through a table they <strong>couldn’t search, filter, or sort</strong>.</p>
        <h3>Business Goals</h3>
        <ol>
          <li>Help employees choose the right forms the first time.</li>
          <li>Shorten the path from opening OPAS to submitting a request.</li>
          <li>Cut repetitive work for daily approvers.</li>
          <li>Replace agency shorthand with language employees use.</li>
        </ol>
      </CaseStudyOverview>

      <section className={`${study.metrics} ${styles.numbers}`}>
        <div className="site-container">
          <div>
            <h2>OPAS by the Numbers</h2>
            <p>Employees used one portal to start and track requests across more than a dozen applications.</p>
          </div>
          <dl>
            <div><dt>Total users</dt><dd>30,000+</dd></div>
            <div><dt>Daily users</dt><dd>5,000+</dd></div>
            <div><dt>Workflows</dt><dd>30+</dd></div>
            <div><dt>Applications</dt><dd>15+</dd></div>
          </dl>
        </div>
      </section>

      <section id="discovery" className={study.chapter}>
        <header>
          <BinocularsIcon aria-hidden />
          <h2>01 / Discovery</h2>
          <p>How people used OPAS</p>
        </header>
        <div className={study.copy}>
          <h3>Meeting the People Behind the Tickets</h3>
          <p>I asked employees to walk me through their work, from the moment they knew they needed a form to the point when someone approved it. I also observed five people with disabilities using the portal as part of our accessibility research.</p>
          <dl className={study.analyticsMetrics} aria-label="Research participation and findings">
            <div><dt>Interview participants</dt><dd>10+</dd></div>
            <div><dt>Field study participants</dt><dd>5</dd></div>
            <div><dt>Survey responses</dt><dd>300+</dd></div>
            <div><dt>Users who were submitters</dt><dd>&gt;70%</dd></div>
          </dl>
          <h4>Findings</h4>
          <p><strong>Submitters</strong> made up most of the audience. They could describe what they needed to do, but they often had to ask a coworker which forms to file. Even when they knew the topic, the names in the directory gave them few clues.</p>
          <InterviewQuote attribution="Business analyst, occasional submitter">
            I can’t find the forms I’m looking for. The names of forms are confusing.
          </InterviewQuote>
          <p>For a travel request, the difference between an internal code and a useful name looked like this:</p>
          <div className={styles.rename}>
            <span>TRR-251</span>
            <ArrowRightIcon aria-hidden />
            <strong><span className="sr-only">Renamed to </span>International Travel Submission</strong>
          </div>
          <p><strong>Approvers</strong> were a smaller group, but they spent the most time in OPAS. When they switched assignments, they wanted to keep their place in the first queue and open the next one without starting over.</p>
        </div>
      </section>

      <section id="define" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <FunnelIcon aria-hidden />
          <h2>02 / Define</h2>
          <p>Where people got stuck</p>
        </header>
        <div className={study.copy}>
          <h3>Journey Mapping</h3>
          <p>I mapped the steps Rachael, an employee planning a trip abroad, took to report her travel. First she had to figure out which form to use. Halfway through, she realized she was missing information. When she came back, she had a new problem: finding the form she’d already started.</p>
          <h4>Notable Opportunities Identified</h4>
          <ol>
            <li><span>Tell people <strong>what information they’ll need</strong> before they start.</span></li>
            <li><span>Keep the form and the instructions <strong>in the same place</strong>.</span></li>
            <li><span>Make <strong>unfinished forms</strong> easy to find on a return visit.</span></li>
          </ol>
        </div>
        <Artwork src={journey} alt="Rachael’s journey from learning that she needs to report a trip to locating, saving, and returning to her form" />
        <div className={study.copy}>
          <h3>Who Used the Portal?</h3>
          <p>How often someone used OPAS mattered as much as their job title. Three groups helped me understand where to offer guidance and where to get out of the way.</p>
        </div>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>01 User Type / Submitter</span>
            <h4>Field Agents</h4>
            <p>Field agents came to OPAS when a specific event required a form. They wanted to take care of the request and get back to their day without learning the rest of the portal.</p>
          </div>
        </section>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>02 User Type / Submitter</span>
            <h4>Intelligence Analysts</h4>
            <p>Analysts who used OPAS a few times a year were comfortable with technology but often unfamiliar with agency terminology. They needed a way to find a form without asking a colleague.</p>
          </div>
        </section>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>03 User Type / Approver</span>
            <h4>Business Analysts</h4>
            <p>Approvers worked in OPAS every day. They had learned their way around its limitations, so a change had to save them enough time to justify learning a new routine.</p>
          </div>
        </section>
        <Gallery label="OPAS submitter and approver personas" items={personas} />
        <div className={study.copy}>
          <h3>From Research to Design Decisions</h3>
          <dl className={styles.decisions}>
            {decisions.map(([problem, response]) => (
              <div key={problem}>
                <dt>{problem}</dt>
                <dd><ArrowRightIcon aria-hidden />{response}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="ideate" className={`${study.chapter} ${styles.ideation}`}>
        <header>
          <LightbulbIcon aria-hidden />
          <h2>03 / Ideate</h2>
          <p>Finding a form without knowing its name</p>
        </header>
        <div className={study.copy}>
          <h3>Hand Sketches</h3>
          <p>In my first sketches, I cleared most of the options off the home page. I put a single question in the center and used large cards to draw attention to the answers. A small summary at the bottom let returning employees check on their work.</p>
          <p>I also gathered the links scattered across tabs and pages into one navigation bar. Each destination had a distinct purpose.</p>
          <h4>Guiding Principles</h4>
          <ul className={styles.outcomes}>
            <li><CheckCircleIcon aria-hidden />Limit visual noise</li>
            <li><CheckCircleIcon aria-hidden />Obvious hierarchies so pages are scannable</li>
            <li><CheckCircleIcon aria-hidden />Follow common design practices</li>
          </ul>
        </div>
        <Artwork src={sketches} narrow alt="Early sketches of the card-based home page and the task list with filters on the left and details on the right" />
        <div className={study.copy}>
          <h3>When More Clicks Made Sense</h3>
          <p>Employees and managers asked for fewer clicks. In the old portal, a form was often just one click away. The hard part was <strong>finding it among hundreds of choices</strong>.</p>
          <p>I tried a different approach. The prompt “I am interested in…” invited employees to finish the sentence. Someone reporting a work trip could choose <strong>Travel</strong>, then <strong>International Travel</strong>, then <strong>Business Related Travel</strong>. Those three choices narrowed the list to the two forms they needed for the trip and expenses.</p>
        </div>
        <Artwork src={travelFlow} alt="Flow from selecting international business travel to completing two required forms and returning home" />
        <div className={study.copy}>
          <h3>Organizing the Portal</h3>
          <p>My first site map gave forms a single home in the Forms directory. That made the navigation easier to explain, but approvers pointed out a problem. They’d have to leave their queue every time they needed a form.</p>
          <p>I kept the directory and added a <strong>forms tray</strong> to the Task List. Approvers could open relevant forms right where they were working.</p>
        </div>
        <Artwork src={sitemap} narrow alt="OPAS site map showing the form finder, task list, forms directory, and reports" />
      </section>

      <section id="prototype" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <UserCheckIcon aria-hidden />
          <h2>04 / Design &amp; Test</h2>
          <p>Two ways to work in one portal</p>
        </header>
        <div className={study.copy}>
          <h3>One Portal, Two Experiences</h3>
          <p>For <strong>submitters</strong>, the home page became a starting point. They could follow the guided questions, search for a form they already knew, or check the status of an open request.</p>
          <p>For <strong>approvers</strong>, the task list became a workspace. A star in the header opened their favorite forms. Each tab kept its own filters, so they could switch between queues without opening another browser window or rebuilding a search.</p>
        </div>
        <h3 className={study.changes}><ArrowDownIcon aria-hidden />Lo-Fi Pages<ArrowDownIcon aria-hidden /></h3>
        <div className="site-container">
          {screens.map(({ title, role, priorities, alt }, index) => (
            <section key={title} className={styles.screen}>
              <div>
                <span>0{index + 1} / {role}</span>
                <h4>{title}</h4>
                <h5>Priorities</h5>
                <ol>
                  {priorities.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </div>
              <a className={styles.wireframe} href={wireframes.src} target="_blank" rel="noopener noreferrer">
                <Image src={wireframes} alt={alt} sizes="(min-width: 1150px) 620px, (min-width: 810px) 55vw, 92vw" />
                <span className="sr-only">Open both wireframes at full size in a new tab</span>
              </a>
            </section>
          ))}
        </div>
        <div className={study.copy}>
          <h3>Styles &amp; Branding</h3>
          <p>I used type size, weight, and soft shadows to make the most important actions stand out against a lighter background. Each form category, or “Area,” had a label, icon, and color. Travel used blue and a map, for example, while Career used gold and a group of people.</p>
          <p>Approvers told me about the eye strain they experienced after hours in the portal. I explored a dark theme early on, and we shipped it as an option alongside the light theme.</p>
          <h4>Style Goals</h4>
          <ul className={styles.outcomes}>
            <li><CheckCircleIcon aria-hidden />Use color to help people recognize form categories at a glance</li>
            <li><CheckCircleIcon aria-hidden />Use font size, weight, and shadows to show what matters most</li>
            <li><CheckCircleIcon aria-hidden />Reduce the amount of text people need to scan by pairing short labels with icons and color</li>
          </ul>
        </div>
        <Artwork src={styleGuide} narrow alt="OPAS style guide with light and dark surfaces, seven category colors, Segoe UI typography, and icons" />
        <div className={study.copy}>
          <h3>Usability Testing</h3>
          <p>As we added features, I brought them back to employees to see how well they worked in everyday situations. Here’s what a typical round looked like.</p>
          <dl className={study.analyticsMetrics} aria-label="Typical usability test and error rate target">
            <div><dt>Participants per round</dt><dd>5</dd></div>
            <div><dt>Minutes per session</dt><dd>30–45</dd></div>
            <div><dt>Tasks per session</dt><dd>10–20</dd></div>
            <div><dt>Target error rate per task</dt><dd>&lt;5%</dd></div>
          </dl>
        </div>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>01 Step</span>
            <h4>Preparation</h4>
            <p>I wrote tasks that described a goal without giving away how to reach it. I also wrote a guide for note-takers, many of whom were new to OPAS, so they knew what to watch for and which measures to record.</p>
          </div>
        </section>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>02 Step</span>
            <h4>Test Sessions</h4>
            <p>I asked participants to think aloud as they worked. When someone hesitated or got stuck, I reminded them that we were testing the portal, not them.</p>
          </div>
        </section>
        <section className={study.feature}>
          <div className={study.copy}>
            <span>03 Step</span>
            <h4>Synthesis &amp; Reporting</h4>
            <p>I reviewed the recordings and shared examples of where people succeeded and where they struggled. For each problem, I described what happened and proposed a change the team could test next.</p>
          </div>
        </section>
      </section>

      <section id="takeaways" className={study.chapter}>
        <header>
          <CoffeeIcon aria-hidden />
          <h2>Thoughts &amp; Takeaways</h2>
          <p>Taking a look back</p>
        </header>
        <div className={study.copy}>
          <h3>Final Deliverable</h3>
          <p>The request for fewer clicks stuck with me. For someone reporting a trip once a year, a few extra questions made it easier to choose the right form. For someone opening that same form every day, the best answer was a shortcut.</p>
          <h4>Accomplishments</h4>
          <ul className={styles.outcomes}>
            <li><CheckCircleIcon aria-hidden /><span>The redesigned portal cut load times by <strong>nearly 50%</strong> compared with the previous application.</span></li>
            <li><CheckCircleIcon aria-hidden /><span>The agency gave the portal an <strong>A+ rating</strong> in its Section 508 accessibility review.</span></li>
            <li><CheckCircleIcon aria-hidden /><span>Plain-language names made forms easier to recognize, and the help desk received <strong>fewer tickets about incorrect submissions</strong>.</span></li>
            <li><CheckCircleIcon aria-hidden /><span>Approvers could <strong>reuse favorite forms and filtered queues</strong> instead of repeating the same searches throughout the day.</span></li>
          </ul>
        </div>
        <div className={`site-container ${styles.finalScreens}`}>
          <ScreenLens image={finalScreens} width={1000} alt="Final OPAS home page with guided form selection and task list with a tab for security requests" />
        </div>
      </section>

      <RelatedCaseStudies slugs={["sa-gov", "global-relight"]} />
    </article>
  );
}
