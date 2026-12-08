"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/content/site";
import Roll from "./Roll";

// One skill word: sharp in the middle of the screen, blurred near the edges.
function Skill({ word }: { word: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blur = useTransform(scrollYProgress, [0, 0.25, 0.4, 0.6, 0.75, 1], [10, 6, 0, 0, 6, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.4, 0.6, 0.75, 1], [0.15, 0.6, 1, 1, 0.6, 0.15]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.li ref={ref} style={{ filter, opacity }} className="display text-[clamp(52px,7.5vw,110px)]">
      {word}
    </motion.li>
  );
}

export default function Pitch() {
  return (
    <section id="pitch" className="relative px-[var(--gutter)] py-[8svh]">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 md:gap-8">
        <div className="pt-[20svh] md:sticky md:top-[34svh] md:self-start md:pt-0 md:text-right">
          <h2 className="display text-red text-[clamp(40px,4.4vw,64px)]">
            {site.pitch.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <div className="mt-4 space-y-2 text-[15px] leading-relaxed md:ml-auto md:max-w-[34rem]">
            {site.pitch.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <a href={`mailto:${site.email}`} className="bracket mt-6">
            [ <Roll>{site.pitch.cta}</Roll> ]
          </a>
        </div>
        <ul className="pb-[20svh] md:py-[42svh] md:pl-4">
          {site.skills.map((s) => (
            <Skill key={s} word={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}
