import Link from "next/link";
import { navLinks, projects, site } from "@/content/site";
import Logo from "./Logo";
import Roll from "./Roll";
import BackToTop from "./BackToTop";

export default function Footer() {
  const links = [
    ...navLinks.filter((l) => l.href !== "/"),
    ...projects.map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
  ];
  return (
    <footer className="relative overflow-hidden px-[var(--gutter)] pt-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex justify-end">
          <BackToTop />
        </div>

        <div className="mt-6 grid gap-12 md:grid-cols-[1fr_auto]">
          <div>
            <Logo className="text-[56px]" />
            <p className="mt-4 text-[15px]">
              {site.footer.line}
              <br />
              {site.footer.sayHi}
            </p>
            <ul className="mono mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] uppercase">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    <Roll>{s.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="footer">
            <ol className="grid grid-flow-col grid-rows-4 gap-x-12 gap-y-3 text-[14px] uppercase">
              {links.map((l, i) => (
                <li key={l.href} className="flex items-baseline gap-2 md:justify-end md:text-right">
                  <Link href={l.href}>
                    <Roll>{l.label}</Roll>
                  </Link>
                  <span className="mono text-[11px] text-red">0{i + 1}</span>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="mono mt-14 flex flex-col justify-between gap-2 text-[11px] uppercase tracking-wider text-ink/70 sm:flex-row">
          <span>{site.footer.madeWith}</span>
          <span>
            © {site.year} {site.fullName}, all rights reserved.
          </span>
        </div>
      </div>

      {/* Giant upside-down word peeking up from the bottom edge */}
      <div
        aria-hidden="true"
        className="display pointer-events-none mt-6 -mb-[0.42em] rotate-180 select-none whitespace-nowrap text-center text-[clamp(80px,17vw,280px)] text-ink/[0.07]"
      >
        {site.footer.giant}
      </div>
    </footer>
  );
}
