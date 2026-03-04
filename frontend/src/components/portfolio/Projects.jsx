import React, { useState } from "react";
import { CheckCircle2, ArrowUpRight, Circle } from "lucide-react";
import { projects } from "../../data/mock";

const statusConfig = {
  Live: { label: "Live", color: "#4ade80", bg: "rgba(74,222,128,0.12)" },
  "In Progress": { label: "In Progress", color: "#f5c518", bg: "rgba(245,197,24,0.12)" },
};

const Projects = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production systems, internal tools, and automation utilities built for real business impact.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const status = statusConfig[project.status] || statusConfig["In Progress"];
            const isHov = hovered === project.id;

            return (
              <div
                key={project.id}
                className="project-card reveal"
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                data-hovered={isHov}
              >
                {/* Top accent line */}
                <div className="project-top-line" style={{ opacity: isHov ? 1 : 0 }} />

                {/* Project number */}
                <span className="project-number">{project.number}</span>

                {/* Header row */}
                <div className="project-head-row">
                  <div className="project-badges-row">
                    <span className="project-type-tag">{project.type}</span>
                    <span
                      className="project-status-tag"
                      style={{ color: status.color, background: status.bg }}
                    >
                      <Circle size={6} fill={status.color} stroke="none" />
                      {status.label}
                    </span>
                  </div>
                  <div
                    className="project-arrow"
                    style={{ opacity: isHov ? 1 : 0, transform: isHov ? "translate(0,0)" : "translate(-4px,4px)" }}
                  >
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="project-title" style={{ color: isHov ? "#f5c518" : "#f5f5f5" }}>
                  {project.title}
                </h3>

                {/* Description */}
                <p className="project-desc">{project.description}</p>

                {/* Highlights */}
                <ul className="project-highlights">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="project-highlight-item">
                      <CheckCircle2 size={13} style={{ color: "#f5c518", flexShrink: 0 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="project-tech-row">
                  {project.tech.map((t) => (
                    <span key={t} className="project-tech-pill" style={{ borderColor: isHov ? "#f5c51840" : "#2a2a2a" }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Bottom divider that grows on hover */}
                <div className="project-bottom-bar" style={{ width: isHov ? "100%" : "0%" }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
