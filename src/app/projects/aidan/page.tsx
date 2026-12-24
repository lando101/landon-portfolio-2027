import { ArrowDownIcon, BinocularsIcon, CodeIcon, ChartBarIcon, CoffeeIcon, CompassToolIcon, HardHatIcon, LightbulbIcon, TargetIcon, UserCheckIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyHero, CaseStudyOverview } from "@/components/case-study-intro";
import { RelatedCaseStudies } from "@/components/related-case-studies";
import { ContentDisclosure } from "@/components/testimonial-disclosure";
import { projects } from "@/content/projects";
import { HighlightsJourneyMaps } from "../journey-maps";
import { Artwork } from "../case-study-media";
import fafsa from "./images/map1.png";
import loans from "./images/map2.png";
import repayment from "./images/map3.png";
import styles from "../case-study.module.css";
import hero from "./images/hero.png";
import figma from "../images/figma-mark.png";
import axure from "../images/axure.svg";
import sketch from "./images/sketch.png";
import invision from "../images/invision.png";
import medallia from "../images/medallia.png";
import analytics from "../images/analytics.png";
import codepen from "./images/codepen.png";
import stats from "../images/stats.webp";
import market from "./images/market.png";
import panel from "./images/panel.png";
import feedback from "./images/feedback.png";
import splash from "./images/splash.png";
import pslf from "./images/pslf.png";
import panelUpdates from "./images/panel-updates.png";
import feedbackUpdates from "./images/feedback-updates.png";
import splashUpdates from "./images/splash-updates.png";
import pslfUpdates from "./images/pslf-updates.png";
import final from "./images/final.png";

export const metadata: Metadata = {
  title: "Aidan® | Federal Student Aid chatbot redesign",
  description: "How I led the UX redesign of StudentAid.gov’s chatbot, from journey mapping and usability testing to in-chat feedback and loan forgiveness progress cards.",
  alternates: { canonical: "/projects/aidan" },
};

const maps = [
  { image: fafsa, title: "Student filling out a FAFSA form" },
  { image: loans, title: "Borrower looking for loan information" },
  { image: repayment, title: "Borrower applying for income-driven repayment" },
];

const tools = [
  { image: figma, name: "Figma" },
  { image: sketch, name: "Sketch" },
  { image: invision, name: "InVision" },
  { image: axure, name: "Axure", height: 22 },
  { image: medallia, name: "Medallia" },
  { image: analytics, name: "Google Analytics" },
  { image: codepen, name: "CodePen" },
];

const team = [
  { Icon: CodeIcon, color: "#a43cb0", label: "4 developers" },
  { Icon: CompassToolIcon, color: "#5955b8", label: "1 UX designer" },
  { Icon: HardHatIcon, color: "#976215", label: "1 product owner" },
  { Icon: ChartBarIcon, color: "#425dab", label: "3 analysts" },
  { Icon: TargetIcon, color: "#137074", label: "1 scrum master" },
];

const metrics = [
  ["10–12K", "Daily sessions"],
  ["20–29", "Top age range"],
  ["2.24", "Messages per session"],
  ["55%", "Users signed out"],
];

export default function AidanPage() {
  const project = projects.find(({ slug }) => slug === "aidan")!;
  return (
    <article id="top" className={styles.study}>
      <CaseStudyHero
        project={project}
        subtitle="A Federal Student Aid Product"
        description="Aidan helps students and borrowers get answers to common financial aid questions on StudentAid.gov."
        projectLink={{ label: "Try Aidan", href: "https://studentaid.gov/aidan" }}
        disciplines={["UX / UI Design", "UX Research", "AI / LLM"]}
        image={hero}
        alt="Aidan offering suggested replies about FAFSA and student loan repayment"
        gradient={["#a4d5c3", "#e4f6ee", "#f8fcfb"]}
      />
      <CaseStudyOverview
        summary={
          <>
            <p>I led the redesign of Aidan, Federal Student Aid’s chatbot. Built with Google’s Dialogflow, Aidan answers questions about the FAFSA form, loan forgiveness, and income-driven repayment plans. It serves 4.3 million people a year and accounts for about 2% of all sessions on StudentAid.gov.</p>
          </>
        }
        facts={[
          { label: "Project Scope", value: "UX/UI redesign" },
          { label: "Tools", value: (
            <ul className={styles.tools}>
              {tools.map(({ name, image, height }) => (
                <li key={name}><Image src={image} alt={name} style={height ? { height } : undefined} /></li>
              ))}
            </ul>
          ) },
          { label: "Role", value: "Lead UX/UI Designer" },
          { label: "Team", value: (
            <ul className={styles.team}>
              {team.map(({ Icon, color, label }) => (
                <li key={label}><Icon size={18} color={color} aria-hidden />{label}</li>
              ))}
            </ul>
          ) },
          { label: "Audience", value: "4.3 million annual users" },
          { label: "Duration", value: "2 years" },
        ]}
      >
        <h2>Challenge</h2>
        <p>People reported that <strong>Aidan misunderstood their questions</strong>. When someone flagged an unhelpful answer, our team struggled to trace the feedback to the specific exchange. That made it hard to know which responses to fix.</p>
        <p>People often <strong>asked to speak with a representative</strong>, which increased support costs. We also saw lower usage on mobile, where the button to open Aidan was harder to spot.</p>
        <h3>Business Goals</h3>
        <ol>
          <li>Make Aidan easier to find and use on mobile.</li>
          <li>Collect feedback the team can trace to specific answers.</li>
          <li>Use chat patterns people recognize from other products.</li>
          <li>Help more people resolve their questions in chat.</li>
        </ol>
      </CaseStudyOverview>

      <section className={styles.metrics}>
        <Image src={stats} fill sizes="100vw" alt="" />
        <div className="site-container">
          <h2>Aidan by the numbers.</h2>
          <dl>
            {metrics.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="research" className={styles.chapter}>
        <header>
          <BinocularsIcon aria-hidden />
          <h2>01 / Research</h2>
          <p>Exploring pain points</p>
        </header>
        <div className={styles.copy}>
          <h3>How Other Chatbots Work</h3>
          <p>I compared how ChatGPT, Xfinity, Grok, and Lyro help people find the chat, ask their first question, and flag an unhelpful answer.</p>
          <h4>Findings</h4>
          <ol>
            <li>Most chatbots had a larger launch button than Aidan’s. Chat bubbles and typing dots helped signal what the button did.</li>
            <li>Many opened with a welcome screen that suggested ways to start a conversation.</li>
            <li>People could give feedback directly in the conversation.</li>
          </ol>
        </div>
        <Artwork src={market} alt="Mobile chatbot examples comparing welcome screens, prompts and feedback controls" />
        <div className={styles.copy}>
          <h3>Analytics</h3>
          <p>Aidan’s product owner and I compared comments from Medallia with usage patterns in Google Analytics. We wanted to understand where people got stuck and when they asked for help.</p>
          <dl className={styles.analyticsMetrics} aria-label="Key analytics metrics">
            <div><dt>Daily sessions</dt><dd>10–12K</dd></div>
            <div><dt>Share of site sessions</dt><dd>~2%</dd></div>
            <div><dt>Users signed out</dt><dd>55%</dd></div>
            <div><dt>Messages per session</dt><dd>2.24</dd></div>
          </dl>
          <h4>Findings</h4>
          <ol>
            <li>Most people preferred Aidan’s suggested prompts.</li>
            <li>People often asked for a representative early in the conversation.</li>
            <li>People preferred cards and graphics to text-only answers.</li>
            <li>About 45% of people were signed in when they used Aidan.</li>
            <li>Usage declined with age. People ages 20–29 had the highest usage rate at 32%.</li>
            <li>Most negative feedback came from people who received an inaccurate answer or couldn’t get the help they needed.</li>
          </ol>
        </div>
        <div className={styles.copy}>
          <h3>Journey Mapping</h3>
          <p>I led four brainstorming sessions and six working sessions with Federal Student Aid (FSA) stakeholders, product owners, and UX designers. Together, we traced the steps people took to complete common tasks with Aidan.</p>
          <p>I turned those sessions into four journey maps. The maps helped us identify where people needed more support, agree on a vision for Aidan, and define how we’d measure success after launch.</p>
          <h4>Notable Opportunities Identified</h4>
          <ol>
            <li><span>Let people browse <strong>more suggested replies</strong> when the first options don’t fit.</span></li>
            <li><span><strong>Make Aidan’s avatar easier to spot</strong> with stronger contrast and a recognizable chat icon.</span></li>
            <li><span><strong>Ask for specific feedback</strong> so researchers can identify what went wrong.</span></li>
            <li><span>Let people <strong>rate individual answers</strong> as they chat.</span></li>
            <li><span>Give the team a way to update prompts <strong>without deploying new code</strong>.</span></li>
            <li><span>Use <strong>cards and graphics</strong> to put the most important information first.</span></li>
          </ol>
          <small>Three of the four journey maps are shown below.</small>
        </div>
        <HighlightsJourneyMaps maps={maps} />
      </section>

      <section id="ideation" className={`${styles.chapter} ${styles.tinted}`}>
        <header>
          <LightbulbIcon aria-hidden />
          <h2>02 / Ideation &amp; Concepting</h2>
          <p>Wild ideas welcome</p>
        </header>
        <div className={styles.copy}>
          <h3>Design Philosophy</h3>
          <p>I invited the product owner, developers, designers, and other stakeholders to rethink how people start a chat and give feedback. As we compared ideas, I asked whether someone who had used another chatbot would know what to do here.</p>
        </div>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>01 Feature</span>
            <h3>Feedback Panel Variations</h3>
            <p>I wanted people to be able to explain what went wrong and get back to the conversation quickly.</p>
            <h4>Design Intent</h4>
            <ul>
              <li>Give people space to add detail when a preset option doesn’t cover the issue.</li>
              <li>Collect enough context for researchers to identify recurring problems.</li>
              <li>Make the panel easy to dismiss.</li>
              <li>Check contrast, text size, and keyboard navigation.</li>
            </ul>
          </div>
          <Artwork src={panel} alt="Feedback panel layouts with integrated chat, bubble options and radio buttons" />
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>02 Feature</span>
            <h3>In-Chat Feedback Variations</h3>
            <p>A quick rating needed to feel like part of the conversation.</p>
            <h4>Design Intent</h4>
            <ul>
              <li>Let people rate a response in one tap.</li>
              <li>Keep the controls compact so they don’t interrupt the chat.</li>
              <li>Use familiar thumbs-up and thumbs-down buttons.</li>
            </ul>
          </div>
          <Artwork src={feedback} alt="In-chat response rating controls and feedback prompts" />
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>03 Feature</span>
            <h3>Splash Screen Variations</h3>
            <p>The opening screen had to work for people who knew what to ask and those who needed a starting point.</p>
            <h4>Design Intent</h4>
            <ul>
              <li>Leave room for new topics and features.</li>
              <li>Keep the message field available so people can type their own questions.</li>
              <li>Use HTML to distinguish suggested topics from chat messages.</li>
              <li>Track which prompts people choose to guide future updates.</li>
            </ul>
          </div>
          <Artwork src={splash} alt="Opening screens with topic prompts and a message field" />
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>04 Feature</span>
            <h3>PSLF Card Response Variations</h3>
            <p>Borrowers needed to see how far they’d come toward Public Service Loan Forgiveness (PSLF).</p>
            <h4>Design Intent</h4>
            <ul>
              <li>Put the qualifying payment count first.</li>
              <li>Adapt the card to each borrower’s loan and payment history.</li>
              <li>Keep supporting details short and easy to scan.</li>
            </ul>
          </div>
          <Artwork src={pslf} alt="Public Service Loan Forgiveness payment progress cards" />
        </section>

      </section>

      <section id="design" className={styles.chapter}>
        <header>
          <UserCheckIcon aria-hidden />
          <h2>03 / Design &amp; Testing</h2>
          <p>What we learned from testing</p>
        </header>
        <div className={styles.copy}>
          <h3>Usability Testing</h3>
          <p>After two rounds of design reviews with stakeholders, we spent six days testing the designs. Each day focused on a different group of participants and a different set of tasks.</p>
          <h4>Key Findings</h4>
          <ul>
            <li>Participants skimmed responses, so key information needed to stand out visually.</li>
            <li>Some participants mistook rounded prompts for labels and didn’t realize they could select them.</li>
            <li>Participants were more willing to rate an answer with a thumbs-up or thumbs-down than to write a comment.</li>
            <li>Participants often ignored or dismissed the large mobile pop-up.</li>
          </ul>
        </div>
        <h3 className={styles.changes}><ArrowDownIcon aria-hidden /> Design Changes <ArrowDownIcon aria-hidden /></h3>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>01 Feature Updates</span>
            <h4>Feedback Panel Updates</h4>
            <p>I simplified the feedback panel so people could choose a reason, add a comment, or return to the chat.</p>
          </div>
          <Artwork src={panelUpdates} alt="Annotated revisions to feedback panel layouts with integrated chat, bubble options and radio buttons" />
          <div className={styles.copy}>
            <h5>Change Log</h5>
            <ContentDisclosure previewHeight={450} expandLabel="View full change log" collapseLabel="Show less">
              <ol>
                <li>Shortened the instructions above the radio buttons to “Select an option below.”</li>
                <li>Removed “Other” because it gave the team little insight into the problem.</li>
                <li>Made the close button easier to see.</li>
                <li>Removed the “Optional” label beside the list of reasons. People could skip the list.</li>
                <li>Removed the same label beside “Leave a comment” to keep both fields consistent.</li>
                <li>Replaced the two bottom buttons with a single “Submit Feedback” button. The close button already let people dismiss the panel.</li>
                <li>Enlarged the close button again in the final design.</li>
                <li>Moved the character count below the comment field.</li>
              </ol>
            </ContentDisclosure>
          </div>
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>02 Feature Updates</span>
            <h4>In-Chat Feedback Updates</h4>
            <p>I placed the rating buttons next to the answer they referred to and made them easier to recognize on desktop and mobile.</p>
          </div>
          <Artwork src={feedbackUpdates} alt="Annotated revisions to in-chat response rating controls and feedback prompts" />
          <div className={styles.copy}>
            <h5>Change Log</h5>
            <ContentDisclosure previewHeight={450} expandLabel="View full change log" collapseLabel="Show less">
              <ol>
                <li>Added color, borders, and a short prompt to clarify what the rating buttons did.</li>
                <li>Used a divider to group each rating with its answer.</li>
                <li>Placed the buttons side by side on the right to save space and match the suggested replies.</li>
                <li>Adjusted the text and button colors and gave both buttons the same dimensions.</li>
              </ol>
            </ContentDisclosure>
          </div>
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>03 Feature Updates</span>
            <h4>Splash Screen Updates</h4>
            <p>I revised the welcome screen to give people a clear choice between selecting a topic and typing a question.</p>
          </div>
          <Artwork src={splashUpdates} alt="Annotated revisions to opening screens with topic prompts and a message field" />
          <div className={styles.copy}>
            <h5>Change Log</h5>
            <ContentDisclosure previewHeight={450} expandLabel="View full change log" collapseLabel="Show less">
              <ol>
                <li>Replaced the “X” with a minimize icon. Minimizing the window keeps the conversation open.</li>
                <li>Removed the redundant “Minimize” label.</li>
                <li>Lightened the chevron so it drew less attention.</li>
                <li>Reused the FAFSA FAQ styles to fit more prompts on small screens and keep the design consistent with StudentAid.gov.</li>
                <li>Kept the familiar “Quick Reply” styling for this round of testing.</li>
                <li>First reduced the emphasis on the Help Center link, then removed it to keep people in the chat.</li>
                <li>Changed “See More Topics” from a link to a primary button because it reveals options within the chat.</li>
                <li>Tried a secondary button once the more compact FAQ layout freed up space.</li>
                <li>Restored the primary style to distinguish “See More Topics” from individual prompts.</li>
                <li>Separated the rounded message field from the send button in response to usability testing and stakeholder feedback.</li>
                <li>Brought back the character count and increased its size and contrast so people could see how much space they had left.</li>
                <li>Reduced the contrast slightly after a stakeholder review.</li>
              </ol>
            </ContentDisclosure>
          </div>
        </section>

        <section className={styles.feature}>
          <div className={styles.copy}>
            <span>04 Feature Updates</span>
            <h4>PSLF Card Response Updates</h4>
            <p>I made the qualifying payment count the centerpiece of the card and revised the wording to explain how payments counted across loans.</p>
          </div>
          <Artwork src={pslfUpdates} alt="Annotated revisions to Public Service Loan Forgiveness progress cards" />
          <div className={styles.copy}>
            <h5>Change Log</h5>
            <ContentDisclosure previewHeight={450} expandLabel="View full change log" collapseLabel="Show less">
              <ol>
                <li>Replaced “Your PSLF Progress” with “Cumulative PSLF Payment Count” to explain the total.</li>
                <li>Turned separate data points into short sentences.</li>
                <li>Used dollar amounts to match other financial summaries on the site.</li>
                <li>Removed percentages and bar charts to match the Aid Summary R8.0 design. The research showed little need for either, and removing them reduced development work.</li>
                <li>Used a button to give mobile users a larger touch target.</li>
                <li>Moved the date of the last update into the introduction.</li>
                <li>Replaced “Cumulative PSLF Payment Count” with a sentence explaining how qualifying payments matched across loans.</li>
                <li>Renamed “Your Loans” to “PSLF Progress” and moved the loan count higher on the card.</li>
                <li>Switched from dollar amounts to loan types based on usability testing.</li>
                <li>Revised labels such as “PSLF Loans” to address potential policy concerns.</li>
              </ol>
            </ContentDisclosure>
          </div>
        </section>

      </section>

      <section id="takeaways" className={`${styles.chapter} ${styles.tinted}`}>
        <header>
          <CoffeeIcon aria-hidden />
          <h2>Final Designs &amp; Takeaways</h2>
          <p>Taking a look back</p>
        </header>
        <h3 className={styles.final}><ArrowDownIcon aria-hidden /> Final Designs <ArrowDownIcon aria-hidden /></h3>
        <Artwork src={final} alt="Six final mobile screens from launching Aidan through loan progress and submitting feedback" />
        <div className={styles.copy}>
          <h3>Final Thoughts + LLM Next?</h3>
          <p>The most useful feedback came from watching people decide what they could tap. A prompt that looked like a label was easy to skip. I used those observations to make suggested replies more recognizable, put ratings beside each answer, and give borrowers a clearer view of their payment progress.</p>
          <p>I’d like to test whether a large language model (LLM) could help Aidan recognize different ways of asking the same question. I’d measure how often Aidan answers correctly and how often people still need help from a representative.</p>
        </div>
      </section>

      <RelatedCaseStudies slugs={["global-relight", "opas-portal"]} />
    </article>
  );
}
