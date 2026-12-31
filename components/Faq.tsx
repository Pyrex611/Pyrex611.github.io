import type { CSSProperties } from "react";
import { Plus } from "./icons";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            FAQ
          </p>
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.q} open={index === 0} data-reveal style={{ "--i": index % 4 } as CSSProperties}>
              <summary>
                <span>{faq.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus width={18} height={18} />
                </span>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
