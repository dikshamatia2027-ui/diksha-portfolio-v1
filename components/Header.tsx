"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, projects } from "@/content/site";
import Logo from "./Logo";
import Roll from "./Roll";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="flex h-16 items-center justify-between px-[var(--gutter)]">
        <Link href="/" aria-label="home" onClick={() => setOpen(false)}>
          <Logo className={`text-[34px] transition-colors ${open ? "!text-paper" : ""}`} />
        </Link>
        <button
          type="button"
          aria-label={open ? "close menu" : "open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[5px]"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[2px] w-6 transition-all duration-300 ${open ? "bg-paper" : "bg-red"} ${
                open && i === 0 ? "translate-y-[7px] rotate-45" : ""
              } ${open && i === 1 ? "opacity-0" : ""} ${open && i === 2 ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          ))}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 -z-10 flex flex-col justify-between bg-red px-[var(--gutter)] pt-24 pb-8 text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-start gap-3 text-[clamp(56px,11vw,150px)]"
                  >
                    <span className="mono mt-3 text-xs tracking-widest">0{i + 1}</span>
                    <Roll>{l.label}</Roll>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mono flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest">
              {projects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} onClick={() => setOpen(false)}>
                  <Roll>{p.title}</Roll>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
