"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

// Little red flecks scattered around the quote.
const flecks = [
  [8, 18, 20], [22, 70, -30], [14, 88, 60], [78, 12, 15], [90, 40, -50],
  [84, 82, 35], [50, 8, 70], [35, 92, -10], [66, 95, 45], [4, 52, 80],
];

export default function Quote() {
  const words = site.quote.text.split(" ");
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-[var(--gutter)] py-24">
      {flecks.map(([x, y, r], i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute h-[6px] w-[3px] rounded-full bg-red/70"
          style={{ left: `${x}%`, top: `${y}%`, rotate: r }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.05 }}
        />
      ))}
      <figure className="text-center text-red">
        <blockquote className="hand mx-auto max-w-[13em] text-[clamp(34px,5.4vw,72px)] leading-[1.25]">
          <span aria-hidden="true">“</span>
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
          <span aria-hidden="true">”</span>
        </blockquote>
        <motion.figcaption
          className="hand mt-8 text-[clamp(24px,2.6vw,36px)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: words.length * 0.06 + 0.2 }}
        >
          — {site.quote.by}
        </motion.figcaption>
      </figure>
    </section>
  );
}
