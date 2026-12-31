import { ArrowRight, Download, Github, Mail, MapPin, Phone } from "./icons";
import { mailto, site } from "@/lib/site";

export function StoreBanner() {
  return (
    <section id="store" className="section section--tight" aria-labelledby="store-title">
      <div className="container">
        <div className="store-banner" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            Digital products
          </p>
          <h2 id="store-title">Need ready-to-use source code or digital products?</h2>
          <p>
            Ready-to-use source code, templates, bots and digital products for developers, students,
            small businesses and business owners. Buyers receive files, source code or usage rights
            according to each product licence.
          </p>
          <div className="hero-actions is-center">
            <a className="btn btn-primary" href={site.github} target="_blank" rel="noopener noreferrer">
              Visit my store
              <ArrowRight className="arrow" width={18} height={18} />
            </a>
            <a className="btn btn-ghost" href={site.resume} download={site.resumeName}>
              <Download width={17} height={17} />
              Download résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section section--tight" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div className="contact-glow" aria-hidden="true" />
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-title">Have a digital project in mind? Let&apos;s discuss the solution.</h2>
          <p className="contact-lede">
            Whether you need a website, SaaS platform, voice agent, business system, server setup,
            automation or another digital solution — I&apos;m ready to analyse, build and deliver it.
          </p>
          <div className="hero-actions is-center">
            <a className="btn btn-primary" href={mailto("Project inquiry")}>
              <Mail width={17} height={17} />
              Email me
            </a>
            <a className="btn btn-ghost" href={`tel:${site.phone}`}>
              <Phone width={17} height={17} />
              {site.phoneDisplay}
            </a>
          </div>
          <ul className="contact-meta">
            <li>
              <MapPin width={15} height={15} aria-hidden="true" />
              {site.location} · {site.timezone}
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                <Github width={15} height={15} aria-hidden="true" />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.company} target="_blank" rel="noopener noreferrer">
                pyrexxai.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
