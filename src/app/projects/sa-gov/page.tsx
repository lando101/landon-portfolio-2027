import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { redirect } from "next/navigation";
import {
  ArrowDownIcon, CheckCircleIcon, EyeIcon, SparkleIcon, XCircleIcon, BinocularsIcon, CoffeeIcon, BezierCurveIcon, HardHatIcon,
  PackageIcon, BookOpenIcon, StrategyIcon, CircleIcon,
} from "@phosphor-icons/react/ssr";
import { CaseStudyHero, CaseStudyOverview } from "@/components/case-study-intro";
import { RelatedCaseStudies } from "@/components/related-case-studies";
import { projects, projectUnlockHref } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { HighlightsJourneyMaps } from "../journey-maps";
import { ScreenLens } from "../case-study-media";
import { Comparison, ComponentComparison, ComponentReview, Variations } from "./dashboard-interactions";
import study from "../case-study.module.css";
import styles from "./dashboard.module.css";
import figma from "../images/figma-mark.png";
import invision from "../images/invision.png";
import medallia from "../images/medallia.png";
import analytics from "../images/analytics.png";
import actions from "./images/actions.png";
import activity from "./images/activity.png";
import aid from "./images/aid.png";
import application from "./images/application.png";
import banner from "./images/banner.png";
import cases from "./images/cases.png";
import checklist from "./images/checklist.png";
import contributor from "./images/contributor.png";
import current from "./images/current.png";
import deadlines from "./images/deadlines.png";
import fafsa from "./images/fafsa.png";
import forgiveness from "./images/forgiveness.png";
import formNew from "./images/formNew.png";
import formOld from "./images/formOld.png";
import hero from "./images/hero.png";
import inProgress from "./images/inProgress.png";
import market from "./images/market.png";
import multi from "./images/multi.png";
import newAccount from "./images/newAccount.png";
import notifications from "./images/notifications.png";
import oldActivity from "./images/oldActivity.png";
import oldAid from "./images/oldAid.png";
import oldChecklist from "./images/oldChecklist.png";
import oldFafsa from "./images/oldFafsa.png";
import oldForgiveness from "./images/oldForgiveness.png";
import oldPayment from "./images/oldPayment.png";
import oldServicers from "./images/oldServicers.png";
import payload1 from "./images/payload1.png";
import payload2 from "./images/payload2.png";
import payload3 from "./images/payload3.png";
import payment from "./images/payment.png";
import paymentMap from "./images/paymentMap.png";
import payments from "./images/payments.png";
import planMap from "./images/planMap.png";
import polished from "./images/polished.png";
import quickLinks from "./images/quickLinks.png";
import research1 from "./images/research1.png";
import research2 from "./images/research2.png";
import research3 from "./images/research3.png";
import research4 from "./images/research4.png";
import resume from "./images/resume.png";
import servicers from "./images/servicers.png";
import single from "./images/single.png";
import summary from "./images/summary.png";
import upcoming from "./images/upcoming.png";
import wireframe from "./images/wireframe.png";

export const instant = false;

export const metadata: Metadata = {
  title: "StudentAid.gov",
  robots: { index: false, follow: true },
};

const variants = [
  { title: "One Servicer", image: single, description: "One servicer manages all of the borrower’s loans." },
  { title: "Multiple Servicers", image: multi, description: "The borrower has loans with more than one servicer." },
  { title: "New Account", image: newAccount, description: "The account is new and has no outstanding balance." },
  { title: "FAFSA in Progress", image: inProgress, description: "A student or contributor has started a FAFSA form." },
];

function Divider({ children }: { children: string }) {
  return (
    <h3 className={styles.divider}>
      <ArrowDownIcon aria-hidden />{children}<ArrowDownIcon aria-hidden />
    </h3>
  );
}

function Findings({ items, issue = false }: { items: string[]; issue?: boolean }) {
  const Icon = issue ? XCircleIcon : CheckCircleIcon;
  return (
    <ul className={styles.findings}>
      {items.map(item => (
        <li key={item}>
          <Icon aria-hidden size={18} color={issue ? "#b94c3b" : "#33866f"} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Exhibit({ image, alt, maxWidth }: { image: StaticImageData; alt: string; maxWidth?: number }) {
  return (
    <a className={styles.exhibit} href={image.src} target="_blank" rel="noopener noreferrer">
      <Image src={image} alt={alt} style={{ maxWidth: maxWidth ? `min(100%, ${maxWidth}px)` : undefined }}
        sizes={image === market ? "100vw" : "(min-width: 810px) 55vw, 92vw"} />
      <span className="sr-only">Open full-size image in a new tab</span>
    </a>
  );
}

export default async function SaGovPage() {
  if (!(await isUnlocked())) redirect(projectUnlockHref("sa-gov"));

  const project = projects.find(({ slug }) => slug === "sa-gov")!;
  return (
    <article id="top" className={`${study.study} ${styles.dashboard}`}>
      <CaseStudyHero
        project={project}
        subtitle="A Federal Student Aid Product"
        description={<>The StudentAid.gov dashboard helps <strong>more than 40 million people</strong> manage their financial aid, track payments, and check their progress toward loan forgiveness.</>}
        projectLink={{ label: "Explore StudentAid.gov", href: "https://studentaid.gov/" }}
        disciplines={["Lead UX / UI Design", "Workshop Facilitation", "UX Research"]}
        image={hero}
        alt="StudentAid.gov dashboard with account information and FAFSA actions"
        gradient={["#ffd097", "#fff0d8", "#fffdfa"]}
      />
      <CaseStudyOverview
        summary={<p>I led the redesign of the dashboard, the first page most people see when they sign in to StudentAid.gov. Students check their grants and applications here. Borrowers look up loan balances and track their progress toward Public Service Loan Forgiveness (PSLF). In 2024, the dashboard recorded <strong>more than 175 million visits</strong>.</p>}
        facts={[
          { label: "Project Scope", value: "UX/UI redesign" },
          { label: "Tools", value: (
            <ul className={study.tools}>
              <li><Image src={figma} alt="Figma" /></li>
              <li><Image src={invision} alt="InVision" /></li>
              <li><Image src={medallia} alt="Medallia" /></li>
              <li><Image src={analytics} alt="Google Analytics" /></li>
            </ul>
          ) },
          { label: "Role", value: "Lead UX/UI Designer" },
          { label: "Team", value: (
            <ul className={`${study.team} ${styles.team}`}>
              <li><HardHatIcon aria-hidden color="#b96d00" size={18} />1 product owner</li>
              <li><BezierCurveIcon aria-hidden color="#db6439" size={18} />3 interaction designers</li>
              <li><BookOpenIcon aria-hidden color="#007dcf" size={18} />1 UX researcher</li>
            </ul>
          ) },
          { label: "Audience", value: "59 million annual users (FY 2024)" },
          { label: "Duration", value: "1 year" },
        ]}
      >
        <h2>Challenge</h2>
        <p>A student starting a FAFSA form and a borrower making a payment saw <strong>nearly the same dashboard</strong>. A single layout kept development costs down, but people had to search for the tasks that mattered to them.</p>
        <p>We also had to <strong>bring data from several loan servicers together</strong>. The quality of that data varied, and slow responses from individual services could delay the whole page. Borrowers still had to visit their servicer’s site to make payments.</p>
        <h3>Business Goals</h3>
        <ol>
          <li>Adapt the layout to each person’s stage in the financial aid process.</li>
          <li>Put the most relevant tasks at the top of the page.</li>
          <li>Give borrowers a complete picture of their aid across servicers.</li>
          <li>Improve data accuracy and reduce load times.</li>
        </ol>
      </CaseStudyOverview>

      <section className={`${study.metrics} ${styles.breakdown}`}>
        <div className="site-container">
          <div>
            <h2>The Dashboard in Numbers</h2>
            <p>In 2024, the dashboard was the third most visited page on StudentAid.gov.</p>
          </div>
          <dl>
            <div><dt>Annual visits</dt><dd>175 million</dd></div>
            <div><dt>Average time on page</dt><dd>43 seconds</dd></div>
            <div><dt>Rank by visits</dt><dd>3rd</dd></div>
            <div><dt>Unique visitors</dt><dd>59 million</dd></div>
          </dl>
        </div>
      </section>

      <section id="research" className={study.chapter}>
        <header>
          <BinocularsIcon aria-hidden />
          <h2>01 / Research</h2>
          <p>Exploring pain points</p>
        </header>
        <div className={study.copy}>
          <h3>Previous Research &amp; Usability Testing</h3>
          <p>I started by reviewing earlier Federal Student Aid (FSA) research and usability tests. I wanted to know which numbers borrowers looked for first and where they needed more guidance.</p>
          <h4>Key Findings</h4>
          <ol>
            <li>Borrowers wanted to see exact balances, including cents. The dashboard showed balances from the National Student Loan Data System (NSLDS) rounded to the nearest dollar.</li>
            <li>Most people wanted recommendations specific to their situation.</li>
            <li>Some borrowers found line charts stressful. They needed a simpler way to review the same information.</li>
            <li>Borrowers wanted to see how far they’d progressed toward repayment and forgiveness.</li>
            <li>The three figures borrowers cared about most were their balance, interest rate, and monthly payment.</li>
          </ol>
        </div>
        <div className={`site-container ${styles.grid}`}>
          <Exhibit image={research1} alt="Key UX issues for borrowers, customer experience" />
          <Exhibit image={research2} alt="Key UX issues for borrowers, financial knowledge and stability" />
          <Exhibit image={research3} alt="Key UX issues for borrowers, transparency" />
          <Exhibit image={research4} alt="Key UX issues for borrowers, account management" />
        </div>
        <div className={study.copy}>
          <h3>Market Exploration</h3>
          <p>I looked at how banks, mortgage lenders, and trading platforms presented account information. I also reviewed dashboard concepts on Dribbble and compared the experiences offered by Nelnet, Aidvantage, and MOHELA.</p>
        </div>
        <div className={styles.market}>
          <Exhibit image={market} alt="Comparison of payment and account dashboards in the private sector" />
        </div>
        <div className={study.copy}>
          <h3>Journey Mapping</h3>
          <p>I brought together product owners from the FAFSA, Loan Simulator, PSLF, and income-driven repayment teams. We walked through what students, contributors, and borrowers needed to do after signing in and where they ran into trouble.</p>
          <p>I used those sessions to map four common tasks.</p>
          <div className={styles.journeyTasks}>
            <h4>Journey Map Tasks</h4>
            <ol>
              <li>Make a loan payment</li>
              <li>Check the status of an application, such as a FAFSA form</li>
              <li>Accept an invitation to contribute to a FAFSA form</li>
              <li>Explore repayment and loan forgiveness options</li>
            </ol>
          </div>
          <h4>Notable Opportunities Identified</h4>
          <ul>
            <li>Place links to repayment assistance where borrowers make payments.</li>
            <li>Make the main action on each card easy to spot and give it a clear label.</li>
            <li>Prioritize tasks based on each person’s circumstances.</li>
            <li>Show recent payments so borrowers can check their history.</li>
            <li>Make upcoming payment amounts and due dates easy to find.</li>
            <li>Let borrowers complete the same servicing tasks they can perform on their servicer’s site.</li>
          </ul>
          <small>Two of the four journey maps are shown below.</small>
        </div>
        <HighlightsJourneyMaps maps={[
          { image: paymentMap, title: "Young professional making a loan payment through Nelnet" },
          { image: planMap, title: "Parent exploring how to lower a monthly loan payment" },
        ]} />
        <div className={study.copy}>
          <h3>Analytics</h3>
          <p>I reviewed Medallia feedback and Google Analytics data to see how people used the dashboard in 2024 and where they went next.</p>
          <dl className={study.analyticsMetrics} aria-label="2024 dashboard analytics">
            <div><dt>Annual visits</dt><dd>175M+</dd></div>
            <div><dt>Unique visitors</dt><dd>59M</dd></div>
            <div><dt>Year-over-year traffic growth</dt><dd>+66.6%</dd></div>
            <div><dt>Share of site page views</dt><dd>4.29%</dd></div>
          </dl>
          <h4>Initial Findings</h4>
          <ol>
            <li>Visitors spent an average of 42.98 seconds on the page.</li>
            <li>Most visits came from desktop devices.</li>
            <li>Analytics 360 ranked the dashboard third among the site’s most visited pages.</li>
            <li>These were the five most common destinations after the dashboard, in order of popularity.</li>
          </ol>
          <div className={styles.ranking}>
            <ol>
              <li>My Activity</li>
              <li>FAFSA Details</li>
              <li>Notifications</li>
              <li>Aid Summary</li>
              <li>FAFSA Application</li>
            </ol>
          </div>
        </div>
        <Divider>From Research to Strategy</Divider>
        <div className={`site-container ${styles.vision}`}>
          <h3>Defining a Vision</h3>
          <p>The dashboard served several product teams, each with different priorities. I worked with the product owner to write a shared vision we could use when deciding what belonged on the page.</p>
          <blockquote><SparkleIcon aria-hidden />“Empowering students, parents, and borrowers with a seamless, intuitive, and data-driven Dashboard that simplifies financial aid management, enhances transparency, and enables informed decision-making for a brighter educational future.”</blockquote>
        </div>
      </section>

      <section id="currentstate" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <EyeIcon aria-hidden />
          <h2>02 / Current State Evaluation</h2>
          <p>Reviewing the existing dashboard</p>
        </header>
        <div className={styles.blocks}>
          <div className={`site-container ${styles.split}`}>
            <div>
              <h3>The Original Dashboard</h3>
              <p>I compared the dashboard with the tasks we’d mapped. People could check basic financial information in one place, but finding the next step often meant scrolling past unrelated content.</p>
              <h4>What Worked</h4>
              <Findings items={[
                "People could find basic financial information quickly.",
                "The dashboard listed applications in progress.",
                "Some content reflected the person’s stage in the aid process.",
                "Borrowers could see information from multiple servicers in one place.",
              ]} />
              <h4>Where People Got Stuck</h4>
              <Findings issue items={[
                "The page loaded slowly.",
                "Balances and other details could lag behind the information on a servicer’s site.",
                "The most prominent actions often had little relevance to the person signed in.",
                "People had to scroll to find active applications, repayment activity, and recommended resources.",
                "The dashboard and My Aid were difficult to distinguish.",
                "Borrowers had to leave the dashboard to complete tasks like making a payment.",
                "Borrowers couldn’t check their payment history.",
              ]} />
            </div>
            <figure>
              <figcaption>StudentAid.gov dashboard in 2025</figcaption>
              <Exhibit image={current} alt="Existing StudentAid.gov dashboard" />
            </figure>
          </div>
          <div className="site-container">
            <hr className={styles.sectionDivider} />
          </div>
          <div className={`site-container ${styles.split}`}>
            <figure className={styles.payloads}>
              <Exhibit image={payload1} alt="Dashboard API response, first example" />
              <Exhibit image={payload2} alt="Dashboard API response, second example" />
              <Exhibit image={payload3} alt="Dashboard API response, third example" />
              <figcaption>Publicly Accessible JSON Payloads</figcaption>
            </figure>
            <div>
              <h3>Existing API Payloads</h3>
              <p>While the team updated the back end, I looked for ways to improve the dashboard using data it already received. We reviewed the API responses and found several fields that the interface didn’t display.</p>
              <h4>Data We Could Use</h4>
              <p className={styles.dataPointsIntro}>These fields could help people understand their account and track their progress toward forgiveness.</p>
              <ul className={styles.dataPoints} role="list">
                {[
                  ["forgivenessRemainingPayments", "payments or months left until forgiveness"],
                  ["qualifyingPaymentCount", "payments that count toward forgiveness"],
                  ["attendingSchoolName", "school the student attends"],
                  ["personType", "whether the person initiated the request"],
                  ["currentLoanHolderCode", "current loan servicer"],
                  ["loanEligibleIndicator", "whether the loan qualifies for forgiveness"],
                ].map(([field, description]) => (
                  <li key={field}>
                    <CircleIcon aria-hidden />
                    <span><code>{field}</code>: {description}</span>
                  </li>
                ))}
              </ul>
              <small>The examples above use publicly available data.</small>
            </div>
          </div>
          <section>
            <div className="site-container">
              <hr className={styles.reviewDivider} />
              <h3 className={styles.center}>Review of Existing Components</h3>
            </div>
            <ComponentReview slides={[
              <div className={styles.review} key="quickLinks">
                <div>
                  <h4><span>1</span>Quick Links</h4>
                  <p>Quick Links gave people shortcuts to common pages.</p>
                  <Findings issue items={[
                    "Everyone saw the same links, regardless of their needs.",
                    "People had to scroll to find the shortcuts.",
                    "Many links led to articles, adding steps before people could start a task.",
                  ]} />
                </div>
                <Exhibit image={quickLinks} alt="Existing Quick Links component" />
              </div>,
              <div className={styles.review} key="activity">
                <div>
                  <h4><span>2</span>My Activity</h4>
                  <p>My Activity showed the status of open applications.</p>
                  <Findings issue items={[
                    "People had to scroll to reach a section they used frequently.",
                    "The name suggested an account history, but the section only showed application statuses.",
                  ]} />
                </div>
                <Exhibit image={activity} alt="Existing My Activity component" />
              </div>,
              <div className={styles.review} key="checklist">
                <div>
                  <h4><span>3</span>Checklists</h4>
                  <p>Checklists grouped resources by stage in the financial aid process.</p>
                  <Findings issue items={[
                    "People couldn’t check off tasks or track progress.",
                    "The categories were too broad to reflect individual circumstances.",
                    "People had to expand each section to see the resources inside.",
                  ]} />
                </div>
                <Exhibit image={checklist} alt="Existing Checklists component" />
              </div>,
              <div className={styles.review} key="aid">
                <div>
                  <h4><span>4</span>My Aid</h4>
                  <p>My Aid summarized grants and loans.</p>
                  <Findings issue items={[
                    "The summary left out details borrowers needed.",
                    "The card took up much of the space at the top of the page.",
                    "A large pie chart left little room for other information.",
                  ]} />
                </div>
                <Exhibit image={aid} alt="Existing My Aid component" />
              </div>,
              <div className={styles.review} key="fafsa">
                <div>
                  <h4><span>5</span>FAFSA Card</h4>
                  <p>The card directed people to the FAFSA form.</p>
                  <Findings issue items={[
                    "Everyone saw the card, and no one could dismiss it.",
                    "It occupied space near the top of the page even when other tasks were more urgent.",
                    "Contributors had no easy way to accept an invitation.",
                  ]} />
                </div>
                <Exhibit image={fafsa} alt="Existing FAFSA Card component" />
              </div>,
              <div className={styles.review} key="payment">
                <div>
                  <h4><span>6</span>Upcoming Payments</h4>
                  <p>Upcoming Payments reminded borrowers when their next payment was due.</p>
                  <Findings issue items={[
                    "The reminder omitted the amount due.",
                    "Borrowers couldn’t tell whether they had automatic payments set up.",
                  ]} />
                </div>
                <Exhibit image={payment} alt="Existing Upcoming Payments component" />
              </div>,
              <div className={styles.review} key="forgiveness">
                <div>
                  <h4><span>7</span>IDR Forgiveness</h4>
                  <p>This card showed progress toward forgiveness under an income-driven repayment (IDR) plan.</p>
                  <Findings issue items={[
                    "A version of the card appeared even for borrowers without an IDR plan.",
                    "Borrowers couldn’t dismiss it.",
                  ]} />
                </div>
                <Exhibit image={forgiveness} alt="Existing IDR Forgiveness component" />
              </div>,
            ]} />
          </section>
          <section className="site-container">
            <Divider>Original Dashboard Components</Divider>
            <div className={styles.inventory}>
              <div>
                <Exhibit image={oldActivity} alt="My Activity" />
                <Exhibit image={oldAid} alt="My Aid" />
                <Exhibit image={oldFafsa} alt="FAFSA" />
              </div>
              <Exhibit image={oldChecklist} alt="Checklists" />
            </div>
            <div className={styles.row}>
              <Exhibit image={oldForgiveness} alt="IDR forgiveness" />
              <Exhibit image={oldServicers} alt="My loan servicers" />
              <Exhibit image={quickLinks} alt="Quick links" />
              <Exhibit image={oldPayment} alt="Upcoming payments" />
            </div>
          </section>
        </div>
      </section>

      <section id="strategy" className={study.chapter}>
        <header>
          <StrategyIcon aria-hidden />
          <h2>03 / Design Strategy &amp; Implementation</h2>
          <p>Deciding what comes first</p>
        </header>
        <div className={`site-container ${styles.blocks}`}>
          <div className={styles.split}>
            <div>
              <h3>Content Prioritization</h3>
              <p>A borrower checking a payment saw a FAFSA prompt at the top of the page. Someone returning to a form had to scroll to find it. Both needed a faster way to pick up where they’d left off.</p>
              <p>I used the research and feedback from FSA product owners to rank content for borrowers in repayment. Use the slider to compare the wireframe with the detailed design.</p>
              <h4>Content Priorities</h4>
              <ol>
                <li>Payment information</li>
                <li>Active applications</li>
                <li>Loan information</li>
                <li>Account notifications</li>
                <li>Payment history</li>
                <li>Information about programs such as loan forgiveness</li>
              </ol>
            </div>
            <Comparison low={wireframe} high={polished} />
          </div>
          <hr className={styles.sectionDivider} />
          <div className={styles.split}>
            <div className={styles.scenarios}>
              <figure>
                <h4>In Repayment</h4>
                <p>Check balances and upcoming payments.</p>
                <span>About 17.8 million people</span>
                <Exhibit image={wireframe} alt="In-Repayment wireframe" />
              </figure>
              <figure>
                <h4>New Accounts and Contributors</h4>
                <p>Start a FAFSA form or respond to an invitation.</p>
                <span>About 50 million people</span>
                <Exhibit image={contributor} alt="New Account / Contributor wireframe" />
              </figure>
              <figure>
                <h4>FAFSA in Progress</h4>
                <p>Resume a saved form.</p>
                <span>About 17 million people</span>
                <Exhibit image={application} alt="In-Progress FAFSA wireframe" />
              </figure>
            </div>
            <div>
              <h3>Dynamic Layouts</h3>
              <p>A separate dashboard for every situation would have been expensive to build and maintain. I wanted the page to feel familiar even as someone moved from applying for aid to repaying a loan.</p>
              <p>I proposed a single grid with interchangeable cards. We could move a card higher, hide it, or show a different version based on the person’s account.</p>
              <h4>Scenarios</h4>
              <ul>
                <li>For borrowers with one servicer, the most common scenario, the layout puts the next payment and repayment plan together.</li>
                <li>For borrowers with multiple servicers, the layout separates payment details by servicer.</li>
                <li>For new accounts, the dashboard highlights the FAFSA form and explains how to get started.</li>
                <li>For unfinished applications, it shows the current status and a way to resume.</li>
              </ul>
              <h4>Improvements</h4>
              <Findings items={[
                "Reordered cards around each group’s most common tasks.",
                "Used known preferences to decide which cards to display.",
                "Highlighted shortcuts to frequently used actions.",
                "Created a reusable template that can accommodate new features.",
                "Added a notification center so people could read alerts on the dashboard.",
                "Renamed sections to make their purpose clearer.",
              ]} />
              <h4>What We Removed</h4>
              <Findings issue items={[
                "The fixed layout that showed everyone the same content.",
                "The permanent FAFSA prompt at the top of the page.",
                "The checklist that grouped resources but offered no way to track progress.",
                "The forgiveness tracker for borrowers whose plans didn’t include forgiveness.",
              ]} />
            </div>
          </div>
          <hr className={styles.sectionDivider} />
          <Divider>Existing Component Updates (6)</Divider>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>01 Component</span>
              <h4>My Aid → Loan Summary</h4>
              <p>Loan Summary brings each borrower’s balances, rates, and repayment details together.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Made room for more loan details in the same space.",
                "Grouped related figures to make them easier to scan.",
                "Gave the outstanding principal, interest rate, and progress bar the most prominence based on borrower feedback.",
                "Made repayment plan details easier to reach.",
                "Showed which school each loan covered.",
              ]} />
            </div>
            <ComponentComparison
              name="Loan Summary"
              before={{ image: oldAid, alt: "Original My Aid component" }}
              after={{ image: summary, alt: "Updated Loan Summary component" }}
            />
          </section>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>02 Component</span>
              <h4>Upcoming Payments</h4>
              <p>Borrowers can see what they owe, when it’s due, and whether they need to take action.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Added the payment amount.",
                "Indicated whether automatic payments are on.",
                "Added a direct way to request repayment assistance.",
                "Gave each servicer a separate payment card.",
                "Added a countdown to the due date.",
              ]} />
            </div>
            <ComponentComparison
              name="Upcoming Payments"
              before={{ image: oldPayment, alt: "Original Upcoming Payments component" }}
              after={{ image: upcoming, alt: "Updated Upcoming Payments component" }}
            />
          </section>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>03 Component</span>
              <h4>FAFSA Card</h4>
              <p>The smaller FAFSA card supports both applicants and contributors.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Reduced the space the card takes up.",
                "Let contributors accept invitations directly from the card.",
                "Removed the link to the previous year’s form because people rarely used it.",
                "Switched to Public Sans for readability.",
              ]} />
            </div>
            <ComponentComparison
              name="FAFSA Card"
              before={{ image: formOld, alt: "Original FAFSA Card component" }}
              after={{ image: formNew, alt: "Updated FAFSA Card component" }}
            />
          </section>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>04 Component</span>
              <h4>My Activity → Cases &amp; Apps</h4>
              <p>The card lists open applications and their current status.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Reduced empty space between applications.",
                "Moved the card higher so people could find it without scrolling.",
                "Kept the details people needed to decide what to do next.",
                "Renamed “My Activity” to “Cases & Applications” to describe what the card contains.",
              ]} />
            </div>
            <ComponentComparison
              name="Cases and Apps"
              before={{ image: oldActivity, alt: "Original My Activity component" }}
              after={{ image: cases, alt: "Updated Cases &amp; Apps component" }}
            />
          </section>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>05 Component</span>
              <h4>Checklists → Quick Actions</h4>
              <p>Quick Actions offers shortcuts based on where someone is in the financial aid process.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Moved shortcuts closer to the top of the page.",
                "Replaced the fixed list with actions relevant to each group.",
                "Hid unrelated categories, such as “I’m in school” for borrowers in repayment.",
                "Changed the name to “Quick Actions” to make it clear that each item starts a task.",
              ]} />
            </div>
            <ComponentComparison
              name="Quick Actions"
              before={{ image: oldChecklist, alt: "Original Checklists component" }}
              after={{ image: actions, alt: "Updated Quick Actions component" }}
            />
          </section>
          <section className={`${styles.split} ${styles.componentComparisonRow}`}>
            <div>
              <span className={styles.componentLabel}>06 Component</span>
              <h4>Loan Servicers Card</h4>
              <p>Borrowers can find contact information for each loan servicer.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Added support for multiple servicers.",
                "Displayed the name borrowers recognize in place of the raw NSLDS value.",
                "Included each servicer’s phone number.",
                "Added icons next to contact details.",
              ]} />
            </div>
            <ComponentComparison
              name="Loan Servicers Card"
              before={{ image: oldServicers, alt: "Original Loan Servicers Card component" }}
              after={{ image: servicers, alt: "Updated Loan Servicers Card component" }}
            />
          </section>
        </div>
      </section>

      <section id="final-designs" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <PackageIcon aria-hidden />
          <h2>04 / Final Designs</h2>
          <p>How the dashboard adapts</p>
        </header>
        <div className={`site-container ${styles.blocks}`}>
          <figure className={study.copy}>
            <h3 className={`${styles.center} ${styles.borrowerHeading}`}>New / Single-Servicer Borrower</h3>
            <ScreenLens image={single} width={736} alt="New dashboard for borrowers with one servicer" />
            <figcaption>In this example, Nelnet services all of the borrower’s loans. The dashboard shows one upcoming payment and one repayment plan.</figcaption>
          </figure>
          <hr className={styles.sectionDivider} />
          <section>
            <h3>Explore Dashboard Variations</h3>
            <Variations options={variants} />
          </section>
          <hr className={styles.sectionDivider} />
          <Divider>New Components (5)</Divider>
          <div className={styles.newComponents}>
            <section className={`${study.copy} ${styles.newComponent}`}>
              <Exhibit image={banner} alt="Hero Section" />
              <span className={styles.componentLabel}>01 New Component</span>
              <h4>Hero Section</h4>
              <p>The top of the dashboard identifies the account and highlights what’s changed since the last visit.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Added a shortcut to recent account updates.",
                "Reserved space for important announcements.",
                "Showed who was signed in.",
                "Added a count of updates since the last sign-in.",
              ]} />
            </section>
            <hr className={`${study.copy} ${styles.newComponentDivider}`} />
            <section className={`${study.copy} ${styles.newComponent}`}>
              <Exhibit image={notifications} maxWidth={252} alt="Notifications" />
              <span className={styles.componentLabel}>02 New Component</span>
              <h4>Notifications</h4>
              <p>People can review recent alerts alongside their account details.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Showed the most recent notifications on the dashboard.",
                "Let people dismiss individual alerts.",
                "Added a link to the full notification history.",
              ]} />
            </section>
            <hr className={`${study.copy} ${styles.newComponentDivider}`} />
            <section className={`${study.copy} ${styles.newComponent}`}>
              <Exhibit image={payments} maxWidth={580} alt="Recent Payments" />
              <span className={styles.componentLabel}>03 New Component</span>
              <h4>Recent Payments</h4>
              <p>Borrowers can check whether a payment went through and which servicer received it.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Added a status for each payment.",
                "Paired each payment date with the servicer’s name.",
                "Made detailed payment information available from the summary.",
              ]} />
            </section>
            <hr className={`${study.copy} ${styles.newComponentDivider}`} />
            <section className={`${study.copy} ${styles.newComponent}`}>
              <Exhibit image={deadlines} maxWidth={252} alt="FAFSA Deadlines" />
              <span className={styles.componentLabel}>04 New Component</span>
              <h4>FAFSA Deadlines</h4>
              <p>Students can check when to submit their FAFSA form as they plan for school.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Brought federal and state deadlines from the FAFSA landing page to the dashboard.",
              ]} />
            </section>
            <hr className={`${study.copy} ${styles.newComponentDivider}`} />
            <section className={`${study.copy} ${styles.newComponent}`}>
              <Exhibit image={resume} alt="Application Resume Banner" />
              <span className={styles.componentLabel}>05 New Component</span>
              <h4>Resume Application Banner</h4>
              <p>A banner helps returning applicants pick up where they left off.</p>
              <h5>Improvements</h5>
              <Findings items={[
                "Linked directly to the most recent unfinished application.",
                "Placed the banner at the top of the dashboard.",
              ]} />
            </section>
          </div>
        </div>
      </section>

      <section id="takeaways" className={study.chapter}>
        <header>
          <CoffeeIcon aria-hidden />
          <h2>Thoughts &amp; Takeaways</h2>
          <p>Taking a look back</p>
        </header>
        <div className={`site-container ${styles.grid} ${styles.screens}`}>
          {variants.map(({ title, image }) => <Exhibit key={title} image={image} alt={title} />)}
        </div>
        <div className={study.copy}>
          <h3>One Layout for Different Tasks</h3>
          <p>The hardest decision was what to put first. A payment reminder matters to a borrower nearing a due date, while a student with an unfinished FAFSA form needs a way back in. The grid let us give each task priority without asking people to learn a new layout.</p>
          <h4>What We Accomplished</h4>
          <ul>
            <li>Designed a modular dashboard that adapts to different stages of the financial aid process.</li>
            <li>Earned unanimous support from stakeholders and product owners for the proposed design.</li>
            <li>Agreed on priorities across the product teams that share the dashboard.</li>
            <li>Led the effort to bring design work in-house, which reduced duplicate work and clarified who made design decisions.</li>
          </ul>
          <h3>Next Steps for Usability Testing</h3>
          <p>FSA staff and stakeholders responded positively to the redesign. At the end of this phase, we still needed to test the high-fidelity designs with students and borrowers. My next step was to work with the research team on a test script and use the findings to refine the dashboard.</p>
        </div>
      </section>

      <RelatedCaseStudies slugs={["global-relight", "aidan"]} />
    </article>
  );
}
