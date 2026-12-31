import type { CSSProperties } from "react";
import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            How I work
          </p>
          <h2 id="process-title">A clear process, from first call to final delivery.</h2>
          <p className="lede">
            Every project follows the same workflow, so requirements, cost, timeline and the final
            result are understood from day one.
          </p>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li
              key={step.n}
              className="step"
              data-reveal
              style={{ "--i": index % 4 } as CSSProperties}
            >
              <span className="step-n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
