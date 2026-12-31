'use client';

// React Bits Split Flap Text, adapted for a single numeric reveal.
// https://reactbits.dev/c/text-animations/split-flap-text
import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './SplitFlapText.module.css';

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 });
const flipDuration = 200;
const stagger = 45;
const flipsPerChar = 4;

function Tile({ char, delay }: { char: string; delay: number }) {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const timers = Array.from({ length: flipsPerChar + 2 }, (_, step) =>
      window.setTimeout(() => setTurn(step + 1), delay + step * flipDuration)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [delay]);

  // Start blank, flip through four digits, then land on the actual character.
  const glyph = (step: number) => {
    if (step <= 0) return ' ';
    if (step > flipsPerChar) return char;
    return String((step * 3 + char.charCodeAt(0)) % 10);
  };
  const flipping = turn > 0 && turn <= flipsPerChar + 1;
  const current = glyph(turn - 1);
  const next = glyph(turn);

  return (
    <span className={styles.tile}>
      {flipping ? (
        <span className={styles.faces} key={turn}>
          <span className={styles.top}>{next}</span>
          <span className={styles.bottom}>{current}</span>
          <span className={styles.front}>{current}</span>
          <span className={styles.back}>{next}</span>
        </span>
      ) : next}
    </span>
  );
}

type SplitFlapProps = {
  value: number | string;
  suffix?: string;
  spoken?: string;
};

export default function SplitFlapText({ value, suffix = '', spoken }: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const label = (typeof value === 'number' ? compact.format(value) : value) + suffix;
  const center = (label.length - 1) / 2;

  return (
    <span className={styles.counter} ref={ref}>
      <span className="sr-only">{spoken ?? value.toLocaleString('en-US') + suffix}</span>
      <span aria-hidden="true" className={styles.display} style={{ '--flip': `${flipDuration}ms` } as CSSProperties}>
        {Array.from(label, (char, index) => (
          <span key={index} className={styles.cell} data-symbol={/[+.–%]/.test(char)}>
            <span className={styles.static}>{char}</span>
            {visible && !reduced && (
              <Tile char={char} delay={Math.floor(Math.abs(index - center)) * stagger} />
            )}
          </span>
        ))}
      </span>
    </span>
  );
}
