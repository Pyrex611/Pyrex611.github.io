import type { CSSProperties } from "react";
import HeroAvatar from "./Avatar";
import { ArrowRight, Sparkle, Waveform } from "./icons";
import { mailto, site } from "@/lib/site";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status" data-reveal>
            <span className="status-dot" aria-hidden="true" />
            Open to new projects
            <span className="status-sep" aria-hidden="true" />
            <span className="status-loc">
              {site.location} · {site.timezone}
            </span>
          </p>

          <h1 id="hero-title" data-reveal style={delay(1)}>
            Build websites, SaaS platforms and{" "}
            <span className="grad-text">AI products</span> for your business.
          </h1>

          <p className="lead" data-reveal style={delay(2)}>
            I&apos;m Clifford (Pyrexx), founder of{" "}
            <a className="inline-link" href={site.company} target="_blank" rel="noopener noreferrer">
              PyrexxAI
            </a>
            . I help startups, clinics and companies build and ship production systems — websites,
            multi-tenant SaaS, voice AI agents, LLM automation and machine learning products.
          </p>

          <div className="hero-actions" data-reveal style={delay(3)}>
            <a className="btn btn-primary" href={mailto("Project inquiry")}>
              Discuss your project
              <ArrowRight className="arrow" width={18} height={18} />
            </a>
            <a className="btn btn-ghost" href="#work">
              Explore my work
            </a>
          </div>

          <p className="hero-note" data-reveal style={delay(4)}>
            <span>Founder of PyrexxAI</span>
            <span>5+ years shipping</span>
            <span>Remote worldwide</span>
          </p>
        </div>

        <div className="hero-visual" data-reveal style={delay(2)}>
          <div className="stage">
            <div className="stage-aura" aria-hidden="true" />
            <div className="stage-rings" aria-hidden="true">
              <div className="stage-ring" />
              <div className="stage-ring stage-ring--inner" />
            </div>

            <HeroAvatar />

            <span className="float-chip chip-a">
              <Sparkle width={14} height={14} aria-hidden="true" />
              Next.js · TypeScript
            </span>
            <span className="float-chip chip-b">
              <Waveform width={14} height={14} aria-hidden="true" />
              Voice AI agents
            </span>
            <span className="float-chip chip-c">PyTorch · RAG</span>

            <div className="stage-card">
              <span className="stage-card-dot" aria-hidden="true" />
              <div>
                <small>Currently building</small>
                <strong>PyrexxAI voice agents</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
