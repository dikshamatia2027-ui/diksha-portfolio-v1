import type { Metadata } from "next";
import { site } from "@/content/site";
import Footer from "@/components/Footer";
import Roll from "@/components/Roll";

export const metadata: Metadata = { title: `about — ${site.fullName}` };

function Label({ children }: { children: string }) {
  return <h2 className="display text-red text-[clamp(32px,3.6vw,52px)]">{children}</h2>;
}

export default function About() {
  const { about } = site;
  return (
    <>
      <main className="px-[var(--gutter)] pt-32 pb-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h1 className="display text-red text-[clamp(64px,12vw,180px)]">about</h1>
              <p className="mono mt-2 max-w-[22rem] text-[13px] uppercase">{site.tagline}</p>
            </div>
            <div className="space-y-5 text-[18px] leading-relaxed md:pt-6">
              {about.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <a href={`mailto:${site.email}`} className="bracket">
                [ <Roll>say hello</Roll> ]
              </a>
            </div>
          </div>

          <section className="mt-28 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-[1fr_2fr]">
            <Label>experience</Label>
            <ol className="space-y-6">
              {about.experience.map((e) => (
                <li key={e.org} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <div>
                    <p className="display text-[clamp(22px,2.2vw,30px)]">{e.org}</p>
                    <p className="text-[15px]">{e.role}</p>
                  </div>
                  <p className="mono text-[12px] uppercase text-ink/60 sm:text-right">{e.when}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-20 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-[1fr_2fr]">
            <Label>education</Label>
            <ol className="space-y-6">
              {about.education.map((e) => (
                <li key={e.what} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <div>
                    <p className="display text-[clamp(22px,2.2vw,30px)]">{e.what}</p>
                    <p className="text-[15px]">{e.where}</p>
                    <p className="mt-1 text-[14px] text-ink/70">{e.note}</p>
                  </div>
                  <p className="mono text-[12px] uppercase text-ink/60 sm:text-right">{e.when}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-20 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-[1fr_2fr]">
            <Label>wins</Label>
            <ol className="space-y-4">
              {about.wins.map((w, i) => (
                <li key={w} className="flex gap-4 text-[16px] leading-relaxed">
                  <span className="mono pt-1 text-[12px] text-red">0{i + 1}</span>
                  {w}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
