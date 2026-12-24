import study from "../case-study.module.css";
import styles from "./sources.module.css";

const questions = [
  {
    title: "What matters most when choosing a source?",
    answers: [
      ["Lack of other sources", 44],
      ["Team recommendation", 11],
      ["Gut instinct", 11],
      ["Country of origin", 44],
      ["Trustworthiness", 78],
      ["Expertise in the field", 11],
      ["Transparency", 11],
      ["Speed of reporting", 33],
      ["Accuracy of reporting", 78],
      ["Brand recognition", 22],
    ],
  },
  {
    title: "Which part of creating a citation is most difficult?",
    answers: [
      ["Finding required details", 33],
      ["Managing citations", 11],
      ["Formatting citations", 56],
    ],
  },
  {
    title: "How would you describe the experience?",
    answers: [["Joyful", 0], ["Mediocre", 56], ["Painful", 44]],
  },
] as const;

export function Survey() {
  return (
    <div className={study.copy}>
      <h3>Survey Results</h3>
      <p>Nine analysts responded to my survey. I asked them to choose all the factors they considered when evaluating a source, then to describe their experience creating citations.</p>
      {questions.map(({ title, answers }) => {
        const highest = Math.max(...answers.map(([, percent]) => percent));
        return (
          <figure key={title} className={styles.chart}>
            <figcaption>{title}</figcaption>
            <dl>
              {answers.map(([label, percent]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <span aria-hidden="true">
                      <span className={percent === highest ? styles.leading : undefined} style={{ width: percent + "%" }} />
                    </span>
                    {percent}%
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        );
      })}
      <h4>What Stood Out</h4>
      <p>Seven of the nine analysts chose <strong>trustworthiness</strong>, and just as many chose <strong>accuracy of reporting</strong>. I wanted to make it easier to check both before choosing a source.</p>
      <p>Five analysts named <strong>formatting</strong> as the hardest part of creating citations. It was a good candidate for automation: analysts could spend their time evaluating sources and leave the punctuation and field order to the application.</p>
    </div>
  );
}
