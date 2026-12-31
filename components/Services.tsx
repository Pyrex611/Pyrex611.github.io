import type { CSSProperties } from "react";
import { serviceIcons } from "./icons";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            Services
          </p>
          <h2 id="services-title">Design, engineering and infrastructure — under one roof.</h2>
          <p className="lede">
            Services, infrastructure and digital products for small to complex custom projects. The
            agreed outcomes and assets are delivered to you.
          </p>
        </div>

        <div className="services">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.title}
                className="card spot service"
                data-reveal
                style={{ "--i": index % 3 } as CSSProperties}
              >
                <span className="icon-tile" aria-hidden="true">
                  <Icon width={22} height={22} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="tags" aria-label={`${service.title} focus areas`}>
                  {service.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
