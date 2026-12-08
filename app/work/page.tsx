import type { Metadata } from "next";
import { projects, site } from "@/content/site";
import WorkCard from "@/components/WorkCard";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: `work — ${site.fullName}` };

export default function WorkPage() {
  return (
    <>
      <main className="px-[var(--gutter)] pt-32 pb-24">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="display text-red text-[clamp(64px,12vw,180px)]">work</h1>
          <p className="mono mt-2 text-[13px] uppercase">{projects.length} projects. all of them loud.</p>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <div key={p.slug} style={{ rotate: `${[-2, 1.5, -1, 2][i % 4]}deg` }}>
                <WorkCard project={p} index={i} />
                <p className="display mt-4 text-[28px]">{p.title}</p>
                <p className="mono text-[12px] uppercase text-ink/70">
                  {p.year} · {p.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
