import {
  BlueprintIcon, BrowsersIcon, FlowArrowIcon, PaletteIcon, PlayCircleIcon, TextAaIcon, TreeStructureIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { CaseStudyHero, CaseStudyOverview } from "@/components/case-study-intro";
import { RelatedCaseStudies } from "@/components/related-case-studies";
import { projects } from "@/content/projects";
import { Artwork } from "../case-study-media";
import { DesignTools } from "../design-tools";
import study from "../case-study.module.css";
import { FullDemo, ScreenPreview } from "./screen-preview";
import styles from "./coinfloe.module.css";
import angular from "./images/angular.png";
import firebase from "./images/firebase.png";
import hero from "./images/hero.png";
import flow from "./images/flow.png";
import sitemap from "./images/sitemap.png";
import wireframes from "./images/wireframes.png";
import explore from "./images/explore.png";
import exploreDark from "./images/explore-dark.png";
import coinInfo from "./images/coin-info.png";
import coinInfoDark from "./images/coin-info-dark.png";
import coins from "./images/coins.png";
import coinsDark from "./images/coins-dark.png";
import news from "./images/news.png";
import newsDark from "./images/news-dark.png";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Coinfloe | Cryptocurrency dashboard",
  description: "How I designed and built Coinfloe, a dashboard that brings prices, charts, and news together for people new to cryptocurrency.",
  alternates: { canonical: "/projects/confloe" },
};

const palette = [
  { label: "Accent", light: "#6b42ff", dark: "#9a7eff" },
  { label: "Background", light: "#f3f3f3", dark: "#151419" },
  { label: "Surface", light: "#f9f9f9", dark: "#1b1a1f" },
  { label: "Gain", light: "#00c77e", dark: "#00c77e" },
  { label: "Loss", light: "#fd2d53", dark: "#fd2d53" },
];

const typeScale = [
  {
    group: "Headings",
    samples: [
      [36, 800, "Extra Bold"],
      [30, 400, "Regular"],
      [20, 700, "Bold"],
      [18, 700, "Bold"],
      [16, 800, "Extra Bold"],
    ],
  },
  {
    group: "Body",
    samples: [
      [16, 700, "Bold"],
      [14, 600, "Semibold"],
      [14, 300, "Light"],
      [12, 600, "Semibold"],
    ],
  },
] as const;

const screens = [
  {
    id: "explore",
    title: "Explore",
    description: "Summary • News • Coin Highlights",
    alt: "Explore dashboard with market totals, news, top gainers and losers, and a list of coins",
    light: explore,
    dark: exploreDark,
  },
  {
    id: "coin-info",
    title: "Coin Info",
    description: "Charting • News • Metrics",
    alt: "Cardano detail panel with a price history chart, market statistics, and related articles",
    light: coinInfo,
    dark: coinInfoDark,
  },
  {
    id: "coins",
    title: "Coins",
    description: "Filters and sorting for more than 300 assets",
    alt: "Sortable table comparing coin prices, changes over time, trading volume, and market cap",
    light: coins,
    dark: coinsDark,
  },
  {
    id: "news",
    title: "News",
    description: "Trending • Topics • Search",
    alt: "News page with featured stories, a search field, topic filters, and recent headlines",
    light: news,
    dark: newsDark,
  },
];

export default function CoinfloePage() {
  const project = projects.find(({ slug }) => slug === "confloe")!;
  return (
    <article id="top" className={`${study.study} ${styles.coinfloe}`}>
      <CaseStudyHero
        project={project}
        subtitle={project.client}
        description="Coinfloe brings prices, charts, and news into one dashboard for people new to cryptocurrency."
        disciplines={["UX / UI Design", "UX Research", "Front-End Development", "API Development", "Branding"]}
        image={hero}
        alt="Coinfloe’s Bitcoin price chart alongside an overview of the day’s biggest market moves"
        gradient={["#c5bcfb", "#eae7ff", "#fcfbff"]}
      />
      <CaseStudyOverview
        summary={
          <>
            <p>I designed and built Coinfloe so someone looking up the price of a coin could also see what was happening around it. The same screen pairs price history with headlines about that coin.</p>
            <p>It was a chance to share my design process outside of client work and build the product myself, from the first wireframes to the API behind the dashboard.</p>
          </>
        }
        facts={[
          { label: "Project Scope", value: "New web application" },
          { label: "Tools", value: (
            <DesignTools>
              <li><Image src={angular} alt="Angular" /></li>
              <li><Image src={firebase} alt="Firebase" /></li>
            </DesignTools>
          ) },
          { label: "Roles", value: "UX designer, UX engineer, API developer" },
          { label: "Duration", value: "4 months" },
        ]}
      >
        <h2>Challenge</h2>
        <p>Following a single coin could mean switching between a price tracker, a chart, and several news sites. For someone new to the subject, the hard part was <strong>knowing which details mattered</strong> and how they fit together.</p>
        <p>I also needed a way to bring those sources together in code. I built <strong>one API</strong> that combined data from several providers so the interface could show market activity and news side by side.</p>
        <h3>Project Goals</h3>
        <ol>
          <li>Bring market data and reporting from multiple services into one place.</li>
          <li>Make the numbers easier for newcomers to understand.</li>
          <li>Help people discover coins and explore them in more detail.</li>
        </ol>
      </CaseStudyOverview>

      <section id="colors" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <PaletteIcon aria-hidden />
          <h2>01 / Colors</h2>
          <p>One palette, two themes</p>
        </header>
        {(["light", "dark"] as const).map(theme => (
          <div className={`${study.copy} ${styles.theme}`} key={theme}>
            <h3>{theme === "light" ? "Light Theme" : "Dark Theme"}</h3>
            <dl className={styles.swatches}>
              {palette.map(color => (
                <div key={color.label} style={{ "--swatch": color[theme] } as CSSProperties}>
                  <dt>{color.label}</dt>
                  <dd><code>{color[theme]}</code></dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>

      <section id="typography" className={`${study.chapter} ${styles.type}`}>
        <header>
          <TextAaIcon aria-hidden />
          <h2>02 / Typography</h2>
          <p>From headlines to table rows</p>
        </header>
        <div className={`${study.copy} ${manrope.className}`}>
          <div className={styles.specimen}>
            <strong>Manrope</strong>
            <p>Light, Regular, Semibold, Bold, Extra Bold</p>
          </div>
          <div className={styles.typeScale}>
            {typeScale.map(({ group, samples }) => (
              <div key={group}>
                <h3>{group}</h3>
                <dl>
                  {samples.map(([size, weight, name], index) => (
                    <div key={index}>
                      <dt style={{ fontSize: size, fontWeight: weight }}>
                        {group === "Headings" ? "Heading" : "Body"} {index + 1}
                      </dt>
                      <dd>{size}px / {name} ({weight})</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="uiflow" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <FlowArrowIcon aria-hidden />
          <h2>03 / UI Flow</h2>
          <p>A closer look without losing your place</p>
        </header>
        <div className={study.copy}>
          <p>After signing in, people land on Explore. Selecting a coin opens its details in a panel. Closing the panel takes them back to the same overview so they can check another coin.</p>
        </div>
        <Artwork src={flow} alt="Sign-in and account creation paths leading to Explore, the coin details panel, and back to Explore" />
      </section>

      <section id="sitemap" className={study.chapter}>
        <header>
          <TreeStructureIcon aria-hidden />
          <h2>04 / Site Map</h2>
          <p>Three ways to explore</p>
        </header>
        <div className={study.copy}>
          <p>I organized the app around three starting points. Explore gives a market overview, Coins helps people compare assets, and News lets them follow a story. Explore and Coins both open the same detail panel.</p>
        </div>
        <Artwork src={sitemap} narrow alt="Coinfloe site map with Explore, Coins and News as primary destinations and a shared coin details panel" />
      </section>

      <section id="lo-fi" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <BlueprintIcon aria-hidden />
          <h2>05 / Lo-Fi Wireframes</h2>
          <p>Finding room for the details</p>
        </header>
        <div className={study.copy}>
          <p>I used the wireframes to decide how much information to show at once. On Explore, a handful of stories and market movers sit above the table. The full list and news feed each have their own page.</p>
        </div>
        <Artwork src={wireframes} alt="Wireframes for Explore, the coin list, the coin detail panel, and the news feed" />
      </section>

      <section id="pages" className={study.chapter}>
        <header>
          <BrowsersIcon aria-hidden />
          <h2>06 / Pages</h2>
          <p>Light, dark, and in motion</p>
        </header>
        {screens.map(({ description, ...screen }, index) => (
          <Fragment key={screen.id}>
            {index > 0 && <hr className={`${study.copy} ${styles.divider}`} />}
            <section id={screen.id} className={`${study.copy} ${styles.screen}`}>
              <h3>{screen.title}</h3>
              <p>{description}</p>
              <ScreenPreview {...screen} />
            </section>
          </Fragment>
        ))}
      </section>

      <section id="demo" className={`${study.chapter} ${study.tinted}`}>
        <header>
          <PlayCircleIcon aria-hidden />
          <h2>Full Demo</h2>
          <p>See Coinfloe in action</p>
        </header>
        <div className="site-container">
          <FullDemo poster={exploreDark} />
        </div>
      </section>

      <RelatedCaseStudies slugs={["global-relight", "aidan"]} />
    </article>
  );
}
