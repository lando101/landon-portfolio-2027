import Image from "next/image";
import type { ReactNode } from "react";
import { TestimonialDisclosure } from "./testimonial-disclosure";
import styles from "./testimonials.module.css";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: ReactNode;
};

const columns: Testimonial[][] = [
  [
    {
      id: "sean",
      name: "Sean Cassidy",
      role: "Senior UX Researcher at FSA",
      quote: <>Landon has been <strong>one of the most dedicated UX designers I&apos;ve ever worked with.</strong> He&apos;s eager to jump into projects and effect change where he can. He listens first, asks for feedback, and tends to go above and beyond the ask.</>,
    },
    {
      id: "andrew",
      name: "Andrew Lyboldt",
      role: "Chief Technologist at Booz Allen",
      quote: <>[Landon is] providing significant impact to the customer and across the team, <strong>taking a lead role with UX/UI support</strong> and helping to shape and scope the next years’ worth of work. Thank you for all that you do!</>,
    },
    {
      id: "maddie",
      name: "Maddie Bensinger",
      role: "Lead UX Researcher at Deloitte",
      quote: <>Landon&apos;s ability to simultaneously build client relationships while developing thoughtful UX products and deliverables is unmatched. He is a wealth of knowledge which makes him incredibly efficient with developing prototypes, leading brainstorming, and iterating on projects. Above all, <strong>Landon is an incredible mentor and teammate.</strong> Any team with Landon on it is bound to succeed!</>,
    },
  ],
  [
    {
      id: "lyric",
      name: "Lyric Ayers",
      role: "Senior UX Designer at Deloitte Digital",
      quote: <>Landon is an exceptionally talented UX leader and collaborative teammate. He <strong>leads with confidence, consistently bringing fresh, innovative ideas to his work.</strong> His enthusiasm for learning about the latest industry trends and his willingness to experiment within his team drive successful client outcomes. <strong>I&apos;ve seen Landon thrive leading discovery workshops,</strong> whipping up quick wireframes for ideation sessions, and fostering a close-knit team. He&apos;s an incredible designer to learn from and work with.</>,
    },
    {
      id: "sergio",
      name: "Sergio Antezana",
      role: "Senior Lead Technologist at Booz Allen",
      quote: <>First things first, Landon is an excellent human with a <strong>great sense of responsibility and humor,</strong> which makes him a great person to be around. Not only he is a capable UI Engineer and Visual Designer in his own right, but he also excels at presenting the work to technical and non-technical audiences. There is no doubt in my mind that people will love working with Landon and the culture and ethics he brings along.</>,
    },
    {
      id: "kristen",
      name: "Kristen Myers",
      role: "Digital Services Expert at USDS",
      quote: <>I&apos;m so glad to have had the opportunity to work with Landon. He&apos;s a <strong>smart and creative problem-solver, a skilled facilitator, and upbeat brainstormer</strong> who&apos;s great at leading cross-disciplinary teams through design exercises.</>,
    },
  ],
  [
    {
      id: "hannah",
      name: "Hannah Song",
      role: "Manager at Deloitte",
      quote: <>Landon! <strong>Thank you for all of your leadership</strong> on the design and function of the Newsletter for CS&amp;AD comms, helping us find solutions for better templates and identifying areas of community!</>,
    },
    {
      id: "tait",
      name: "Tait Chamberlain",
      role: "Senior Interaction Designer at FSA",
      quote: <>Landon is an exceptional UX Designer, who has the <strong>rare ability to combine great design instincts with strategic thinking and prioritization.</strong> He’s able to work independently with stakeholders and developers at any level to accomplish goals that are always grounded in serving the end user. I’ve worked with him for years and can personally attest to his work ethic and abilities. I’m happy to discuss his work or any questions you might have.</>,
    },
    {
      id: "julia",
      name: "Julia Andrews",
      role: "SEO Team Lead at Knucklepuck",
      quote: <>Landon is an <strong>incredibly goal oriented individual</strong> with significant computer based skills. He is an exceptional team leader and has the ability to motivate others to do their best work. Landon always goes above and beyond the original goal to produce the <strong>best quality work possible.</strong></>,
    },
  ],
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className={styles.card}>
      <figcaption className={styles.person}>
        <Image
          src={`/testimonials/${testimonial.id}.webp`}
          alt=""
          width={44}
          height={44}
          className={styles.portrait}
        />
        <div className={styles.identity}>
          <p className={styles.name}>{testimonial.name}</p>
          <p className={styles.role}>{testimonial.role}</p>
        </div>
      </figcaption>
      <blockquote className={styles.quote}>
        <p>&quot;{testimonial.quote}&quot;</p>
      </blockquote>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={`site-container ${styles.section} font-funnel`}>
      <h2 id="testimonials-title" className={`${styles.heading} font-display`}>
        What My <span>Teammates</span> Say.
      </h2>

      <TestimonialDisclosure>
        <div className={styles.columns}>
          {columns.map((column) => (
            <div key={column[0].id} className={styles.column}>
              {column.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}
            </div>
          ))}
        </div>
      </TestimonialDisclosure>
    </section>
  );
}
