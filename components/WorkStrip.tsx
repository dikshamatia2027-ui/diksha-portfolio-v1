"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, site } from "@/content/site";
import WorkCard from "./WorkCard";

// Where each card lands on the pinned stage (desktop).
const spots = [
  { left: "2%", top: "6%", rotate: -5 },
  { left: "20%", top: "34%", rotate: 3 },
  { left: "42%", top: "10%", rotate: -2 },
  { left: "62%", top: "36%", rotate: 4 },
  { left: "78%", top: "8%", rotate: -3 },
];

function FlyingCard({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const start = 0.08 + i * 0.16;
  const end = start + 0.22;
  const y = useTransform(progress, [start, end], ["110svh", "0svh"]);
  const rotate = useTransform(progress, [start, end], [spots[i % spots.length].rotate * 4, spots[i % spots.length].rotate]);
  const spot = spots[i % spots.length];
  return (
    <motion.div
      className="absolute w-[clamp(220px,24vw,340px)]"
      style={{ left: spot.left, top: spot.top, y, rotate }}
    >
      <WorkCard project={projects[i]} index={i} />
    </motion.div>
  );
}

export default function WorkStrip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.92]);

  return (
    <section ref={ref} id="work" className="relative">
      {/* Desktop: pinned stage, cards fly in over the title */}
      <div className="hidden md:block" style={{ height: `${120 + projects.length * 55}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <motion.h2
            style={{ scale: titleScale }}
            className="display absolute inset-0 flex flex-col items-center justify-center text-center text-red text-[clamp(44px,5vw,76px)]"
          >
            {site.workTitle.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </motion.h2>
          <div className="absolute inset-x-[var(--gutter)] inset-y-0">
            {projects.map((p, i) => (
              <FlyingCard key={p.slug} i={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: title, then a tilted stack */}
      <div className="px-[var(--gutter)] py-24 md:hidden">
        <h2 className="display mb-12 text-center text-red text-[13vw]">
          {site.workTitle.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>
        <div className="flex flex-col gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ y: 80, rotate: i % 2 ? 6 : -6, opacity: 0 }}
              whileInView={{ y: 0, rotate: i % 2 ? 2 : -2, opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <WorkCard project={p} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
