import About from "@/components/About";
import Contact, { StoreBanner } from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Work from "@/components/Work";
import { stack } from "@/lib/site";

function StackMarquee() {
  return (
    <div className="marquee" role="region" aria-label="Technology stack">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul className="marquee-list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Motion />
      <Navbar />
      <main id="main">
        <Hero />
        <StackMarquee />
        <Work />
        <Services />
        <Process />
        <About />
        <StoreBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
