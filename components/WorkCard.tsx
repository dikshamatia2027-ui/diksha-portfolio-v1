import Link from "next/link";
import type { Project } from "@/content/site";

// Red grainy card with a mono caption. Shows the project image if there is one,
// otherwise a halftone placeholder with the project number.
export default function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="grain group relative block aspect-square w-full overflow-hidden rounded-[10px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]"
    >
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-end justify-end p-4"
          style={{
            backgroundImage: "radial-gradient(rgba(243,243,233,0.22) 1.4px, transparent 1.6px)",
            backgroundSize: "9px 9px",
            maskImage: "radial-gradient(circle at 75% 80%, black 20%, transparent 65%)",
          }}
        />
      )}
      <span
        aria-hidden="true"
        className="display absolute right-4 bottom-1 text-[clamp(90px,12vw,170px)] text-paper/90 transition-transform duration-500 group-hover:-translate-y-2"
      >
        0{index + 1}
      </span>
      <span className="mono absolute top-4 left-4 max-w-[70%] bg-ink/0 text-[12px] leading-snug text-paper">
        {project.card}
      </span>
      <span className="mono absolute bottom-4 left-4 text-[11px] uppercase tracking-widest text-paper/70 opacity-0 transition-opacity group-hover:opacity-100">
        [ see the work ]
      </span>
    </Link>
  );
}
