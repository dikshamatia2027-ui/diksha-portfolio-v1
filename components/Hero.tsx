"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

function Rise({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.04em] ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.7, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + i * 0.025, duration: 0.01 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

// "{{ first name }}" that turns into an input. The visitor's name is remembered.
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};
const readSaved = () => {
  try {
    return localStorage.getItem("visitor-name") ?? "";
  } catch {
    return "";
  }
};

function NameSlot() {
  const saved = useSyncExternalStore(subscribe, readSaved, () => "");
  const [typed, setTyped] = useState<string | null>(null);
  const name = typed ?? saved;
  const [editing, setEditing] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) input.current?.focus();
  }, [editing]);

  const save = (v: string) => {
    const clean = v.trim().slice(0, 18);
    setTyped(clean);
    setEditing(false);
    try {
      if (clean) localStorage.setItem("visitor-name", clean);
      else localStorage.removeItem("visitor-name");
    } catch {}
  };

  return (
    <span className="mono text-red text-[clamp(18px,2.4vw,30px)] whitespace-nowrap">
      {"{{ "}
      {editing ? (
        <input
          ref={input}
          defaultValue={name}
          placeholder="first name"
          aria-label="type your first name"
          maxLength={18}
          className="w-[9ch] border-b border-red bg-transparent text-red outline-none placeholder:text-red/50"
          onBlur={(e) => save(e.currentTarget.value)}
          onKeyDown={(e) => e.key === "Enter" && save(e.currentTarget.value)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label="type your first name"
          className="cursor-text underline decoration-dotted decoration-1 underline-offset-4 hover:decoration-solid"
        >
          {name || "first name"}
        </button>
      )}
      {" }}"}
    </span>
  );
}

// Hand-drawn red squiggles around the photo.
function Doodles() {
  const paths = [
    "M40 120 C10 200 70 260 30 340 C0 400 60 450 40 520",
    "M70 160 C50 230 100 280 70 360 C50 420 90 470 75 540",
    "M330 110 C360 190 300 250 340 330 C370 400 310 460 335 540",
    "M300 150 C320 220 280 270 305 350 C325 420 285 470 300 530",
  ];
  return (
    <svg viewBox="0 0 380 600" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--red)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9 + i * 0.15, duration: 1.1, ease: "easeInOut" }}
        />
      ))}
      {[
        [110, 70],
        [255, 95],
        [95, 150],
      ].map(([x, y], i) => (
        <motion.path
          key={`s${i}`}
          d={`M${x} ${y - 12} L${x + 4} ${y - 3} L${x + 13} ${y - 3} L${x + 6} ${y + 3} L${x + 9} ${y + 12} L${x} ${y + 6} L${x - 9} ${y + 12} L${x - 6} ${y + 3} L${x - 13} ${y - 3} L${x - 4} ${y - 3}Z`}
          fill="var(--red)"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
          transition={{ delay: 1.5 + i * 0.12, type: "spring", stiffness: 300, damping: 14 }}
        />
      ))}
    </svg>
  );
}

function Photo() {
  return (
    <motion.div
      className="relative mx-auto aspect-[380/600] h-full max-h-[78svh]"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35, duration: 0.9, ease }}
    >
      {site.heroPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={site.heroPhoto}
          alt={`${site.fullName} smiling at the camera`}
          className="absolute inset-x-[12%] bottom-0 h-[88%] w-[76%] object-contain object-bottom"
        />
      ) : (
        <div className="absolute inset-x-[16%] bottom-0 flex h-[82%] items-end justify-center overflow-hidden rounded-t-[999px] bg-[#e4e2d6]">
          <svg viewBox="0 0 200 260" className="h-[88%] w-auto text-[#cfccbe]" aria-hidden="true">
            <circle cx="100" cy="78" r="46" fill="currentColor" />
            <path d="M15 260 C20 170 60 140 100 140 C140 140 180 170 185 260Z" fill="currentColor" />
          </svg>
          <span className="mono absolute top-[42%] text-[11px] uppercase tracking-widest text-ink/50">
            diksha&apos;s photo here
          </span>
        </div>
      )}
      <Doodles />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden px-[var(--gutter)] pt-20 pb-10">
      {/* Desktop: words placed around the photo */}
      <div className="relative mx-auto hidden h-[calc(100svh-7.5rem)] max-w-[1400px] md:block">
        <div className="absolute inset-0 flex items-end justify-center">
          <Photo />
        </div>
        <h1 className="display pointer-events-none absolute inset-0 text-red">
          <span className="absolute top-[22%] left-[2%] text-[clamp(80px,12vw,180px)]">
            <Rise text="hello" delay={0.1} />
          </span>
          <span className="absolute top-[60%] left-[4%] text-[clamp(80px,12vw,180px)]">
            <Rise text="meet" delay={0.3} />
          </span>
          <span className="absolute right-[2%] bottom-[2%] text-[clamp(80px,12vw,180px)]">
            <Rise text={site.name} delay={0.5} />
          </span>
        </h1>
        <div className="absolute top-[30%] right-[3%]">
          <NameSlot />
        </div>
        <p className="mono absolute top-[60%] right-[3%] max-w-[16rem] text-[13px] uppercase leading-snug lg:right-[8%]">
          <Typed text={site.tagline} delay={1.2} />
        </p>
      </div>

      {/* Mobile: stacked */}
      <div className="flex flex-col gap-4 md:hidden">
        <h1 className="display text-red text-[22vw]">
          <Rise text="hello" delay={0.1} />
        </h1>
        <NameSlot />
        <div className="h-[56svh]">
          <Photo />
        </div>
        <p className="display text-red text-[22vw]">
          <Rise text="meet" delay={0.3} />
        </p>
        <p className="mono max-w-[18rem] text-[12px] uppercase leading-snug">
          <Typed text={site.tagline} delay={1.2} />
        </p>
        <p className="display text-red text-right text-[22vw]">
          <Rise text={site.name} delay={0.5} />
        </p>
      </div>
    </section>
  );
}
