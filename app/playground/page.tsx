import type { Metadata } from "next";
import { site } from "@/content/site";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: `playground — ${site.fullName}` };

export default function Playground() {
  return (
    <>
      <main className="px-[var(--gutter)] pt-32 pb-24">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="display text-red text-[clamp(64px,12vw,180px)]">playground</h1>
          <p className="mono mt-2 text-[13px] uppercase">side projects, experiments, doodles.</p>
          {/* TODO: add images to public/playground/ and list them here */}
          <div className="mt-14 columns-2 gap-6 md:columns-3">
            {[260, 340, 220, 300, 380, 240].map((h, i) => (
              <div
                key={i}
                className="grain mono mb-6 flex items-center justify-center rounded-[10px] text-[11px] uppercase tracking-widest text-paper/70"
                style={{ height: h }}
              >
                experiment 0{i + 1}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
