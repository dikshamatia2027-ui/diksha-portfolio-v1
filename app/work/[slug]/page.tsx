import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/content/site";
import Footer from "@/components/Footer";
import Roll from "@/components/Roll";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — ${site.fullName}` : site.fullName, description: p?.summary };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <main className="px-[var(--gutter)] pt-32 pb-24">
        <article className="mx-auto max-w-[1100px]">
          <Link href="/work" className="bracket">
            [ <Roll>all work</Roll> ]
          </Link>
          <p className="mono mt-10 text-[12px] text-red">0{i + 1}</p>
          <h1 className="display text-red text-[clamp(56px,10vw,150px)]">{p.title}</h1>
          <dl className="mono mt-6 flex flex-wrap gap-x-10 gap-y-2 text-[12px] uppercase">
            <div>
              <dt className="text-ink/60">year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt className="text-ink/60">role</dt>
              <dd>{p.role}</dd>
            </div>
          </dl>
          <p className="mt-10 max-w-[38rem] text-[20px] leading-relaxed">{p.summary}</p>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noreferrer" className="bracket mt-6">
              [ <Roll>{p.link.label}</Roll> ]
            </a>
          )}

          <div className="grain mt-14 aspect-[16/9] w-full overflow-hidden rounded-[10px]">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={p.title} className="h-full w-full object-cover grayscale contrast-125" />
            ) : (
              <div className="mono flex h-full items-center justify-center text-[12px] uppercase tracking-widest text-paper/70">
                project image here
              </div>
            )}
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="display text-[32px]">{s.heading}</h2>
                <p className="mt-3 text-[15px] leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>

          <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-ink/15 pt-8">
            <span className="mono text-[12px] uppercase text-ink/60">next project</span>
            <span className="display mt-2 block text-red text-[clamp(44px,7vw,100px)]">
              <Roll>{next.title}</Roll>
            </span>
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
