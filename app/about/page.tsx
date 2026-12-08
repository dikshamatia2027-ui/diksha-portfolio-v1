import type { Metadata } from "next";
import { site } from "@/content/site";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: `about — ${site.fullName}` };

export default function About() {
  return (
    <>
      <main className="px-[var(--gutter)] pt-32 pb-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2">
          <div>
            <h1 className="display text-red text-[clamp(64px,12vw,180px)]">about</h1>
            <p className="mono mt-2 text-[13px] uppercase">{site.tagline}</p>
          </div>
          <div className="space-y-5 text-[18px] leading-relaxed md:pt-6">
            {/* TODO: Diksha's real story */}
            <p>
              placeholder: where diksha grew up, what got her into this, and the moment she realised she couldn&apos;t
              do anything else.
            </p>
            <p>placeholder: how she works, who she&apos;s worked with, what she cares about.</p>
            <p>placeholder: what she does when she isn&apos;t working. the weirder the better.</p>
            <a href={`mailto:${site.email}`} className="bracket">
              [ say hello ]
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
