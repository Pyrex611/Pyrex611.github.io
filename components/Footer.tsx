import { LogoMark } from "./Logo";
import { Github } from "./icons";
import { nav, projects, site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Pyrexx — back to top">
              <LogoMark />
              <span>Pyrexx</span>
            </a>
            <p>
              Clifford Sesugh Bulya — AI/ML and full-stack engineer building websites, SaaS platforms,
              voice AI, automation and ML products.
            </p>
          </div>

          <nav className="footer-col" aria-label="Explore">
            <h3>Explore</h3>
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-col">
            <h3>Projects</h3>
            {projects.map((project) => {
              const href = project.live ?? project.code;
              if (!href) return null;
              return (
                <a key={project.slug} href={href} target="_blank" rel="noopener noreferrer">
                  {project.name}
                </a>
              );
            })}
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="with-icon">
              <Github width={14} height={14} />
              GitHub
            </a>
            <a href={site.company} target="_blank" rel="noopener noreferrer">
              pyrexxai.com
            </a>
            <span className="footer-muted">{site.location} · Open to remote</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Clifford Sesugh Bulya. All rights reserved.
          </p>
          <p>Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
