import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import Heatwave from "@/components/react-bits/Heatwave";
import SplitFlapText from "@/components/react-bits/SplitFlapText";
import study from "./case-study.module.css";

type Metric = {
  label: string;
  value: number | string;
  suffix?: string;
  spoken?: string;
};

type CaseStudyNumbersProps = {
  title: string;
  colors: [string, string, string];
  metrics: Metric[];
  resultsHref?: string;
};

export function CaseStudyNumbers({ title, colors, metrics, resultsHref = "#takeaways" }: CaseStudyNumbersProps) {
  return (
    <section className={`site-container ${study.metrics}`}>
      <Heatwave className={study.heatwave} colors={colors} speed={0.55} intro mouseInteraction />
      <h2>{title} by the numbers.</h2>
      <dl>
        {metrics.map(({ label, ...metric }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><SplitFlapText {...metric} /></dd>
          </div>
        ))}
      </dl>
      <a className={study.resultsLink} href={resultsHref}>View results <ArrowDownIcon aria-hidden /></a>
    </section>
  );
}
