"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

// Rows of handwriting with big red words stamped on top.
const stamps = [
  { left: "4%", top: "8%", rotate: -6 },
  { left: "40%", top: "20%", rotate: 4 },
  { left: "8%", top: "58%", rotate: 3 },
  { left: "62%", top: "52%", rotate: -5 },
];

export default function Closer() {
  const rows = Array.from({ length: 11 });
  return (
    <section className="relative min-h-[100svh] overflow-hidden py-10" aria-label={site.closer.words.join(" ")}>
      <div aria-hidden="true" className="hand flex flex-col gap-1 px-[var(--gutter)] text-ink">
        {rows.map((_, i) => (
          <motion.p
            key={i}
            className="whitespace-nowrap text-[clamp(30px,5.6vw,84px)] leading-[1.05]"
            style={{ marginLeft: `${(i * 37) % 5}%`, rotate: ((i * 13) % 5) - 2 }}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.9, ease: "easeOut" }}
          >
            {site.closer.scribble}. {site.closer.scribble}.
          </motion.p>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {site.closer.words.map((w, i) => {
          const s = stamps[i % stamps.length];
          return (
            <motion.span
              key={w + i}
              className="hand absolute font-bold uppercase text-red text-[clamp(56px,10vw,150px)] leading-none"
              style={{ left: s.left, top: s.top }}
              initial={{ scale: 1.8, opacity: 0, rotate: s.rotate * 3 }}
              whileInView={{ scale: 1, opacity: 1, rotate: s.rotate }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ delay: 0.6 + i * 0.18, type: "spring", stiffness: 260, damping: 18 }}
            >
              {w}
            </motion.span>
          );
        })}
      </div>
    </section>
  );
}
