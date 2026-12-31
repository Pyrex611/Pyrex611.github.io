import type { CSSProperties } from "react";
import { Check } from "./icons";
import { stats, values } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy">
          <div className="section-head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-dash" aria-hidden="true" />
              About
            </p>
            <h2 id="about-title">Experienced since 2020. Not just building software — solving problems.</h2>
          </div>
          <div data-reveal style={{ "--i": 1 } as CSSProperties}>
            <p className="body-copy">
              I&apos;ve worked on digital projects for healthcare practices, businesses, operations
              teams and individuals — from websites to AI systems. Every project starts with a
              conversation: I understand your needs, analyse the problem, and build the technology
              solution that fits your goals, budget and timeline.
            </p>
            <ul className="values">
              {values.map((value) => (
                <li key={value.title}>
                  <span className="value-check" aria-hidden="true">
                    <Check width={14} height={14} />
                  </span>
                  <div>
                    <strong>{value.title}</strong>
                    <span>{value.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="stats">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="card spot stat"
              data-reveal
              style={{ "--i": index % 2 } as CSSProperties}
            >
              <p className="stat-num">
                {stat.value !== undefined ? (
                  <span data-count={stat.value} data-suffix={stat.suffix ?? ""}>
                    {stat.value}
                    {stat.suffix}
                  </span>
                ) : (
                  <span className="stat-text">{stat.display}</span>
                )}
              </p>
              <h3>{stat.label}</h3>
              <p>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
