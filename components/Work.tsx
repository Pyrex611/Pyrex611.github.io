import type { CSSProperties } from "react";
import { projects, site, type Project } from "@/lib/site";
import { ArrowUpRight, Github } from "./icons";

function ProjectArt({ kind }: { kind: NonNullable<Project["art"]> }) {
  if (kind === "voice") {
    return (
      <div className="project-art project-art--voice" aria-hidden="true">
        <div className="voice-bubble">
          <span className="pulse-dot" />
          Incoming call · booked
        </div>
        <div className="wave-bars">
          {Array.from({ length: 26 }, (_, i) => (
            <span
              key={i}
              style={
                {
                  "--h": `${22 + ((i * 37) % 68)}%`,
                  "--d": `${(i % 7) * 0.12}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="project-art project-art--email" aria-hidden="true">
      <div className="mail-row">
        <span className="mail-dot" />
        <span className="mail-line" style={{ width: "46%" }} />
        <span className="mail-pill">Sent 5/5</span>
      </div>
      <div className="mail-row mail-row--mid">
        <span className="mail-dot mail-dot--violet" />
        <span className="mail-line" style={{ width: "64%" }} />
        <span className="mail-pill mail-pill--green">Replied</span>
      </div>
      <div className="mail-row">
        <span className="mail-dot mail-dot--cyan" />
        <span className="mail-line" style={{ width: "38%" }} />
        <span className="mail-pill">MCP · 38 tools</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={`card spot project${project.featured ? " project--featured" : ""}${project.wide ? " project--wide" : ""}`}
      data-reveal
      style={{ "--i": index % 3 } as CSSProperties}
    >
      {project.art ? (
        <ProjectArt kind={project.art} />
      ) : (
        <div className="project-art project-art--plain" aria-hidden="true">
          {project.name.charAt(0)}
        </div>
      )}
      <div className="project-body">
        <p className="project-meta">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="tags" aria-label={`${project.name} stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.live && (
            <a className="link-arrow" href={project.live} target="_blank" rel="noopener noreferrer">
              Live site
              <ArrowUpRight width={16} height={16} />
            </a>
          )}
          {project.extra?.map((link) => (
            <a key={link.href} className="link-quiet" href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <ArrowUpRight width={14} height={14} />
            </a>
          ))}
          {project.code && (
            <a className="link-quiet" href={project.code} target="_blank" rel="noopener noreferrer">
              <Github width={15} height={15} />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            Selected work
          </p>
          <h2 id="work-title">Systems in production, not just prototypes.</h2>
          <p className="lede">
            From founding PyrexxAI to client platforms and internal tools — products designed, built,
            deployed and maintained end to end.
          </p>
        </div>

        <div className="projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <p className="section-foot" data-reveal>
          <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener noreferrer">
            <Github width={17} height={17} />
            View full portfolio on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
