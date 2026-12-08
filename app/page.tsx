import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import Pitch from "@/components/Pitch";
import WorkStrip from "@/components/WorkStrip";
import Faq from "@/components/Faq";
import Closer from "@/components/Closer";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Quote />
        <Pitch />
        <WorkStrip />
        <Faq />
        <Closer />
      </main>
      <Footer />
    </>
  );
}
