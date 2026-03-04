import React, { useState } from "react";
import { ExternalLink, CheckCircle2, Layers } from "lucide-react";
import { projects } from "../../data/mock";

const statusConfig = {
  Live: { label: "Live", bg: "#00e5c018", color: "#00e5c0", dot: "#00e5c0" },
  "In Progress": { label: "In Progress", bg: "#f4c01518", color: "#f4c015", dot: "#f4c015" },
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
            Production-grade systems and personal projects demonstrating full-stack expertise.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const status = statusConfig[project.status] || statusConfig["In Progress"];
            const isHovered = hovered === project.id;

            return (
              <div
                key={project.id}
                className={`project-card reveal ${isHovered ? "project-card-hovered" : ""}`}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  borderColor: isHovered ? `${project.color}60` : "transparent",
                }}
              >
                {/* Glow effect on hover */}
                <div
                  className="project-card-glow"
                  style={{ background: `${project.color}10`, opacity: isHovered ? 1 : 0 }}
                />

                <div className="project-card-inner">
                  {/* Header */}
                  <div className="project-header">
                    <div className="project-icon-wrap" style={{ color: project.color, background: `${project.color}18` }}>
                      <Layers size={22} />
                    </div>
                    <div className="project-badges">
                      <span className="project-type-badge">{project.type}</span>
                      <span
                        className="project-status-badge"
                        style={{ background: status.bg, color: status.color }}
                      >
                        <span
                          className="status-dot"
                          style={{ background: status.dot }}
                        />
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="project-title">{project.title}</h3>

                  {/* Description */}
                  <p className="project-desc">{project.description}</p>

                  {/* Highlights */}
                  <ul className="project-highlights">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="project-highlight-item">
                        <CheckCircle2 size={13} style={{ color: project.color, flexShrink: 0 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="project-tech-wrap">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="project-tech-tag"
                        style={{
                          borderColor: `${project.color}35`,
                          color: isHovered ? project.color : "#8b92a9",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="project-footer">
                    <div className="project-color-bar" style={{ background: project.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
