"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

export default function Faq() {
  return (
    <section className="px-[var(--gutter)] py-28">
      <div className="mx-auto max-w-[1400px]">
        <motion.h2
          className="display text-red text-[clamp(48px,6vw,90px)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {site.faqTitle}
        </motion.h2>
        <ol className="mt-14 grid gap-x-16 gap-y-12 md:grid-flow-col md:grid-cols-2 md:grid-rows-3">
          {site.faq.map((item, i) => (
            <motion.li
              key={item.q}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            >
              <span className="mono text-[12px] text-red">0{i + 1}</span>
              <h3 className="display mt-1 max-w-[16ch] text-[clamp(26px,2.6vw,38px)]">{item.q}</h3>
              <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed">{item.a}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
