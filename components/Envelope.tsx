"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";

// Floating envelope in the bottom-right corner that opens a new email.
export default function Envelope() {
  return (
    <motion.a
      href={`mailto:${site.email}`}
      aria-label={`email ${site.fullName}`}
      className="fixed right-[var(--gutter)] bottom-6 z-40 block"
      initial={{ rotate: -8 }}
      animate={{ rotate: [-8, -3, -8], y: [0, -4, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.12, rotate: 4 }}
    >
      <svg width="64" height="46" viewBox="0 0 64 46" aria-hidden="true">
        <rect x="1" y="1" width="62" height="44" rx="6" fill="var(--red)" />
        <path d="M2 4 L32 26 L62 4" fill="none" stroke="#b8261d" strokeWidth="2.5" />
        <path
          d="M32 30 C27 26.5 26 24 27.2 22.2 C28.4 20.4 31 20.8 32 22.6 C33 20.8 35.6 20.4 36.8 22.2 C38 24 37 26.5 32 30Z"
          fill="var(--paper)"
        />
      </svg>
    </motion.a>
  );
}
